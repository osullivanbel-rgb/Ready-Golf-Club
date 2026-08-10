import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');

function functionSource(name) {
  const start = appSource.indexOf('function ' + name + '(');
  assert.ok(start > -1, name + ' not found');
  let depth = 0;
  let i = appSource.indexOf('{', start);
  for (; i < appSource.length; i++) {
    if (appSource[i] === '{') depth++;
    else if (appSource[i] === '}' && --depth === 0) break;
  }
  return appSource.slice(start, i + 1);
}

// The emailed card is built as a template string, so it is rendered here with
// stub globals rather than pattern-matched -- a missing cell in one of the OUT /
// IN / TOTAL rows shifts every figure a column to the left in the email, which
// no source-level assertion would catch.
function renderCard(courseHcp) {
  const holes = Array.from({ length: 18 }, (unused, i) => ({
    h: i + 1,
    par: [4, 3, 5, 4, 4, 3, 5, 4, 4][i % 9],
    si: i + 1,
  }));
  const played = holes.map((hole, i) => hole.par + (i % 3) - 1);
  const body = [
    'const activeCourse = { holes, par: 72, slope: 113, rating: 72, tee: "White" };',
    'const scores = {};',
    'const currentRoundDate = "2026-08-10";',
    'function teeFullLabel(tee) { return tee || ""; }',
    functionSource('teeColourHex'),
    functionSource('strokesReceivedOnHole'),
    functionSource('calcStablefordPoints'),
    functionSource('buildScorecardHtml'),
    'return buildScorecardHtml("Test Player", "k", hcp, holes, 72, "White", played);',
  ].join('\n');
  const html = new Function('holes', 'played', 'hcp', body)(holes, played, courseHcp);
  return html.match(/<tr[\s\S]*?<\/tr>/g).map(row => {
    const cells = row.match(/<t[hd][\s>]/g) || [];
    const spanned = [...row.matchAll(/colspan="(\d+)"/g)]
      .reduce((total, m) => total + Number(m[1]) - 1, 0);
    return {
      columns: cells.length + spanned,
      values: row.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' '),
    };
  });
}

test('the emailed card carries a STR column between SI and Gross', () => {
  const header = renderCard(18)[0].values;
  assert.deepEqual(header.slice(-5), ['SI', 'STR', 'Gross', 'Net', 'Pts']);
});

test('every row of the emailed card spans the same seven columns', () => {
  for (const row of renderCard(18)) {
    assert.equal(row.columns, 7, 'row spans ' + row.columns + ' columns: ' + row.values.join(' '));
  }
});

test('shots received are shown per hole and totalled for each nine', () => {
  const rows = renderCard(25);
  // Course handicap 25 over 18 holes: two shots on stroke indexes 1-7, one on
  // the rest.
  assert.equal(rows[1].values[3], '2', 'stroke index 1 should receive two shots');
  assert.equal(rows[9].values[3], '1', 'stroke index 9 should receive one shot');
  const out = rows.find(row => row.values[0] === 'OUT');
  const total = rows.find(row => row.values[0] === 'TOTAL');
  assert.equal(out.values[3], '16');
  assert.equal(total.values[3], '25', 'the STR total must equal the course handicap');
});

test('a card without a handicap leaves the STR column blank rather than showing zeros', () => {
  const rows = renderCard(null);
  assert.equal(rows[1].values[3], '--');
  assert.equal(rows.find(row => row.values[0] === 'TOTAL').values[3], '--');
});

test('the home page build label falls back instead of rendering empty', () => {
  // An offline launch never resolves /api/version, and the label used to be set
  // to '' -- so the bottom of the home page showed no build number at all.
  const body = functionSource('renderAppVersionLabel');
  assert.match(body, /knownDeployVersion \|\| storedAppVersion\(\)/);
  assert.doesNotMatch(body, /:\s*''/);
});

test('the deploy id is stored as soon as it is fetched', () => {
  // Storing it only after the service worker registered meant a phone whose
  // registration failed had nothing to fall back to on the next launch.
  const body = functionSource('initServiceWorkerUpdates');
  const fetched = body.indexOf('await fetchDeployedVersion()');
  const stored = body.indexOf('rememberAppVersion(deployed)');
  const registered = body.indexOf('navigator.serviceWorker.register');
  assert.ok(fetched > -1 && stored > fetched, 'expected the fetched version to be stored');
  assert.ok(stored < registered, 'the version must be stored before worker registration');
});

test('the build label is drawn before the rest of the boot sequence can fail', () => {
  const body = functionSource('init');
  const painted = body.indexOf('renderAppVersionLabel()');
  const courseList = body.indexOf('renderCourseSelector()');
  assert.ok(painted > -1, 'init must paint the build label');
  assert.ok(painted < courseList, 'the label should be painted before the course list work');
});
