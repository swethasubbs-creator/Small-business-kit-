/* Offline support: keep a copy of the home page so it opens without a connection.
 * Each tool has its own offline copy. Bump VERSION whenever a file below changes.
 * Part of Small Business Kit. MIT License. */
const VERSION = 'small-business-kit-v1.0.3';
const FILES = [
  './',
  './index.html',
  './assets/kit.css',
  './assets/app.css',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/tools/get-paid.svg',
  './assets/tools/ai-safe-use-kit.svg',
  './assets/tools/review-reply-helper.svg',
  './assets/tools/price-it-right.svg',
  './assets/tools/shift-planner.svg',
  './manifest.webmanifest',
  './src/app.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Network first, so updates show up straight away; the cache covers offline use.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  // Videos stream in pieces and aren't kept offline; let the browser fetch them directly.
  if (req.headers.has('range') || /\.(mp4|webm|vtt)$/i.test(new URL(req.url).pathname)) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && new URL(req.url).pathname.startsWith(new URL(self.registration.scope).pathname)) {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html'))),
  );
});
