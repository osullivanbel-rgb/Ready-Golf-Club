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
const start = appSource.indexOf('const _BAWETTE_PAR');
const end = appSource.indexOf('const BAWETTE_COURSE');
const closing = appSource.indexOf('\n};', end) + 3;
assert.ok(start > -1 && end > start, 'BAWETTE_COURSE literal not found');
// Re-parsed through JSON so the arrays carry this realm's prototypes and the deep
// comparisons below see them as plain arrays rather than the sandbox's.
const course = JSON.parse(JSON.stringify(
  vm.runInNewContext(appSource.slice(start, closing) + '\nBAWETTE_COURSE')
));

// The 2022 card's OUT / IN / TOT per tee, and the CR / slope from the club's 2020
// WHS course handicap tables. The card itself prints only one figure per tee --
// men's for White and Yellow, ladies' for Blue and Red -- so the tables are what
// fill in the other gender. They list no ladies' figures for White at all.
const CARD = [
  { colour: 'White',  number: '59', out: 2943, in: 2961, total: 5904, men: [72.2, 128], ladies: [null, null] },
  { colour: 'Yellow', number: '55', out: 2720, in: 2810, total: 5530, men: [70.4, 123], ladies: [75.9, 132] },
  { colour: 'Blue',   number: '50', out: 2491, in: 2575, total: 5066, men: [68.0, 115], ladies: [73.1, 126] },
  { colour: 'Red',    number: '46', out: 2278, in: 2370, total: 4648, men: [65.4, 113], ladies: [70.3, 117] },
];

test('every tee adds up to the OUT / IN / TOT the card prints', () => {
  assert.deepEqual(course.tees.map(tee => tee.colour), CARD.map(tee => tee.colour));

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
  // The card splits the index by nine: the outward holes take the even numbers and
  // the inward holes the odd ones, which is the half a transposed pair would break.
  assert.ok(course.tees[0].holes.slice(0, 9).every(hole => hole.si % 2 === 0), 'OUT holds the even indexes');
  assert.ok(course.tees[0].holes.slice(9).every(hole => hole.si % 2 === 1), 'IN holds the odd indexes');
});

test('the course is registered and its hole maps ship with the app', async () => {
  assert.match(appSource, /FALNUEE_COURSE,\n\s*BAWETTE_COURSE,/, 'not in BUILT_IN_COURSES');
  assert.ok(
    appSource.includes(`'${course.id}': 'https://golflabawette.green/parcours/'`),
    'no course conditions link'
  );

  assert.equal(course.holeImages.length, 19);
  assert.equal(course.holeImages[0], null, 'index 0 is unused so holes are 1-based');

  for (const path of course.holeImages.slice(1)) {
    assert.ok(path, 'every hole has a map');
    await access(new URL('../' + path, import.meta.url));
    // Missed here, the photo is only fetched when a phone happens to be online at
    // the hole -- which is exactly when it is least likely to be.
    assert.ok(workerSource.includes(`'/${path}'`), path + ' is not precached');
  }
});

test('a saved copy of the course picks up the hole maps on the next launch', () => {
  // Anyone who has already played Bawette has it in localStorage from before the
  // maps existed, and init() only pre-loads courses it does not already have --
  // so without this re-sync their copy would never show a single map.
  const initSource = appSource.slice(appSource.indexOf('function init()'));
  assert.match(
    initSource,
    /savedBawette\.holeImages = BAWETTE_COURSE\.holeImages/,
    'init() does not re-sync holeImages onto a saved Bawette'
  );
});
