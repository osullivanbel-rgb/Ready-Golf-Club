import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');

// The offline score queue is what keeps a card that was filled in out of signal
// from reaching the clubhouse with holes missing, so it is lifted out of app.js
// and run for real against a stub server that can be told to fail. Each call
// returns a clean phone with its own storage and its own fake clock.
function fresh() {
  const start = source.indexOf("let pendingScoreSync = (() => {");
  const end = source.indexOf('function partnerScoreKey');
  const store = new Map();
  const sent = [];
  // Requests are answered by whatever `mode` is set to, so a test can put the
  // phone in a dead spot and take it out again.
  const state = { mode: 'ok' };
  const timers = [];

  const harness = `
    const localStorage = {
      getItem: k => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => { if (state.storageFull) throw new Error('quota'); store.set(k, String(v)); },
      removeItem: k => store.delete(k),
    };
    const navigator = { onLine: true };
    function updateSyncIndicator() { state.badgeRefreshes = (state.badgeRefreshes || 0) + 1; }
    function setInterval(fn, ms) { timers.push({ fn, ms }); return timers.length; }
    function clearInterval(id) { if (id) timers[id - 1] = null; }
    async function roundSyncRequest(action, payload) {
      sent.push({ action, key: payload.key, holeNumber: payload.holeNumber });
      if (state.mode === 'ok') return {};
      if (state.mode === 'rejected') {
        const err = new Error('That round is closed.');
        err.status = 400;
        throw err;
      }
      if (state.mode === 'server') {
        const err = new Error('Database unavailable.');
        err.status = 503;
        throw err;
      }
      throw new Error('No connection to the clubhouse.');
    }
    ${source.slice(start, end)}
    return {
      queueScoreSync,
      dropPendingScore,
      clearPendingScoresForRound,
      flushPendingScoreSync,
      startScoreFlushWatch,
      stopScoreFlushWatch,
      isRetryableSyncError,
      savePendingScoreSync,
      queued: () => pendingScoreSync.map(e => e.key),
      watching: () => scoreFlushTimer !== null,
      tick: async () => {
        const live = timers.filter(Boolean);
        for (const t of live) await t.fn();
      },
    };
  `;
  const api = new Function('store', 'sent', 'state', 'timers', harness)(store, sent, state, timers);
  return { ...api, store, sent, state, timers };
}

function hole(n, code = 'ABCD') {
  return { code, playerName: 'Bel', recordedBy: 'Bel', holeNumber: n, grossScore: 4 };
}

test('a hole entered with no signal is kept on the phone, not lost', () => {
  const app = fresh();
  app.state.mode = 'offline';
  app.queueScoreSync(hole(1));

  assert.deepEqual(app.queued(), ['ABCD|Bel|Bel|1']);
  assert.equal(JSON.parse(app.store.get('ec_pending_score_sync')).length, 1,
    'and written to storage, so closing the app cannot drop it');
});

// The point of the whole queue: nobody is going to nurse a backlog round 18
// holes, so it has to go up by itself once there is signal again.
test('the backlog goes up on its own once there is signal, with nothing tapped', async () => {
  const app = fresh();
  app.state.mode = 'offline';
  app.queueScoreSync(hole(1));
  app.queueScoreSync(hole(2));
  app.queueScoreSync(hole(3));
  await app.flushPendingScoreSync();
  assert.equal(app.queued().length, 3, 'nothing goes up while there is no signal');
  assert.ok(app.watching(), 'the retry watch is running because there is a backlog');

  app.state.mode = 'ok';
  await app.tick();

  assert.deepEqual(app.queued(), []);
  assert.deepEqual(app.sent.slice(-3).map(r => r.holeNumber), [1, 2, 3]);
  assert.equal(app.watching(), false, 'and it stops once the queue is empty');
});

// A radio that never changed state fires no `online` event, and a dead patch of
// course is exactly that: signal bars up, requests going nowhere. The queue must
// not depend on the phone noticing.
test('a flush is attempted even while the phone still believes it is online', async () => {
  const app = fresh();
  app.state.mode = 'offline';
  app.queueScoreSync(hole(4));
  await app.flushPendingScoreSync();
  assert.equal(app.sent.length, 1, 'it tries rather than trusting navigator.onLine');
});

// One row the server will never take used to sit at the front of the queue and
// dam every score behind it for the rest of the day.
test('a row the server refuses is dropped instead of blocking the ones behind it', async () => {
  const app = fresh();
  app.queueScoreSync(hole(1));
  app.queueScoreSync(hole(2));
  app.state.mode = 'rejected';
  await app.flushPendingScoreSync();
  assert.deepEqual(app.queued(), [], 'both refused rows come out of the queue');

  const next = fresh();
  next.state.mode = 'rejected';
  next.queueScoreSync(hole(5));
  await next.flushPendingScoreSync();
  next.state.mode = 'ok';
  next.queueScoreSync(hole(6));
  await next.flushPendingScoreSync();
  assert.deepEqual(next.queued(), [], 'and hole 6 still reaches the clubhouse');
});

