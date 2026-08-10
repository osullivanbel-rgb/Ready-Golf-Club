import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const functionSource = await readFile(new URL('../netlify/functions/round-sync.mts', import.meta.url), 'utf8');
const pageSource = await readFile(new URL('../index.html', import.meta.url), 'utf8');

// Pulls one top-level function out of app.js by name, braces matched, so the real
// shipped code can be run rather than described.
function extract(name) {
  const start = appSource.indexOf('function ' + name + '(');
  assert.notEqual(start, -1, 'expected app.js to define ' + name);
  let depth = 0;
  for (let i = appSource.indexOf('{', start); i < appSource.length; i++) {
    if (appSource[i] === '{') depth++;
    else if (appSource[i] === '}') {
      depth--;
      if (depth === 0) return appSource.slice(start, i + 1);
    }
  }
  throw new Error('unterminated function ' + name);
}

function sandbox(...names) {
  const context = vm.createContext({});
  vm.runInContext(names.map(extract).join('\n'), context);
  return context;
}

test('names differing only by case or spacing are the same golfer', () => {
  const ctx = sandbox('normalisePlayerName');
  const { normalisePlayerName } = ctx;
  assert.equal(normalisePlayerName('Jim  Smith'), normalisePlayerName('jim smith'));
  assert.equal(normalisePlayerName(' Jim Smith '), normalisePlayerName('Jim Smith'));
  assert.notEqual(normalisePlayerName('Jim Smith'), normalisePlayerName('Jim Smyth'));
});

test('a joining phone is offered the slots the host typed in by hand', () => {
  const ctx = sandbox('rosterRowName', 'claimableRosterSlots');
  const slots = ctx.claimableRosterSlots([
    { player_name: 'Host', device_id: 'dev_host', no_phone: false },
    { player_name: 'Manual Mary', device_id: 'dev_host', no_phone: true },
    { player_name: 'Typed Tom', device_id: 'dev_host', no_phone: false },
    { player_name: 'Already Joined', device_id: 'dev_other', no_phone: false },
  ]);
  // The host themselves and a player with their own phone are not on offer; the
  // Manual card and the extra row the host is keeping by hand are.
  assert.deepEqual(Array.from(slots), ['Manual Mary', 'Typed Tom']);
});

test('no slots are offered when every name already has a phone', () => {
  const ctx = sandbox('rosterRowName', 'claimableRosterSlots');
  assert.deepEqual(Array.from(ctx.claimableRosterSlots([
    { player_name: 'Host', device_id: 'dev_host' },
    { player_name: 'Guest', device_id: 'dev_guest' },
  ])), []);
  assert.deepEqual(Array.from(ctx.claimableRosterSlots(null)), []);
});

test('the round name, not the profile name, is what the round is scored under', () => {
  const ctx = sandbox('myRoundName');
  ctx.activeRoundCode = '482731';
  ctx.roundIdentities = { '482731': 'Typed Tom' };
  ctx.player = { name: 'Thomas' };
  ctx.deviceId = 'dev_tom';
  assert.equal(ctx.myRoundName(), 'Typed Tom');
  // Off the round, or before a slot is taken up, the profile name stands.
  ctx.activeRoundCode = '';
  assert.equal(ctx.myRoundName(), 'Thomas');
  ctx.player = { name: '' };
  assert.equal(ctx.myRoundName(), 'dev_tom');
});

