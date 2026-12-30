const CACHE = 'stella-gestion-locative-v1-1';
const ROOT = new URL('./', self.location.href).href;
const PAGE = new URL('index.html', ROOT).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add(PAGE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(ROOT) || event.request.mode !== 'navigate') return;
  if (!(url.pathname === new URL(ROOT).pathname || url.pathname === new URL(PAGE).pathname)) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) { const copy = response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put(PAGE, copy)).catch(() => {})); }
    return response;
  }).catch(async () => (await caches.match(PAGE)) || Response.error()));
});// Publication V1.1
