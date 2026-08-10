import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../app.js', import.meta.url), 'utf8');

function functionBody(name, nextName) {
  const start = source.indexOf(`async function ${name}`);
  const end = source.indexOf(`async function ${nextName}`, start + 1);
  assert.notEqual(start, -1, `${name} should exist`);
  assert.notEqual(end, -1, `${nextName} should follow ${name}`);
  return source.slice(start, end);
}

test('signed group scorecards update or create results without deleting them first', () => {
  const body = functionBody('submitGroupToLeaderboard', 'loadStandings');
  assert.match(body, /saveCompetitionResult\(/);
  assert.doesNotMatch(body, /['"]DELETE['"]/);
});

test('scanned scorecards update or create results without deleting them first', () => {
  const body = functionBody('submitScannedScorecard', 'fetchDeployedVersion');
  assert.match(body, /saveCompetitionResult\(/);
  assert.doesNotMatch(body, /['"]DELETE['"]/);
});

test('competition result saving updates existing rows and inserts new rows', () => {
  const start = source.indexOf('async function saveCompetitionResult');
  const end = source.indexOf('// --------------------------------------------------', start);
  const body = source.slice(start, end);
  assert.match(body, /'PATCH'/);
  assert.match(body, /'POST'/);
  assert.doesNotMatch(body, /'DELETE'/);
});

test('the final successful signed card ends the round on this phone', () => {
  const start = source.indexOf('function confirmSignAndSend');
  const end = source.indexOf('// --------------------------------------------------', start);
  const body = source.slice(start, end);
  assert.match(body, /if \(!sent\)/);
  assert.match(body, /if \(isLast\)[\s\S]*clearCompletedRoundSync\(\)/);
});

test('completed round cleanup removes the invite immediately but keeps scores', () => {
  const start = source.indexOf('function clearCompletedRoundSync');
  const end = source.indexOf('// --------------------------------------------------', start);
  const body = source.slice(start, end);
  assert.match(body, /activeRoundCode = ''/);
  assert.match(body, /localStorage\.removeItem\('ec_round_code'\)/);
  assert.match(body, /setVerifyLiveSync\(false\)/);
  assert.doesNotMatch(body, /scores\s*=|ec_scores/);
});

test('the finished round keeps its playing partners until 23:59 Belgian time', () => {
  const start = source.indexOf('function clearCompletedRoundSync');
  const end = source.indexOf('// --------------------------------------------------', start);
  const body = source.slice(start, end);
  // Wiping the names here is what the deferred clear replaced -- the group has to
  // stay readable on the phone for the rest of the day.
  assert.doesNotMatch(body, /roundPartners = \[\]/);
  assert.match(body, /belgianEndOfDay\(\)/);
  assert.match(body, /scheduleDeferredPartnerClear\(clearAt/);
  // A card submitted inside the last minute of the day has no day left to wait.
  assert.match(body, /clearAt <= Date\.now\(\)[\s\S]*clearFinishedRoundPartners/);
});

test('the deferred clear empties the group and its marking choice', () => {
  const start = source.indexOf('function clearFinishedRoundPartners');
  const end = source.indexOf('function clearCompletedRoundSync', start);
  const body = source.slice(start, end);
  assert.match(body, /roundPartners = \[\]/);
  assert.match(body, /myMarkees = \[\]/);
  assert.match(body, /delete manualMarkerAssignments\[key\]/);
  assert.match(body, /saveStorage\(\)/);
});

test('the 23:59 deadline survives the app being closed', () => {
  // Held in localStorage and checked on launch, on returning to the app and on a
  // timer -- a phone that is shut before midnight still starts the next day empty.
  assert.match(source, /localStorage\.setItem\(PARTNER_CLEAR_KEY/);
  const init = source.slice(source.indexOf('function init()'), source.indexOf('function loadStorage'));
  assert.match(init, /runDueDeferredPartnerClear\(\)/);
  assert.match(init, /startPartnerClearWatch\(\)/);
  const visibility = source.slice(source.indexOf("_roundVisibilitySyncInstalled"), source.indexOf('function modalOpen'));
  assert.match(visibility, /runDueDeferredPartnerClear\(\)/);
  assert.match(source, /setInterval\(\(\) => runDueDeferredPartnerClear\(true\), PARTNER_CLEAR_CHECK_MS\)/);
});

test('setting a group up again cancels the finished round deadline', () => {
  // Otherwise a round played later the same day would be emptied at 23:59 by the
  // deadline the earlier round left behind.
  ['savePartners', 'confirmStartRound', 'joinSyncedRound'].forEach(name => {
    const start = source.indexOf('function ' + name);
    assert.notEqual(start, -1, name + ' should exist');
    const body = source.slice(start, source.indexOf('\n}', start));
    assert.match(body, /cancelDeferredPartnerClear\(\)/, name + ' should cancel the deadline');
  });
});

test('23:59 Belgian time is resolved through the Brussels zone, summer and winter', () => {
  const start = source.indexOf('function belgianEndOfDay');
  const end = source.indexOf('function readDeferredPartnerClear');
  const helpers = source.slice(start, end);
  const belgianEndOfDay = new Function(helpers + '; return belgianEndOfDay;')();
  const brussels = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Brussels', dateStyle: 'short', timeStyle: 'short', hour12: false
  });

  // Summer time (UTC+2) and winter time (UTC+1) must both land on 23:59 local.
  assert.equal(brussels.format(new Date(belgianEndOfDay(new Date('2026-07-30T18:00:00Z')))), '30/07/2026, 23:59');
  assert.equal(brussels.format(new Date(belgianEndOfDay(new Date('2026-12-05T18:00:00Z')))), '05/12/2026, 23:59');
  // Late-evening play stays on the day the round was actually finished, even when
  // UTC has already rolled over.
  assert.equal(brussels.format(new Date(belgianEndOfDay(new Date('2026-07-30T22:30:00Z')))), '31/07/2026, 23:59');
});
