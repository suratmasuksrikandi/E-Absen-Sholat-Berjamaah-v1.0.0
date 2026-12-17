# Panduan Instalasi — E-Absen Sholat Berjamaah v1.0.0

Aplikasi web untuk mencatat kehadiran sholat **Dhuha** dan **Dhuhur** berjamaah dengan memindai QR kartu siswa memakai HP guru.
Backend: Google Apps Script + Google Sheets. Frontend: situs statis di GitHub Pages (bisa dipasang di HP seperti aplikasi).

**Perkiraan waktu:** 45–60 menit untuk pemasangan pertama. **Dikerjakan di laptop/PC.**
**Yang dibutuhkan:** akun Google (milik sekolah/admin), akun GitHub, aplikasi Git.

---

## Gambaran singkat

| Bagian | Isi | Tempat |
|---|---|---|
| **A. Backend** | 8 berkas (`appsscript.json` + 7 berkas `.gs`) | Google Apps Script |
| **B. Frontend** | Satu ZIP berisi `index.html`, folder `css`, `js`, `vendor`, `icons` | GitHub Pages |
| **C. Masuk pertama** | Akun admin dibuat otomatis oleh setup | Aplikasi |
| **D. Setelan awal** | Nama sekolah → kelas → siswa → pengguna → sesi → cetak kartu | Aplikasi |

> **Penting:** berkas backend (`.gs`) **tidak** ikut di ZIP frontend dan **tidak** boleh diunggah ke GitHub.

---

## A. Backend (Google Apps Script)

### A1. Buat proyek
1. Buka <https://script.google.com> dengan akun Google yang akan menjadi **pemilik data** (disarankan akun sekolah, bukan pribadi guru).
2. Klik **Proyek baru** (*New project*). Ubah nama proyek menjadi `E-Absen Sholat Berjamaah`.
3. Klik ikon **⚙ Setelan Proyek** (*Project Settings*) di kiri → centang **Tampilkan berkas manifes "appsscript.json" di editor** (*Show "appsscript.json" manifest file in editor*).

### A2. Salin 8 berkas (urutan ini)
Di editor, klik berkas di daftar kiri, hapus isi lamanya (Ctrl+A → Delete), tempel isi baru, lalu **Ctrl+S**.

| # | Berkas | Cara | Fungsi |
|---|---|---|---|
| 1 | `appsscript.json` | Sudah ada → ganti isinya | Zona waktu WIB, izin, setelan Web App |
| 2 | `Config.gs` | Klik **⋮** di samping `Kode.gs` bawaan → **Ganti nama** → `Config` → tempel isi | Skema database, keamanan, setup |
| 3 | `Data.gs` | **+** → **Skrip** → beri nama → tempel isi | Akses Sheets, cache, data siswa/kelas/pengguna |
| 4 | `Absensi.gs` | **+** → **Skrip** | Sesi, pemindaian, laporan, statistik |
| 5 | `Notifikasi.gs` | **+** → **Skrip** | WhatsApp, email, buku kontak |
| 6 | `DocEngine.gs` | **+** → **Skrip** | Dokumen dari template Google Docs |
| 7 | `Migrasi.gs` | **+** → **Skrip** | Impor dari spreadsheet lama |
| 8 | `Kode.gs` | **+** → **Skrip** | Pintu masuk API dan login |

Saat membuat berkas baru, ketik nama **tanpa** `.gs` (Apps Script menambahkannya sendiri).

### A3. Jalankan setup (sekali saja)
1. Di bagian atas editor, pilih fungsi **`setupAppEnvironment`** pada menu dropdown, lalu klik **▶ Jalankan**.
2. Muncul jendela *Otorisasi diperlukan* → **Tinjau izin** → pilih akun Anda → bila muncul *"Google belum memverifikasi aplikasi ini"* klik **Lanjutan** → **Buka E-Absen Sholat Berjamaah (tidak aman)** → **Izinkan**.
   (Peringatan ini normal untuk skrip buatan sendiri.)
3. Tunggu sampai **Log eksekusi** (di bawah) menampilkan `✅ Setup selesai`.
4. **Catat dua akun di log — hanya tampil sekali:**
   ```
   🔐 AKSES DARURAT (catat sekarang, hanya tampil sekali): darurat / <sandi acak>
   👤 AKUN ADMIN PERTAMA (catat, hanya tampil sekali): admin / <sandi acak>
   ```
   Simpan di tempat aman (pengelola kata sandi atau kertas terkunci). **Jangan** kirim lewat grup WhatsApp.
   Jika terlewat: jalankan `resetAksesDarurat` untuk akun darurat baru; akun `admin` dapat diatur ulang oleh akun darurat dari menu **Pengguna**.

