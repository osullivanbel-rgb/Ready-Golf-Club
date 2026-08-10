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

test('the final successful signed card clears local partners and round sync', () => {
  const start = source.indexOf('function confirmSignAndSend');
  const end = source.indexOf('// --------------------------------------------------', start);
  const body = source.slice(start, end);
  assert.match(body, /if \(!sent\)/);
  assert.match(body, /if \(isLast\)[\s\S]*clearCompletedRoundSync\(\)/);
});

test('completed round cleanup removes the invite and partners but keeps scores', () => {
  const start = source.indexOf('function clearCompletedRoundSync');
  const end = source.indexOf('// --------------------------------------------------', start);
  const body = source.slice(start, end);
  assert.match(body, /roundPartners = \[\]/);
  assert.match(body, /activeRoundCode = ''/);
  assert.match(body, /localStorage\.removeItem\('ec_round_code'\)/);
  assert.doesNotMatch(body, /scores\s*=|ec_scores/);
});
