/* Kill Team Tracker – offline cache. Bump VERSION when files change. */
const VERSION = '__VERSION__';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png',
  'icon-maskable-512.png', 'favicon-32.png', 'fonts/fonts.css', 'fonts/Barlow-400.woff2', 'fonts/Barlow-500.woff2',
  'fonts/Barlow-600.woff2', 'fonts/BarlowCondensed-500.woff2', 'fonts/BarlowCondensed-600.woff2', 'fonts/BarlowCondensed-700.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kt-v') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (!registration.scope.endsWith('/2p/') && new URL(req.url).pathname.includes('/2p/')) return; // the two-device prototype has its own cache
  // Network first for the page. 'no-cache' asks the server each time: the website lets browsers keep a page for 10 minutes, which showed the old version after a release.
  if (req.mode === 'navigate') {
    const own = [registration.scope, registration.scope + 'index.html'].includes(req.url.split(/[?#]/)[0]); // not the archived versions in versions/
    e.respondWith(fetch(req.url, { cache: 'no-cache', redirect: 'manual' }).then(r => {
      if (own && r.ok) { const cp = r.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put('index.html', cp))); }
      return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
