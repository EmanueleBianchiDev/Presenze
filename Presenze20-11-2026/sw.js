/**
 * Service Worker per Registro Presenze Oratorio (PWA)
 * Consente l'installazione su Smartphone e Tablet e garantisce l'uso offline.
 */
const CACHE_NAME = 'oratorio-presenze-v13';
const ASSETS_TO_CACHE = [
  './',
  './login.html',
  './index.html',
  './appello-parrocchia.html',
  './catechista.html',
  './squadre.html',
  './manifest.json',
  './icons/icon.svg',
  './css/style.css',
  './js/version.js',
  './js/auth.js',
  './js/data.js',
  './js/app.js',
  './js/parrocchia.js',
  './js/appello-parrocchia.js',
  './js/catechista.js',
  './js/squadre.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.all(
        ASSETS_TO_CACHE.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch((err) => {
            console.warn('Cache pre-fetch warning:', url, err);
          })
        )
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) {
    return;
  }
  const isSameOrigin = new URL(e.request.url).origin === self.location.origin;
  const fetchReq = isSameOrigin ? new Request(e.request, { cache: 'no-cache' }) : e.request;

  // Network first (senza cache HTTP obsoleta) con fallback a cache offline
  e.respondWith(
    fetch(fetchReq)
      .then((res) => {
        if (res && res.ok && isSameOrigin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, copy);
          });
        }
        return res;
      })
      .catch(() => {
        return caches.match(e.request);
      })
  );
});
