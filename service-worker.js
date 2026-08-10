const CACHE_NAME = 'caddie-v37';
const APP_SHELL = [
  '/',
  '/index.html',
  '/app.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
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
  '/holes/ostend/hole-18.jpg'
];

// Install — cache app shell immediately
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

// Activate — clean up old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

// Fetch — cache same-origin GET assets only; never cache API or mutations
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  if (e.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) {
    return;
  }

  // Cache-first for app shell assets
  e.respondWith(
    caches.match(e.request).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(res => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
        }
        return res;
      });
    })
  );
});
