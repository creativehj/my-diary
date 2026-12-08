// 앱 껍데기를 저장해 두어 인터넷 없이도 열리게 합니다. 일기 데이터는 여기가 아니라 IndexedDB에 있습니다.
const V = 'diary-shell-v28';
const SHELL = ['./', 'index.html', 'app.js', 'theme-init.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'fonts/hahmlet/index.css'];
const FONTS = ["fonts/hahmlet/files/hahmlet-10-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-100-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-101-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-102-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-103-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-104-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-105-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-106-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-107-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-108-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-109-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-11-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-110-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-111-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-112-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-113-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-114-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-115-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-116-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-117-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-118-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-119-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-12-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-13-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-14-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-15-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-16-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-17-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-18-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-19-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-2-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-20-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-21-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-22-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-23-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-24-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-25-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-26-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-27-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-28-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-29-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-3-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-30-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-31-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-32-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-33-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-34-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-35-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-36-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-37-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-38-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-39-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-4-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-40-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-41-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-42-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-43-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-44-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-45-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-46-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-47-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-48-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-49-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-5-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-50-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-51-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-52-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-53-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-54-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-55-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-56-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-57-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-58-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-59-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-6-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-60-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-61-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-62-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-63-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-64-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-65-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-7-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-8-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-9-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-94-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-95-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-96-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-98-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-99-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-latin-ext-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-latin-wght-normal.woff2", "fonts/hahmlet/files/hahmlet-vietnamese-wght-normal.woff2"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL).then(() => c.addAll(FONTS).catch(() => {}))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return; // 날씨 API 등은 항상 네트워크로
  // 화면·코드 파일은 항상 네트워크 우선(최신 버전), 실패하면 저장본. 글꼴·아이콘만 저장본 우선.
  const isAsset = /\.(woff2?|png)$/.test(u.pathname);
  if (!isAsset) {
    e.respondWith(
      fetch(new Request(r.url, { cache: 'no-cache' })).then((res) => {
        if (res && res.ok) { const c = res.clone(); caches.open(V).then((ch) => ch.put(r.mode === 'navigate' ? 'index.html' : r, c)); }
        return res;
      }).catch(() => caches.match(r.mode === 'navigate' ? 'index.html' : r))
    );
    return;
  }
  e.respondWith(
    caches.match(r).then((hit) => {
      const net = fetch(r).then((res) => {
        if (res && res.ok) { const c = res.clone(); caches.open(V).then((ch) => ch.put(r, c)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
