# SastraBlog — Template Blog Astro

Template blog statis berbahasa Indonesia yang dibuat dengan [Astro](https://astro.build).
Tata letak dan perilakunya mengikuti pola tema blog WordPress pada umumnya
(header lengket, Artikel Pilihan, Artikel Terbaru dengan tombol "Muat Lebih
Banyak", mode gelap, drawer seluler, widget footer), tetapi **seluruh kode,
teks contoh, dan gambar di template ini orisinal** — silakan dipakai dan
dimodifikasi untuk blogmu sendiri.

> Nama **"SastraBlog"**, logo, artikel contoh, dan domain `example.com`
> masih placeholder. Ganti semuanya dengan milikmu sebelum dipublikasikan.

## Cara menjalankan

Butuh [Node.js](https://nodejs.org) versi 18.20 / 20.3 / 22 ke atas.

```bash
npm install     # sekali saja, mengunduh dependensi (hanya Astro)
npm run dev     # server pengembangan di http://localhost:4321
npm run build   # membangun situs statis ke folder dist/
npm run preview # melihat hasil build secara lokal
```

## Yang perlu diganti pertama kali

Semua pengaturan utama ada di **`src/data/site.ts`**:

| Pengaturan | Keterangan |
| --- | --- |
| `site.nama`, `site.logoAwal`, `site.logoAkhir` | Nama blog dan wordmark logo dua warna |
| `site.tagline`, `site.deskripsi` | Untuk judul tab, meta description, dan RSS |
| `site.email` | Ditampilkan di halaman Tentang & Kontak |
| `site.tampilkanSlotIklan` | `true`/`false` untuk slot iklan placeholder 728 × 90 di artikel |
| `site.tampilkanBannerCookie` | Banner persetujuan cookie |
| `site.artikelPerBatch` | Jumlah artikel per klik "Muat Lebih Banyak" (bawaan 6) |
| `menu` | Menu header & drawer (item dengan `anak` jadi submenu/accordion) |
| `kategoriInfo` | Nama + deskripsi tiap kategori untuk halaman arsip |
| `penulis` | Nama, bio, dan inisial avatar tiap penulis |
| `sosial` | Tautan media sosial di footer (ganti `#` dengan URL profilmu) |

Lainnya:

- **Domain**: ganti `site: 'https://example.com'` di `astro.config.mjs`
  dengan domain aslimu (dipakai canonical, sitemap, RSS, link berbagi),
  dan sesuaikan baris `Sitemap:` di `public/robots.txt`.
- **Warna**: ubah variabel CSS di bagian atas `src/styles/global.css`
  (`:root` untuk mode terang, `[data-theme='dark']` untuk mode gelap).
- **Logo/favicon**: wordmark adalah teks + ikon pena SVG; favicon ada di
  `public/favicon.svg`, tinggal diganti.
- **Halaman Tentang/Kontak**: teks contoh di `src/pages/tentang.astro`
  dan `src/pages/kontak.astro`.

## Menambah artikel

Buat file Markdown baru di `src/content/blog/`, nama file menjadi slug URL
(`artikel-baru.md` → `/artikel/artikel-baru/`). Contoh frontmatter:

```markdown
---
title: "Judul Artikel Kamu"
description: "Ringkasan 1–2 kalimat untuk kartu artikel dan meta description."
date: 2026-12-24
category: "Destinasi"
tags: ["Bandung", "Itinerary"]
author: "Nadia Prameswari"
cover: "/covers/nama-cover.svg"
coverAlt: "Deskripsi singkat gambar sampul"
featured: false
comments: 0
---

Paragraf pembuka artikel…

## Judul Bagian Pertama

Isi bagian pertama. Judul `##` dan `###` otomatis masuk ke kotak
"Daftar Isi" di halaman artikel.

## Judul Bagian Kedua

Isi bagian kedua…
```

Catatan:

- `category` harus cocok dengan salah satu kunci di `kategoriInfo`
  (`src/data/site.ts`) agar deskripsi arsipnya tampil; kategori baru
  otomatis dibuatkan halaman `/kategori/<slug>/`.
- `author` harus cocok dengan kunci di `penulis` agar bio & inisial tampil.
- `featured: true` memasukkan artikel ke "Artikel Pilihan" di beranda
  (yang terbaru jadi kartu besar, tiga berikutnya jadi baris ringkas).
- `cover` menunjuk ke file di `public/` (contoh bawaan berupa SVG abstrak
  di `public/covers/`; ganti dengan foto JPG/WebP milikmu, rasio 16:9
  disarankan).
- `comments` hanya angka tampilan; lihat catatan komentar di bawah.

## Struktur folder

```
├── astro.config.mjs        # konfigurasi Astro (domain di sini)
├── public/
│   ├── covers/             # gambar sampul artikel contoh (SVG)
│   ├── favicon.svg
│   └── robots.txt
├── screenshots/            # tangkapan layar hasil verifikasi template
└── src/
    ├── components/         # Header, Footer, PostCard, Icon (SVG)
    ├── content/blog/       # artikel Markdown
    ├── data/site.ts        # SEMUA pengaturan template
    ├── layouts/Layout.astro
    ├── lib/utils.ts        # helper tanggal, slug, dsb.
    ├── pages/
    │   ├── index.astro           # beranda
    │   ├── artikel/[slug].astro  # halaman artikel
    │   ├── kategori/[slug].astro # arsip kategori
    │   ├── cari.astro            # pencarian (?q=…, disaring di browser)
    │   ├── tentang.astro
    │   ├── kontak.astro
    │   ├── 404.astro
    │   ├── rss.xml.ts
    │   └── sitemap.xml.ts
    └── styles/global.css   # seluruh CSS (variabel warna di paling atas)
```

## Fitur

- Beranda: Artikel Pilihan (1 kartu besar + 3 ringkas) dan Artikel Terbaru
  dengan tombol **Muat Lebih Banyak** (tanpa pindah halaman; berubah jadi
  "Semua artikel telah ditampilkan" saat habis).
- Mode gelap/terang (mengikuti preferensi sistem, pilihan disimpan,
  tanpa kedip saat halaman dimuat).
- Drawer menu seluler dengan pencarian + accordion submenu; pencarian
  header yang membuka kolom inline.
- Halaman artikel: breadcrumb, badge kategori, meta penulis/tanggal/
  waktu baca/komentar, Daftar Isi otomatis dari judul bagian, bilah
  progres membaca, tombol bagikan (Facebook, X, WhatsApp, Telegram,
  LinkedIn, Pinterest, Email, salin tautan), tag, kartu penulis,
  navigasi artikel sebelum/sesudah, artikel terkait, dan komentar.
- Arsip kategori, pencarian, widget footer (Arsip bulan, Laman, Kategori
  + jumlah, Pos-pos Terbaru bernomor), ikon sosial SVG, banner cookie,
  tombol kembali ke atas, RSS, dan sitemap.
- Cepat: output statis murni, CSS di-inline, font sistem (nol request
  font), JavaScript seperlunya saja. Skor Lighthouse lokal saat template
  dibuat: 100 untuk Performance, Accessibility, Best Practices, dan SEO
  (mobile & desktop, beranda). Lihat `INSPECTION.md`.

## Catatan keterbatasan situs statis

- **Pencarian** berjalan di browser (`/cari/?q=kata`) menyaring indeks
  judul/ringkasan/kategori/tag/penulis yang dibangun saat build.
  Widget Arsip di footer memakai mekanisme yang sama (`/cari/?bulan=2026-12`).
- **Komentar**: daftar komentar yang tampil adalah contoh statis, dan
  formulirnya jujur memberi tahu bahwa komentar belum terhubung.
  Untuk komentar sungguhan, pasang layanan seperti
  [Giscus](https://giscus.app) (berbasis GitHub Discussions) atau Disqus
  di `src/pages/artikel/[slug].astro`, lalu sesuaikan angka `comments`.
- **Formulir kontak** juga statis dan memberi tahu pengunjung bahwa pesan
  belum terkirim. Hubungkan ke [Formspree](https://formspree.io),
  Netlify Forms, atau sejenisnya di `src/pages/kontak.astro`.
- **Slot iklan** 728 × 90 adalah kotak placeholder; ganti dengan kode
  iklanmu atau matikan lewat `tampilkanSlotIklan: false`.

## Deploy ke Cloudflare Pages

1. Unggah folder proyek ini ke repositori Git (GitHub/GitLab).
2. Di Cloudflare Dashboard → **Workers & Pages → Create → Pages →
   Connect to Git**, pilih repositori tersebut.
3. Isi pengaturan build:
   - **Framework preset**: Astro (atau None)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Deploy. Setelah domain terhubung, jangan lupa mengganti `site` di
   `astro.config.mjs` dan `public/robots.txt` dengan domain aslimu,
   lalu deploy ulang.

Hosting statis lain (Netlify, Vercel, GitHub Pages) memakai pengaturan
build yang sama: perintah `npm run build`, folder hasil `dist`.
