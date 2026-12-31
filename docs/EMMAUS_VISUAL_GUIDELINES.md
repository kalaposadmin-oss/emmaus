# EMMAUS — Pedoman visual

## Baseline
Dua gambar privat di ../references/ menjadi acuan: referensi visual awal dari pengguna (bukan aset game) dan screenshot pengguna ketika v0.1 berjalan. Screenshot masih memuat bingkai browser; gunakan untuk review internal, bukan materi publik. Arah disetujui melalui reaksi pengguna terhadap v0.1.0. Peningkatan harus mempertahankan karakter dan suasana yang sudah ada.

## Art direction
Diorama desa miniatur 3D cozy: bentuk stylized membulat, kayu dan batu dengan variasi warna, dedaunan berbentuk volume halus, genting, jendela, lentera, pot bunga. Kesan buatan tangan dengan skala konsisten. Kamera berada dekat avatar; pemain merasa berada di desa. Cahaya golden hour dengan bayangan hangat dan atmosfer lembut. Hindari menyalin aset atau UI produk lain; inspirasi mekanik tidak menentukan bentuk karakter.

| Elemen | Baseline | Arah iterasi |
|---|---|---|
| Kayu | #865133, #6e3f2c, #482d26 | Serat/detail opsional, tetap hangat |
| Batu | #d3bda0, variasi batu jalan/dinding | Retakan, lumut dan aus yang terbaca |
| Tanaman | #598043, #779339, #678336, #829e43, #9ca942 | Variasi hijau/kuning, angin lembut |
| Lampu | #ffc963, glow amber | Jaga agar tidak menutupi wajah/menara |
| HUD | Hijau gelap dan emas krem | Ringkas, kontras memadai dengan latar |
| Tipografi | Fraunces 700 dan Nunito 700 | Heading karakteristik dan label terbaca |
| Karakter | Siluet chibi, pakaian berwarna, mata sederhana | Tambahkan ekspresi/gestur konsisten; jangan ganti identitas |
| Kapel | Menara kecil, pintu kayu, rosette, salib, lumut/rumput | Tunjukkan usia sesuai cerita secara bertahap |

Warna kayu/batu/tanaman merupakan konstanta generator; pencahayaan fungsional mengubah warna hasil render.

## Komposisi UI dan dunia
- Desktop: posisi dan kedalaman desa terlihat, karakter berada di tengah bagian bawah; HUD lokasi dan misi kiri atas, peta/audio/pengaturan kanan atas, kontrol gerak kiri bawah, sprint/lompat kanan bawah.
- Mobile: ruang untuk tujuan dan joystick, indikator tidak terpotong; tetap mempertahankan kemampuan melihat kapel.
- Dialog: komposisi karakter dan ruang untuk teks, bahasa Indonesia, tombol Lanjut/Selesai.
- Jangan menambahkan kartu atau panel yang menutupi visual utama tanpa tujuan.
- Interior harus masuk akal terhadap fungsi dan skala; altar salib, kaca patri, bangku dan suasana hening. Lokasi ibadah diperlakukan dengan hormat.

## Checklist visual per versi
Bandingkan screenshot titik spawn, belakang cucu, depan Nenek, pintu kapel, interior kapel, interior rumah, dialog, peta/pengaturan, potret dan lanskap dengan baseline. Review warna, siluet, clipping kamera, occlusion, pencahayaan, jarak baca, detail geometris dan performa. Catat revisi world dan perangkat saat membuat screenshot. Persetujuan terhadap perubahan karakter, identitas dan kondisi kapel menjadi bagian review rilis.

## Yang belum ada
Pagi/malam/hujan, animasi angin, burung terbang, ekspresi wajah kaya, kerumunan, konstruksi gereja, logo final komunitas dan standar film TikTok belum diimplementasi. Gaya visual saat ini adalah bentuk awal yang sudah menarik; peningkatan detail dan performa menunggu v0.2.
