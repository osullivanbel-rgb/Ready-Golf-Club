import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');

function bodyOf(name) {
  const start = appSource.indexOf('function ' + name);
  assert.ok(start > -1, name + ' not found');
  const end = appSource.indexOf('\n}', start);
  return appSource.slice(start, end);
}

test('the course list is drawn before the results request resolves', () => {
  const body = bodyOf('renderCourseSelector');
  const immediate = body.indexOf('renderCourseList();');
  const deferred = body.indexOf('getCoursesWithResultsToday()');
  // Rendering only inside .then() left the first screen empty for as long as the
  // untimed Supabase request stayed pending -- tens of seconds on a weak signal.
  assert.ok(immediate > -1, 'expected an unconditional renderCourseList() call');
  assert.ok(immediate < deferred, 'the list must render before the network call is issued');
});

test('the results request still refreshes the list once it arrives', () => {
  const body = bodyOf('renderCourseSelector');
  assert.match(body, /getCoursesWithResultsToday\(\)\.then\(\s*\w+\s*=>\s*renderCourseList\(\w+\)\s*\)/);
});

test('rendering the list without results is safe', () => {
  const body = bodyOf('renderCourseList');
  // renderCourseList() is called with no argument, so it must tolerate that
  // rather than assuming a Set was passed.
  assert.match(body, /instanceof Set\s*\?\s*\w+\s*:\s*new Set\(\)/);
});

test("Empereur's hole photos are referenced as files, not embedded in the bundle", () => {
  // 18 base64 JPEGs inlined here made up 80% of app.js and had to be downloaded
  // and parsed before the app could start.
  assert.doesNotMatch(appSource, /data:image\/jpeg;base64/);
  for (let hole = 1; hole <= 18; hole++) {
    assert.ok(
      appSource.includes(`holes/empereur/hole-${hole}.jpg`),
      `expected a file reference for Empereur hole ${hole}`
    );
  }
});

test('saved courses are migrated off the embedded photos on launch', () => {
  const body = bodyOf('init');
  // Empereur was the only course missing from this sync, which left the old
  // base64 sitting in localStorage on phones that already had it.
  assert.match(body, /savedEmperor/);
  assert.match(body, /savedEmperor\.holeImages = EMPEROR_COURSE\.holeImages/);
  assert.match(body, /if \(added\) saveStorage\(\)/);
});