test('a server that is merely down keeps its rows for the next attempt', async () => {
  const app = fresh();
  app.queueScoreSync(hole(1));
  app.state.mode = 'server';
  await app.flushPendingScoreSync();
  assert.deepEqual(app.queued(), ['ABCD|Bel|Bel|1'], 'a 503 is worth asking again');
});

test('only the server saying no for good takes a row out of the queue', () => {
  const app = fresh();
  assert.equal(app.isRetryableSyncError(new Error('no connection')), true, 'nothing was reached');
  assert.equal(app.isRetryableSyncError({ status: 503 }), true);
  assert.equal(app.isRetryableSyncError({ status: 429 }), true, 'asked to slow down, not refused');
  assert.equal(app.isRetryableSyncError({ status: 408 }), true);
  assert.equal(app.isRetryableSyncError({ status: 400 }), false);
  assert.equal(app.isRetryableSyncError({ status: 404 }), false);
});

test('the same hole re-entered replaces its queued row rather than adding another', () => {
  const app = fresh();
  app.state.mode = 'offline';
  app.queueScoreSync(hole(7));
  app.queueScoreSync({ ...hole(7), grossScore: 5 });
  assert.equal(app.queued().length, 1);
});

test('overlapping flushes cannot post the same row twice', async () => {
  const app = fresh();
  app.queueScoreSync(hole(1));
  await Promise.all([app.flushPendingScoreSync(), app.flushPendingScoreSync()]);
  assert.equal(app.sent.filter(r => r.holeNumber === 1).length, 1);
});

test('a finished round takes its queued rows and the retry watch with it', async () => {
  const app = fresh();
  app.state.mode = 'offline';
  app.queueScoreSync(hole(1));
  assert.ok(app.watching());
  app.clearPendingScoresForRound('ABCD');
  assert.deepEqual(app.queued(), []);
  assert.equal(app.watching(), false);
});

// A phone with no room left must not turn writing a hole down into an exception
// part-way through the round.
test('a full phone still records the hole rather than throwing', () => {
  const app = fresh();
  app.state.storageFull = true;
  assert.doesNotThrow(() => app.queueScoreSync(hole(1)));
});

// A queue that drains silently is indistinguishable from one that is not draining
// at all, which is what makes a player out of signal doubt their card is kept.
test('the round badge counts the holes still waiting to be backed up', () => {
  const badge = source.slice(source.indexOf('function updateSyncIndicator'),
    source.indexOf('function showRoundCode'));
  assert.match(badge, /pendingScoreSync\.length/);
  assert.match(badge, /to back up/);

  const app = fresh();
  app.state.mode = 'offline';
  app.queueScoreSync(hole(1));
  assert.ok(app.state.badgeRefreshes > 0, 'and it is refreshed as the queue changes');
});

// Every guard that stops this app hammering the server is released only when the
// request it holds finishes, so a request that never finishes switches sync off
// for the rest of the round.
test('every sync request is given a deadline', () => {
  const body = source.slice(source.indexOf('async function roundSyncRequest'),
    source.indexOf('function syncPlayerPayload'));
  assert.match(body, /new AbortController\(\)/);
  assert.match(body, /SYNC_REQUEST_TIMEOUT_MS/);
  assert.match(body, /signal: controller\.signal/);
  assert.match(source, /const SYNC_REQUEST_TIMEOUT_MS = \d+/);
});

// Reopening the app in a dead spot used to leave the reconnect failed and nothing
// running, so the round played on for four hours with no poll and no flush.
test('a round reopened out of signal still keeps trying in the background', () => {
  const body = source.slice(source.indexOf('async function resumeActiveRound'),
    source.indexOf("if (!window._roundVisibilitySyncInstalled)"));
  assert.match(body, /startRoundPolling\(activeRoundCode\)/);
  assert.match(body, /startScoreFlushWatch\(\)/);
  // The polling must not be behind the reconnect succeeding.
  assert.ok(body.indexOf('startRoundPolling') < body.indexOf('if (!data)'));
  assert.doesNotMatch(body, /Retry Sync/, 'there is no such button in this app');
});

test('a backlog from the last session starts draining on launch', () => {
  const init = source.slice(source.indexOf('function init()'), source.indexOf('function loadStorage'));
  assert.match(init, /startScoreFlushWatch\(\)/);
});

test('entering a score never waits on the network before writing the card', () => {
  const save = source.slice(source.indexOf('function saveAllScores'),
    source.indexOf('function partnerHtml'));
  // The card and storage are written before anything is pushed, and the pushes
  // are never awaited.
  assert.ok(save.indexOf('saveStorage()') < save.indexOf('pushScore'));
  assert.match(save, /Promise\.allSettled\(pushPromises\)/);
  assert.doesNotMatch(save, /await pushScore/);
});
