const CACHE = 'eswar-portfolio-v5';
const ASSETS = [
  './',
  'index.html',
  'assets/favicon.svg',
  'assets/Eswar_Atomberg_Portfolio.pdf',
  'assets/transhumans/Astro.svg',
  'assets/transhumans/Runner.svg',
  'assets/transhumans/Coffee.svg',
  'assets/transhumans/Roboto.svg',
  'assets/transhumans/Puppy.svg',
  'assets/transhumans/Waiting.svg',
  'assets/transhumans/Mask.svg',
  'assets/transhumans/Looking Ahead.svg',
  'assets/transhumans/Pondering.svg',
  'assets/transhumans/Feliz.svg',
  'assets/transhumans/Jumping.svg',
  'assets/transhumans/Gamestation.svg',
  'manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    Promise.all(
      ASSETS.map(url =>
        fetch(url, {cache: 'reload'}).then(r => {
          if (!r.ok) throw new Error(String(r.status));
          return r;
        }).then(r =>
          caches.open(CACHE).then(c => c.put(url, r))
        ).catch(() => console.warn('SW: skipping ' + url))
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith('eswar-portfolio-') && k !== CACHE).map(k => caches.delete(k)))
    ).then(() => clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (req.mode === 'navigate' && ['/', '/index.html'].includes(url.pathname)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(req, {cache: 'no-cache'});
        if (!response.ok) return (await cache.match('./')) || response;
        await cache.put('./', response.clone()).catch(() => {});
        return response;
      } catch {
        return (await cache.match('./')) || cache.match('index.html');
      }
    })());
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
