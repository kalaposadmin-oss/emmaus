# EMMAUS — Arsitektur teknis

## Baseline yang diverifikasi
Proyek website statis ES Modules dengan Three.js 0.180.0, HTML, CSS, JavaScript, Canvas 2D dan Web Audio. Font lokal Fraunces dan Nunito 5.2.6. Pengujian recovery memakai Node.js 24.24.0, Python 3.12.16, Git 2.56.1. Tidak ada bundler wajib, server aplikasi, database, login dalam permainan, fisika eksternal atau streaming multiplayer. Autentikasi privat situs adalah fitur hosting, terpisah dari gameplay.

## Struktur asli (source/ adalah ekspor Git tanpa perubahan)
| Berkas | Fungsi |
|---|---|
| .openai/hosting.json | Identitas proyek Sites dan direktori publik dist |
| package.json, package-lock.json | Deklarasi dan versi dependencies; type module |
| README.md | README asli |
| village.mjs | Generator desa, rumah, kapel, props, portal, collider, glow |
| light.mjs | Bake bayangan/warna, pengelompokan geometri spasial, kompresi |
| verify.mjs | Uji model biner, titik awal, rute, tabrakan, kamera dan transformasi karakter |
| dist/index.html | Canvas world/fx, HUD, joystick, dialog, modul utama |
| dist/game.css | Layout responsif, warna, font, overlay dan dialog |
| dist/game.js | Input, update loop, avatar/NPC, kamera, story state, peta, pengaturan |
| dist/engine.js | Loader area, mesh, shader, WebGLRenderer, fallback CPU, glow/partikel |
| dist/shapes.js | Impor Three.js; PRNG deterministik, helper geometri, grup transformasi, flush |
| dist/people.js | Generator avatar dan NPC, transformasi bagian tubuh dan pose |
| dist/motion.js | Collider persegi panjang terorientasi, ray kamera, BFS rute dan langkah |
| dist/sounds.js | Web Audio: oscillator, envelope, langkah/burung/bunyi lonceng |
| dist/{village,church,house}.bin | Geometri statis yang sudah dipanggang dan dikompresi gzip |
| dist/{village,church,house}.json | Metadata collider, glow, portal untuk tiap area |
| dist/desa.svg | Ikon/identitas visual desa |
| dist/vendor/ | Three.js core dan module versi minified, font WOFF2, lisensi |

## Diagram aktual
```mermaid
flowchart TD
  I["Input keyboard / pointer"] --> G["game.js"]
  G --> M["motion.js"]
  G --> P["people.js"]
  G --> E["engine.js"]
  G --> S["localStorage"]
  G --> A["Web Audio"]
  E --> W["Scene WebGL / Canvas CPU"]
  B["BIN + JSON per area"] --> E
  L["village.mjs + light.mjs"] --> B
```

## Format dan alur data
Generator memanggil helper geometri, menetapkan metadata collider/glow/portal, lalu bake warna dan membagi permukaan menjadi batch. Shader menggunakan vertex color dan fog, bukan material pencahayaan fisik penuh. Loader membaca dua file tiap area (fetch), mendekompresi BIN melalui DecompressionStream('gzip'), lalu membangun BufferGeometry per batch dan cache scene. Struktur per batch: header 2 uint32 LE (jumlah vertex, jumlah indeks), posisi int16 x/y/z (skala 1/300), warna RGB uint8, padding 1 byte bila jumlah vertex ganjil, indeks uint16. Tidak ada model GLB/FBX, tekstur raster atau aset audio eksternal yang perlu dipulihkan. Model orang dibentuk saat runtime.

Metadata block = [x,z,setengahLebar,setengahPanjang,rotasi,tinggi], glow = [x,y,z,radius], door = [x,z,targetRoom]. Sumbu ground XZ; Y vertikal. initColliders menambah margin bangunan dan collider Nenek. clearAt memeriksa batas dan benturan, stepPlayer membagi langkah maksimal sekitar 0,081 unit dan menguji sumbu terpisah. route melakukan pencarian breadth-first langkah 0,26 dengan 8 tetangga, batas antrean 30.000 dan pencegahan diagonal menembus sudut. Ini bukan navmesh fisika 3D.

## Runtime dan performa
go() berpindah scene, reset input, posisi, kamera dan visibilitas NPC; exterior dan interior terpisah. tick() memanggil update menggunakan waktu delta yang dibatasi. Kamera perspective, orientasi jarak/pitch menyesuaikan viewport dan ruangan; ray terhadap collider memperpendek boom, sempit dapat menyembunyikan avatar. Mode dialog Nenek memilih sudut pandang tersendiri. Jalan 2,594 unit/detik, lari 4,81; pose menggerakkan anggota tubuh. Peta skematik canvas menunjukkan lokasi yang ditentukan, bukan miniatur geometri real-time. Rendering memilih WebGL 2 jika context tersedia; fallback custom scanline rasterizer memakai z-buffer dan cache latar statis. Resolusi dinamis dibatasi saat gerak. Efek glow dan 80 partikel overlay pada canvas terpisah. Pada uji browser sebelumnya WebGL 2 tidak tersedia sehingga jalur CPU digunakan.

## State cerita
stage = 0–4; disimpan sebagai string di localStorage.emmausChapter. progress hanya maju; muat membaca nilai dan clamp. Saat reload posisi kembali ke pintu masuk, pengaturan dan posisi NPC tidak disimpan. Tidak ada backend. Storage lokal berbeda menurut origin/browser. Ulangi cerita menghapus key dengan konfirmasi. Dialog berbasis array pasangan pembicara/teks dan callback; stage 1 setelah bicara awal, 2 ketika masuk kapel, 3 setelah duduk dan refleksi, 4 setelah percakapan kembali ke Nenek.

## Arah arsitektur berikutnya (usulan)
1. Pertahankan instance world tunggal secara konseptual dengan world manifest berisi ID stabil untuk aset, transform, collision, portal dan revisi. Pisahkan definisi bab/dialog/adegan dari loop game tanpa kehilangan kompatibilitas.
2. Standarisasi API pose/action dan NPC path; bake tetap digunakan atau tambahkan pencahayaan dinamis dengan kualitas rendah/tinggi yang bisa diuji.
3. Studio berbasis editor scene dengan staging revision, undo/redo, validasi pipeline, timeline keyframe dan export. Jangan menulis perubahan langsung ke dunia publik.
4. Jika kebutuhan bersama muncul, tambahkan autentikasi, backend yang menyimpan world revision dan anggota, audit log, polling, penyimpanan progres. Multiplayer dengan server otoritatif dan sinkronisasi posisi merupakan fase terpisah.
5. Proses build video kelak mengekspor frame/voice original/yang berizin dari adegan dan world revision sama. Pilihan teknologi detail belum dikunci. Rapier, Blender/GLB, Colyseus atau PostgreSQL hanya kandidat, bukan dependensi saat ini.

## Deployment
Host saat ini Sites privat, static.directory=dist. Untuk lokal gunakan server HTTP statis, tanpa npm install; paket vendor tersedia. File .openai asli dipertahankan untuk jejak konfigurasi tetapi VPS independen hanya perlu folder dist. Penetapan domain, TLS dan backend di VPS adalah pekerjaan terpisah yang belum dilakukan.
