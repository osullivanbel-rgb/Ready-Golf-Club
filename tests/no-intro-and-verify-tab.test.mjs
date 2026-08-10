import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('there is no first-run introduction screen', () => {
  // Removed entirely: new players land on the course list, where the first card
  // reads "Tap to set up your profile".
  assert.doesNotMatch(html, /screen-welcome|welcome-step|welcome-dots/);
  assert.doesNotMatch(html, /\.welcome\s*\{/);
  assert.doesNotMatch(appSource, /maybeShowWelcome|welcomeShowStep|welcomeGoTo|saveWelcomeProfile|WELCOME_SEEN_KEY/);
});

test('the course list still offers a way into the profile', () => {
  // This is the only remaining prompt for a new player's name and handicap, so
  // it must survive the removal of the intro.
  const start = appSource.indexOf('function renderCourseSelector');
  const body = appSource.slice(start, appSource.indexOf('\n}', start));
  assert.match(body, /Tap to set up your profile/);
  assert.match(body, /openPlayerModal\(\)/);
});

test('Verify Scores stays in the bottom bar, with its label', () => {
  const bar = html.slice(html.indexOf('<div class="tab-bar">'), html.indexOf('MODAL: ADD COURSE'));
  assert.match(bar, /id="tabbar-verify"[^>]*onclick="openVerifyScores\(\)"/);
  assert.match(bar, /Verify Scores/);
});

test('the scorecard header carries no card button at all', () => {
  const header = html.slice(html.indexOf('<div class="app-header">'), html.indexOf('Hole strip'));
  assert.doesNotMatch(header, /openScorecard\(\)/);
  assert.doesNotMatch(header, /openVerifyScores\(\)/);
  assert.doesNotMatch(html, /hdr-verify-btn/);
  assert.doesNotMatch(appSource, /hdr-verify-btn/);
});

test('the end-of-round prompt highlights the Verify Scores tab', () => {
  const start = appSource.indexOf('function showRoundCompleteMessage');
  const body = appSource.slice(start, appSource.indexOf('\n}', start));
  assert.match(body, /tabbar-verify.*verify-pending/s);
  assert.match(html, /\.tab-btn\.verify-pending/);
});
