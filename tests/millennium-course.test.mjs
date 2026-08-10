import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const workerSource = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');

// The course is a pure data transcription of the club's printed card, so the only
// way it can be wrong is a mistyped digit. Evaluating the literal on its own -- no
// DOM, no rest of the app -- is enough to check every figure against the totals
// the card prints for itself.
const start = appSource.indexOf('const _MILLENNIUM_PAR');
const end = appSource.indexOf('const MILLENNIUM_COURSE');
const closing = appSource.indexOf('\n};', end) + 3;
assert.ok(start > -1 && end > start, 'MILLENNIUM_COURSE literal not found');
// Re-parsed through JSON so the arrays carry this realm's prototypes and the deep
// comparisons below see them as plain arrays rather than the sandbox's.
const course = JSON.parse(JSON.stringify(
  vm.runInNewContext(appSource.slice(start, closing) + '\nMILLENNIUM_COURSE')
));

// Card totals: OUT / IN / TOT per tee, and the WHS course handicap table's
// ratings. Ladies play Yellow, Blue and Red, so White carries no ladies figures.
const CARD = [
  { colour: 'White',  number: '60', out: 2959, in: 3085, total: 6044, men: [72.2, 119], ladies: [null, null] },
  { colour: 'Yellow', number: '57', out: 2827, in: 2881, total: 5708, men: [70.8, 118], ladies: [76.4, 130] },
  { colour: 'Blue',   number: '51', out: 2531, in: 2643, total: 5174, men: [68.1, 113], ladies: [73.1, 123] },
  { colour: 'Red',    number: '48', out: 2389, in: 2438, total: 4827, men: [66.4, 110], ladies: [71.7, 114] },
];

test('every tee adds up to the OUT / IN / TOT the card prints', () => {
  assert.deepEqual(course.tees.map(tee => tee.displayColour), CARD.map(tee => tee.colour));

  for (const [index, expected] of CARD.entries()) {
    const tee = course.tees[index];
    const sum = holes => holes.reduce((total, hole) => total + hole.m, 0);
    assert.equal(tee.holes.length, 18, expected.colour);
    assert.equal(sum(tee.holes.slice(0, 9)), expected.out, expected.colour + ' OUT');
    assert.equal(sum(tee.holes.slice(9)), expected.in, expected.colour + ' IN');
    assert.equal(sum(tee.holes), expected.total, expected.colour + ' total');
    // The stored total is what the app shows on the tee picker, so it must agree
    // with the holes rather than being carried independently.
    assert.equal(tee.totalMetres, expected.total, expected.colour + ' totalMetres');
    assert.equal(tee.number, expected.number, expected.colour + ' tee number');
    assert.equal(tee.par, 72, expected.colour + ' par');
    assert.equal(tee.holes.reduce((total, hole) => total + hole.par, 0), 72, expected.colour + ' hole pars');
    assert.deepEqual([tee.ratingMen, tee.slopeMen], expected.men, expected.colour + ' men CR/slope');
    assert.deepEqual([tee.ratingLadies, tee.slopeLadies], expected.ladies, expected.colour + ' ladies CR/slope');
  }
});

test('the stroke index is a complete 1-18', () => {
  const indexes = course.tees[0].holes.map(hole => hole.si).sort((a, b) => a - b);
  assert.deepEqual(indexes, Array.from({ length: 18 }, (_, hole) => hole + 1));
  // Every tee plays the same holes, so they must share one index.
  for (const tee of course.tees) {
    assert.deepEqual(tee.holes.map(hole => hole.si), course.tees[0].holes.map(hole => hole.si));
  }
});

test('the course is registered and its hole maps ship with the app', async () => {
  assert.match(appSource, /ROGC_COURSE,\n\s*MILLENNIUM_COURSE,/, 'not in BUILT_IN_COURSES');
  assert.ok(
    appSource.includes(`'${course.id}': 'https://millenniumgolf.be/'`),
    'no course conditions link'
  );

  assert.equal(course.holeImages.length, 19);
  assert.equal(course.holeImages[0], null, 'index 0 is unused so holes are 1-based');
  for (const path of course.holeImages.slice(1)) {
    await access(new URL('../' + path, import.meta.url));
    // Missed here, the photo is only fetched when a phone happens to be online at
    // the hole -- which is exactly when it is least likely to be.
    assert.ok(workerSource.includes(`'/${path}'`), path + ' is not precached');
  }
});
