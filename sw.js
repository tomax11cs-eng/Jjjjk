const CACHE = 'czk-eur-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];
const API_HOSTS = ['api.frankfurter.app', 'api.frankfurter.dev'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

// Sieť najprv, pri výpadku posledná uložená verzia. Ukladá len úspešné odpovede.
function networkFirst(request) {
  return fetch(request)
    .then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(request, copy));
      }
      return res;
    })
    .catch(() =>
      caches.match(request, { ignoreSearch: request.mode === 'navigate' })
        .then((cached) => cached || caches.match('./index.html'))
        .then((cached) => cached || Response.error())
    );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (API_HOSTS.includes(url.hostname)) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(request, copy));
          }
          return res;
        })
        .catch(() => caches.match(request).then((c) => c || Response.error()))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Stránka (HTML) – sieť najprv, aby sa nové verzie aplikácie hneď prejavili.
  if (request.mode === 'navigate' || url.pathname.endsWith('.html')) {
    event.respondWith(networkFirst(request));
    return;
  }

  // Ikony a manifest – z cache, inak zo siete.
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request))
  );
});
