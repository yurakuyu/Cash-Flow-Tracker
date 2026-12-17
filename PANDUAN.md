# Panduan Lengkap: dari Kode sampai Rilis di Play Store

Perkiraan waktu: sekitar 3 minggu, hampir semuanya menunggu (closed test 14 hari + review Google).
Pekerjaan aktif kamu cuma beberapa jam.

## Gambaran alur
1. Siapkan identitas aplikasi, lalu upload ke GitHub
2. Tes APK di HP kamu
3. Buat kunci tanda tangan (keystore), simpan di GitHub Secrets
4. Build file AAB release lewat GitHub Actions
5. Hosting kebijakan privasi (GitHub Pages)
6. Daftar akun Google Play Developer
7. Buat aplikasi di Play Console + isi semua deklarasi + store listing
8. Closed testing: minimal 12 tester selama 14 hari berturut-turut
9. Ajukan akses produksi, kirim ke review, rilis

---

## 1. Siapkan identitas dan upload ke GitHub
Identitas project ini sudah disiapkan:
- Nama aplikasi: `Cash Flow Tracker`
- Android application ID: `com.yuraku.cashflowtracker`
- Email kontak: `yurakustory@gmail.com`
- Nama repository yang disarankan: `cash-flow-tracker`

1. Ekstrak ZIP project. Buka folder `cashflow-apk`.
2. Identitas di `capacitor.config.json` dan email/tanggal di `docs/privacy-policy.html` sudah diperbarui. Jangan mengganti `appId` lagi setelah aplikasi dipublikasikan.
3. Buat repository GitHub bernama `cash-flow-tracker`. Untuk menggunakan GitHub Pages gratis, pilih **Public**. Jangan centang opsi untuk menambahkan README, .gitignore, atau license karena file tersebut sudah ada di project.
4. Cara paling aman untuk mengupload semua file termasuk folder tersembunyi `.github`: gunakan GitHub Desktop. Clone repository kosong ke komputer, salin SEMUA ISI folder `cashflow-apk` (termasuk `.github`) ke folder repository hasil clone, lalu Commit to main dan Push origin. Alternatifnya, aktifkan View > Show > Hidden items di File Explorer sebelum mengupload.
5. Pastikan di halaman utama repository terlihat `capacitor.config.json`, `package.json`, serta folder `.github`, `assets`, `docs`, `scripts`, `src`, dan `store`.

Catatan: Jangan upload ZIP sebagai satu file. Yang harus masuk ke repository adalah isi folder project.


## 2. Tes APK di HP
1. Tab Actions > "Build APK (tes di HP)" > Run workflow. Tunggu hijau (5 sampai 10 menit).
2. Buka run tersebut > Artifacts > unduh `cash-flow-tracker-apk` > ekstrak > kirim `app-debug.apk` ke HP > install.
3. Tes semuanya: tambah, edit, hapus, filter, Export Excel (cek menu Share muncul dan file bisa dibuka), Import Excel.
4. Ambil minimal 2 screenshot layar HP (nanti dipakai di Play Store; lebih baik 4 sampai 6).
   Gunakan data contoh, bukan data pribadi.

Kalau ada yang perlu diubah, kabari saya, nanti kodenya saya revisi.

## 3. Buat keystore (kunci tanda tangan) dan simpan di GitHub Secrets
Keystore adalah "kunci" yang membuktikan update aplikasi memang dari kamu.

### 3a. Buat keystore
Pilih salah satu:
- **Android Studio** (paling mudah): menu Build > Generate Signed App Bundle > Android App Bundle >
  Create new... isi lokasi file `upload-keystore.jks`, password, dan alias `upload`. Setelah file dibuat, batalkan wizard-nya.
- **Command line** (butuh JDK, `keytool` ikut di dalamnya):
  ```
  keytool -genkeypair -v -keystore upload-keystore.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
  ```
  Isi password (catat!) dan data nama/organisasi (bebas).

Simpan `upload-keystore.jks` + password di TIGA tempat aman (password manager, flashdisk, cloud pribadi).
Jangan taruh di folder proyek yang di-upload ke GitHub.

### 3b. Ubah ke teks base64 (Windows PowerShell)
```
[Convert]::ToBase64String([IO.File]::ReadAllBytes("upload-keystore.jks")) | Set-Clipboard
```
Hasilnya otomatis ada di clipboard.

### 3c. Isi GitHub Secrets
Repo > Settings > Secrets and variables > Actions > New repository secret. Buat 4 secret:

