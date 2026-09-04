const CACHE_NAME = 'idirak-v3';
const urlsToCache = [
  '/ug',
  '/en',
  '/assets/brainwave-symbol.svg',
  '/assets/brainwave-symbol-white.svg',
];

// Install service worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
  self.skipWaiting();
});

// Activate and clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch with network-first strategy
self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);

  // Cache Storage only supports HTTP(S) GET requests. Ignore extension-injected,
  // cross-origin, and mutation requests instead of trying to handle them here.
  if (
    event.request.method !== 'GET' ||
    !['http:', 'https:'].includes(requestUrl.protocol) ||
    requestUrl.origin !== self.location.origin
  ) {
    return;
  }

  event.respondWith(
    (async () => {
      try {
        const response = await fetch(event.request);

        // Do not let a cache write failure turn a successful network request
        // into a failed fetch response.
        if (response.status === 200 && response.type !== 'opaque') {
          try {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(event.request, response.clone());
          } catch {
            // Storage can be unavailable or full; the network response is valid.
          }
        }

        return response;
      } catch {
        const cachedResponse = await caches.match(event.request);

        if (cachedResponse) {
          return cachedResponse;
        }

        return new Response('Offline', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
          },
        });
      }
    })()
  );
});
