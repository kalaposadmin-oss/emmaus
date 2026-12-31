# EMMAUS — Inventaris dunia aktual v0.1.0

Inventaris berasal dari generator dan JSON checkpoint. Koordinat X/Z dalam unit dunia; posisi collider tidak selalu sama dengan posisi fasad.

## Area
| ID | Area | Vertex tersimpan (dari verify.mjs) | Collider mentah | Glow | Portal keluar |
|---|---|---:|---:|---:|---|
| village | Desa luar | 488.616 | 50 | 99 | (0,-8,977) kapel; (4,578,4,82) rumah |
| church | Kapel tua interior | 22.971 | 7 | 16 | (0,5,489) desa |
| house | Rumah Nenek interior | 22.567 | 3 | 12 | (0,3,489) desa |

## Bangunan luar
Kapel berada di (0,-14), menara lonceng, salib, rosette dan kaca patri. Rumah Nenek di (7.622,3.519), pintu hijau. Terdapat **12 cottage termasuk rumah Nenek** dari 6 penempatan eksplisit dan 6 simetris, dengan sebagian bangunan latar. Lima rumah lain utama berpusat di (-7.59,4.535), (-8.827,-5.9), (10.1,-7.755), (-8.603,15.163), (8.857,14.77). Enam cottage latar terletak di (±16.98,7.833), (±18.442,-6.932), (±7.48,-19.82). Hanya interior rumah Nenek dan kapel yang dapat dimasuki; rumah lain adalah eksterior.

Jalan batu/paving, trotoar, pagar, dinding taman kering, 6 tiang lampu utama, lampu gantung, bangku luar, pot, bunga, semak, rumpun rumput, pohon berkarakter dan latar bukit. Tidak ada air mancur, pasar lengkap, kebun interaktif atau fasilitas lain yang dijanjikan sebagai fitur masa depan.

## Interior dan interaksi
- Kapel: 6 bangku, lorong karpet merah, altar dengan salib, 10 lilin, 6 jendela samping, 2 rosette dekorasi, pot bunga. Interaksi duduk/berdiri dan doa. Interior terpisah melalui portal.
- Rumah Nenek: meja oval/bulat, dua cangkir teh, bench, pot, bunga, lemari/meja samping, dua lentera, framed cross. Interaksi Lihat meja, pintu keluar.
- Nenek berada di (2.43,4.61); collider ditambahkan runtime. Pak Yus bergerak sepanjang lintasan dengan Z=0.38. Tidak ada warga lain aktif atau avatar umat nyata.

## Titik akses
| Tujuan | Spawn pemain X,Z | Keterangan |
|---|---|---|
| Start | 0,9; pada layar sangat tegak 0.46,9 | Jalan masuk |
| Peta ke kapel | 0,-8.052 | Tiba di depan pintu |
| Masuk kapel | 0,2.817 | Area church |
| Keluar kapel | 0,-5.802 | Menghadap desa |
| Peta ke rumah | 3.942,5.12 | Tiba di dekat pintu |
| Masuk rumah | 0.471,1.389 | Area house |
| Keluar rumah | 3.039,5.855 | Desa |

## Aset dan penyimpanan
Tidak ada GLB, file Blender, MP3, tekstur eksternal atau gambar sprite. Geometry, warna, pose dan efek suara dibuat kode. Tiga BIN, tiga JSON, ikon SVG, font WOFF2, dua modul Three.js, lisensi dan semua generator disimpan dalam backup. Angka vertex dari loader mencakup vertex batch tersimpan, bukan jumlah unik geometri mentah. Inventaris ini bukan janji aset tambahan.
