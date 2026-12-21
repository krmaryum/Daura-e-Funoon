/* Nisf-ul-Ilm — service worker (offline)
   Pehli baar internet ke saath kholne par app ki saari files phone/computer mein mehfooz.
   Internet ho to hamesha nayi file (aur cache update); na ho to mehfooz file. */
const CACHE = 'nisf-ul-ilm-v0.9.34';
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'engine/test.html', 'engine/ahwal.html',
  'engine/engine.js', 'engine/i18n.js', 'engine/takhti.js', 'engine/ahwal.js', 'engine/masail-tests.js',
  'media/video-poster.jpg',
  'media/icon/favicon.ico', 'media/icon/icon-16.png', 'media/icon/icon-32.png', 'media/icon/icon-48.png',
  'media/icon/icon-64.png', 'media/icon/icon-180.png', 'media/icon/icon-192.png', 'media/icon/icon-512.png',
  'media/icon/app-180.png', 'media/icon/app-192.png', 'media/icon/app-512.png', 'media/icon/app-maskable-192.png', 'media/icon/app-maskable-512.png',
  '../fonts/JameelNooriNastaleeq.woff', '../fonts/AlQalamQuranMajeedWeb.woff'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nisf-ul-ilm-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;          // bahar ki cheezein (YouTube waghaira) — chhod do
  const key = u.origin + u.pathname;                                         // ?v=… / ?m=… ke baghair
  const isStatic = /\.(woff2?|ttf|png|ico|jpg)$/i.test(u.pathname);
  if (isStatic) {                                                            // fonts / tasveerein: pehle cache
    e.respondWith(caches.match(key).then(c => c || fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(ca => ca.put(key, cp)); } return res; })));
    return;
  }
  e.respondWith(                                                             // safhe / JS: pehle internet, warna cache
    fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(ca => ca.put(key, cp)); } return res; })
      .catch(() => caches.match(key).then(c => c || (r.mode === 'navigate' ? caches.match(new URL('engine/test.html', self.registration.scope).href) : Response.error())))
  );
});