| Nama | Isi |
|---|---|
| `KEYSTORE_BASE64` | tempel hasil base64 tadi |
| `KEYSTORE_PASSWORD` | password keystore |
| `KEY_ALIAS` | `upload` (atau alias yang kamu pilih) |
| `KEY_PASSWORD` | password key (sama dengan password keystore jika kamu hanya mengisi satu) |

## 4. Build AAB release
1. Actions > "Release AAB (untuk Play Store)" > Run workflow > isi `version_name` (mis. `1.0.0`) > Run.
2. Setelah hijau, unduh artifact `cash-flow-tracker-aab` > ekstrak > dapat `app-release.aab`.
3. Setiap kali workflow dijalankan, `versionCode` naik otomatis, jadi update berikutnya tidak bentrok.

Catatan: karena repo public, artifact bisa diunduh akun GitHub lain. AAB-nya tidak berisi rahasia,
dan keystore tidak pernah ikut di-upload.

Kode sudah menargetkan Android 16 (API 36), sesuai syarat Google untuk aplikasi baru mulai 31 Agustus 2026.

## 5. Hosting kebijakan privasi (wajib untuk Play Store)
1. Repo > Settings > Pages > Source: "Deploy from a branch" > Branch `main`, folder `/docs` > Save.
2. Tunggu 1 sampai 2 menit. Alamatnya kurang lebih:
   `https://USERNAME.github.io/cash-flow-tracker/privacy-policy.html` (ganti USERNAME dengan username GitHub kamu).
3. Buka alamat itu di browser dan pastikan halamannya tampil. Alamat inilah yang diisi di Play Console.

## 6. Daftar Google Play Developer
1. Buka play.google.com/console, login dengan akun Google yang akan dipakai jangka panjang.
2. Pilih tipe akun **Personal** (perorangan). Akun organisasi butuh D-U-N-S dan lebih ribet.
3. Bayar biaya pendaftaran sekali bayar (sekitar US$25; cek jumlah terbaru di halaman pendaftaran).
   Siapkan kartu debit/kredit yang aktif untuk transaksi internasional.
4. Selesaikan verifikasi identitas (KTP/paspor), nomor telepon, dan alamat. Prosesnya bisa memakan waktu beberapa hari.

Penting untuk akun personal baru (dibuat setelah 13 November 2023): wajib closed test 12 tester x 14 hari
sebelum bisa produksi (langkah 8).

## 7. Buat aplikasi di Play Console
Create app, lalu:
- App name: `Cash Flow Tracker` (maks. 30 karakter)
- Default language: Indonesia
- App or game: App
- Free or paid: Free (gratis tidak bisa diubah jadi berbayar nanti)
- Centang deklarasi kebijakan.

### Deklarasi yang harus diisi (menu Dashboard > Set up your app)
Nama menu bisa sedikit berbeda, tapi isinya kira-kira:
- **Privacy policy**: tempel URL dari langkah 5.
- **App access**: "All functionality is available without special access".
- **Ads**: tidak ada iklan.
- **Content rating**: isi kuesioner IARC. Kategori utilitas/produktivitas; jawab "Tidak" untuk kekerasan, konten dewasa, judi, dll.
- **Target audience**: pilih 18 tahun ke atas (supaya tidak masuk kebijakan Families).
- **Data safety**: aplikasi tidak mengumpulkan maupun membagikan data pengguna, jadi jawab tidak untuk
  "collect or share required user data types". Data hanya disimpan lokal di perangkat.
- **Financial features**: jika diminta, pilih opsi yang menyatakan aplikasi tidak menyediakan fitur finansial
  (aplikasi hanya pencatatan manual). Baca teks pilihan di layar dengan teliti.
- **Government apps / News / Health**: jawab bukan.
- **Category**: Finance (atau Productivity) + email kontak.

## 8. Store listing (teks siap salin)
**Short description (maks. 80 karakter):**
`Catat pemasukan & pengeluaran, lihat saldo, export & import Excel. Offline.`

**Full description:**
```
Cash Flow Tracker adalah pencatat arus kas sederhana untuk mencatat pemasukan dan pengeluaran harianmu.

FITUR
- Catat, edit, dan hapus transaksi dengan cepat
- Ringkasan total pemasukan, pengeluaran, dan saldo
- Grafik pengeluaran per kategori
- Filter per bulan, jenis transaksi, dan pencarian
- Export laporan ke Excel (.xlsx): sheet Transaksi, Ringkasan Bulanan, dan Per Kategori
- Import dari file Excel hasil export
- Data tersimpan di HP, tanpa akun, tanpa iklan

PRIVASI
Semua data hanya ada di perangkatmu. Aplikasi tidak mengirim data ke server mana pun.
```
**Aset gambar** (sudah dibuatkan di folder `store/`):
- App icon 512x512: `store/icon-512.png`
- Feature graphic 1024x500: `store/feature-graphic-1024x500.png`
- Screenshot HP: minimal 2, ambil dari aplikasi yang sudah terpasang (langkah 2).

