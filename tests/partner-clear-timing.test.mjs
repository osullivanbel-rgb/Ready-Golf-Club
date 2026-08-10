import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');

// The end-of-day partner clear is pure bookkeeping over localStorage, so it can be
// exercised for real instead of pattern-matched: the section is lifted out of
// app.js and run against stubs for the storage and render calls it makes.
function loadPartnerClear() {
  const start = source.indexOf('const PARTNER_CLEAR_KEY');
  const end = source.indexOf('function clearCompletedRoundSync');
  assert.ok(start > -1 && end > start, 'the end-of-day clear section should exist');

  const store = new Map();
  const harness = `
    const localStorage = {
      getItem: k => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k),
    };
    const MARKER_KEY = 'local|course|2026-07-30|me';
    let roundPartners = [{ name: 'Ann' }, { name: 'Bo' }];
    let isMarker = true;
    let myMarkees = ['Ann'];
    let manualMarkerAssignments = { [MARKER_KEY]: { markees: ['Ann'], manual: true } };
    let activeCourse = null;
    const toasts = [];
    let saves = 0;
    function saveStorage() { saves++; }
    function updateSyncIndicator() {}
    function updateGhostBadge() {}
    function renderHoleTab() {}
    function manualMarkerAssignmentKey() { return MARKER_KEY; }
    function toast(message) { toasts.push(message); }
    ${source.slice(start, end)}
    return {
      MARKER_KEY,
      belgianEndOfDay,
      scheduleDeferredPartnerClear,
      cancelDeferredPartnerClear,
      runDueDeferredPartnerClear,
      state: () => ({ roundPartners, isMarker, myMarkees, manualMarkerAssignments, toasts, saves }),
    };
  `;
  const api = new Function('store', 'setInterval', 'clearInterval', harness)(store, () => 1, () => {});
  return { ...api, store };
}

test('nothing happens when no round has been submitted', () => {
  const app = loadPartnerClear();
  assert.equal(app.runDueDeferredPartnerClear(), false);
  assert.equal(app.state().roundPartners.length, 2);
});

test('the group is kept while the 23:59 deadline is still ahead', () => {
  const app = loadPartnerClear();
  app.scheduleDeferredPartnerClear(Date.now() + 3600000, app.MARKER_KEY);
  assert.ok(app.store.has('ec_partner_clear'), 'the deadline should be persisted');

  assert.equal(app.runDueDeferredPartnerClear(), false);
  const state = app.state();
  assert.equal(state.roundPartners.length, 2, 'partner names should still be on the card');
  assert.deepEqual(state.myMarkees, ['Ann'], 'the marking choice should still stand');
  assert.ok(state.manualMarkerAssignments[app.MARKER_KEY], 'the stored assignment should survive');
});

test('the group is emptied once the deadline has passed', () => {
  const app = loadPartnerClear();
  app.scheduleDeferredPartnerClear(Date.now() - 1000, app.MARKER_KEY);

  assert.equal(app.runDueDeferredPartnerClear(true), true);
  const state = app.state();
  assert.deepEqual(state.roundPartners, [], 'partners should be cleared');
  assert.deepEqual(state.myMarkees, [], 'the marking choice should be cleared');
  assert.equal(state.isMarker, false);
  assert.equal(state.manualMarkerAssignments[app.MARKER_KEY], undefined);
  assert.ok(state.saves > 0, 'the emptied group should be written to storage');
  assert.equal(app.store.has('ec_partner_clear'), false, 'the deadline should be consumed');
});

test('a due check that has already run does not repeat itself', () => {
  const app = loadPartnerClear();
  app.scheduleDeferredPartnerClear(Date.now() - 1000, app.MARKER_KEY);
  app.runDueDeferredPartnerClear(true);
  // Launch, foreground and the minute timer all call this; only the first should
  // act, and only one message should reach the player.
  assert.equal(app.runDueDeferredPartnerClear(true), false);
  assert.equal(app.state().toasts.length, 1);
});

test('a cancelled deadline never fires', () => {
  const app = loadPartnerClear();
  app.scheduleDeferredPartnerClear(Date.now() - 1000, app.MARKER_KEY);
  // Setting a new group up the same day cancels the finished round's deadline.
  app.cancelDeferredPartnerClear();
  assert.equal(app.runDueDeferredPartnerClear(), false);
  assert.equal(app.state().roundPartners.length, 2, 'the new group must be left alone');
});

test('a corrupt stored deadline is ignored rather than clearing the card', () => {
  const app = loadPartnerClear();
  app.store.set('ec_partner_clear', 'not json');
  assert.equal(app.runDueDeferredPartnerClear(), false);
  assert.equal(app.state().roundPartners.length, 2);
});
