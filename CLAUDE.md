# MY PDF
Situs statis tanpa proses build. Push ke `main` langsung tayang (Cloudflare Workers dan GitHub Pages).

Setiap mengubah aplikasi, naikkan versi di semua tempat ini: `version.json`, `version.js` (V dan TGL), `loader.js` (V), dan `?v=` di `index.html`.

Sebelum push perubahan aplikasi, jalankan `python3 tests/uji_alat.py`; semua harus lulus.
