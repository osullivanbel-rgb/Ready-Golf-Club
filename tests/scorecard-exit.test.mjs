import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const markup = await readFile(new URL('../index.html', import.meta.url), 'utf8');

// The back-arrow section is lifted out of app.js and run for real against stubs
// for the tee list, the course list and the modal helpers, so the branch a tap
// actually takes is exercised rather than pattern-matched.
function fresh({ hole = 0, tees = 2, partnerScore = null, ownScore = null } = {}) {
  const start = source.indexOf('//  LEAVING THE SCORECARD');
  const end = source.indexOf('function deleteCourse');
  const calls = [];
  const harness = `
    const COURSE = { id: 'steenhoven', name: 'Steenhoven', tees: new Array(${tees}).fill({ colour: 'yellow' }) };
    let pendingTeeSelectCourse = COURSE;
    let currentHole = ${hole};
    let currentRoundDate = '2026-08-09';
    let activeCourse = { id: COURSE.id, _scoreKey: 'steenhoven_yellow' };
    let roundPartners = [{ name: 'Ann' }];
    let scores = {
      steenhoven_yellow: { '2026-08-09': [${ownScore === null ? 'null' : ownScore}, null] },
      steenhoven_yellow_player_ann: { '2026-08-09': [${partnerScore === null ? 'null' : partnerScore}, null] },
    };
    function partnerScoreKey(p, i) { return 'steenhoven_yellow_player_' + p.name.toLowerCase(); }
    function showTeeSelector(course) { calls.push(['showTeeSelector', course.id]); }
    function goToSelector() { calls.push(['goToSelector']); }
    function saveActiveRoundState(screen) { calls.push(['save', screen]); }
    function modalOpen(id) { calls.push(['open', id]); }
    function modalClose(id) { calls.push(['close', id]); }
    const document = { getElementById: () => null };
    ${source.slice(start, end)}
    return { roundHasStarted, goToTeeSelector, confirmExitScorecard, closeExitScorecardModal };
  `;
  return { ...new Function('calls', harness)(calls), calls };
}

test('backing out before a ball is struck needs no confirmation', () => {
  const app = fresh();
  assert.equal(app.roundHasStarted(), false);
  app.goToTeeSelector();
  assert.deepEqual(app.calls, [['showTeeSelector', 'steenhoven'], ['save', 'tee']]);
});

test('a score on the card makes the back arrow ask first', () => {
  const app = fresh({ ownScore: 5 });
  assert.equal(app.roundHasStarted(), true);
  app.goToTeeSelector();
  assert.deepEqual(app.calls, [['open', 'exit-scorecard-modal']],
    'the round must still be on screen until the player answers');
});

test('a partner score counts as a round under way, and so does being past the 1st', () => {
  assert.equal(fresh({ partnerScore: 4 }).roundHasStarted(), true);
  assert.equal(fresh({ hole: 3 }).roundHasStarted(), true);
});

test('staying leaves the player on the hole they were playing', () => {
  const app = fresh({ hole: 7 });
  app.closeExitScorecardModal();
  assert.deepEqual(app.calls, [['close', 'exit-scorecard-modal']]);
});

// The blank tee screen: leaving used to toggle the CSS classes only, so a player
// who had never opened the tee screen this session -- everyone who reopened the
// app mid-round -- was shown a list that had never been built.
test('leaving rebuilds the tee list rather than revealing an empty screen', () => {
  const app = fresh({ hole: 4 });
  app.confirmExitScorecard();
  assert.deepEqual(app.calls, [
    ['close', 'exit-scorecard-modal'],
    ['showTeeSelector', 'steenhoven'],
    ['save', 'tee'],
  ]);
});

test('a one-tee course has nothing to pick, so it goes out to the course list', () => {
  const app = fresh({ hole: 4, tees: 1 });
  app.confirmExitScorecard();
  assert.deepEqual(app.calls, [['close', 'exit-scorecard-modal'], ['goToSelector']]);
});

test('the round being played is what the back arrow offers, not the last course browsed', () => {
  const launch = source.slice(source.indexOf('function launchCourse'), source.indexOf('function goToSelector'));
  assert.match(launch, /pendingTeeSelectCourse = course/);
});

test('the tee screen hides the scorecard when it is rebuilt', () => {
  const show = source.slice(source.indexOf('function showTeeSelector'), source.indexOf('let pendingTeeSelectCourse'));
  assert.match(show, /getElementById\('screen-app'\)\.classList\.remove\('active'\)/);
});

test('the confirmation sheet is wired to the two answers', () => {
  const sheet = markup.slice(markup.indexOf('id="exit-scorecard-modal"'), markup.indexOf('MODAL: EDIT TEE CR/SLOPE'));
  assert.match(sheet, /id="exit-scorecard-hole"/);
  assert.match(sheet, /onclick="closeExitScorecardModal\(\)"/);
  assert.match(sheet, /onclick="confirmExitScorecard\(\)"/);
});