Setup membuat otomatis: folder Drive, spreadsheet database (14 lembar), pengaturan awal, akun admin & darurat, dan pemicu (trigger) latar belakang. **Aman dijalankan ulang** — tidak menimpa data.

### A4. Terbitkan sebagai Web App
1. Klik **Terapkan** (*Deploy*) → **Penerapan baru** (*New deployment*).
2. Klik ikon ⚙ di samping *Pilih jenis* → **Aplikasi web** (*Web app*).
3. Isi:
   - **Jalankan sebagai** (*Execute as*): **Saya** (*Me*)
   - **Yang memiliki akses** (*Who has access*): **Siapa saja** (*Anyone*)
4. Klik **Terapkan** → salin **URL aplikasi web** yang berakhiran **`/exec`**. Simpan URL ini untuk langkah B2.

> "Siapa saja" **tidak** berarti data terbuka: semua data hanya bisa diakses setelah login, dan tiap peran dibatasi di sisi server.

### A5. Tes koneksi
Buka URL `/exec` di tab baru. Harus tampil:
```json
{"success":true,"app":"E-Absen Sholat Berjamaah","v":"1.0.0","message":"API aktif. Gunakan POST."}
```

---

## B. Frontend (GitHub Pages)

### B1. Ekstrak ZIP
Klik kanan `e-absen-sholat-v1.0.0.zip` → **Extract All / Ekstrak Semua**. Anda mendapat folder **`e-absen-sholat-v1.0.0`**.
Buka folder itu. **Di dalamnya langsung terlihat** `index.html`, `config.js`, `manifest.json`, `sw.js`, dan folder `css`, `js`, `vendor`, `icons`.

### B2. Isi alamat server di `config.js`
Buka `config.js` dengan **Notepad**, ganti seluruh isinya dengan (tempel URL `/exec` dari A4):
```js
window.APP_CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/XXXXXXXX/exec'
};
```
Simpan (Ctrl+S). **Ini satu-satunya berkas yang perlu diubah.**

### B3. Siapkan GitHub dan Git
1. Buat akun di <https://github.com/signup> bila belum ada.
2. Pasang Git: <https://git-scm.com/download/win> (Next sampai selesai). Mac: ketik `git --version` di Terminal.
3. Buka PowerShell/Terminal, jalankan sekali (ganti dengan data Anda):
   ```
   git config --global user.name "Nama Anda"
   git config --global user.email "email@contoh.com"
   ```

### B4. Buat repository
<https://github.com/new> → **Repository name:** `e-absen-sholat` → pilih **Public** → **jangan** centang *Add a README* → **Create repository**.

### B5. Kirim ke GitHub — **perhatikan folder yang benar**
> ⚠️ **Folder yang dikirim adalah `e-absen-sholat-v1.0.0` (folder yang langsung berisi `index.html`)** — bukan folder di atasnya dan bukan folder `backend`.

