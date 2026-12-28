const CACHE = 'eswar-portfolio-v6';
const ASSETS = [
  './',
  'index.html',
  'public/icons/favicon.svg',
  'resume.pdf',
  'public/resume.pdf',
  'public/images/astro.svg',
  'public/projects/runner.svg',
  'public/images/coffee.svg',
  'public/projects/roboto.svg',
  'public/images/puppy.svg',
  'public/projects/waiting.svg',
  'public/projects/mask.svg',
  'public/projects/looking-ahead.svg',
  'public/projects/pondering.svg',
  'public/projects/feliz.svg',
  'public/images/jumping.svg',
  'public/images/gamestation.svg',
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
