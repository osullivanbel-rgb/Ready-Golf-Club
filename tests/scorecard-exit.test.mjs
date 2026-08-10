import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const markup = await readFile(new URL('../index.html', import.meta.url), 'utf8');

// The back-arrow section is lifted out of app.js and run for real against stubs
// for the tee list, the course list and the modal helpers, so the branch a tap
// actually takes is exercised rather than pattern-matched.
function fresh({ hole = 0, tees = 2, partnerScore = null, ownScore = null, sent = false } = {}) {
  const start = source.indexOf('//  LEAVING THE SCORECARD');
  const end = source.indexOf('function deleteCourse');
  const calls = [];
  const harness = `
    const COURSE = { id: 'steenhoven', name: 'Steenhoven', tees: new Array(${tees}).fill({ colour: 'yellow' }) };
    let pendingTeeSelectCourse = COURSE;
    let currentHole = ${hole};
    let currentRoundDate = '2026-08-09';
    let activeCourse = { id: COURSE.id, _scoreKey: 'steenhoven_yellow', _teeIdx: 0 };
    // Set by clearCompletedRoundSync() once the card is signed and sent.
    let roundResumeDisabled = ${sent};
    let roundPartners = [{ name: 'Ann' }];
    let scores = {
      steenhoven_yellow: { '2026-08-09': [${ownScore === null ? 'null' : ownScore}, null] },
      steenhoven_yellow_player_ann: { '2026-08-09': [${partnerScore === null ? 'null' : partnerScore}, null] },
    };
    function partnerScoreKey(p, i) { return 'steenhoven_yellow_player_' + p.name.toLowerCase(); }
    // Lives in the round-resume section rather than this one; a card is only
    // finished here by the in-memory switch, which is what the sent flag sets.
    function hasLiveRound() { return !!activeCourse && !roundResumeDisabled; }
    function showTeeSelector(course) { calls.push(['showTeeSelector', course.id]); }
    function goToSelector() { calls.push(['goToSelector']); }
    function saveActiveRoundState(screen) { calls.push(['save', screen]); }
    function modalOpen(id) { calls.push(['open', id]); }
    function modalClose(id) { calls.push(['close', id]); }
    const document = { getElementById: () => null };
    ${source.slice(start, end)}
    return { roundHasStarted, goToTeeSelector, confirmExitScorecard, closeExitScorecardModal, teeLockedFor };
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
// app mid-round -- was shown a list that had never been built. It now leaves to
// the home page instead, which sidesteps the tee list entirely mid-round.
test('leaving mid-round goes to the home page, never back to a tee choice', () => {
  const app = fresh({ hole: 4 });
  app.confirmExitScorecard();
  assert.deepEqual(app.calls, [
    ['close', 'exit-scorecard-modal'],
    ['goToSelector'],
  ]);
});

test('a one-tee course leaves the same way -- there is only ever one exit now', () => {
  const app = fresh({ hole: 4, tees: 1 });
  app.confirmExitScorecard();
  assert.deepEqual(app.calls, [['close', 'exit-scorecard-modal'], ['goToSelector']]);
});

// The tee is what the scores are filed under and what sets the strokes per hole,
// so a round with anything on the card has it settled.
test('the tee locks as soon as the round is genuinely under way', () => {
  assert.equal(fresh({ ownScore: 5 }).teeLockedFor('steenhoven'), true);
  assert.equal(fresh({ hole: 3 }).teeLockedFor('steenhoven'), true);
  assert.equal(fresh({ partnerScore: 4 }).teeLockedFor('steenhoven'), true);
});

test('an untouched card locks nothing -- a tee picked by mistake is still free to change', () => {
  assert.equal(fresh().teeLockedFor('steenhoven'), false);
});

test('a round on one course never locks the tees of another', () => {
  assert.equal(fresh({ ownScore: 5 }).teeLockedFor('rigenee-golf'), false);
});

test('a mid-round tee tap is turned away rather than acted on', () => {
  const select = source.slice(source.indexOf('function selectTeeByIndex'), source.indexOf('function launchCourse'));
  assert.match(select, /teeLockedFor\(pendingTeeSelectCourse\.id\)/);
  assert.match(select, /teeIdx !== activeCourse\._teeIdx/);
  // and the tap that leads anywhere at all is the tee actually being played
  assert.match(select, /return;[\s\S]*launchCourse\(pendingTeeSelectCourse, teeIdx\)/);
});

test('launchCourse itself refuses a tee swap, whatever route reached it', () => {
  const launch = source.slice(source.indexOf('function launchCourse'), source.indexOf('function goToSelector'));
  assert.match(launch, /teeIdx = activeCourse\._teeIdx/);
});

test('reopening the course being played returns to the card, not the tee list', () => {
  const select = source.slice(source.indexOf('function selectCourse'), source.indexOf('function showTeeSelector'));
  assert.match(select, /teeLockedFor\(course\.id\)/);
  assert.match(select, /launchCourse\(course, lockedIdx\)/);
});

test('the round being played is what the back arrow offers, not the last course browsed', () => {
  const launch = source.slice(source.indexOf('function launchCourse'), source.indexOf('function goToSelector'));
  assert.match(launch, /pendingTeeSelectCourse = course/);
});

test('the tee screen hides the scorecard when it is rebuilt', () => {
  const show = source.slice(source.indexOf('function showTeeSelector'), source.indexOf('let pendingTeeSelectCourse'));
  assert.match(show, /getElementById\('screen-app'\)\.classList\.remove\('active'\)/);
});

test('the confirmation sheet offers staying or the home page, and says where the tee is fixed', () => {
  const sheet = markup.slice(markup.indexOf('id="exit-scorecard-modal"'), markup.indexOf('MODAL: EDIT TEE CR/SLOPE'));
  assert.match(sheet, /id="exit-scorecard-hole"/);
  assert.match(sheet, /onclick="closeExitScorecardModal\(\)"/);
  assert.match(sheet, /onclick="confirmExitScorecard\(\)"/);
  assert.match(sheet, /home page/i);
  assert.doesNotMatch(sheet, /pick a tee/i);
  assert.match(sheet, /Playing Partners/);
});

// The two icons are a pair. The arrow used to mean "back to the tee list"; now
// that leaving means going home, the house says so, and the card needs a mark of
// its own for the journey back.
test('the scorecard header leaves by a house, not an arrow', () => {
  const header = markup.slice(markup.indexOf('<div class="app-header">'), markup.indexOf('id="hole-strip-label"'));
  assert.match(header, /onclick="goToTeeSelector\(\)"[^>]*>🏠</);
  assert.doesNotMatch(header, /onclick="goToTeeSelector\(\)"[^>]*>←</);
  assert.match(header, /aria-label="Go to the home page"/);
});

test('the house belongs to the one control that leaves for the home page', () => {
  const bar = markup.slice(markup.indexOf('<div class="tab-bar">'), markup.indexOf('MODAL: ADD COURSE'));
  assert.doesNotMatch(bar, /🏠/, 'a house in the bottom bar reads as "go home", not "your card"');
  assert.match(bar, /<span class="ti">📝<\/span>Scorecard/);
});

test('the home page carries the scorecard icon back to the round', () => {
  const banner = source.slice(source.indexOf('function liveRoundBannerHtml'), source.indexOf('function renderCourseSelector'));
  assert.match(banner, /📝/, 'the card needs an icon of its own, distinct from the house');
  assert.doesNotMatch(banner, /🏠/, 'the house belongs to the home page, not to the card');
  assert.match(banner, /returnToScorecard\(\)/);
  // Nothing is shown when there is no round to go back to.
  assert.match(banner, /if \(!course\) return '';/);
});

test('returning to the card reopens the tee being played rather than asking for one', () => {
  const back = source.slice(source.indexOf('function returnToScorecard'), source.indexOf('// The banner at the top'));
  assert.match(back, /activeCourse\._teeIdx/);
  assert.match(back, /launchCourse\(course, teeIdx\)/);
  assert.doesNotMatch(back, /showTeeSelector/);
});

test('a round that has been sent is over, so nothing offers a way back into it', () => {
  const live = source.slice(source.indexOf('function liveRoundCourse'), source.indexOf('function returnToScorecard'));
  assert.match(live, /hasLiveRound\(\)/);
});

// Signing and sending the card ends the round, but the scores stay on the phone
// until midnight. Every "round in progress" prompt used to key off those scores
// alone, so a sent card still argued with the player about abandoning a round.
test('a sent card is not a round in progress, whatever is still on it', () => {
  assert.equal(fresh({ hole: 12, ownScore: 5, sent: true }).roundHasStarted(), false);
  assert.equal(fresh({ hole: 12, ownScore: 5, sent: true }).teeLockedFor('steenhoven'), false,
    'the tee is free again -- the next round is entitled to a different one');
});

test('the house goes straight home once the card has been sent', () => {
  const app = fresh({ hole: 12, ownScore: 5, sent: true });
  app.goToTeeSelector();
  assert.deepEqual(app.calls, [['goToSelector']],
    'no leave-the-round question, and no tee list for a round nobody is playing');
});
