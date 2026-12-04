/*
 * Service worker — Proofread AI PWA
 * Cache-first for allow-listed CDN assets, network-first for same-origin
 * files (cache used as the offline fallback). User-configured AI API calls
 * and on-device model downloads are never intercepted or cached.
 * Cache name: proofread-ai-v1.
 */
const CACHE = 'proofread-ai-v1';

const CDN_HOSTS = [
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdn.jsdelivr.net',
  'huggingface.co'
];

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.match(request).then(hit => {
        if (hit) return hit;
        return fetch(request).then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(cache => cache.put(request, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  if (url.origin === location.origin) {
    event.respondWith(
      fetch(request).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return res;
      }).catch(() => caches.match(request).then(hit => hit || Response.error()))
    );
  }
});