test('every shared name this phone sends is its round name', () => {
  assert.match(appSource, /function myRecorderName\(\)\s*\{\s*return myRoundName\(\);/);
  const push = appSource.slice(appSource.indexOf('async function pushScore'));
  assert.match(push.slice(0, 400), /const recorder = myRoundName\(\);/);
});

test('a phone takes up the card-list row that carries its device id', () => {
  const body = extract('adoptRosterIdentity');
  // Only an unambiguous single row -- a phone keeping hand-typed cards has more.
  assert.match(body, /mine\.length !== 1/);
  assert.match(body, /row\.device_id === deviceId && !row\.no_phone/);
  assert.match(body, /setRoundIdentity\(code, adopted\)/);
  // The slot stops being a partner card once it is this phone's own card.
  assert.match(body, /roundPartners = roundPartners\.filter/);
  assert.match(body, /invalidateScoreVerification\(\)/);
});

test('joining under a claimed name files scores under the card list spelling', () => {
  const body = appSource.slice(
    appSource.indexOf('async function joinSyncedRound'),
    appSource.indexOf('function rosterRowName'));
  assert.match(body, /joinSyncedRound\(code, claimName\)/);
  assert.match(body, /String\(claimName \|\| ''\)\.trim\(\) \|\| player\.name/);
  assert.match(body, /setRoundIdentity\(code, \(result && result\.playerName\) \|\| joinName\)/);
});

test('the join flow asks which player this phone is before joining', () => {
  const body = extract('confirmJoinRound');
  assert.match(body, /claimableRosterSlots\(window\._joinRoundRoster\)/);
  assert.match(body, /renderJoinIdentityStep\(slots\)/);
  assert.match(body, /finishJoinRound\(window\._joinClaimName \|\| ''\)/);
  assert.match(pageSource, /id="join-step-3"/);
  assert.match(pageSource, /id="join-identity-options"/);
});

test('a phone already in the round can link itself to a hand-typed name', () => {
  const body = extract('linkMeToRosterSlot');
  // Queued holes go up under the old name first, so the merge carries them too.
  assert.ok(body.indexOf('flushPendingScoreSync') < body.indexOf("roundSyncRequest('merge'"));
  assert.match(body, /fromName,\s*\n\s*toName,/);
  assert.match(body, /setRoundIdentity\(code, \(result && result\.playerName\) \|\| toName\)/);
  assert.match(body, /dropRoundPartnerNamed\(toName\)/);
  assert.match(body, /runScoreVerification\(\)/);
  assert.match(pageSource, /id="link-identity-modal"/);
  assert.match(pageSource, /id="link-identity-options"/);
  assert.match(pageSource, /id="link-identity-current"/);
  assert.match(pageSource, /openLinkIdentityModal\(\)/);
});

test('a card no other phone holds is never reported as agreeing', () => {
  const report = appSource.slice(
    appSource.indexOf('function buildVerificationReport'),
    appSource.indexOf('function reapplyVerifyAgreements'));
  assert.match(report, /unclaimedByCard\[p\.key\] = isCardUnclaimed\(p, norm\)/);
  assert.match(report, /unclaimedByCard\s*\n?\s*\}/);

  const panel = appSource.slice(
    appSource.indexOf('function renderVerifyPanel'),
    appSource.indexOf('function invalidateScoreVerification'));
  // Zero cross-checked holes must not paint a green tick.
  assert.match(panel, /if \(!crossCheckedCount\) \{/);
  assert.match(panel, /Nothing was cross-checked on/);
  assert.match(panel, /openLinkIdentityModal\(\)/);
  const greenAt = panel.indexOf("'<strong>✅ '");
  assert.ok(greenAt > panel.indexOf('if (!crossCheckedCount) {'));

  const email = appSource.slice(appSource.indexOf('function renderEmailVerifyPanel'));
  assert.match(email.slice(0, 3000), /if \(!report\.crossChecked\) \{/);
});

test('a card with no phone on the other side is spotted from the shared roster', () => {
  const body = extract('isCardUnclaimed');
  assert.match(body, /row\.noPhone \|\| !row\.deviceId \|\| row\.deviceId === deviceId/);
  assert.match(body, /syncedRosterMeta\.some\(row => row\.deviceId && row\.deviceId !== deviceId\)/);
});

test('the server files every row under the card list spelling of the name', () => {
  assert.match(functionSource, /function nameKey\([\s\S]*?replace\(\/\\s\+\/g, " "\)/);
  const upsert = functionSource.slice(
    functionSource.indexOf('async function upsertPlayer'),
    functionSource.indexOf('//  LINKING A PHONE TO A HAND-TYPED PLAYER'));
  assert.match(upsert, /const playerName = await canonicalRosterName\(code, requestedName\)/);
  assert.match(upsert, /return playerName;/);

  const score = functionSource.slice(functionSource.indexOf('} else if (action === "score")'));
  assert.match(score, /const roster = await rosterNames\(code\)/);
  assert.match(score, /canonicalRosterName\(code, requestedPlayer, roster\)/);
  assert.match(score, /canonicalRosterName\(code, requestedRecorder, roster\)/);
});

test('merging two names for one golfer moves the holes in a single transaction', () => {
  const body = functionSource.slice(
    functionSource.indexOf('async function mergePlayerIdentity'),
    functionSource.indexOf('export default async function handler'));
  // The surviving row is the one on the card list; a missing one is an error.
  assert.match(body, /if \(!toRow\) return \{ error:/);
  // Deletes are queued before the moved rows are written, so a row can never
  // collide with the id another row is vacating.
  assert.ok(body.indexOf('db.delete(holeScores)') < body.indexOf('db.insert(holeScores)'));
  assert.match(body, /db\.delete\(roundPlayers\)\.where\(eq\(roundPlayers\.id, fromRow\.id\)\)/);
  assert.match(body, /noPhone: false/);
  // batch() is the transaction the Netlify DB driver supports.
  assert.match(body, /await \(db as any\)\.batch\(statements\)/);
  assert.doesNotMatch(body, /db\.transaction\(/);
  assert.match(body, /return \{ merged: true, playerName: canonical \}/);
});

test('the merge action is reachable and answers with the surviving name', () => {
  const handler = functionSource.slice(functionSource.indexOf('export default async function handler'));
  assert.match(handler, /else if \(action === "merge"\)/);
  assert.match(handler, /const savedName = await upsertPlayer\(code, body\.player \|\| \{\}\)/);
  assert.match(handler, /playerName: savedName/);
});

test('the round name is dropped when the round ends or is left', () => {
  const stop = extract('stopSync');
  assert.match(stop, /clearRoundIdentity\(stoppedCode\)/);
  const done = extract('clearCompletedRoundSync');
  assert.match(done, /clearRoundIdentity\(completedRoundCode\)/);
});
