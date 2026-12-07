// Service Worker: macht die App offline nutzbar.
// WICHTIG: Bei jeder Änderung VERSION erhöhen, sonst sehen Geräte die neue Version nicht.
const VERSION = 'nq-v8';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'fonts/dotgothic16-latin.woff2', 'fonts/dotgothic16-latin-ext.woff2',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'js/app.js', 'js/store.js', 'js/audio.js', 'js/sync.js', 'js/ui.js', 'js/engine.js', 'js/achieve.js',
  'js/data/kana.js', 'js/data/course.js', 'js/data/prefs.js', 'js/data/landmarks.js', 'js/fx.js', 'js/screens/map.js', 'js/screens/scene.js', 'js/screens/words.js',
  'js/screens/path.js', 'js/screens/lesson.js', 'js/screens/dojo.js', 'js/screens/profile.js',
  'js/data/dojo.js', 'js/data/strokes.js', 'js/data/sprites.js', 'js/drill.js', 'js/draw.js',
  'js/grammar.js', 'js/data/grammar.js', 'js/data/course2.js', 'js/data/course3.js', 'js/music.js',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // GitHub-API usw. nie cachen
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })).catch(() => caches.match('index.html'))
  );
});
