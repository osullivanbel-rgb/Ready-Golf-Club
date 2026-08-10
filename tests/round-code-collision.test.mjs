import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const functionSource = await readFile(new URL('../netlify/functions/round-sync.mts', import.meta.url), 'utf8');

test('round creation rejects an existing invite instead of overwriting it', () => {
  const start = functionSource.indexOf('if (action === "create")');
  const end = functionSource.indexOf('const [existingRound]', start);
  const body = functionSource.slice(start, end);
  assert.match(body, /onConflictDoNothing/);
  assert.match(body, /ROUND_CODE_EXISTS/);
  assert.match(body, /409/);
  assert.doesNotMatch(body, /onConflictDoUpdate/);
});

test('the phone automatically retries a colliding proposed code', () => {
  const start = appSource.indexOf('async function confirmStartRound');
  const end = appSource.indexOf('// --------------------------------------------------', start);
  const body = appSource.slice(start, end);
  assert.match(body, /attempt < 10/);
  assert.match(body, /error\.status !== 409/);
  assert.match(body, /ROUND_CODE_EXISTS/);
  assert.match(body, /code = generateRoundCode\(\)/);
  assert.match(body, /activeRoundCode = code/);
});
