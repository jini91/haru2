/* 한 번 열면 인터넷 없이도 열리게 해 주는 파일 */
let NAME = 'haru2-v61';
let FILES = ['./', 'config.js', 'font-title.woff2', 'font-body.woff2', 'p-doll-cat-n.webp', 'p-doll-cat.webp', 'p-doll-cloud-n.webp', 'p-doll-cloud.webp', 'p-doll-sun-n.webp', 'p-doll-sun.webp', 'p-f-coral.webp', 'p-f-cream.webp', 'p-f-mint.webp', 'p-f-pink.webp', 'p-f-sky.webp', 'p-f-yel.webp', 'p-face.webp', 'p-i-all.webp', 'p-i-cal.webp', 'p-i-drop.webp', 'p-i-events.webp', 'p-i-flower.webp', 'p-i-habits.webp', 'p-i-idea.webp', 'p-i-jobs.webp', 'p-i-links.webp', 'p-i-memo.webp', 'p-i-money.webp', 'p-i-periods.webp', 'p-i-places.webp', 'p-i-plants.webp', 'p-i-set.webp', 'p-i-shifts.webp', 'p-i-today.webp', 'p-i-todos.webp', 'p-i-weights.webp', 'p-i-works.webp', 'p-meadow.webp', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('haru2-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* 저장본을 먼저 보여주고 새 버전은 뒤에서 받아 다음 실행 때 반영 */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).search === '?check') return; /* 새 버전 확인은 항상 서버에서 */
  let key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(NAME).then(async c => {
    let hit = await c.match(key);
    let net = fetch(key, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
