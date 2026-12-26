const CACHE_NAME = 'saraswati-fire-tv-v4';
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll([
      './',
      './index.html',
      './manifest.json',
      './saraswati_icon.svg',
      './saraswati_icon_192.png',
      './saraswati_icon_512.png',
      './saraswati_sg_logo.jpg',
      './saraswati_student_kit.jpg',
      './saraswati_founder_hero.jpg'
    ])).catch(() => {})
  );
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
