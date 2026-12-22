// Простой service worker: сеть в приоритете, кэш — на случай офлайна.
const CACHE = 'boblax-district-211';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html', 'boblax-sdk.js', 'firebase-config.js', 'manifest.json', 'winter.json', 'apple-touch-icon.png', 'winter-180.png','winter-192.png','winter-512.png','icon-192.png','icon-512.png']).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("boblax-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (!res.ok) return res; const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); return res; }).catch(() => caches.match(r)));
});
