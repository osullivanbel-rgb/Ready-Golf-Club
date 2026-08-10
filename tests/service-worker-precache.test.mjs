import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const workerSource = await readFile(new URL('../service-worker.js', import.meta.url), 'utf8');

// A mock Cache API, so the worker's real install/activate handlers can be driven
// across two deploys and observed. Keyed by cache name, exactly as the browser is.
function makeEnvironment() {
  const store = new Map();
  const fetchLog = [];
  let inFlight = 0;
  let peakInFlight = 0;

  async function record(request) {
    const url = typeof request === 'string' ? request : request.url;
    fetchLog.push(url);
    inFlight++;
    peakInFlight = Math.max(peakInFlight, inFlight);
    await new Promise(resolve => setTimeout(resolve, 1));
    inFlight--;
    return { status: 200, clone: () => ({ status: 200 }) };
  }

  function open(name) {
    if (!store.has(name)) store.set(name, new Map());
    const entries = store.get(name);
    const keyOf = request => (typeof request === 'string' ? request : request.url);
    return {
      async match(request) { return entries.get(keyOf(request)); },
      async put(request, response) { entries.set(keyOf(request), response); },
      async add(request) { entries.set(keyOf(request), await record(request)); },
      async addAll(list) { for (const request of list) await this.add(request); },
    };
  }

  const handlers = {};
  const self = {
    location: { href: '' },
    addEventListener: (type, fn) => { (handlers[type] ||= []).push(fn); },
    clients: { claim: async () => {} },
    skipWaiting: () => {},
  };

  return {
    store, handlers, self,
    caches: {
      async open(name) { return open(name); },
      async keys() { return [...store.keys()]; },
      async delete(name) { return store.delete(name); },
    },
    mediaFetches: () => fetchLog.filter(url => url.startsWith('/holes/')).length,
    coreFetches: () => fetchLog.filter(url => !url.startsWith('/holes/')).length,
    peakInFlight: () => peakInFlight,
    reset() { fetchLog.length = 0; peakInFlight = 0; },
  };
}

// Evaluate the worker as though the browser had just registered it for `version`,
// then run its install and activate handlers to completion.
async function deploy(environment, version) {
  environment.self.location.href = `https://example.test/service-worker.js?v=${version}`;
  for (const type of Object.keys(environment.handlers)) delete environment.handlers[type];

  vm.runInContext(workerSource, vm.createContext({
    self: environment.self,
    caches: environment.caches,
    fetch: request => { throw new Error('unexpected direct fetch: ' + request); },
    URL, setTimeout, clearTimeout, AbortController, console,
  }));

  for (const type of ['install', 'activate']) {
    const pending = [];
    for (const fn of environment.handlers[type] || []) fn({ waitUntil: p => pending.push(p) });
    await Promise.all(pending);
  }
}

// Counts the precache entries only -- `.jpg` keeps the fetch handler's
// `startsWith('/holes/')` route check out of the total.
const PHOTO_COUNT = (workerSource.match(/'\/holes\/[^']*\.jpg'/g) || []).length;

test('a cold install precaches every photo without flooding the connection', async () => {
  const environment = makeEnvironment();
  await deploy(environment, 'deploy-1');

  assert.equal(environment.mediaFetches(), PHOTO_COUNT);
  // The whole point of the throttle: an unbounded Promise.all put all ~250
  // requests in flight at once and starved the app's own startup of bandwidth.
  assert.ok(environment.peakInFlight() <= 4, `peak was ${environment.peakInFlight()}`);
  assert.equal(environment.store.get('caddie-media').size, PHOTO_COUNT);
});

test('a new deploy refreshes the code but keeps the photos already on the phone', async () => {
  const environment = makeEnvironment();
  await deploy(environment, 'deploy-1');
  environment.reset();
  await deploy(environment, 'deploy-2');

  // Was a full re-download of the entire photo set on every single deploy.
  assert.equal(environment.mediaFetches(), 0);
  assert.equal(environment.coreFetches(), 6);
  assert.equal(environment.store.get('caddie-media').size, PHOTO_COUNT);
  assert.ok(environment.store.has('caddie-deploy-2'));
  assert.ok(!environment.store.has('caddie-deploy-1'), 'stale versioned cache should be dropped');
});
