import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

// One round at a time is bookkeeping over localStorage -- no network anywhere in
// it, which is the whole point out on a course -- so the section is lifted out of
// app.js and run for real against stubs for the course list. Each call returns a
// clean phone.
function fresh() {
  const start = source.indexOf('const ACTIVE_ROUND_KEY');
  const end = source.indexOf('//  COURSE SELECTOR');
  assert.ok(start > -1 && end > start, 'round bookkeeping section not found');
  const store = new Map();
  const toasts = [];
  const harness = `
    const localStorage = {
      getItem: k => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k),
    };
    const HOLES = new Array(18).fill({ par: 4 });
    const STEENHOVEN = { id: 'steenhoven', name: 'Steenhoven', tees: [{ colour: 'yellow', holes: HOLES }] };
    const BAWETTE = { id: 'bawette', name: 'Bawette', tees: [{ colour: 'yellow', holes: HOLES }] };
    let courses = [STEENHOVEN, BAWETTE];
    let activeCourse = null;
    let activeRoundCode = '';
    let roundPartners = [];
    let currentHole = 0;
    let currentRoundDate = new Date().toISOString().slice(0, 10);
    let pendingTeeSelectCourse = null;
    function normaliseCourse(c) { return c; }
    function toast(m) { toasts.push(m); }
    function renderCourseSelector() {}
    function launchCourse() {}
    function goToSelector() {}
    ${source.slice(start, end)}
    return {
      lockRoundToCourse, clearRoundLock, readRoundLock, roundLockReason,
      courseLockedOut, courseLockedOutNotice, reassertRoundLock,
      markRoundFinished, endLiveRound, saveActiveRoundState,
      // Opening a course: exactly what launchCourse() leaves behind.
      openCourse: (course, date) => {
        activeCourse = { id: course.id, _courseId: course.id, name: course.name, tee: 'yellow', _teeIdx: 0 };
        if (date) currentRoundDate = date;
        saveActiveRoundState('app');
      },
      setRoundCode: code => { activeRoundCode = code; },
      addPartner: name => { roundPartners.push({ name }); },
      dropCourse: id => { courses = courses.filter(c => c.id !== id); },
      STEENHOVEN, BAWETTE,
    };
  `;
  const api = new Function('store', 'toasts', harness)(store, toasts);
  return { ...api, store, toasts };
}

test('nothing is locked until a round is actually started', () => {
  const app = fresh();
  // Simply opening a course to look at it is not a round.
  app.openCourse(app.STEENHOVEN);
  assert.equal(app.readRoundLock(), null);
  assert.equal(app.courseLockedOut('bawette'), false);
});

test('starting a round by invite number locks every other course', () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN);
  app.setRoundCode('123456');
  app.lockRoundToCourse('sync');

  assert.equal(app.courseLockedOut('bawette'), true);
  // The course being played is never locked out of itself -- tapping it is how the
  // player gets back to their card.
  assert.equal(app.courseLockedOut('steenhoven'), false);
  assert.equal(app.roundLockReason(), 'sync');
});

test('entering the playing partners by hand locks the list just the same', () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN);
  app.addPartner('Player B');
  app.lockRoundToCourse('partners');

  assert.equal(app.courseLockedOut('bawette'), true);
  assert.equal(app.roundLockReason(), 'partners');
});

test('the lock survives the app being closed and reopened -- it lives on the phone', () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN);
  app.lockRoundToCourse('sync');
  const kept = new Map(app.store);

  // A new launch with nothing in memory, and no signal to ask anybody.
  const relaunch = fresh();
  kept.forEach((v, k) => relaunch.store.set(k, v));
  assert.equal(relaunch.courseLockedOut('bawette'), true);
  assert.equal(relaunch.readRoundLock().courseName, 'Steenhoven');
});

test('the round being over unlocks the rest of the list', () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN);
  app.lockRoundToCourse('sync');
  assert.equal(app.courseLockedOut('bawette'), true);

  // The ✕ on the home-page banner: this round is over.
  assert.equal(app.endLiveRound(), true);
  assert.equal(app.readRoundLock(), null);
  assert.equal(app.courseLockedOut('bawette'), false);
});

