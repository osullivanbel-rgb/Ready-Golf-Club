import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');

// Remembering the round in progress is bookkeeping over localStorage, so the
// section is lifted out of app.js and run for real against stubs for the course
// list and the launch call it makes. Each call returns a clean phone.
function fresh() {
  const start = source.indexOf('const ACTIVE_ROUND_KEY');
  const end = source.indexOf('//  COURSE SELECTOR');
  const store = new Map();
  const launches = [];
  const harness = `
    const localStorage = {
      getItem: k => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k),
    };
    const TEE = { colour: 'yellow', holes: new Array(18).fill({ par: 4 }) };
    const COURSE = { id: 'steenhoven', name: 'Steenhoven', tees: [{ colour: 'white', holes: TEE.holes }, TEE] };
    let courses = [COURSE];
    let activeCourse = null;
    let currentHole = 0;
    let currentRoundDate = new Date().toISOString().slice(0, 10);
    let pendingTeeSelectCourse = null;
    function normaliseCourse(c) { return c; }
    function toast() {}
    function launchCourse(course, teeIdx) { launches.push({ course, teeIdx }); }
    ${source.slice(start, end)}
    return {
      COURSE,
      saveActiveRoundState,
      loadActiveRoundState,
      clearActiveRoundState,
      savedHoleFor,
      restoreActiveRound,
      startRound: (hole, date) => {
        activeCourse = { id: COURSE.id, _courseId: COURSE.id, tee: 'yellow', _teeIdx: 1 };
        currentHole = hole;
        if (date) currentRoundDate = date;
      },
      dropTee: () => { COURSE.tees = [{ colour: 'white', holes: TEE.holes }]; },
      dropCourses: () => { courses.length = 0; },
      teePicked: () => pendingTeeSelectCourse,
    };
  `;
  const api = new Function('store', 'launches', harness)(store, launches);
  return { ...api, store, launches };
}

const today = new Date().toISOString().slice(0, 10);

test('the course, tee and hole are written to the phone as the round is played', () => {
  const app = fresh();
  app.startRound(6);
  app.saveActiveRoundState('app');

  const saved = JSON.parse(app.store.get('ec_active_round'));
  assert.equal(saved.courseId, 'steenhoven');
  assert.equal(saved.teeColour, 'yellow');
  assert.equal(saved.currentHole, 6);
  assert.equal(saved.roundDate, today);
  assert.equal(saved.screen, 'app');
});

test('reopening after the app was closed goes straight back to the hole being played', () => {
  const app = fresh();
  app.startRound(11);
  app.saveActiveRoundState('app');

  // A new launch: nothing in memory, only what the phone kept.
  const relaunch = fresh();
  relaunch.store.set('ec_active_round', app.store.get('ec_active_round'));
  assert.equal(relaunch.restoreActiveRound(), true);
  assert.equal(relaunch.launches.length, 1, 'the saved course should be launched');
  assert.equal(relaunch.launches[0].course.id, 'steenhoven');
  assert.equal(relaunch.launches[0].teeIdx, 1, 'the saved tee, not the first one');
  assert.equal(relaunch.savedHoleFor('steenhoven', 'yellow'), 11, 'and on the saved hole');
});

test('the back arrow still reaches the tee selector after a restore', () => {
  const app = fresh();
  app.startRound(3);
  app.saveActiveRoundState('app');

  const relaunch = fresh();
  relaunch.store.set('ec_active_round', app.store.get('ec_active_round'));
  relaunch.restoreActiveRound();
  assert.equal(relaunch.teePicked()?.id, 'steenhoven');
});

test('walking back out to the course list on purpose reopens on the course list', () => {
  const app = fresh();
  app.startRound(3);
  app.saveActiveRoundState('selector');

  const relaunch = fresh();
  relaunch.store.set('ec_active_round', app.store.get('ec_active_round'));
  assert.equal(relaunch.restoreActiveRound(), false);
  assert.equal(relaunch.launches.length, 0, 'the round must not be forced back open');
  // The round is still remembered, so re-entering it resumes the same hole.
  assert.equal(relaunch.savedHoleFor('steenhoven', 'yellow'), 3);
});

test('a round left unfinished on a previous day does not capture the next launch', () => {
  const app = fresh();
  app.startRound(9, '2020-01-01');
  app.saveActiveRoundState('app');

  const relaunch = fresh();
  relaunch.store.set('ec_active_round', app.store.get('ec_active_round'));
  assert.equal(relaunch.restoreActiveRound(), false);
  assert.equal(relaunch.store.has('ec_active_round'), false, 'the stale round is dropped');
});

test('a finished round is not reopened, even if the app is backgrounded afterwards', () => {
  const app = fresh();
  app.startRound(17);
  app.saveActiveRoundState('app');

  app.clearActiveRoundState();          // the card was signed and sent
  app.saveActiveRoundState('app');      // the phone then backgrounds the app

  assert.equal(app.store.has('ec_active_round'), false);
  assert.equal(app.loadActiveRoundState(), null);
});

test('the hole is only resumed for the course and tee it belongs to', () => {
  const app = fresh();
  app.startRound(8);
  app.saveActiveRoundState('app');

  assert.equal(app.savedHoleFor('steenhoven', 'yellow'), 8);
  assert.equal(app.savedHoleFor('steenhoven', 'white'), null, 'a different tee starts at the 1st');
  assert.equal(app.savedHoleFor('millennium', 'yellow'), null, 'a different course starts at the 1st');
});

test('a course that is no longer on the phone falls back to the course list', () => {
  const app = fresh();
  app.startRound(4);
  app.saveActiveRoundState('app');

  const relaunch = fresh();
  relaunch.store.set('ec_active_round', app.store.get('ec_active_round'));
  relaunch.dropCourses();
  assert.equal(relaunch.restoreActiveRound(), false);
  assert.equal(relaunch.launches.length, 0);
});

test('launching a course resumes the hole rather than always starting at the 1st', () => {
  const body = source.slice(source.indexOf('function launchCourse'), source.indexOf('function goToSelector'));
  assert.match(body, /savedHoleFor\(course\.id, tee\.colour\)/);
  assert.match(body, /saveActiveRoundState\('app'\)/);
});

test('every change of hole is recorded, and so is the app being backgrounded', () => {
  const goToHole = source.slice(source.indexOf('function goToHole'), source.indexOf('function prevHole'));
  assert.match(goToHole, /saveActiveRoundState\('app'\)/);
  assert.match(source, /document\.hidden[\s\S]{0,300}saveActiveRoundState\(activeScreenName\(\)\)/);
  assert.match(source, /'pagehide'[\s\S]{0,80}saveActiveRoundState\(activeScreenName\(\)\)/);
});

test('the round is restored on launch, and dropped once the round is over', () => {
  const init = source.slice(source.indexOf('function init()'), source.indexOf('function loadStorage'));
  assert.match(init, /restoreActiveRound\(\)/);

  const completed = source.slice(
    source.indexOf('function clearCompletedRoundSync'),
    source.indexOf('function clearCompletedRoundSync') + 900
  );
  assert.match(completed, /clearActiveRoundState\(\)/);

  const cleared = source.slice(source.indexOf('function clearLocalData'), source.indexOf('function switchProfileTab'));
  assert.match(cleared, /clearActiveRoundState\(\)/);
});
