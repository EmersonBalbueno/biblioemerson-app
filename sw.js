/**
 * sw.js — Service Worker Offline-First com Timeout Rápido e Isolamento de Escopo
 * BiblioAPP · v4.6
 * Autoria: Emerson Balbueno Teles
 */

const CACHE_NAME = 'biblioapp-pwa-v4.6';
const OWN_PREFIXES = ['biblioapp-pwa-', 'biblioemerson-pwa-'];

const ASSETS = [
  './',
  './index.html',
  './pix-config.js',
  './autor-config.js',
  './manifest.webmanifest',
  './ranhuras-prata-dark.svg',
  './ranhuras-prata-light.svg',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

function fetchWithTimeout(request, timeoutMs, init) {
  if (typeof AbortController === 'undefined') {
    return fetch(request, init);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const opts = Object.assign({}, init || {}, { signal: controller.signal });
  return fetch(request, opts).finally(() => clearTimeout(timer));
}

async function sanearCachesNoEscopo() {
  const myScope = self.registration ? self.registration.scope : new URL('./', self.location.href).href;
  const keys = await caches.keys();

  await Promise.all(
    keys.map(async (key) => {
      if (key === CACHE_NAME) return;

      if (OWN_PREFIXES.some((p) => key.startsWith(p))) {
        await caches.delete(key);
        return;
      }

      try {
        const foreignCache = await caches.open(key);
        const reqs = await foreignCache.keys();
        let removed = 0;
        for (const req of reqs) {
          if (req && typeof req.url === 'string' && req.url.startsWith(myScope)) {
            await foreignCache.delete(req);
            removed += 1;
          }
        }
        if (removed > 0) {
          const left = await foreignCache.keys();
          if (left.length === 0) await caches.delete(key);
        }
      } catch {
        // Ignora cache inacessível
      }
    })
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          ASSETS.map((asset) =>
            fetch(asset, { cache: 'no-cache' })
              .then((res) => (res && res.ok ? cache.put(asset, res.clone()) : undefined))
              .catch(() => undefined)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(sanearCachesNoEscopo().then(() => self.clients.claim()));
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data.type === 'PURGE_FOREIGN_AGENTS') {
    event.waitUntil(sanearCachesNoEscopo());
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const myScope = self.registration ? self.registration.scope : new URL('./', self.location.href).href;
  if (!url.href.startsWith(myScope)) return;

  if (url.pathname.endsWith('/pix-config.js') || url.pathname.endsWith('/autor-config.js')) {
    event.respondWith(
      fetchWithTimeout(request, 3000, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)));
            return response;
          }
          throw new Error('bad-status');
        })
        .catch(() =>
          caches.open(CACHE_NAME).then((cache) =>
            cache.match(request, { ignoreSearch: true }).then(
              (cached) => cached || new Response('', { status: 200, headers: { 'Content-Type': 'application/javascript; charset=utf-8' } })
            )
          )
        )
    );
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetchWithTimeout(request, 3500, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const c1 = response.clone();
            const c2 = response.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then((cache) =>
                Promise.all([cache.put('./index.html', c1), cache.put('./', c2)])
              )
            );
            return response;
          }
          throw new Error('bad-nav-status');
        })
        .catch(() =>
          caches.open(CACHE_NAME).then((cache) =>
            cache.match('./index.html', { ignoreSearch: true }).then(
              (res) => res || cache.match('./', { ignoreSearch: true })
            )
          )
        )
    );
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(request, { ignoreSearch: true }).then((cached) => {
        if (cached) {
          event.waitUntil(
            fetchWithTimeout(request, 4000)
              .then((response) => {
                if (response && response.status === 200 && response.type === 'basic') {
                  return cache.put(request, response.clone());
                }
                return undefined;
              })
              .catch(() => undefined)
          );
          return cached;
        }
        return fetchWithTimeout(request, 4500)
          .then((response) => {
            if (response && response.status === 200 && response.type === 'basic') {
              const copy = response.clone();
              event.waitUntil(cache.put(request, copy));
            }
            return response;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    )
  );
});
