// The version is read from this worker's own script URL: the page registers it
// as `service-worker.js?v=<deploy id>`, so every Netlify deploy hands the
// browser a new script URL. That is what makes it install a fresh worker and
// build a fresh cache -- there is no version constant left to bump by hand.
const SW_VERSION = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE_PREFIX = 'caddie-';
const CACHE_NAME = CACHE_PREFIX + SW_VERSION;

// Hole photography lives in its own cache that is deliberately NOT keyed by deploy
// id. Tying it to the version meant every deploy built an empty cache, re-fetched
// all ~18 MB of photos, and deleted the old copy -- so a day with eight deploys was
// eight full re-downloads on the phone, competing with the app's own startup. The
// filenames are immutable by convention (see MEDIA_ASSETS), so a new release has no
// reason to re-fetch them: this cache is only ever added to.
const MEDIA_CACHE = CACHE_PREFIX + 'media';

// Markup and code. Revalidated against the network on every request while
// online, so a stale copy can never outlive a deploy; the cached copy exists
// purely as the offline fallback.
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/app.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

// Hole photography is immutable per filename *by convention*: a replaced map is
// published under a new name (`hole-3-v2.jpg`) rather than overwritten, because
// these are served `immutable` and read cache-first, so reusing a name would
// leave phones showing the old picture. That convention is what makes cache-first
// safe here.
// Precached best-effort: one missing image must not abort the whole install,
// because a failed install means the worker can never update.
const MEDIA_ASSETS = [
  '/holes/rigenee/hole-1.jpg',
  '/holes/rigenee/hole-2.jpg',
  '/holes/rigenee/hole-3.jpg',
  '/holes/rigenee/hole-4.jpg',
  '/holes/rigenee/hole-5.jpg',
  '/holes/rigenee/hole-6.jpg',
  '/holes/rigenee/hole-7.jpg',
  '/holes/rigenee/hole-8.jpg',
  '/holes/rigenee/hole-9.jpg',
  '/holes/rigenee/hole-10.jpg',
  '/holes/rigenee/hole-11.jpg',
  '/holes/rigenee/hole-12.jpg',
  '/holes/rigenee/hole-13.jpg',
  '/holes/rigenee/hole-14.jpg',
  '/holes/rigenee/hole-15.jpg',
  '/holes/rigenee/hole-16.jpg',
  '/holes/rigenee/hole-17.jpg',
  '/holes/rigenee/hole-18.jpg',
  '/holes/bercuit/hole-1.jpg',
  '/holes/bercuit/hole-2.jpg',
  '/holes/bercuit/hole-3.jpg',
  '/holes/bercuit/hole-4.jpg',
  '/holes/bercuit/hole-5.jpg',
  '/holes/bercuit/hole-6.jpg',
  '/holes/bercuit/hole-7.jpg',
  '/holes/bercuit/hole-8.jpg',
  '/holes/bercuit/hole-9.jpg',
  '/holes/bercuit/hole-10.jpg',
  '/holes/bercuit/hole-11.jpg',
  '/holes/bercuit/hole-12.jpg',
  '/holes/bercuit/hole-13.jpg',
  '/holes/bercuit/hole-14.jpg',
  '/holes/bercuit/hole-15.jpg',
  '/holes/bercuit/hole-16.jpg',
  '/holes/bercuit/hole-17.jpg',
  '/holes/bercuit/hole-18.jpg',
  '/holes/limburg/hole-1.jpg',
  '/holes/limburg/hole-2.jpg',
  '/holes/limburg/hole-3.jpg',
  '/holes/limburg/hole-4.jpg',
  '/holes/limburg/hole-5.jpg',
  '/holes/limburg/hole-6.jpg',
  '/holes/limburg/hole-7.jpg',
  '/holes/limburg/hole-8.jpg',
  '/holes/limburg/hole-9.jpg',
  '/holes/limburg/hole-10.jpg',
  '/holes/limburg/hole-11.jpg',
  '/holes/limburg/hole-12.jpg',
  '/holes/limburg/hole-13.jpg',
  '/holes/limburg/hole-14.jpg',
  '/holes/limburg/hole-15.jpg',
  '/holes/limburg/hole-16.jpg',
  '/holes/limburg/hole-17.jpg',
  '/holes/limburg/hole-18.jpg',
  '/holes/spiegelven/hole-1.jpg',
  '/holes/spiegelven/hole-2.jpg',
  '/holes/spiegelven/hole-3.jpg',
  '/holes/spiegelven/hole-4.jpg',
  '/holes/spiegelven/hole-5.jpg',
  '/holes/spiegelven/hole-6.jpg',
  '/holes/spiegelven/hole-7.jpg',
  '/holes/spiegelven/hole-8.jpg',
  '/holes/spiegelven/hole-9.jpg',
  '/holes/spiegelven/hole-10.jpg',
  '/holes/spiegelven/hole-11.jpg',
  '/holes/spiegelven/hole-12.jpg',
  '/holes/spiegelven/hole-13.jpg',
  '/holes/spiegelven/hole-14.jpg',
  '/holes/spiegelven/hole-15.jpg',
  '/holes/spiegelven/hole-16.jpg',
  '/holes/spiegelven/hole-17.jpg',
  '/holes/spiegelven/hole-18.jpg',
  '/holes/steenhoven/hole-1.jpg',
  '/holes/steenhoven/hole-2.jpg',
  '/holes/steenhoven/hole-3.jpg',
  '/holes/steenhoven/hole-4.jpg',
  '/holes/steenhoven/hole-5.jpg',
  '/holes/steenhoven/hole-6.jpg',
  '/holes/steenhoven/hole-7.jpg',
  '/holes/steenhoven/hole-8.jpg',
  '/holes/steenhoven/hole-9.jpg',
  '/holes/steenhoven/hole-10.jpg',
  '/holes/steenhoven/hole-11.jpg',
  '/holes/steenhoven/hole-12.jpg',
  '/holes/steenhoven/hole-13.jpg',
  '/holes/steenhoven/hole-14.jpg',
  '/holes/steenhoven/hole-15.jpg',
  '/holes/steenhoven/hole-16.jpg',
  '/holes/steenhoven/hole-17.jpg',
  '/holes/steenhoven/hole-18.jpg',
  '/holes/falnuee/hole-1.jpg',
  '/holes/falnuee/hole-2.jpg',
  '/holes/falnuee/hole-3.jpg',
  '/holes/falnuee/hole-4.jpg',
  '/holes/falnuee/hole-5.jpg',
  '/holes/falnuee/hole-6.jpg',
  '/holes/falnuee/hole-7.jpg',
  '/holes/falnuee/hole-8.jpg',
  '/holes/falnuee/hole-9.jpg',
  '/holes/falnuee/hole-10.jpg',
  '/holes/falnuee/hole-11.jpg',
  '/holes/falnuee/hole-12.jpg',
  '/holes/falnuee/hole-13.jpg',
  '/holes/falnuee/hole-14.jpg',
  '/holes/falnuee/hole-15.jpg',
  '/holes/falnuee/hole-16.jpg',
  '/holes/falnuee/hole-17.jpg',
  '/holes/falnuee/hole-18.jpg',
  '/holes/marache/hole-1.jpg',
  '/holes/marache/hole-2.jpg',
  '/holes/marache/hole-3.jpg',
  '/holes/marache/hole-4.jpg',
  '/holes/marache/hole-5.jpg',
  '/holes/marache/hole-6.jpg',
  '/holes/marache/hole-7.jpg',
  '/holes/marache/hole-8.jpg',
  '/holes/marache/hole-9.jpg',
  '/holes/marache/hole-10.jpg',
  '/holes/marache/hole-11.jpg',
  '/holes/marache/hole-12.jpg',
  '/holes/marache/hole-13.jpg',
  '/holes/marache/hole-14.jpg',
  '/holes/marache/hole-15.jpg',
  '/holes/marache/hole-16.jpg',
  '/holes/marache/hole-17.jpg',
  '/holes/marache/hole-18.jpg',
  '/holes/lion/hole-1.jpg',
  '/holes/lion/hole-2.jpg',
  '/holes/lion/hole-3.jpg',
  '/holes/lion/hole-4.jpg',
  '/holes/lion/hole-5.jpg',
  '/holes/lion/hole-6.jpg',
  '/holes/lion/hole-7.jpg',
  '/holes/lion/hole-8.jpg',
  '/holes/lion/hole-9.jpg',
  '/holes/lion/hole-10.jpg',
  '/holes/lion/hole-11.jpg',
  '/holes/lion/hole-12.jpg',
  '/holes/lion/hole-13.jpg',
  '/holes/lion/hole-14.jpg',
  '/holes/lion/hole-15.jpg',
  '/holes/lion/hole-16.jpg',
  '/holes/lion/hole-17.jpg',
  '/holes/lion/hole-18.jpg',
  '/holes/ostend/hole-1.jpg',
  '/holes/ostend/hole-2.jpg',
  '/holes/ostend/hole-3.jpg',
  '/holes/ostend/hole-4.jpg',
  '/holes/ostend/hole-5.jpg',
  '/holes/ostend/hole-6.jpg',
  '/holes/ostend/hole-7.jpg',
  '/holes/ostend/hole-8.jpg',
  '/holes/ostend/hole-9.jpg',
  '/holes/ostend/hole-10.jpg',
  '/holes/ostend/hole-11.jpg',
  '/holes/ostend/hole-12.jpg',
  '/holes/ostend/hole-13.jpg',
  '/holes/ostend/hole-14.jpg',
  '/holes/ostend/hole-15.jpg',
  '/holes/ostend/hole-16.jpg',
  '/holes/ostend/hole-17.jpg',
  '/holes/ostend/hole-18.jpg',
  '/holes/millennium/hole-1.jpg',
  '/holes/millennium/hole-2.jpg',
  '/holes/millennium/hole-3.jpg',
  '/holes/millennium/hole-4.jpg',
  '/holes/millennium/hole-5.jpg',
  '/holes/millennium/hole-6.jpg',
  '/holes/millennium/hole-7.jpg',
  '/holes/millennium/hole-8.jpg',
  '/holes/millennium/hole-9.jpg',
  '/holes/millennium/hole-10.jpg',
  '/holes/millennium/hole-11.jpg',
  '/holes/millennium/hole-12.jpg',
  '/holes/millennium/hole-13.jpg',
  '/holes/millennium/hole-14.jpg',
  '/holes/millennium/hole-15.jpg',
  '/holes/millennium/hole-16.jpg',
  '/holes/millennium/hole-17.jpg',
  '/holes/millennium/hole-18.jpg',
  '/holes/national/hole-1.jpg',
  '/holes/national/hole-2.jpg',
  '/holes/national/hole-3.jpg',
  '/holes/national/hole-4.jpg',
  '/holes/national/hole-5.jpg',
  '/holes/national/hole-6.jpg',
  '/holes/national/hole-7.jpg',
  '/holes/national/hole-8.jpg',
  '/holes/national/hole-9.jpg',
  '/holes/national/hole-10.jpg',
  '/holes/national/hole-11.jpg',
  '/holes/national/hole-12.jpg',
  '/holes/national/hole-13.jpg',
  '/holes/national/hole-14.jpg',
  '/holes/national/hole-15.jpg',
  '/holes/national/hole-16.jpg',
  '/holes/national/hole-17.jpg',
  '/holes/national/hole-18.jpg',
  '/holes/pierpont/hole-1-v2.jpg',
  '/holes/pierpont/hole-2-v2.jpg',
  '/holes/pierpont/hole-3-v2.jpg',
  '/holes/pierpont/hole-4-v2.jpg',
  '/holes/pierpont/hole-5-v2.jpg',
  '/holes/pierpont/hole-6-v2.jpg',
  '/holes/pierpont/hole-7-v2.jpg',
  '/holes/pierpont/hole-8-v2.jpg',
  '/holes/pierpont/hole-9-v2.jpg',
  '/holes/pierpont/hole-10-v2.jpg',
  '/holes/pierpont/hole-11-v2.jpg',
  '/holes/pierpont/hole-12-v2.jpg',
  '/holes/pierpont/hole-13-v2.jpg',
  '/holes/pierpont/hole-14-v2.jpg',
  '/holes/pierpont/hole-15-v2.jpg',
  '/holes/pierpont/hole-16-v2.jpg',
  '/holes/pierpont/hole-17-v2.jpg',
  '/holes/pierpont/hole-18-v2.jpg',
  '/holes/lln/hole-1.jpg',
  '/holes/lln/hole-2.jpg',
  '/holes/lln/hole-3.jpg',
  '/holes/lln/hole-4.jpg',
  '/holes/lln/hole-5.jpg',
  '/holes/lln/hole-6.jpg',
  '/holes/lln/hole-7.jpg',
  '/holes/lln/hole-8.jpg',
  '/holes/lln/hole-9.jpg',
  '/holes/lln/hole-10.jpg',
  '/holes/lln/hole-11.jpg',
  '/holes/lln/hole-12.jpg',
  '/holes/lln/hole-13.jpg',
  '/holes/lln/hole-14.jpg',
  '/holes/lln/hole-15.jpg',
  '/holes/lln/hole-16.jpg',
  '/holes/lln/hole-17.jpg',
  '/holes/lln/hole-18.jpg',
  '/holes/zoute/hole-1-v2.jpg',
  '/holes/zoute/hole-2-v2.jpg',
  '/holes/zoute/hole-3-v2.jpg',
  '/holes/zoute/hole-4-v2.jpg',
  '/holes/zoute/hole-5-v2.jpg',
  '/holes/zoute/hole-6-v2.jpg',
  '/holes/zoute/hole-7-v2.jpg',
  '/holes/zoute/hole-8-v2.jpg',
  '/holes/zoute/hole-9-v2.jpg',
  '/holes/zoute/hole-10-v2.jpg',
  '/holes/zoute/hole-11-v2.jpg',
  '/holes/zoute/hole-12-v2.jpg',
  '/holes/zoute/hole-13-v2.jpg',
  '/holes/zoute/hole-14-v2.jpg',
  '/holes/zoute/hole-15-v2.jpg',
  '/holes/zoute/hole-16-v2.jpg',
  '/holes/zoute/hole-17-v2.jpg',
  '/holes/zoute/hole-18-v2.jpg',
  // Empereur's photos were inlined into app.js as base64 until they were moved
  // out here; they are listed like every other course so the round stays playable
  // offline now that they are fetched over the network rather than parsed from code.
  '/holes/empereur/hole-1.jpg',
  '/holes/empereur/hole-2.jpg',
  '/holes/empereur/hole-3.jpg',
  '/holes/empereur/hole-4.jpg',
  '/holes/empereur/hole-5.jpg',
  '/holes/empereur/hole-6.jpg',
  '/holes/empereur/hole-7.jpg',
  '/holes/empereur/hole-8.jpg',
  '/holes/empereur/hole-9.jpg',
  '/holes/empereur/hole-10.jpg',
  '/holes/empereur/hole-11.jpg',
  '/holes/empereur/hole-12.jpg',
  '/holes/empereur/hole-13.jpg',
  '/holes/empereur/hole-14.jpg',
  '/holes/empereur/hole-15.jpg',
  '/holes/empereur/hole-16.jpg',
  '/holes/empereur/hole-17.jpg',
  '/holes/empereur/hole-18.jpg',
  '/holes/bawette/hole-1.jpg',
  '/holes/bawette/hole-2.jpg',
  '/holes/bawette/hole-3.jpg',
  '/holes/bawette/hole-4.jpg',
  '/holes/bawette/hole-5.jpg',
  '/holes/bawette/hole-6.jpg',
  '/holes/bawette/hole-7.jpg',
  '/holes/bawette/hole-8.jpg',
  '/holes/bawette/hole-9.jpg',
  '/holes/bawette/hole-10.jpg',
  '/holes/bawette/hole-11.jpg',
  '/holes/bawette/hole-12.jpg',
  '/holes/bawette/hole-13.jpg',
  '/holes/bawette/hole-14.jpg',
  '/holes/bawette/hole-15.jpg',
  '/holes/bawette/hole-16.jpg',
  '/holes/bawette/hole-17.jpg',
  '/holes/bawette/hole-18.jpg'
];

