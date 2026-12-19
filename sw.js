// Cache adı yayın derlemesine bağlıdır: pages.yml BUILD_ID değerini commit kimliğiyle değiştirir.
// Böylece uygulama dosyaları değiştiğinde service worker güncellenir ve eski JS/CSS önbellekte kalmaz.
const CACHE_PREFIX = 'retro32-';
const BUILD_ID = 'dev';
const CACHE = `${CACHE_PREFIX}${BUILD_ID}`;

const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/main.css',
  './js/main.js',
  './js/core/composer.js',
  './js/core/crush.js',
  './js/core/engine.js',
  './js/core/effects.js',
  './js/core/genres.js',
  './js/core/instruments.js',
  './js/core/mixer-state.js',
  './js/core/scales.js',
  './js/core/song-settings.js',
  './js/core/theory.js',
  './js/io/download.js',
  './js/io/midi.js',
  './js/io/presets.js',
  './js/io/recorder.js',
  './js/io/share.js',
  './js/io/wav.js',
  './js/ui/controls.js',
  './js/ui/mixer-ui.js',
  './js/ui/presets-ui.js',
  './js/ui/settings-ui.js',
  './js/ui/status-log.js',
  './js/ui/theme.js',
  './js/ui/visualizer.js',
  './js/worklets/crush-processor.js',
  './js/worklets/noise-processor.js',
  './js/worklets/registry.js',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await Promise.allSettled(PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' }))));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE).map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok && response.type === 'basic') {
    cache.put(request, response.clone());
  }
  return response;
}

// Yeni HTML ile eski önbellekteki JS/CSS'in karışmaması için, HTML değiştiyse
// varlıkları HTML yanıtlanmadan önce ağdan tazele.
async function refreshAssets(cache) {
  const assets = PRECACHE.filter((url) => url !== './' && url !== './index.html');
  await Promise.allSettled(assets.map((url) => cache.add(new Request(url, { cache: 'reload' }))));
}

async function navigationHandler(request) {
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request, { cache: 'no-store' });
    if (response && response.ok) {
      const cached = (await cache.match(request)) || (await cache.match('./index.html'));
      const fresh = await response.clone().text();
      if (cached && (await cached.text()) !== fresh) await refreshAssets(cache);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = (await cache.match(request)) || (await cache.match('./index.html'));
    return cached || Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(navigationHandler(request));
    return;
  }
  event.respondWith(cacheFirst(request));
});
