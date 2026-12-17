# Cash Flow Tracker (Android / Capacitor)

Aplikasi pencatat pemasukan dan pengeluaran dengan penyimpanan lokal, grafik, pencarian, serta import/export Excel.

- App name: `Cash Flow Tracker`
- Android application ID: `com.yuraku.cashflowtracker`
- Contact: `yurakustory@gmail.com`

Baca [`PANDUAN.md`](PANDUAN.md) untuk alur upload GitHub, build APK, membuat keystore, build AAB, dan publikasi Google Play.

## Struktur
- `src/`: kode aplikasi web
- `scripts/`: script build dan konfigurasi signing
- `.github/workflows/`: workflow GitHub Actions untuk APK dan AAB
- `assets/`: ikon Android
- `store/`: aset listing Google Play
- `docs/`: kebijakan privasi untuk GitHub Pages

Jangan pernah commit keystore (`.jks`/`.keystore`) atau password ke repository.