// Course wifi is unreliable, so network-first never waits forever before
// falling back to the cached copy.
const NETWORK_TIMEOUT_MS = 5000;

// How many photos to precache at once. The media set is ~19 MB across 252 files;
// requesting them all at once (Promise.all over the whole list) saturates a phone's
// connection and starves the page's own first load of bandwidth, which is what made
// a cold launch crawl. A small window keeps the precache a trickle in the
// background instead of a flood competing with the app shell.
const PRECACHE_CONCURRENCY = 4;

// Fill the cache from `urls` a few at a time, skipping anything already held so a
// new deploy only fetches genuinely new photos. Individually best-effort: a 404 on
// one photo must not fail the install, because a failed install means the worker
// can never update.
async function precacheThrottled(cache, urls) {
  let next = 0;
  const workers = Array.from({ length: Math.min(PRECACHE_CONCURRENCY, urls.length) }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      if (await cache.match(url)) continue;
      await cache.add(url).catch(() => {});
    }
  });
  await Promise.all(workers);
}

// Paths whose freshness decides whether the user is running the current release.
const CORE_PATHS = new Set(['/', '/index.html', '/app.js', '/manifest.json']);

// Install — precache the shell. Deliberately no skipWaiting(): the new worker
// waits until the user accepts the update, so assets can't be swapped out from
// under a round that is already in progress.
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    await precacheThrottled(await caches.open(MEDIA_CACHE), MEDIA_ASSETS);
  })());
});

