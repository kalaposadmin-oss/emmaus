# Desa Emmaus

Prototipe web satu pemain untuk bab Pulang ke Emmaus. Pemain bisa berjalan bebas, menyapa Nenek, masuk ke rumah dan kapel, duduk, lalu kembali ke Nenek. Progres cerita disimpan di localStorage dengan kunci emmausChapter. Posisi awal kembali ke jalan masuk setiap kali sesi dimulai.

## Menjalankan

Sajikan folder dist lewat server berkas statis di peramban modern yang mendukung modul JavaScript dan DecompressionStream. Semua aset permainan tersimpan di dist. Tidak ada layanan eksternal yang dibutuhkan untuk permainan.

- Jalankan node village.mjs setelah mengubah model bangunan atau tata cahaya. Proses ini menulis ulang tiga pasang berkas .bin dan .json.
- Jalankan node verify.mjs untuk menguji struktur model, animasi, titik awal, tabrakan, dan rute cerita.
- Versi Three.js dan font tercatat di package-lock.json. Modul dan font yang disajikan bersama aplikasinya berada di dist/vendor beserta lisensinya.

## Struktur

- village.mjs dan light.mjs membuat geometri dan pencahayaan statis setiap area.
- dist/shapes.js dan dist/people.js membentuk aset asli serta animasi karakter.
- dist/engine.js memuat model, lalu merender dengan WebGL 2 atau rasterisasi CPU saat WebGL tidak tersedia.
- dist/game.js mengatur masukan, dialog, kamera, perpindahan area dan bab. Fungsi goal dan getAction mengatur misi serta tindakan yang tersedia.
- dist/motion.js menghitung tabrakan dan rute. dist/sounds.js menghasilkan efek suara ketika diaktifkan pemain.

## Batas versi ini

Setiap pemain punya progres lokal sendiri. Perubahan desa bersama, akun umat, pemungutan suara, dan alat produksi video belum disertakan.