1. Buka folder `e-absen-sholat-v1.0.0` di File Explorer. Klik kolom alamat, ketik `powershell`, tekan Enter (PowerShell terbuka tepat di folder itu).
2. **Cek dulu:** ketik `dir`. Baris yang terlihat **harus** mencakup `index.html`, `css`, `js`. Bila tidak → Anda di folder yang salah; jangan lanjut.
3. Jalankan **satu per satu**:
   ```
   git init
   git add .
   git commit -m "E-Absen Sholat v1.0.0"
   git branch -M main
   git remote add origin https://github.com/USERNAME-ANDA/e-absen-sholat.git
   git push -u origin main
   ```
   - Saat `push`, pilih **Sign in with your browser**. Jika diminta *Password*, GitHub tidak menerima kata sandi akun: buat **Personal Access Token** (<https://github.com/settings/tokens/new?scopes=repo>), centang `repo`, lalu tempel token sebagai password (karakter tidak tampak saat diketik — itu normal).
4. Berhasil bila ada `Writing objects: 100%` dan `[new branch] main -> main`. Di halaman repository harus terlihat `index.html` dan folder `css`, `js` **tanpa** berkas `.gs`.

> **Jangan** memakai tombol *Add file → Upload files* di web GitHub: struktur folder akan rata dan situs rusak.

### B6. Aktifkan GitHub Pages
1. Di repository: **Settings → Pages**.
2. **Source:** *Deploy from a branch* → **Branch:** `main`, folder `/ (root)` → **Save**.
3. Tunggu 1–2 menit, muat ulang halaman sampai tertulis *"Your site is live at https://USERNAME.github.io/e-absen-sholat/"*. Centang **Enforce HTTPS** (wajib: kamera hanya bekerja di HTTPS).

Setiap kali Anda mengulang `git add .` → `git commit -m "..."` → `git push`, situs diperbarui otomatis.

---

## C. Masuk pertama
Buka alamat situs → masuk dengan `admin` dan sandi dari log A3. **Segera ganti sandi:** menu **Profil → Ganti kata sandi**.
Simpan akun `darurat` sebagai cadangan (jangan dipakai harian).

## D. Setelan awal (urutan disarankan)
1. **Pengaturan → Umum:** isi **nama sekolah**, unggah **logo**, atur **batas terlambat** bawaan (mis. 15 menit).
2. **Data Kelas → Tambah Kelas:** buat semua kelas (VII-A, VIII-B, …) dan isi wali kelas.
3. **Data Siswa → Impor Excel:** unduh *Template Excel*, isi (NIS, Nama, Kelas, JK, WA_Orang_Tua), unggah. Sistem memindai dulu (*dry-run*) dan menampilkan baris bermasalah sebelum menulis apa pun. Kelas yang belum ada dapat dibuat otomatis.
4. **Pengguna:** buat akun **Guru** (pemindai), **Wali Kelas** (pilih kelas yang dipantau), dan **Orang Tua** (pilih anaknya). Sandi awal dibuat otomatis dan ditampilkan **sekali**.
5. **Cetak Kartu:** pilih kelas → **Unduh PDF Kartu** → cetak, potong, laminasi. QR berisi kode unik siswa (bukan NIS).
6. **Sesi Sholat → Buat Sesi:** pilih tanggal, jenis (Dhuha/Dhuhur), jam, dan batas terlambat → *Simpan*. Sesi hari ini otomatis berstatus **Buka**.
7. **Uji coba:** minta 1–2 guru memindai 20–30 kartu (termasuk dengan sinyal lemah) **sebelum** dipakai seluruh sekolah.

## Pemakaian harian
| Peran | Yang dilakukan |
|---|---|
| **Guru** | Buka aplikasi → **Pindai** → arahkan kamera ke QR kartu. Tombol **Uzur** untuk siswi berhalangan; **Lihat Daftar** untuk koreksi manual. |
| **Admin** | **Sesi Sholat** → buka/tutup sesi. Saat **Tutup**, siswa yang belum terpindai otomatis *Tidak Hadir*. Unduh **Laporan** (Excel/PDF), lihat **Statistik**. |
| **Wali Kelas** | **Kelas Saya**: ringkasan hari ini, siswa yang perlu pembinaan, laporan kelas. |
| **Orang Tua** | Melihat persentase, kalender, dan riwayat anaknya. |

**Pasang di HP:** buka situs di Chrome → menu ⋮ → *Instal aplikasi* (iPhone: Safari → Bagikan → *Tambah ke Layar Utama*). Atau lewat **Profil → Pasang Aplikasi**.

## Fitur opsional
- **Notifikasi WhatsApp ke orang tua (Fonnte):** *Pengaturan → Notifikasi* → tempel token Fonnte → nyalakan saklar. Semua saklar **mati secara bawaan**. Pesan "tidak hadir" dikirim bertahap lewat antrean setelah sesi ditutup.
- **Blast pengumuman & buku kontak:** *Pengaturan → Kontak & Blast*. Kontak *opt-out* otomatis dilewati.
- **Dokumen dari template:** *Pengaturan → Dokumen* → tambah template Google Docs berisi `{{NAMA}}`, `{{KELAS}}`, `{{PERSEN}}`, dst. Buat dokumen dari tombol 📄 di halaman Laporan.
- **Impor dari spreadsheet lama:** *Pengaturan → Migrasi Data* (Kelas & Siswa; sumber hanya dibaca).

## Keamanan — ringkas
- Sandi disimpan sebagai hash berulang + garam; token sesi bertanda tangan HMAC; kunci rahasia hanya di *Script Properties*.
- Hak akses dicek **di server** pada setiap permintaan (bukan hanya disembunyikan di layar).
- 5× salah sandi mengunci akun 15 menit. Ganti sandi / nonaktifkan akun langsung mencabut sesi lama.
- Nilai Excel yang berawalan `=`, `+`, `-`, `@` dinetralkan agar tidak dieksekusi sebagai rumus.
- **Jangan membagikan spreadsheet database** (berisi hash sandi pengguna). Simpan hanya untuk admin.

## Pemeliharaan
- **Memperbarui kode backend:** ubah berkas di editor → **Terapkan → Kelola penerapan → ✏ → Versi: Versi baru → Terapkan**. URL `/exec` tetap sama.
- **Arsip per semester:** lembar `Absensi` bertambah ±1.000 baris/hari. Laporan satu semester penuh masih nyaman; untuk beberapa tahun, salin spreadsheet sebagai arsip lalu kosongkan lembar `Absensi` dan `Sesi` di database aktif.
- **Cadangan:** *File → Buat salinan* pada spreadsheet database, sebulan sekali.
- **Kuota Google:** pemindaian ±1.000/hari jauh di bawah batas. Email harian ≈ 100 (akun biasa) / 1.500 (Workspace).

## Pemecahan masalah
| Gejala | Penyebab & perbaikan |
|---|---|
| Layar *"Aplikasi belum dihubungkan ke server"* | `config.js` belum diisi / URL salah (harus berakhiran `/exec`). |
| Halaman putih / 404 di GitHub Pages | `index.html` tidak di root repository. Lihat B5 langkah 2; ulangi `git push` dari folder yang benar (`git push -f origin main` bila perlu). |
| Tampilan tanpa gaya (CSS/JS 404) | Struktur folder rata (diunggah lewat web). Ulangi lewat terminal (B5). |
| *Tidak ada koneksi ke server* padahal online | Penerapan Web App belum "Siapa saja", atau URL `/exec` lama. Terapkan ulang (A4). |
| Setelah mengubah kode, perilaku lama masih muncul | Belum membuat **Versi baru** pada penerapan. |
| Kamera tidak menyala | Situs harus **HTTPS** dan izin kamera diberikan. Gunakan **Ketik kode manual** sebagai cadangan. |
| *Kode tidak dikenali* | Kartu dari siswa lain/sekolah lain, atau siswa dihapus. Cetak ulang kartu. |
| *Sesi bukan untuk hari ini* | Sesi hanya menerima pindai pada tanggalnya. |
| Lupa sandi admin | Masuk dengan akun **darurat** → *Pengguna* → atur ulang sandi admin. |
| Lupa sandi darurat | Editor Apps Script → jalankan `resetAksesDarurat`. |
| *Server sibuk* | Banyak penulisan bersamaan; coba lagi beberapa detik. Pindaian offline otomatis dikirim ulang. |

## Yang perlu Anda ketahui (batasan jujur)
- **Cara pengujian:** backend diuji di simulator Google Apps Script (111 uji, termasuk beban 500 siswa dan eksekusi "dingin" tiap permintaan), antarmuka diuji dengan 90 uji otomatis, dan seluruh aplikasi dijalankan di peramban **Chromium** (23 uji, layar desktop 1366 px dan HP 390 px, termasuk kamera virtual yang memutar QR siswa). **Belum** diuji di akun Google, jaringan sekolah, dan HP Anda — karena itu **wajib uji coba terbatas** (D7) sebelum dipakai penuh.
- **Pemindaian kamera:** terbukti membaca QR dari video uji, tetapi belum pada kartu cetak dan HP nyata. Pencahayaan, ukuran cetak, dan kualitas laminasi sangat berpengaruh. Chrome Android memakai pembaca bawaan bila tersedia; iPhone/Safari memakai pembaca cadangan yang lebih lambat. Tombol **Ketik kode manual** selalu tersedia.
- **Tampilan:** mengikuti desain Google Stitch dan diperiksa lewat tangkapan layar Chromium, tidak dibandingkan piksel-per-piksel. Font dan ikon dimuat dari Google Fonts (butuh internet saat pertama dibuka, lalu tersimpan di perangkat).
- **Penetralan rumus** (apostrof di depan teks berawalan `=`) mengandalkan perilaku Google Sheets; standar, tetapi belum diverifikasi di akun Anda.
- **Foto siswa** tampil di layar tetapi **tidak dicetak** di PDF kartu.
- Akun **Orang Tua** dibuat oleh Admin (belum ada pendaftaran mandiri); satu akun bisa dihubungkan ke beberapa anak.
- **Penggabungan kontak ganda** (*merge*) belum tersedia; kontak ganda hanya ditandai.
- **Laporan satu semester penuh** (±120.000 baris absensi) membaca banyak data dan bisa memerlukan beberapa detik pada pemanggilan pertama; hasilnya di-cache 5 menit. Gunakan arsip semester bila data bertahun-tahun.
