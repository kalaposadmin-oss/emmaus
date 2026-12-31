# EMMAUS — Roadmap

## Keputusan urutan
Web 3D playable dahulu, video dibuat dari dunia yang sama setelah fondasi dan studio siap. Perluasan gereja terjadi seiring perkembangan cerita dan partisipasi. Tidak ada tanggal rilis pasti selain checkpoint 30 Desember 2026.

| Versi/tahap | Status | Fokus dan hasil yang ditargetkan | Syarat keluar |
|---|---|---|---|
| v0.1.0 | Selesai sebagai prototipe | Desa 3D, kontrol, kamera, interior, tiga karakter, bab pertama, peta dan audio | Checkpoint source + aset, bukti alur cerita, backup restore |
| v0.2 — Desa hidup | Berikutnya (belum dimulai) | Aktivitas NPC, animasi/ekspresi; angin, daun, burung/kupu-kupu; opsi waktu/cuaca; audio, kamera, kapel/interior, performa | Bab pertama tetap lolos, visual dibanding baseline, benchmark HP/laptop |
| v0.3 — Cerita | Rencana | Data episode, dialog, ekspresi, sistem adegan dan lintasan karakter/kamera | Bab diuji dan dapat diulang dengan hasil konsisten |
| Studio awal | Rencana | Editor objek/karakter, timeline, kamera, penempatan bangunan, versioning | Staging dapat disimpan dan dikembalikan; perubahan sah diterapkan ke world |
| Produksi video | Rencana | Camera director, ekspor 9:16, narasi/efek berizin, draft untuk review | Episode dihasilkan dari revisi dunia yang dapat dikunjungi |
| Identitas Umat | Rencana | Akun, avatar, persetujuan nama, akses dan progres server | Privasi, kontrol akses, keamanan dan moderasi diuji |
| Partisipasi pembangunan | Rencana | Polling desain, komentar melalui kurasi, revisi dunia, audit hasil | Polling valid, keputusan visual diterapkan dan riwayat tersimpan |
| Eksplorasi bersama | Rencana | Multiplayer, posisi bersama, interaksi sopan dan batas kapasitas | Sinkronisasi, reconnect, kontrol spam dan load test |
| Kehidupan komunitas | Rencana | Jadwal pertemuan, Zoom, materi iman, intensi doa sukarela | Pendamping ditunjuk, persetujuan publikasi, privasi dan operasi jelas |

## Backlog v0.2 yang disarankan
P0: checkpoint/backup, pilih perangkat uji nyata; profil performa WebGL/fallback; pastikan input/peta/dialog, spawn dan portal tidak regress. P1: NPC sederhana dengan aktivitas di titik aman, animasi natural, ambience dan kondisi kapel sesuai narasi; kamera dan lingkungan dinamis terbatas. P2: pergantian waktu/cuaca yang dapat diuji, interior lebih detail, efek dedaunan dan satwa; quality settings bila diperlukan. Kurangi scope jika performa menurun. Semua fitur merupakan usulan prioritas hingga disetujui; jangan tambahkan multiplayer, polling, atau gereja besar diam-diam dalam v0.2.

## Proses versi
Catat kebutuhan → branch dari tag → kerjakan satu bagian → review source dan visual → checklist regresi → backup/tag → review dan rilis. Satu revisi dunia untuk semua mode pada masa depan. Simpan changelog, keputusan desain dan bukti pengujian bersama artefak. Pisahkan perubahan visual, gameplay, cerita dan data agar pemulihan terukur.
