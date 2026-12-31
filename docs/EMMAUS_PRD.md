# EMMAUS — Product Requirements Document

**Baseline produk:** v0.1.0 · 30 Desember 2026 (WIB)  
**Status:** prototipe satu pemain telah diterbitkan privat; versi berikutnya belum dikembangkan.  
**Pemilik visi:** penggagas Emmaus dalam percakapan proyek.  
**Dokumen:** spesifikasi produk dan rencana pengembangan; lihat Project Bible untuk narasi dan Architecture untuk implementasi.

## 1. Ringkasan produk
Emmaus adalah desa fiksi bernuansa Katolik yang dapat dijelajahi melalui web 3D. Umat Emmaus adalah sebutan bagi komunitas nyata yang mengikuti perkembangannya. Kisah bermula ketika cucu dari kota datang mengunjungi nenek di desa, melihat kapel kecil yang makin tidak terawat setelah banyak keluarga berpindah ke kota, lalu bertekad menghidupkan kembali desa. Kelak pengikut cerita berpartisipasi melalui komentar, suara dalam polling, usulan, dan kegiatan bersama. Hasil keputusan mereka diwujudkan pada lingkungan virtual yang benar-benar bisa dikunjungi.

Prinsip produk: dunia web dibuat terlebih dahulu; kelak episode video dibuat dari dunia, karakter, dan aset yang sama. Inspirasi mekanik adalah eksplorasi bebas ala permainan avatar third-person; visualnya diorama 3D hangat dengan bentuk membulat dan detail buatan sendiri. Dunia berfungsi sebagai pelengkap kehidupan iman dan paroki nyata.

## 2. Tujuan, audiens, dan batasan
- Pengunjung umum: menikmati cerita, berjalan-jalan tanpa kurva belajar yang berat.
- Umat Emmaus: nantinya memiliki identitas/avatar, ikut menentukan perubahan, melihat hasil keputusan bersama, dan berpartisipasi dalam komunitas sesuai minat.
- Kreator/sutradara: nantinya menyusun adegan, kamera, dialog, animasi dan ekspor video dari satu dunia.
- Admin/pengelola: nantinya mengatur publikasi dunia, polling, moderasi dan data pengguna.
- Pendamping iman (rencana): meninjau materi rohani dan memandu kegiatan.

Kapasitas pengembangan awal difokuskan pada web responsif. Tidak ada kewajiban bergabung, berkomentar, berdonasi, atau berdoa untuk mengakses permainan. Interaksi tidak menjadi ukuran iman atau nilai seseorang. Emmaus fiksi tidak mengklaim status paroki, sakramen virtual, atau otoritas Gereja.

## 3. Matriks kebutuhan dan penerimaan
Status **AKTUAL** berarti ada pada source checkpoint. **RENCANA** belum tersedia. Hasil uji empiris khusus ditulis di Test Checklist.

| ID | Kebutuhan | Status | Kriteria penerimaan |
|---|---|---|---|
| F01 | Eksplorasi 3D web | AKTUAL | Desa dimuat, avatar terlihat, pemain dapat berjalan dan kembali ke tempat awal |
| F02 | Kontrol desktop & sentuh | AKTUAL | WASD/panah, joystick, lari, lompat, drag kamera, zoom berfungsi |
| F03 | Kamera third-person | AKTUAL | Mengikuti posisi pemain, berputar, menyesuaikan jarak dan ruangan; dialog dengan Nenek mengubah komposisi kamera |
| F04 | Tabrakan & jalan otomatis | AKTUAL | Dinding/penghalang utama tak dapat ditembus, tap permukaan valid dan tombol tujuan mencari rute |
| F05 | Dunia desa | AKTUAL | Kapel tua, rumah Nenek, rumah lain, jalan batu, pohon, lampu dan taman tampak |
| F06 | NPC | AKTUAL | Nenek menghadap/melambaikan tangan, Pak Yus berjalan dan dapat disapa |
| F07 | Interior | AKTUAL | Masuk/keluar rumah dan kapel lewat interaksi; interior sebagai area terpisah |
| F08 | Cerita bab pertama | AKTUAL | Sapa Nenek, masuk kapel, duduk, kembali dan selesaikan dialog |
| F09 | Interaksi opsional | AKTUAL | Berdoa di depan altar, duduk/berdiri, lihat meja, sapa Pak Yus |
| F10 | Peta, misi, bantuan | AKTUAL | Peta skematik, jarak/tanda tujuan, jalan ke tujuan, pintasan lokasi, pengaturan kamera |
| F11 | Suara | AKTUAL | Suara bawaan mati, dapat diaktifkan; langkah, burung sintetis, bunyi lonceng |
| F12 | Progres | AKTUAL | Tahap cerita 0–4 dipertahankan di browser; reset memerlukan konfirmasi; posisi kembali ke jalan |
| F13 | Render alternatif | AKTUAL | WebGL 2 jika context tersedia, alternatif rasterisasi CPU berbasis Canvas 2D jika tidak tersedia |
| F14 | Lingkungan dinamis | RENCANA v0.2 | Aktivitas warga, angin/daun, waktu dan cuaca dapat berubah dengan performa layak |
| F15 | Sistem adegan | RENCANA | Timeline dapat menggerakkan karakter, dialog, gestur dan kamera tanpa edit kode tiap episode |
| F16 | Editor dunia | RENCANA | Letakkan/pindah bangunan, objek, lampu, portal dan jalur; validasi collision; pratinjau perubahan |
| F17 | Perekaman | RENCANA | Adegan dapat direkam/dirender vertikal 9:16 dan diekspor menggunakan aset yang sama |
| F18 | Keanggotaan | RENCANA | Identitas dan avatar dengan izin pengguna, simpan progres server, kontrol privasi |
| F19 | Multiplayer | RENCANA | Pemain bersama pada dunia yang sama, sinkronisasi posisi dan tindakan dengan kontrol akses |
| F20 | Polling & komentar | RENCANA | Usulan, kandidat visual, waktu voting, aturan yang jelas, moderasi, hasil terverifikasi |
| F21 | Konstruksi gereja | RENCANA | Hasil voting diterjemahkan ke revisi dunia; versi, tanggal, dan alasan keputusan dapat ditelusuri |
| F22 | Kegiatan komunitas | RENCANA | Jadwal/tautan Zoom, pendalaman iman, intensi doa sukarela serta akses sesuai peran |

