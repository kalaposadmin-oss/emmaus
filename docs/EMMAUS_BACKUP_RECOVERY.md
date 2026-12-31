# EMMAUS — Backup dan recovery

## Checkpoint
v0.1.0 · 30 Desember 2026 (WIB). Source asli 30 file tracked dari commit 773c79393e7af7efa4b3c7789cd72dcacd0da4dc. Sites project appgprj_6b34b4d81478819195bcd8469e279ffd; version 1; URL https://desa-emmaus.dynamicapron512.chatgpt.site. Semua file runtime dalam dist dan vendor disertakan. Jangan mengubah source checkpoint.

## Isi paket
- source/: ekspor byte asli Git, termasuk file tersembunyi .gitignore dan .openai/hosting.json, README awal, generator, dependencies lock, script verify dan build statis.
- checkpoint/EMMAUS_v0.1.0.bundle: repositori Git dengan commit dan tag v0.1.0 serta main, tanpa .git/config atau token akses.
- checkpoint/deployed-v1.tar.gz: paket deployment lokal yang digunakan saat rilis. 23 file di dalamnya telah dibandingkan dengan source (manifest deployment terletak di dist/.openai). Hash konten pada layanan hosting merupakan representasi server; tidak diasumsikan sama dengan gzip lokal.
- docs/, README.md dan references/: dokumentasi, referensi visual dan screenshot pengguna. Screenshot bersifat privat dan berisi sekitar jendela browser.
- SHA256SUMS.txt: hash setiap file dalam paket (kecuali file manifest itu sendiri).
- checkpoint/RECOVERY_REPORT.txt: hasil pemeriksaan.

Node_modules, cache sistem, token, secret, kredensial, histori browsing, dan progres di localStorage pengguna tidak termasuk. Semua dependensi runtime disalin asli dalam dist/vendor sehingga npm install tidak diperlukan untuk menjalankan. Registry dependencies untuk pembangunan ulang tercatat di lockfile. Tidak ada integrasi database atau aset lain yang harus diunduh.

## Pemulihan sederhana ke laptop Windows
1. Unduh ZIP ke folder di luar folder proyek yang sedang digunakan, simpan salinan lain di disk/drive pribadi. Extract All.
2. Buka PowerShell di folder EMMAUS_v0.1.0/source. Pastikan Python 3 tersedia dengan py --version.
3. Jalankan server sementara:
```powershell
py -3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```
4. Buka http://127.0.0.1:8080 di Chrome atau Edge. Untuk berhenti, tekan Ctrl+C di terminal. Bila port terpakai, ganti 8080 dengan 8081 di command dan URL.
5. Mainkan bab pertama kembali. Storage origin lokal tidak mengambil progres dari situs publik/pribadi. Jangan buka index.html langsung via file://, karena loader membutuhkan HTTP dan ES modules.
6. Jika Python tidak tersedia, pasang Python dari sumber resmi atau gunakan server HTTP statis lokal yang sudah dimiliki. Internet tidak perlu setelah perangkat dan server siap.

Linux/macOS:
```bash
cd EMMAUS_v0.1.0/source
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

## Pemeriksaan integritas
Linux/macOS dari root paket: `sha256sum -c SHA256SUMS.txt` (macOS dapat memakai `shasum -a 256 -c SHA256SUMS.txt`). Di PowerShell dari root paket:
```powershell
Get-Content .\SHA256SUMS.txt | ForEach-Object {
    if ($_ -match '^([a-f0-9]{64})  (.+)$') {
        $expected = $Matches[1]
        $path = $Matches[2]
        if (!(Test-Path -LiteralPath $path) -or
           (Get-FileHash -Algorithm SHA256 -LiteralPath $path).Hash.ToLower() -ne $expected) {
            throw "Hash mismatch: $path"
        }
    }
}
```
Jika hash tidak cocok, simpan bukti, pulihkan dari salinan lain. Jangan overwrite situs aktif.

## Pulihkan Git untuk pengembangan berikutnya
Dari root backup, buat checkout baru:
```bash
git clone -b main checkpoint/EMMAUS_v0.1.0.bundle emmaus-dev
cd emmaus-dev
git show --no-patch v0.1.0
git switch -c emmaus-v0.2 v0.1.0
node verify.mjs
```
Node modern diperlukan untuk menjalankan generator/verify; versi uji Node 24.24.0. `node village.mjs` akan menulis ulang ketiga BIN/JSON; lakukan hanya di salinan kerja. Untuk menginstal paket pengembangan jika diperlukan, gunakan npm ci dari lockfile. Vendor asli tetap acuan. README dan docs tambahan disimpan di luar ekspor source agar commit asli dapat diaudit; salin docs ke branch pengembangan jika diinginkan.

## VPS dan GitHub (rencana)
- Simpan bundle/ZIP di laptop dan penyimpanan berbeda, serta repo Git privat milik pengguna. ZIP ini tidak dengan sendirinya membuat repo GitHub atau backup VPS.
- Setelah GitHub private dibuat, clone bundle dan tambahkan origin repositori privat yang benar, lalu push main dan tag. Pastikan tidak ikut mempublikasikan screenshot privat atau konfigurasi kredensial; .openai/hosting.json hanya metadata situs.
- Untuk web VPS, gunakan dist/ pada Nginx/Caddy atau server statis. Jangan menayangkan root paket/source/docs/checkpoint. Siapkan TLS dan akses privat bila belum siap publik. Uji staging sebelum mengganti root aktif.
- Untuk mengembalikan Sites, pilih versi yang sudah disimpan sesuai ID versi asli. Jika perlu deploy ulang, gunakan paket dan source melalui workflow resmi Sites dengan otorisasi pemilik. Jangan mendaftarkan ID baru atau mengubah audience tanpa arahan pengguna.

## Rutin sebelum setiap rilis
1. Catat commit, build, world revision, aset dan deployment; cek working tree.
2. Buat tag/rekam checksum dan backup dari commit yang akan dirilis, sertakan aset hasil build dan docs terkini.
3. Ekstrak cadangan di lokasi baru, verifikasi hash, jalankan verify dan smoke HTTP/visual. Tetapkan catatan perangkat fisik.
4. Simpan ZIP/bundle di lokasi terpisah; konfirmasi pengguna sudah mengunduh. Jangan hapus backup versi yang masih mungkin diperlukan.
5. Rilis setelah review. Jika regresi, pull/tag checkpoint sebelumnya ke staging, verifikasi, lalu rollback target yang disetujui. Jangan jalankan perintah reset paksa atau overwrite produksi untuk recovery rutin.
