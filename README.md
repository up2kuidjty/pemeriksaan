# Pembungkus aplikasi terpasang (PWA) · Pemeriksaan ABT

Folder ini diunggah ke GitHub Pages supaya aplikasi Apps Script bisa dipasang seperti aplikasi HP (Android & iPhone).

| File | Isi |
|---|---|
| `index.html` | Halaman pembungkus: layar pembuka, aplikasi Apps Script di dalam bingkai layar penuh, layar "Butuh sinyal", ajakan pasang |
| `config.js` | **Satu-satunya yang diubah**: `window.ABT_APP_URL` = Web App URL Apps Script (berakhiran `/exec`) |
| `manifest.webmanifest` | Nama "Periksa ABT", ikon, warna, mode layar penuh |
| `sw.js` | Service worker: menyimpan kerangka pembungkus agar ikon selalu terbuka dan layar tanpa sinyal rapi. Naikkan `VERSI` bila mengganti ikon/manifest |
| `icons/` | Ikon 192/512 (biasa & maskable), ikon iPhone 180, favicon |

Syarat di Apps Script: `Code.gs` versi dengan `XFrameOptionsMode.ALLOWALL`, dan Deploy › Who has access: **Anyone**.

Langkah lengkap: buka `guide/panduan-pwa.html` dari paket aplikasi.
