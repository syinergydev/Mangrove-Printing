# Mangrove Printing — Demo Konsep SynergyDev

Website statis multi-halaman (HTML + CSS + JS, tanpa build, tanpa dependensi online).
GSAP dan ScrollTrigger sudah lokal di `assets/js/`.

## Menjalankan lokal (Windows / PowerShell)
Cara cepat: klik dua kali `index.html`.
Atau dengan server lokal:

    cd mangrove-printing-demo
    python -m http.server 8080
    # buka http://localhost:8080

## Halaman
index, layanan, katalog, paket, tentang, kontak (.html)

## Mengisi foto produk asli
Buka `assets/js/catalog.js`, pada daftar produk ubah `img: null` menjadi path foto, misalnya `assets/img/produk/spanduk.jpg`.

## Catatan
- Semua halaman bertanda `noindex` dan `robots.txt` melarang indeks (karena demo).
- Belum ada canonical dan sitemap karena domain final belum ditentukan.
- Tidak ada deployment yang dilakukan.
