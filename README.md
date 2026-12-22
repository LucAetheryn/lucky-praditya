<div align="center"><picture><source media="(max-width: 600px)" srcset="assets/readme/banner-mobile.svg"><img src="assets/readme/banner-desktop.svg" width="100%" alt="Lucky Praditya — Personal Connection Hub"></picture></div>

<div align="center">

![HTML, CSS, JavaScript](https://img.shields.io/badge/HTML%20·%20CSS%20·%20JS-070A14?logo=javascript&logoColor=7DD3FC)
![Supabase](https://img.shields.io/badge/Supabase-070A14?logo=supabase&logoColor=7DD3FC)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-070A14?logo=github&logoColor=7DD3FC)

**[Buka situs →](https://lucaetheryn.github.io/lucky-praditya/)**

</div>

<div align="center"><img src="assets/readme/line.svg" width="100%" alt=""></div>

<div align="center"><picture><source media="(max-width: 600px)" srcset="assets/readme/tentang-mobile.svg"><img src="assets/readme/tentang-desktop.svg" width="100%" alt="Tentang"></picture></div>

Situs identitas personal **Lucky Praditya**, Visual Designer & Illustrator serta Visual & AI Engineer Enthusiast. Koneksi, karya pilihan, kegiatan saat ini, dan stack teknologi dikumpulkan dalam satu halaman.

<div align="center"><img src="assets/readme/line.svg" width="100%" alt=""></div>

<div align="center"><picture><source media="(max-width: 600px)" srcset="assets/readme/fitur-mobile.svg"><img src="assets/readme/fitur-desktop.svg" width="100%" alt="Fitur"></picture></div>

| Fitur | Isi |
|---|---|
| Intro kosmik | Animasi pembuka yang bisa dilewati |
| Island navigasi | Pencarian bagian dan highlight (`Ctrl/⌘ + K`) |
| Connections | Tautan GitHub, Instagram, TikTok, LinkedIn, dan lainnya |
| Highlights & Now | Karya pilihan dan kegiatan terkini |
| Control Center | Kelola konten dengan Live Preview di `#admin` |
| Admin PWA | Panel admin yang dapat dipasang, di folder `admin/` |

<div align="center"><img src="assets/readme/line.svg" width="100%" alt=""></div>

<div align="center"><picture><source media="(max-width: 600px)" srcset="assets/readme/arsitektur-mobile.svg"><img src="assets/readme/arsitektur-desktop.svg" width="100%" alt="Arsitektur"></picture></div>

<div align="center"><picture><source media="(max-width: 600px)" srcset="assets/readme/alur-mobile.svg"><img src="assets/readme/alur-desktop.svg" width="100%" alt="Alur data: baca publik dan tulis admin"></picture></div>

Detail kontrak database dan keamanan ada di [`docs/SUPABASE.md`](docs/SUPABASE.md). Service-role key dan secret key tidak boleh masuk ke source.

<div align="center"><img src="assets/readme/line.svg" width="100%" alt=""></div>

<div align="center"><picture><source media="(max-width: 600px)" srcset="assets/readme/struktur-mobile.svg"><img src="assets/readme/struktur-desktop.svg" width="100%" alt="Struktur"></picture></div>

```
index.html        # kerangka HTML dan urutan skrip
css/              # styles.css, cosmic-splash.css
js/               # state, site, control-center, auth, database, dll.
admin/            # Admin PWA (manifest, service worker, ikon)
cosmic/           # halaman intro kosmik terpisah
supabase/         # migrasi SQL dan uji RLS
tools/            # uji browser dengan Supabase tiruan (Playwright)
docs/             # dokumentasi arsitektur
```

Jalankan lokal:

```bash
python3 -m http.server
```

> **Penting:** urutan `<script>` di `index.html` tidak boleh diubah. Semua berkas berbagi satu scope global, dan `main.js` harus dimuat sesudah skrip aplikasi lain karena Live Preview menyalin halaman dari sana.

<div align="center"><img src="assets/readme/line.svg" width="100%" alt=""></div>

<div align="center"><picture><source media="(max-width: 600px)" srcset="assets/readme/status-mobile.svg"><img src="assets/readme/status-desktop.svg" width="100%" alt="Status"></picture></div>

- [x] Migrasi Supabase `0001` dan `0002` diterapkan di production (20 November 2026)
- [x] MFA admin (TOTP) terverifikasi
- [x] Simpan konten dan thumbnail dikonfirmasi manual
- [ ] Hasil uji browser otomatis didokumentasikan
- [ ] Hasil RLS checks didokumentasikan

Riwayat pekerjaan: [`IMPLEMENTATION-REPORT.md`](IMPLEMENTATION-REPORT.md).

<div align="center"><img src="assets/readme/footer.svg" width="100%" alt="Beyond the Stars, Beyond the Limits"></div>
