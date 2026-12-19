// Eigen bestanden: eerst internet, anders de bewaarde kopie. Herkenningsmodel: eerst de bewaarde kopie.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const vast = url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'storage.googleapis.com';
  if (e.request.method !== 'GET' || (!vast && url.origin !== location.origin)) return;
  e.respondWith(caches.open('dartcoach-11').then(async cache => {
    const saved = await cache.match(e.request);
    if (vast && saved) return saved;
    try {
      const fresh = await fetch(e.request);
      if (fresh.ok) cache.put(e.request, fresh.clone());
      return fresh;
    } catch (err) { if (saved) return saved; throw err; }
  }));
});
