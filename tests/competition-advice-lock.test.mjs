import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

function bodyOf(name) {
  const start = appSource.indexOf('function ' + name);
  assert.ok(start > -1, name + ' not found');
  const end = appSource.indexOf('\n}', start);
  return appSource.slice(start, end);
}

test('the four advice prompts are the ones that get locked', () => {
  // Rule 10.2a covers advice, not information -- "My round" reports the player's
  // own score, so it stays available in a competition.
  const list = appSource.match(/const ADVICE_PROMPTS = \[([^\]]+)\]/);
  assert.ok(list, 'ADVICE_PROMPTS not found');
  assert.match(list[1], /'Club rec'/);
  assert.match(list[1], /'Hazards'/);
  assert.match(list[1], /'Strategy'/);
  assert.match(list[1], /'Lay up\?'/);
  assert.doesNotMatch(list[1], /My round/);
});

test('only the advice buttons carry the lock marker', () => {
  const rowStart = html.indexOf('id="quick-btns-row"');
  const row = html.slice(rowStart, html.indexOf('caddie-comp-notice', rowStart));
  for (const label of ['Club rec', 'Hazards', 'Strategy', 'Lay up?']) {
    const line = row.split('\n').find(l => l.includes(`quickPrompt('${label}')`));
    assert.ok(line, `no quick button for ${label}`);
    assert.match(line, /data-advice/, `${label} must be lockable`);
  }
  const myRound = row.split('\n').find(l => l.includes("quickPrompt('My round')"));
  assert.ok(myRound && !myRound.includes('data-advice'), 'My round is information, not advice');
});

test('a solo round never locks the caddie', () => {
  const body = bodyOf('isCompetitionRound');
  // No round code at all means nobody else is scoring with this phone.
  assert.match(body, /if \(!activeRoundCode\) return false;/);
});

test('a synced round with another player in it counts as a competition', () => {
  const body = bodyOf('isCompetitionRound');
  assert.match(body, /rosterCount >= 2/);
  assert.match(body, /orderCount >= 2/);
  assert.match(body, /partnerCount >= 1/);
});

test('quickPrompt refuses advice even if the button state is stale', () => {
  const body = bodyOf('quickPrompt');
  const guard = body.indexOf('ADVICE_PROMPTS.includes(type) && isCompetitionRound()');
  const send = body.indexOf('sendChat()');
  assert.ok(guard > -1, 'expected a competition guard in quickPrompt');
  assert.ok(guard < send, 'the guard must run before the prompt is sent');
});

test('the model is told advice is off limits, not just the buttons', () => {
  const body = bodyOf('buildSystemPrompt');
  // A typed or spoken "what club?" bypasses the buttons entirely.
  assert.match(body, /isCompetitionRound\(\)/);
  assert.match(body, /ADVICE IS NOT PERMITTED/);
  assert.match(body, /\$\{competitionBlock\}/);
});

test('the lock is refreshed whenever the round state changes', () => {
  // Creating, joining, resuming, leaving and re-rostering a round all funnel
  // through updateSyncIndicator, so the lock cannot drift out of step.
  assert.match(bodyOf('updateSyncIndicator'), /updateCaddieAdviceLock\(\)/);
  assert.match(bodyOf('switchTab'), /updateCaddieAdviceLock\(\)/);
});

test('locked buttons are disabled and visibly greyed out', () => {
  const body = bodyOf('updateCaddieAdviceLock');
  assert.match(body, /btn\.disabled = locked/);
  assert.match(body, /classList\.toggle\('locked', locked\)/);
  assert.match(body, /aria-disabled/);
  assert.match(html, /\.quick-btn\.locked[^{]*\{[^}]*cursor:\s*not-allowed/);
});
