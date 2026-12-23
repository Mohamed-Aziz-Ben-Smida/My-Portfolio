/* Portfolio Offline-First Cache & Dynamic Version Sync Service Worker */
const APP_VERSION = '__APP_VERSION__';
const SHELL_PREFIX = 'portfolio-shell-';
const SHELL_CACHE = `${SHELL_PREFIX}${APP_VERSION}`;
const MEDIA_CACHE = 'portfolio-media-v1';

const FALLBACK_PRECACHE = [
  './',
  './index.html',
  './favicon.png',
  './assets/portrait.webp',
  './assets/portrait-cutout.webp',
  './assets/portrait-smiling-cutout.webp',
];

function toScopedUrl(relPath) {
  return new URL(relPath, self.registration.scope).href;
}

function isFontOrigin(url) {
  return (
    url.origin === 'https://fonts.googleapis.com' ||
    url.origin === 'https://fonts.gstatic.com'
  );
}

function isBypassPath(url) {
  const p = url.pathname;
  return (
    p.includes('/@vite') ||
    p.includes('/@react-refresh') ||
    p.includes('/node_modules/') ||
    p.endsWith('/app-version.json') ||
    p.endsWith('/sw.js')
  );
}

async function precacheShell() {
  const cache = await caches.open(SHELL_CACHE);
  let urls = FALLBACK_PRECACHE;
  try {
    const res = await fetch(toScopedUrl(`./app-version.json?t=${Date.now()}`), {
      cache: 'no-store',
    });
    if (res.ok) {
      const manifest = await res.json();
      if (Array.isArray(manifest.precache) && manifest.precache.length > 0) {
        urls = manifest.precache;
      }
    }
  } catch {
    // Fall back to minimal app shell list if manifest fetch fails during install
  }

  await Promise.allSettled(
    urls.map(async (entry) => {
      const fullUrl = toScopedUrl(entry);
      const req = new Request(fullUrl, { cache: 'reload' });
      const resp = await fetch(req);
      if (resp.ok) {
        await cache.put(fullUrl, resp);
      }
    })
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    precacheShell().then(() => {
      // On first install (no active controller yet), activate immediately so the very next reload is offline-ready.
      if (!self.registration.active) {
        return self.skipWaiting();
      }
      return undefined;
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(SHELL_PREFIX) && key !== SHELL_CACHE)
          .map((key) => caches.delete(key))
      );
      if (keys.includes(MEDIA_CACHE)) {
        const mediaCache = await caches.open(MEDIA_CACHE);
        const reqs = await mediaCache.keys();
        await Promise.all(
          reqs
            .filter((r) => /\.pdf(\?.*)?$/i.test(new URL(r.url).pathname))
            .map((r) => mediaCache.delete(r))
        );
      }
      await self.clients.claim();
      const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of clients) {
        client.postMessage({ type: 'PORTFOLIO_ACTIVATED', version: APP_VERSION });
      }
    })()
  );
});

self.addEventListener('message', (event) => {
  if (!event.data || typeof event.data !== 'object') return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Skip dev server internals, version probes, and non-font cross-origin URLs
  if (url.origin !== self.location.origin) {
    if (!isFontOrigin(url)) return;
    event.respondWith(cacheFirst(req, MEDIA_CACHE));
    return;
  }

  if (isBypassPath(url)) return;

  // App shell navigations: Cache-First so reloads incur zero server fetches until a new version deploys
  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const shellCache = await caches.open(SHELL_CACHE);
        const indexUrl = toScopedUrl('./index.html');
        const rootUrl = toScopedUrl('./');
        const cached = (await shellCache.match(indexUrl)) || (await shellCache.match(rootUrl));
        if (cached) return cached;

        try {
          const network = await fetch(req);
          if (network.ok && network.type === 'basic') {
            shellCache.put(indexUrl, network.clone());
          }
          return network;
        } catch {
          return cached || new Response('Offline — please reconnect to load the portfolio once.', { status: 503 });
        }
      })()
    );
    return;
  }

  // Static JS/CSS/fonts/PDFs go into version-scoped SHELL_CACHE so updated CV PDFs propagate immediately
  const isMedia = /\.(webp|png|jpe?g|svg|ico)(\?.*)?$/i.test(url.pathname);
  const targetCache = isMedia ? MEDIA_CACHE : SHELL_CACHE;
  event.respondWith(cacheFirst(req, targetCache));
});

async function cacheFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  const exact = await cache.match(req, { ignoreSearch: false });
  if (exact) return exact;

  try {
    const resp = await fetch(req);
    if (resp && (resp.ok || resp.type === 'opaque')) {
      cache.put(req, resp.clone());
    }
    return resp;
  } catch {
    const fallback = await cache.match(req, { ignoreSearch: true });
    if (fallback) return fallback;
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}
