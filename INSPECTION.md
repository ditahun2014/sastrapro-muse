# INSPECTION.md — Perbandingan dengan Situs Acuan

Template ini meniru **pola tata letak dan perilaku** demo tema blog
WordPress di `https://sastrapro.sugeng.id/` (konten perjalanan berbahasa
Indonesia), dengan kode, teks, logo, dan gambar yang **sepenuhnya
orisinal**. Tidak ada CSS/JS/teks/logo/gambar acuan yang disalin.

## Cara inspeksi & batasannya

- Inspeksi dilakukan langsung di browser pada lebar seluler ±443 px:
  beranda, halaman artikel, arsip kategori, drawer, pencarian, mode
  gelap, dan tombol "Muat Lebih Banyak" semuanya diuji interaksinya.
- **Tata letak desktop TIDAK terverifikasi** karena browser inspeksi
  terkunci di lebar seluler. Kolom "Desktop" di bawah adalah **usulan
  wajar mengikuti pola yang sama**, bukan hasil pengamatan.
- Warna dan ukuran acuan adalah **estimasi visual** (bukan hasil
  mengukur kode sumbernya), jadi angka di kolom "Acuan" bersifat
  perkiraan ±.

## Tabel perbandingan

| Aspek | Acuan (estimasi, mobile) | Template ini | Catatan / deviasi disengaja |
| --- | --- | --- | --- |
| Header | Lengket, pucat `#EEF4F8`, ±72 px; hamburger kiri, logo dua warna di tengah (±170×40), ikon cari + bulan | Sama: sticky 72 px, `#EEF4F8`, hamburger/logo tengah/cari/bulan di ≤1023 px | Logo wordmark teks orisinal "SastraBlog" (teal + emas) + ikon pena SVG |
| Skip link | "Langsung ke konten" | Sama | — |
| Judul section | ±28 px/700, aksen batang biru vertikal ±4×28 | 28 px/700, batang 4×28 aksen | — |
| Artikel Pilihan | 1 kartu besar (gambar ±5:4, badge pill putih translusen "PILIHAN EDITOR", kategori, judul ±32 px/800, penulis+tanggal) + 3 baris ringkas (thumb 75×75 radius 12, judul 2 baris ±17 px/700, tanggal redup, garis pemisah) | Sama persis strukturnya | Desktop (usulan): kartu besar 58% kiri + 3 baris kanan, gambar 16:11 agar seimbang — **deviasi dari 5:4 khusus desktop** |
| Kartu Artikel Terbaru | Permukaan `#F7F9F8`, radius ±18, padding ±18, gambar 16:9 radius 12, kategori kapital ±13 px/600 kiri + ikon komentar/angka kanan, judul ±22 px, meta avatar+penulis • kalender+tanggal ±15 px, ringkasan ±3 baris, tanpa tombol baca | Sama | Ringkasan dipotong 3 baris dengan line-clamp |
| Muat Lebih Banyak | Tombol biru selebar kolom ±56 px radius 14, aksen `#28649C–#2F669E`; klik menambah ±6 tanpa navigasi; habis → nonaktif pucat "SEMUA ARTIKEL TELAH DITAMPILKAN" | Sama (6 → 12 → 14 lalu nonaktif, teruji) | Semua kartu dirender saat build lalu ditampilkan bertahap; tanpa server |
| Footer widget | Area biru-abu pucat `#EDF3F6`: Arsip (select bulan), Laman, Kategori (7 + jumlah), Pos-pos Terbaru (6 tautan bernomor 01–06 aksen) | Sama, 7 kategori dengan jumlah nyata | Select Arsip melompat ke `/cari/?bulan=YYYY-MM` (statis) |
| Footer bawah | Bilah putih: 8 ikon sosial SVG + "© 2026 <Nama>." | Sama: FB, X, Instagram, YouTube, LinkedIn, TikTok, Pinterest, Threads | Tautan masih `#`, ganti di `site.ts` |
| Banner cookie | Teks singkat + Terima/Tolak | Sama, pilihan disimpan di localStorage | Bisa dimatikan di `site.ts` |
| Kembali ke atas | Tombol lingkaran melayang muncul saat scroll | Sama, muncul setelah 500 px, scroll halus | — |
| Warna terang | bg `#FFFFFF`, kartu `#F7F9F8`, header `#EEF4F8`, teks `#101828`, redup `#526173`, aksen ±`#2F669E`, border `#E2E8F0`, footer `#EDF3F6`, logo teal ±`#1B7F9E` + emas ±`#B78A00` | Sama, kecuali emas logo `#96700a` | **Deviasi**: emas digelapkan sedikit agar kontras teks logo lolos WCAG (2,84 → di atas 3,0 untuk teks besar) |
| Warna gelap | bg ±`#102233`, header ±`#142A3D`, kartu ±`#0B1828`, teks `#EEF4F8`, redup `#A9B8C6`, aksen dipertahankan | Sama; aksen diterangkan ke `#5B93C4` agar terbaca di latar gelap | Mode gelap persisten (localStorage), awal mengikuti `prefers-color-scheme`, skrip pra-cat untuk anti-kedip |
| Font | Tidak terverifikasi; tampak humanist sans mirip Plus Jakarta Sans/Inter | **Font sistem** (Segoe UI/Roboto/dst.) | **Deviasi disengaja** demi performa (nol request font, pola PageSpeed 100 seperti situs aqiqah pemilik). Untuk mengganti: self-host woff2 di `public/fonts/`, tambah `@font-face` di `global.css`, ubah `font-family` di `body` |
| Drawer seluler | Dari kiri ±84% lebar; kolom cari + tombol di atas; × tutup; item ±72 px: Beranda, Destinasi, Kuliner, Tips & Trik, Halaman (chevron, accordion About/Kontak/Lorem Ipsum), Tentang | Sama: 84vw (maks 360 px), cari di atas, item 72 px, accordion "Halaman" | Submenu diganti Tentang/Kontak/Artikel Terbaru (tanpa "Lorem Ipsum"); drawer memakai `inert` saat tertutup demi aksesibilitas |
| Pencarian header | Ikon membuka kolom cari inline menggantikan area logo; submit ke hasil pencarian | Sama | Hasil di `/cari/?q=…`, disaring di browser dari indeks saat build (judul/ringkasan/kategori/tag/penulis) karena statis tanpa server |
| Artikel | Breadcrumb "Beranda / <Kategori>", badge kategori berbingkai, H1 ±40 px/800, meta avatar+penulis • tanggal • waktu baca • komentar, hero 16:9 radius 16 | Sama | URL memakai `/artikel/<slug>/` (lebih bersih untuk template) bukan slug di root ala WordPress |
| Slot iklan | Placeholder "728 × 90" ×3: sebelum isi, tengah, sebelum komentar | Sama, 3 slot; slot tengah dipindah JS ke sebelum judul bagian kedua | Bisa dimatikan total: `tampilkanSlotIklan: false` di `site.ts` |
| Daftar Isi | Kotak pucat radius 16 padding 20, judul + chevron lipat, tautan jangkar bernomor biru dari heading | Sama, memakai `<details>` + heading Markdown `##`/`###` | — |
| Isi artikel | ±19–20 px, line-height 1,7; H2 ±32/800, H3 ±26/700 | 19,5 px/1,72; H2 32/800; H3 26/700 (mengecil di ≤640 px) | — |
| Bagikan & tag | "Bagikan:" + 8 tombol lingkaran (FB/X/WhatsApp/Telegram/LinkedIn/Pinterest/Email/salin tautan), pill tag | Sama, URL berbagi berfungsi, salin tautan memberi umpan balik "Tautan disalin!" | Tag menaut ke pencarian kata tag tersebut |
| Kartu penulis | Avatar ±64, nama, bio, "Lihat semua artikel" | Sama; avatar berupa inisial (tanpa foto) | "Lihat semua artikel" menaut ke pencarian nama penulis |
| Prev/next & terkait | Dua kartu sebelum/sesudah; "Artikel Terkait" 3 kartu horizontal (thumb ±110×85) | Sama; terkait diprioritaskan sekategori | — |
| Komentar | Daftar + formulir nama/email/situs/komentar | Sama secara visual; 2 komentar contoh statis | **Keterbatasan statis**: formulir menampilkan pesan jujur "komentar belum terhubung" dan tidak berpura-pura terkirim. Hubungkan Giscus/Disqus untuk sungguhan |
| Progres membaca | Bilah biru tipis di atas saat scroll | Sama (3 px, aksen) | — |
| Arsip kategori | `/kategori/<slug>/`: breadcrumb, H1 ±40/800, deskripsi redup, garis pemisah, kartu sama, tanpa muat-lebih | Sama | Deskripsi kategori diatur di `site.ts` |
| Hasil pencarian | Breadcrumb, H1 dengan kata kunci beraksen, "N hasil ditemukan", formulir cari ulang, kartu hasil | Sama | — |
| Halaman statis | Tentang/About, Kontak (formulir nama/email/subjek/pesan + tombol biru), 404 "Laman tidak ditemukan" + angka besar + tombol beranda + kolom cari | Sama dengan slug Indonesia `/tentang/`, `/kontak/` | Formulir kontak statis dengan catatan jujur belum terhubung (hubungkan Formspree/Netlify Forms) |
| Taksonomi & isi | 14 pos, 7 kategori (Akomodasi, Destinasi, Kuliner, Pengalaman, Tips & Trik, Tutorial, Web Development), 2 penulis | 14 artikel contoh **orisinal**, 7 kategori yang sama namanya, 2 penulis fiktif dengan bio, tag, tanggal, angka komentar, 4 `featured` | Nama kategori generik dipertahankan; seluruh judul/isi ditulis baru. Sampul = SVG abstrak orisinal di `public/covers/` (tanpa gambar eksternal) |
| Carousel | Tidak ada | Tidak ada | — |

