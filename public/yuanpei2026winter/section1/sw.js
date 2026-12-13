/* Offline service worker: network first, so every edit shows on the next load.
   The cache is only a fallback for offline use. */
const CACHE = 'yuanpei-2026-section1-v3';
const CORE = [
  './', 'index.html',
  'css/theme-cambridge.css', 'css/course.css',
  'dist/reset.css', 'dist/reveal.css', 'dist/theme/white.css',
  'dist/reveal.js',
  'dist/plugin/notes.js', 'dist/plugin/highlight.js', 'dist/plugin/zoom.js',
  'dist/plugin/highlight/monokai.css',
  'plugin/chalkboard/plugin.js', 'plugin/chalkboard/style.css',
  'js/talk.js', 'js/mapview.js',
  'assets/yueli.jpg', 'assets/qr-topics.svg', 'assets/yp-logo-white.png', 'assets/yp-logo-red.png', 'assets/yp-cover.jpg',
  'vendor/katex/katex.min.css', 'vendor/katex/katex.min.js',
  'vendor/katex/contrib/auto-render.min.js',
  'vendor/fonts/lmsans-regular.woff', 'vendor/fonts/lmsans-bold.woff',
  'vendor/fonts/lmsans-oblique.woff', 'vendor/fonts/lmsans-boldoblique.woff'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(CORE.map((u) => c.add(u)))));
});

/* On an upgrade, open pages reload once so they drop files the old worker served. */
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const old = (await caches.keys()).filter((k) => k !== CACHE && k.startsWith('yuanpei-2026-section1-'));
    await Promise.all(old.map((k) => caches.delete(k)));
    await self.clients.claim();
    if (old.length) (await self.clients.matchAll({ type: 'window' })).forEach((c) => c.navigate(c.url));
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res && res.status === 200 && res.type === 'basic') {
        const copy = res.clone();
        (await caches.open(CACHE)).put(req, copy);
      }
      return res;
    } catch (err) {
      return (await caches.match(req)) || Response.error();
    }
  })());
});
