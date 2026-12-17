// מבנה 3D: decrypts files under plans/ on the fly (they are stored encrypted on the public host)
const DB = 'mivne3d-lock', ST = 'k';
let key = null;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
function idbKey() {
  return new Promise(res => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(ST);
    r.onerror = () => res(null);
    r.onsuccess = () => { try { const g = r.result.transaction(ST).objectStore(ST).get('dek'); g.onsuccess = () => res(g.result || null); g.onerror = () => res(null); } catch { res(null); } };
  });
}
self.addEventListener('message', e => { if (e.data === 'lock') key = null; if (e.data === 'rekey') key = null; });
const TYPES = { png: 'image/png', json: 'application/json', txt: 'text/plain; charset=utf-8', jpg: 'image/jpeg' };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  const scope = new URL(self.registration.scope).pathname;
  // the app itself: always ask the server first (a home-screen app kept showing an old version from the cache)
  if (e.request.mode === 'navigate' || /\.(js|html|webmanifest)$/.test(u.pathname) || u.pathname === scope) { e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => fetch(e.request))); return; }
  if (!u.pathname.startsWith(scope + 'plans/') || u.pathname.endsWith('/key.json')) return;
  e.respondWith((async () => {
    if (!key) key = await idbKey();
    if (!key) return new Response('locked', { status: 401 });
    const r = await fetch(u.pathname, { cache: 'no-cache' });
    if (!r.ok) return r;
    const b = new Uint8Array(await r.arrayBuffer());
    try {
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, key, b.subarray(12));
      const ext = u.pathname.split('.').pop().toLowerCase();
      return new Response(plain, { status: 200, headers: { 'Content-Type': TYPES[ext] || 'application/octet-stream' } });
    } catch { return new Response('bad key', { status: 403 }); }
  })());
});