// Activate — drop every cache from a previous version and take over the page. The
// media cache is exempt: it is version-independent and expensive to rebuild.
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME && k !== MEDIA_CACHE)
        .map(k => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

// Messages from the page: apply the pending update, or report which version
// this worker is.
self.addEventListener('message', e => {
  const type = e.data && e.data.type;
  if (type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (type === 'GET_VERSION' && e.source) {
    e.source.postMessage({ type: 'VERSION', version: SW_VERSION });
  }
});

function fetchWithTimeout(request) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), NETWORK_TIMEOUT_MS);
  return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

// Fresh when we can reach the network, cached when we can't.
async function networkFirst(request, cacheKey) {
  const key = cacheKey || request;
  const cache = await caches.open(CACHE_NAME);
  try {
    const res = await fetchWithTimeout(request);
    if (res && res.status === 200) cache.put(key, res.clone());
    return res;
  } catch (err) {
    const cached = await cache.match(key);
    if (cached) return cached;
    throw err;
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName || CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  const res = await fetch(request);
  if (res && res.status === 200) cache.put(request, res.clone());
  return res;
}

// Fetch — cache same-origin GET assets only; never cache API or mutations
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  if (e.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return;
  }

  // Page loads: always try the network so a reload picks up a new release,
  // falling back to the cached shell when offline.
  if (e.request.mode === 'navigate') {
    // Cached under '/index.html' because a navigate-mode Request cannot be
    // used as a Cache key.
    e.respondWith(networkFirst(e.request, '/index.html'));
    return;
  }

  if (CORE_PATHS.has(url.pathname)) {
    e.respondWith(networkFirst(e.request));
    return;
  }

  // Photos read from (and populate) the deploy-independent cache, so opening a
  // hole never re-fetches a picture this phone already has.
  if (url.pathname.startsWith('/holes/')) {
    e.respondWith(cacheFirst(e.request, MEDIA_CACHE));
    return;
  }

  e.respondWith(cacheFirst(e.request));
});
