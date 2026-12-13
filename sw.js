// 一度開いたら、電波のない教室でも時間割を見られるようにする（ネットワーク優先・つながらなければキャッシュ）
const CACHE = 'kadai-jikanwari-v36';
const FILES = [
  './',
  'index.html',
  'style.css',
  'app.js',
  'parse.js',
  'sanitize.js',
  'manifest.webmanifest',
  'icon.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FILES))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      // mamamaki12.github.io はほかのアプリ（てもとフォトなど）と保存場所を分け合っているので、
      // 消すのはこのアプリの古い保存（kadai-jikanwari-…）だけにする
      for (const k of await caches.keys())
        if (k.startsWith('kadai-jikanwari-') && k !== CACHE) await caches.delete(k);
      await self.clients.claim();
    })(),
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    (async () => {
      try {
        const res = await fetch(req, { cache: 'no-cache' });
        if (res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      } catch {
        const hit = await caches.match(req, { ignoreSearch: true });
        return (
          hit ||
          new Response('オフラインです', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          })
        );
      }
    })(),
  );
});