test('a finished card lifts the lock even if the record of it outlived the round', () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN);
  app.lockRoundToCourse('sync');
  // The card is signed and sent, and nothing clears the lock explicitly.
  app.markRoundFinished();
  assert.equal(app.courseLockedOut('bawette'), false);
});

test("yesterday's round never locks today's list", () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN, '2020-01-01');
  app.lockRoundToCourse('sync');
  assert.equal(app.readRoundLock(), null);
  assert.equal(app.courseLockedOut('bawette'), false);
});

test('a lock with no round left to return to lets go of the list', () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN);
  app.lockRoundToCourse('sync');
  // No 📝 banner means no ✕ to close the round with, so the list must not stay
  // locked with nothing on it to unlock.
  app.store.delete('ec_active_round');
  assert.equal(app.readRoundLock(), null);
  assert.equal(app.courseLockedOut('bawette'), false);
});

test('a lock on a course that has since been deleted lets go of the list', () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN);
  app.lockRoundToCourse('sync');
  app.dropCourse('steenhoven');
  assert.equal(app.courseLockedOut('bawette'), false);
});

test('a round already under way when this went in gets its lock derived at launch', () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN);
  app.setRoundCode('123456');
  assert.equal(app.readRoundLock(), null);

  assert.equal(app.reassertRoundLock(true), true);
  assert.equal(app.courseLockedOut('bawette'), true);
});

test('an invite started before a course was picked locks on the course opened next', () => {
  const app = fresh();
  app.setRoundCode('123456');
  // Nothing to lock to yet -- the home page is still the whole list.
  assert.equal(app.reassertRoundLock(), false);
  // Then the course is opened, which is what launchCourse() does.
  app.openCourse(app.STEENHOVEN);
  assert.equal(app.reassertRoundLock(), true);
  assert.equal(app.courseLockedOut('bawette'), true);
});

test('names kept after a finished card never lock a course opened to browse later', () => {
  const app = fresh();
  // The card is in and the invite has gone, but the group stays on the phone
  // until 23:59. Opening another course that evening is browsing, not a round.
  app.addPartner('Player B');
  app.openCourse(app.BAWETTE);
  assert.equal(app.reassertRoundLock(), false);
  assert.equal(app.courseLockedOut('steenhoven'), false);
});

test('nothing is derived at launch when there is no round to derive it from', () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN);
  assert.equal(app.reassertRoundLock(true), false);
  assert.equal(app.courseLockedOut('bawette'), false);
});

test('a dimmed card that is tapped anyway says why rather than doing nothing', () => {
  const app = fresh();
  app.openCourse(app.STEENHOVEN);
  app.lockRoundToCourse('sync');
  app.courseLockedOutNotice();
  assert.match(app.toasts.at(-1), /Round in progress at Steenhoven/);
});

test('the locked-out card is dimmed and cannot be tapped through', () => {
  const rule = html.split('\n').find(l => l.includes('.course-card.locked-out {'));
  assert.ok(rule, 'no locked-out course card style');
  assert.match(rule, /opacity: 0\.42/);
  assert.match(rule, /cursor: not-allowed/);
});

test('the locked cards offer nothing that could move the round onto them', () => {
  const start = source.indexOf('function renderCourseList');
  const body = source.slice(start, source.indexOf('\nfunction selectCourse'));
  // Tapping the card, the tee editor, the local rules and the results button are
  // all held back; the card announces the lock instead.
  assert.match(body, /lockedOut \? 'courseLockedOutNotice\(\)'/);
  assert.match(body, /hasLocalRules && !lockedOut/);
  assert.match(body, /hasResults && !lockedOut/);
  assert.match(body, /lockedOut \? '' : `<div class="cc-actions">/);
  // And selectCourse refuses even when something else calls it by index.
  const guard = source.slice(source.indexOf('function selectCourse'));
  assert.match(guard.slice(0, 600), /courseLockedOut\(course\.id\)/);
});

test('the lock is only ever read off the phone, never from the round sync', () => {
  const start = source.indexOf('const ROUND_LOCK_KEY');
  const end = source.indexOf('function hasLiveRound');
  const section = source.slice(start, end);
  for (const networky of ['fetch(', 'sbFetch', 'roundSyncRequest', 'navigator.onLine', 'await ']) {
    assert.ok(!section.includes(networky), 'the course lock must not depend on ' + networky);
  }
});
