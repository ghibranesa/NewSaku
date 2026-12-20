const CACHE_NAME = 'saku-pwa-v4';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './app.html',
  './style.css',
  './manifest.json',
  './lucide.js',
  './vendor/gsap.min.js',
  './vendor/lenis.min.js',
  './assets/fonts/inter-latin-400-normal.woff2',
  './assets/fonts/inter-latin-500-normal.woff2',
  './assets/fonts/inter-latin-600-normal.woff2',
  './assets/fonts/inter-latin-700-normal.woff2',
  './assets/fonts/space-grotesk-latin-600-normal.woff2',
  './assets/fonts/space-grotesk-latin-700-normal.woff2',
  './assets/logo.png',
  './assets/logo-256.png',
  './assets/qris.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return Promise.allSettled(
        ASSETS_TO_CACHE.map(url => cache.add(url).catch(() => null))
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  // Network-first untuk API kurs online agar nilai tukar selalu segar saat online
  if (event.request.url.includes('currency-api')) {
    event.respondWith(
      fetch(event.request).catch(() => new Response('{}', { headers: { 'Content-Type': 'application/json' } }))
    );
    return;
  }

  // Stale-while-revalidate untuk aset lokal agar cepat dibuka & tetap update otomatis
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(cached => {
      const networkFetch = fetch(event.request).then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          event.waitUntil(
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone))
          );
        }
        return response;
      }).catch(() => {
        if (cached) return cached;
        if (event.request.mode === 'navigate') {
          const url = new URL(event.request.url);
          if (url.pathname.endsWith('index.html') || url.pathname.endsWith('/')) {
            return caches.match('./index.html').then(r => r || caches.match('./app.html'));
          }
          return caches.match('./app.html');
        }
        return new Response('', { status: 503, statusText: 'Offline' });
      });

      return cached || networkFetch;
    })
  );
});