## 4. Alur bab pertama (aktual)
1. Pemain datang di jalan desa, melihat lingkungan sore hari dan penanda tujuan Nenek.
2. Dekati Nenek; jalankan percakapan tentang kapel tua dan keluarga yang pindah. Setelah dialog selesai, tujuan menuju kapel.
3. Dekati pintu, pilih Masuk kapel; interior muncul dengan altar, bangku kayu dan kaca patri.
4. Duduk di bangku; selesaikan dua baris refleksi. Pemain bisa berdiri, berdoa, keluar dan melanjutkan.
5. Kembali ke Nenek; dialog menyampaikan rencana mengajak orang pulang dan membersihkan halaman esok hari.
6. Status Bab pertama selesai; eksplorasi tetap terbuka. Rumah Nenek, meja teh dan Pak Yus adalah interaksi opsional.
7. Peta memberi pintasan ke luar lokasi. Progres disimpan di perangkat, bukan di akun pusat.

## 5. Persyaratan UX
- Dunia adalah layar utama. HUD kompak, tidak menutupi karakter/kapel. Judul lokasi, waktu, tujuan, jarak, tiga tombol atas; joystick kiri dan aksi kanan bawah pada layar sentuh.
- Tombol aksi muncul berdasarkan kedekatan/keadaan, dialog mudah dibaca dalam bahasa Indonesia. Kamera bebas melalui drag; orientasi potret dan lanskap tetap dapat dimainkan.
- Beri umpan balik ketika loading gagal atau rute terhalang. Pengaturan memberi reset yang eksplisit; membuka dialog memutus input gerak.
- Waktu nyata, cuaca, kontrol akses anggota dan pengelolaan polling belum mempunyai UX produksi; spesifikasikan sebelum membangun.

## 6. Data dan partisipasi ke depan (usulan)
Kelak simpan worldRevision, worldAsset, character/avatar, participant, proposal, poll, vote, decision, episode, activity, serta audit log. Identitas TikTok dan nama publik ditampilkan hanya dengan persetujuan; data intensi doa dibatasi atau dianonimkan sesuai pilihan. Awali komentar dengan kurasi/manual import dari sumber yang diizinkan; integrasi otomatis tergantung akses resmi platform. Suara unik mengikuti aturan yang diumumkan; tetapkan tie-break dan jadwal sebelum voting. Hasil polling adalah keputusan desain dalam ruang lingkup yang diperbolehkan, dengan peninjauan artistik, teknis, dan liturgis sebelum dipublikasikan. Tidak perlu saldo, hadiah atau donasi di v0.2.

## 7. Kualitas dan pengukuran
Baseline tidak memiliki telemetry, angka FPS terukur, SLA atau kapasitas pengguna yang divalidasi. Target usulan tahap berikutnya: gerak responsif, tidak ada soft-lock misi, peta/dialog nyaman di layar ponsel dan desktop, aset tetap ringan, semua rute kritis lolos regresi. Tetapkan perangkat minimum dan target FPS (misalnya 30 pada perangkat target) setelah benchmark nyata. Ukur waktu muat dingin, FPS saat berjalan, penggunaan memori, crash/render failure, tingkat penyelesaian bab dan umpan balik kualitatif tanpa mengumpulkan data pribadi berlebihan.

## 8. Manajemen perubahan
v0.1.0 adalah checkpoint yang dipuji pengguna. Jangan mengganti model, gaya visual, nama desa, mekanika, atau urutan narasi secara menyeluruh tanpa keputusan eksplisit. Ambil snapshot sebelum perubahan; satu fokus per versi; lakukan regresi di lingkungan terisolasi. Publikasikan setelah review pengguna dan checklist lulus. v0.2 fokus membuat desa hidup dengan kualitas visual lebih baik dan menjaga bab pertama.
