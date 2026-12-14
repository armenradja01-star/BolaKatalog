# Bola Katalog

Web frontend berbasis Node.js (Express untuk serve file statis) + HTML, CSS, JavaScript.
Data klub sepak bola diambil dari [TheSportsDB API](https://www.thesportsdb.com/api.php) (key gratis "3", tanpa daftar).

## Fitur
- Daftar klub per liga (Premier League, La Liga, Serie A, Bundesliga, Ligue 1, dll)
- Pencarian klub berdasarkan nama
- Halaman detail: logo, tahun berdiri, stadion, kapasitas, deskripsi, hasil pertandingan terakhir

## Cara menjalankan
```bash
npm install
npm start
# buka http://localhost:3000
```

## Struktur
```
server.js            # Express static server
public/index.html    # daftar + pencarian
public/detail.html   # detail klub (?id=)
public/css/style.css
public/js/api.js     # wrapper TheSportsDB API
public/js/list.js
public/js/detail.js
```
