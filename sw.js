/* Semua berkas disimpan saat pertama dibuka, supaya bisa main tanpa internet. VERSI diganti tools/terbit.sh */
const VERSI = 'pulau-9948a18b0a', INTI = ['./', 'index.html', 'app.css', 'js/data.js', 'js/jurus.js', 'js/surah.js', 'js/core.js', 'js/gambar.js', 'js/suara.js', 'js/alat.js', 'js/app.js', 'js/latihan.js', 'fonts/lexend.woff2', 'fonts/scheherazade-400.woff2', 'manifest.webmanifest', 'ikon-192.png', 'berkas.json'];
addEventListener('install', e => e.waitUntil((async () => { const c = await caches.open(VERSI); await c.addAll(INTI); skipWaiting(); })()));
addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('pulau-') && k !== VERSI) await caches.delete(k);
  await clients.claim(); const c = await caches.open(VERSI), a = await (await c.match('berkas.json')).json();
  for (let i = 0; i < a.length; i += 8) await Promise.all(a.slice(i, i + 8).map(async u => { if (!await c.match(u)) await c.add(u).catch(() => { }); }));   // audio, sedikit-sedikit
})()));
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; e.respondWith(caches.open(VERSI).then(async c => await c.match(e.request, { ignoreSearch: true }) || fetch(e.request).then(r => { if (r.ok && r.status === 200) c.put(e.request, r.clone()); return r; }))); });
