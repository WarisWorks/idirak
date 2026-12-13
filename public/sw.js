const CACHE_NAME = 'idirak-v5';
const urlsToCache = [
  '/api/offline',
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
          if (/^idirak-v\d+$/.test(cacheName) && cacheName !== CACHE_NAME) {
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
    requestUrl.origin !== self.location.origin ||
    // Let the browser stream media/ranges directly. Cloning and caching a
    // whole video can buffer it in memory, even when playback has stopped.
    ['video', 'audio'].includes(event.request.destination) ||
    /\.(mp4|webm|mov|m4v|mp3|m4a|aac|ogg|wav)$/i.test(requestUrl.pathname) ||
    event.request.headers.has('range') ||
    requestUrl.pathname.startsWith('/api/') ||
    requestUrl.searchParams.has('_rsc') ||
    event.request.headers.has('rsc')
  ) {
    return;
  }

  const networkResponse = fetch(event.request);

  // Consume both branches concurrently; never hold the page's response until
  // the cache has finished reading the entire body.
  event.waitUntil(
    networkResponse.then(async (response) => {
      if (response.status === 200 && response.type !== 'opaque') {
        const copy = response.clone();
        const cache = await caches.open(CACHE_NAME);
        await cache.put(event.request, copy);
      }
    }).catch(() => {
      // Storage can be unavailable or full; the network response is valid.
    })
  );

  event.respondWith(
    networkResponse.catch(async () => {
      const navigation = event.request.mode === 'navigate';
      const savedPage = navigation && /^\/(?:en\/|ug\/)?workspace\/?$/.test(requestUrl.pathname);
      const cachedResponse = await caches.match(savedPage ? '/api/offline' : event.request);
      if (navigation && !cachedResponse) {
        const fallback = await caches.match('/api/offline');
        if (fallback) return fallback;
      }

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
    })
  );
});