## Desktop (usulan, belum terverifikasi di acuan)

- Kontainer maks 1180 px, padding 24 px (18 px di ≤640 px).
- Header: logo kiri, menu horizontal di tengah (dropdown "Halaman" saat
  hover/fokus), cari + mode gelap kanan. Hamburger/drawer aktif di
  **≤1023 px** (dipilih agar menu 6 item tidak sesak di tablet).
- Artikel Pilihan: kartu besar 58% kiri, 3 baris ringkas kanan.
- Artikel Terbaru: 3 kolom gap 28 px; 2 kolom di 641–1023 px; 1 kolom ≤640 px.
- Footer widget: 4 kolom; 2 kolom tablet; 1 kolom ≤560 px.
- Artikel: kolom baca maks 760 px di tengah, tanpa sidebar (mengikuti
  urutan seluler acuan).

## Verifikasi yang sudah dijalankan

- `npm install` + `npm run build` berhasil: **26 halaman**
  (14 artikel + 7 kategori + beranda + cari + tentang + kontak + 404),
  ditambah `rss.xml` dan `sitemap.xml`.
- Pemeriksaan tautan internal atas `dist/`: 1.363 tautan, **0 rusak**.
- Browser headless (Chromium) pada 1280 / 390 / 360 px: **tidak ada
  overflow horizontal** di beranda, artikel, kategori, kontak, 404.
- Interaksi teruji lulus: drawer buka/tutup, accordion submenu, toggle
  pencarian header, pencarian `?q=kopi` (2 hasil), mode gelap + persisten
  antar halaman, Muat Lebih Banyak 6→12→14 lalu nonaktif dengan teks
  akhir, jangkar Daftar Isi menggulir halaman, bilah progres bergerak,
  formulir komentar menampilkan catatan belum terhubung.
- Lighthouse lokal (beranda): **mobile 100/100/100/100** dan
  **desktop 100/100/100/100** (Performance/Accessibility/Best
  Practices/SEO), LCP mobile 1,1 dtk, desktop 0,2 dtk, CLS 0.
  Skor ini dari server lokal; skor pagespeed.web.dev setelah deploy
  bisa sedikit berbeda.
- Tangkapan layar ada di folder `screenshots/`.
