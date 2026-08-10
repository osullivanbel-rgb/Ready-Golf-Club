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
    function renderCourseSelector() { launches.push({ render: true }); }
    function launchCourse(course, teeIdx) { launches.push({ course, teeIdx }); }
    function goToSelector() { launches.push({ selector: true }); }
    ${source.slice(start, end)}
    return {
      COURSE,
      saveActiveRoundState,
      loadActiveRoundState,
      clearActiveRoundState,
      savedHoleFor,
      restoreActiveRound,
      markRoundFinished,
      roundFinishedFor,
      clearFinishedRounds,
      hasLiveRound,
      endLiveRound,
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
  assert.equal(relaunch.restoreActiveRound(), true);
  // The round is picked up so the home page can announce it, then stepped back
  // out of, so the player lands on the list they left the app on.
  assert.deepEqual(relaunch.launches.map(l => l.selector ? 'selector' : 'launch'),
    ['launch', 'selector']);
  assert.equal(relaunch.launches[0].course.id, 'steenhoven');
  assert.equal(relaunch.launches[0].teeIdx, 1, 'the saved tee, not the first one');
  // The round is still remembered, so re-entering it resumes the same hole.
  assert.equal(relaunch.savedHoleFor('steenhoven', 'yellow'), 3);
});

// The 📝 Back to your card banner and the Round in progress chip are both drawn
// from activeCourse. Reopening on the course list used to leave that unfilled, so
// a round that was genuinely still live vanished from the home page on every app
// close and the card could only be found by searching the course list again.
test('a round left on the course list is still announced on the home page after a restart', () => {
  const app = fresh();
  app.startRound(7);
  app.saveActiveRoundState('selector');

  const relaunch = fresh();
  relaunch.store.set('ec_active_round', app.store.get('ec_active_round'));
  relaunch.restoreActiveRound();
  assert.ok(relaunch.launches.some(l => l.course), 'the round has to be picked up, not just remembered');
  assert.equal(relaunch.teePicked()?.id, 'steenhoven', 'and the tee selector stays reachable');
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

// A signed and sent card kept being announced as a live round on the home page.
// The switch that says "this round is over" lived in memory only, so the next
// time the course went back into activeCourse -- a tap on the course to look at
// the card, or the app being reopened and the course tapped again -- it flipped
// back and the banner and chip returned for a round that had already been
// emailed. The finish is written to the phone so it outlives both.
test('the finish is remembered against the course, tee and day it belongs to', () => {
  const app = fresh();
  app.startRound(17);
  app.markRoundFinished();

  assert.equal(app.roundFinishedFor('steenhoven', 'yellow', today), true);
  assert.equal(app.roundFinishedFor('steenhoven', 'white', today), false, 'another tee is a new round');
  assert.equal(app.roundFinishedFor('millennium', 'yellow', today), false, 'another course is a new round');
});

test('a sent card is still finished after the app has been closed and reopened', () => {
  const app = fresh();
  app.startRound(17);
  app.markRoundFinished();

  const relaunch = fresh();
  relaunch.store.set('ec_finished_rounds', app.store.get('ec_finished_rounds'));
  assert.equal(relaunch.roundFinishedFor('steenhoven', 'yellow', today), true);
});

test("yesterday's finish never suppresses today's round", () => {
  const app = fresh();
  app.startRound(17, '2020-01-01');
  app.markRoundFinished();

  assert.equal(app.roundFinishedFor('steenhoven', 'yellow', '2020-01-01'), false);
  assert.equal(app.roundFinishedFor('steenhoven', 'yellow', today), false);
});

test('the same card is only ever recorded once, however often it is re-sent', () => {
  const app = fresh();
  app.startRound(17);
  app.markRoundFinished();
  app.markRoundFinished();
  assert.deepEqual(JSON.parse(app.store.get('ec_finished_rounds')).length, 1);
});

test('wiping local data takes the finished-round record with it', () => {
  const app = fresh();
  app.startRound(17);
  app.markRoundFinished();
  app.clearFinishedRounds();
  assert.equal(app.roundFinishedFor('steenhoven', 'yellow', today), false);
});

test('reopening a sent card does not put the round back on the home page', () => {
  const launch = source.slice(source.indexOf('function launchCourse'), source.indexOf('function goToSelector'));
  // Not a blanket reset to false -- the sent card stays finished.
  assert.match(launch, /roundResumeDisabled = roundFinishedFor\(course\.id, tee\.colour, currentRoundDate\)/);
  assert.doesNotMatch(launch, /roundResumeDisabled = false/);
});

test('sending the card records the finish and refreshes the home page', () => {
  const completed = source.slice(
    source.indexOf('function clearCompletedRoundSync'),
    source.indexOf('// --------------------------------------------------', source.indexOf('function clearCompletedRoundSync'))
  );
  assert.match(completed, /markRoundFinished\(\)/);
  assert.match(completed, /renderCourseSelector\(\)/);
  // The finish has to be taken while the round it describes is still in hand.
  assert.ok(completed.indexOf('markRoundFinished()') < completed.indexOf('clearActiveRoundState()'));
});

test('the home page banner and course chip both read the same live-round answer', () => {
  const banner = source.slice(source.indexOf('function liveRoundCourse'), source.indexOf('function returnToScorecard'));
  assert.match(banner, /if \(!hasLiveRound\(\)\) return null;/);
  const list = source.slice(source.indexOf('function renderCourseList'), source.indexOf('function selectCourse'));
  assert.match(list, /hasLiveRound\(\)/);
  // The tee lock has to agree with them, or a finished round stays locked while
  // the home page says there is nothing to go back to.
  const started = source.slice(source.indexOf('function roundHasStarted'), source.indexOf('function goToTeeSelector'));
  assert.match(started, /if \(!hasLiveRound\(\)\) return false;/);
});

// --------------------------------------------------
//  ENDING A ROUND THAT IS NOT BEING SENT
//
//  Sending the card was the only thing that ended a round, so a round that ended
//  any other way stayed "in progress" on the home page until the date rolled over.
// --------------------------------------------------

test('a round is live until it is finished, whatever put the course on screen', () => {
  const app = fresh();
  assert.equal(app.hasLiveRound(), false, 'no course open, no round');
  app.startRound(3);
  assert.equal(app.hasLiveRound(), true);
  app.markRoundFinished();
  assert.equal(app.hasLiveRound(), false,
    'the finish is on the phone, so re-entering the course cannot make it live again');
});

test('ending the round takes the banner, the chip and the reopen with it', () => {
  const app = fresh();
  app.startRound(11);
  assert.equal(app.endLiveRound(), true);
  assert.equal(app.hasLiveRound(), false);
  assert.equal(app.loadActiveRoundState(), null,
    'nothing is left for the next launch to reopen on');
  assert.equal(app.roundFinishedFor('steenhoven', 'yellow', today), true);
  assert.ok(app.launches.some(l => l.render), 'the home page is redrawn as the round ends');
});

test('ending a round twice is not an error, and there is nothing to end without one', () => {
  const app = fresh();
  assert.equal(app.endLiveRound(), false);
  app.startRound(2);
  assert.equal(app.endLiveRound(), true);
  assert.equal(app.endLiveRound(), false);
});

test('the ✕ on the banner and the scorecard sheet both end the round', () => {
  const banner = source.slice(source.indexOf('function liveRoundBannerHtml'), source.indexOf('function openEndRoundModal'));
  assert.match(banner, /openEndRoundModal\(\)/, 'the banner needs a way out of the round');
  const confirm = source.slice(source.indexOf('function confirmEndRound'), source.indexOf('function endRoundFromScorecard'));
  assert.match(confirm, /endLiveRound\(\)/);
  const fromCard = source.slice(source.indexOf('function endRoundFromScorecard'), source.indexOf('function renderCourseSelector'));
  assert.match(fromCard, /goToSelector\(\)/, 'the scorecard has to be left before the home page is redrawn');
  assert.ok(fromCard.indexOf('goToSelector()') < fromCard.indexOf('endLiveRound()'));
});

test('the scores are left alone -- ending a round is not clearing one', () => {
  const end = source.slice(source.indexOf('function endLiveRound'), source.indexOf('// The hole to open on'));
  assert.doesNotMatch(end, /ec_scores|scores\s*=|clearLocalData/);
  assert.match(end, /markRoundFinished\(\)/);
});
