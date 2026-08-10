import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');

function ruleFor(selector) {
  const start = html.indexOf('\n  ' + selector + ' {');
  assert.ok(start > -1, 'no CSS rule found for ' + selector);
  const open = html.indexOf('{', start);
  return html.slice(open + 1, html.indexOf('}', open));
}

test('the header title gives way instead of pushing the buttons off-screen', () => {
  // flex:1 alone leaves min-width:auto, so the title block never shrinks below
  // the full course name -- "Millennium Golf -- Championship Course" shoved the
  // marking-setup and scorecard buttons past the right edge of the phone.
  assert.match(ruleFor('.app-header-title'), /min-width:\s*0/);
});

test('a long course name wraps and clips rather than overflowing', () => {
  const rule = ruleFor('.app-header-course');
  assert.match(rule, /-webkit-line-clamp:\s*2/);
  assert.match(rule, /overflow:\s*hidden/);
  assert.doesNotMatch(rule, /white-space:\s*nowrap/);
});

test('the header controls keep their full size', () => {
  assert.match(ruleFor('.app-header > .back-btn, .app-header > .icon-btn'), /flex-shrink:\s*0/);
});
