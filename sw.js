// Service worker pembungkus Pemeriksaan ABT.
// Menyimpan kerangka pembungkus (halaman, ikon, manifest) supaya aplikasi terinstal selalu bisa dibuka
// dan menampilkan layar "butuh sinyal" yang rapi saat tanpa jaringan. Isi aplikasi sendiri (Apps Script)
// dimuat dari Google dan tidak disimpan di sini; mode tanpa sinyal di dalam aplikasi tetap bekerja seperti biasa.
const VERSI = 'abt-pwa-v1';
const KERANGKA = ['./', './index.html', './config.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-192.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(KERANGKA)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // Google tidak disentuh
  // Halaman & config: ambil dari jaringan dulu (supaya perubahan config.js langsung terpakai), cadangan dari simpanan.
  if (e.request.mode === 'navigate' || url.pathname.endsWith('/config.js')) {
    e.respondWith(fetch(e.request).then(r => {
      const salin = r.clone(); caches.open(VERSI).then(c => c.put(e.request.mode === 'navigate' ? './index.html' : e.request, salin));
      return r;
    }).catch(() => caches.match(e.request.mode === 'navigate' ? './index.html' : e.request, { ignoreSearch: true })));
    return;
  }
  // Ikon & manifest: simpanan dulu.
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