## 9. Closed testing (syarat akun personal baru)
1. Testing > Closed testing > buat track (atau pakai yang default) > tab Testers > buat daftar tester.
   Pakai daftar email Gmail atau Google Group.
2. Create new release > upload `app-release.aab` > isi release notes > Save > Review > Start rollout.
   Saat upload pertama, Google otomatis mengaktifkan Play App Signing (biarkan default).
3. Salin link opt-in dari tab Testers dan kirim ke tester.
4. Tester harus: buka link, klik "Become a tester", lalu install aplikasi dari Play Store.
5. Syaratnya: minimal 12 tester tetap opt-in terus-menerus selama 14 hari. Rekrut 15 sampai 20 orang
   (teman, keluarga, penonton channel Yuraku Story) sebagai cadangan, karena kalau jumlahnya turun di
   bawah 12 hitungan bisa ulang. Minta mereka benar-benar membuka aplikasinya dan memberi masukan.
6. Opsional tapi disarankan: rilis satu update kecil di tengah masa uji.

Tips: sebelum closed test, kamu bisa coba track **Internal testing** dulu (cepat, tanpa review lama) untuk
memastikan AAB bisa terpasang dari Play Store.

## 10. Ajukan produksi dan rilis
1. Setelah 14 hari terpenuhi, di Dashboard muncul tombol **Apply for production**. Jawab pertanyaan singkat
   tentang pengujian, aplikasi, dan kesiapan produksi.
2. Tunggu persetujuan akses produksi.
3. Production > Create new release > upload AAB (bisa AAB yang sama atau yang lebih baru) > Review > Send for review.
4. Review Google bisa memakan waktu beberapa hari, kadang lebih lama untuk akun baru. Status terlihat di Publishing overview.
5. Setelah disetujui, aplikasi tayang di Play Store.

## 11. Update aplikasi ke depannya
1. Ubah kode (atau minta saya merevisinya), upload ke GitHub.
2. Jalankan workflow "Release AAB" dengan `version_name` baru (mis. `1.0.1`).
3. Di Play Console: Production > Create new release > upload AAB baru > kirim review.
4. Setiap tahun Google menaikkan syarat target API. Naikkan versi Capacitor saat itu supaya tetap lolos.

## 12. Store listing bahasa Inggris (opsional, disarankan)
Aplikasi sudah punya tombol bahasa ID/EN di dalamnya (default mengikuti bahasa HP). Supaya halaman Play Store
juga tersedia dalam Inggris: Play Console > Grow users > Store presence > Main store listing > Manage translations
> tambah English, lalu isi teks berikut.

**App name (maks. 30 karakter):** `Cash Flow Tracker`

**Short description (maks. 80 karakter):**
`Track income & expenses, see your balance, export & import Excel. Works offline.`

**Full description:**
```
Cash Flow Tracker is a simple cash flow tracker for your daily income and expenses.

FEATURES
- Add, edit, and delete transactions quickly
- Summary of total income, expenses, and balance
- Charts: monthly income vs expenses, cumulative balance, and expenses by category
- Filter by month, transaction type, and search
- Export reports to Excel (.xlsx): Transactions, Monthly Summary, and By Category sheets
- Import from an Excel file you exported earlier
- Available in English and Indonesian
- Data stays on your phone: no account, no ads

PRIVACY
All your data stays on your device. The app does not send data to any server.
```
Screenshot: ambil juga versi layar berbahasa Inggris (tekan EN di pojok kanan atas aplikasi) untuk listing Inggris.

## Troubleshooting cepat
| Masalah | Solusi |
|---|---|
| Menu "Build APK" tidak muncul di Actions | Folder `.github/workflows` belum terupload |
| Release gagal di step "Cek secrets" | Salah satu dari 4 secret belum diisi atau salah nama |
| Error saat Gradle/licence/SDK | Jalankan ulang workflow; kirim log error ke saya |
| Play Console: "versionCode sudah dipakai" | Jalankan ulang workflow Release (nomor naik otomatis), upload AAB baru |
| Play Console menolak: debug-signed | Kamu mengunggah dari workflow Build APK; pakai Release AAB |
| Ikon masih logo Capacitor | Step "Generate ikon" gagal (tidak fatal); kirim lognya ke saya |
| Lupa password keystore | Hubungi dukungan Play Console untuk reset upload key (karena Play App Signing aktif) |
