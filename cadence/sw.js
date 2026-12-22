/* ======================================================================
   Cadence Offline Service Worker (PWA + Android Web App)
   Caches the full app shell, modules, styles & destination imagery so
   itineraries, hikes, and checklists work offline (Big Sur, flights, MTR).
   ====================================================================== */

const CACHE_NAME = 'cadence-cache-v9';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/app.js',
  './js/data.js',
  './js/engine.js',
  './js/map.js',
  './assets/bigsur.jpg',
  './assets/hongkong.jpg',
  './assets/zurich.jpg',
  './assets/seattle.jpg',
  './assets/tokyo.jpg',
  './assets/lisbon.jpg',
  './assets/alpine-trail.jpg',
  './assets/hotel-stay.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Cache-first for same-origin app shell & destination photos
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((resp) => {
          if (resp && resp.status === 200) {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return resp;
        }).catch(() => caches.match('./index.html'));
      })
    );
    return;
  }

  // Network-first with cache fallback for OSM map tiles & fonts
  event.respondWith(
    fetch(req)
      .then((resp) => {
        if (resp && resp.status === 200 && (url.hostname.includes('tile.openstreetmap.org') || url.hostname.includes('unpkg.com'))) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return resp;
      })
      .catch(() => caches.match(req))
  );
});
