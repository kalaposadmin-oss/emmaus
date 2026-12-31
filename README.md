# Desa Emmaus

Prototipe web 3D satu pemain untuk bab **Pulang ke Emmaus**, dibuat dengan Three.js. Pemain dapat berjalan di desa, menyapa Nenek, masuk ke rumah dan kapel, duduk, lalu melanjutkan cerita. Progres bab tersimpan di `localStorage` pada perangkat pemain.

## Status v0.1.0

Yang sudah ada: eksplorasi desa, karakter dan animasi, interaksi dialog, rumah dan kapel, kontrol keyboard serta simulator sentuh, dan penyimpanan progres lokal.

Yang masih berupa rencana: akun umat, desa bersama, multiplayer, polling desain, pendalaman iman bersama, kontribusi pembangunan gereja, dan kunjungan nyata.

## Jalankan di komputer

Python 3 sudah cukup untuk menyajikan build statis. Dari folder repository:

```bash
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Di Windows PowerShell, gunakan `py -3 -m http.server 8080 --bind 127.0.0.1 --directory dist`. Buka <http://127.0.0.1:8080>. Hentikan server dengan `Ctrl+C`.

## Struktur utama

- `dist/` — aplikasi siap disajikan beserta model dan aset runtime.
- `village.mjs`, `light.mjs` — generator model desa dan pencahayaan.
- `verify.mjs` — pemeriksaan struktur dan rute cerita.
- `docs/` — spesifikasi, cerita, arsitektur, panduan visual, inventaris, roadmap, perubahan, pemulihan, dan checklist.
- Tag Git `v0.1.0` — source baseline asli yang dipulihkan dari checkpoint.

## Dokumen proyek

- [PRD](docs/EMMAUS_PRD.md)
- [Project Bible](docs/EMMAUS_PROJECT_BIBLE.md)
- [Arsitektur](docs/EMMAUS_ARCHITECTURE.md)
- [Panduan visual](docs/EMMAUS_VISUAL_GUIDELINES.md)
- [Inventaris dunia](docs/EMMAUS_WORLD_INVENTORY.md)
- [Roadmap](docs/EMMAUS_ROADMAP.md)
- [Changelog](docs/EMMAUS_CHANGELOG.md)
- [Backup dan pemulihan](docs/EMMAUS_BACKUP_RECOVERY.md)
- [Checklist pengujian](docs/EMMAUS_TEST_CHECKLIST.md)

Source dan visual permainan tidak diubah saat menyiapkan repository ini. Informasi aktual dan rencana dijelaskan terpisah di dokumen proyek.
