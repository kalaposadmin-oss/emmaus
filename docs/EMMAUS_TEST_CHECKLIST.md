# EMMAUS — Checklist pengujian

## Bukti saat checkpoint
| Pemeriksaan | Bukti/status |
|---|---|
| Source saat ini | Commit cocok metadata Sites version 1, working tree bersih |
| Payload deploy lokal | 23 file identik dengan source (penempatan manifest disesuaikan) |
| Script verify.mjs | Lulus dari source backup; validasi tiga model, index, spawn, route, tabrakan, ray kamera, transformasi NPC |
| Sintaks JS | node --check lulus untuk modul dist |
| Regresi bab pertama | Pada pembuatan v0.1 browser agent memainkan dialog Nenek → masuk kapel → duduk → keluar → kembali ke Nenek; status selesai muncul |
| Interior rumah, pintasan peta | Diuji di browser pada pembuatan v0.1 |
| Kamera keluar kapel | Clipping ditemukan dan diperbaiki; diuji kembali |
| Layout 390 × 844 dan 844 × 390 | Dilihat melalui iframe pada pengujian awal |
| Joystick/lari/drag/audio toggle | Gerak dan tombol diuji pada tampilan ponsel simulasi |
| Situs privat | Pemilik mengirim screenshot saat memainkan hasil |
| GPU WebGL 2 | Belum diuji secara visual dengan akselerasi hardware; browser uji memakai CPU fallback |
| HP fisik | Belum diuji secara langsung; FPS, memori dan durasi muat belum diukur |

Catatan recovery akhir berada pada checkpoint/RECOVERY_REPORT.txt. Bukti awal berasal dari pengerjaan prototipe; restore tidak secara otomatis membuktikan semua interaksi browser.

## Checklist manual regresi (jalankan pada setiap versi)
- [ ] Cold load origin baru: loading selesai, karakter dan kapel tampak. Refresh tetap dimuat. Simulasikan file gagal dimuat dan cek Coba lagi.
- [ ] WASD/panah/joystick 4 arah dan diagonal; input lepas, focus hilang, dan dialog tidak membuat gerak tersangkut.
- [ ] Shift dan tombol sprint, lompat ketika berdiri, bangun dari duduk.
- [ ] Drag kamera, pinch/wheel, R, pengaturan jarak/kepekaan; kamera memendek dekat dinding, keluar/masuk tidak menutup pandangan.
- [ ] Tap lantai dan Jalan ke tujuan; rute tidak menembus dinding/pagar, pesan terhalang berfungsi.
- [ ] Spawn potret/lanskap; tombol dan penanda tidak bertumpuk. Jarak misi turun ketika mendekat.
- [ ] Sapa Nenek, dialog dapat lanjut, stage 1. Dialog Pak Yus opsional berfungsi.
- [ ] Pintu kapel terlihat, Masuk kapel saat dekat, stage 2. Di interior duduk (6 bangku), dialog refleksi, stage 3, berdiri, berdoa.
- [ ] Keluar kapel, kembali Nenek, selesaikan dialog, stage 4; bebas berjalan setelah selesai.
- [ ] Peta menampilkan posisi; pintasan jalan/rumah/kapel mendarat di posisi valid. Masuk/keluar rumah, Lihat meja.
- [ ] Muat ulang setelah tiap stage, pastikan stage tersimpan dan spawn valid. Ulangi cerita: Batal mempertahankan progres, konfirmasi menghapus stage.
- [ ] Toggle audio dan suara langkah/lingkungan; suara tidak autoplay sebelum interaksi.
- [ ] Bandingkan visual dari screenshot checkpoint, exterior, interior dan dialog. Uji WebGL 2 dan fallback pada browser berbeda; tidak ada layar kosong.
- [ ] Uji mobile fisik Android dan iOS jika tersedia, keyboard desktop Windows/macOS; orientation change, multitouch, layar sempit, dialog dan safe area.
- [ ] Catat perangkat, browser, mode renderer, waktu muat, FPS selama berjalan, suhu/penggunaan baterai kualitatif, dan error console. Setujui ambang performa sebelum rilis.
- [ ] Uji pemulihan ZIP dan tag dari lokasi baru sebelum publikasi; catat checksum.

## Otomatis
Jalankan `node verify.mjs` dari root source. Perluas cakupan untuk story state dan kontrol saat pengembangan berikutnya; uji sekarang tidak mengevaluasi semua cabang input/UI, performa atau hasil gambar.
