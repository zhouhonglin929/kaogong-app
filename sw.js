const C = 'kg-v1';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['/kaogong-app/'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(r2 => { caches.open(C).then(c => c.put(e.request, r2.clone())); return r2; })));
});
