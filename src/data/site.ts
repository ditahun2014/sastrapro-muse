// ============================================================
// SEMUA pengaturan template ada di file ini.
// Nama "SastraBlog" di bawah masih PLACEHOLDER — ganti dengan
// nama blog, logo, menu, dan tautan sosialmu sendiri.
// ============================================================

export const site = {
  // Nama blog (tampil di judul tab, footer, RSS).
  nama: 'SastraBlog',
  // Wordmark logo dua warna: bagian pertama teal, kedua emas.
  logoAwal: 'Sastra',
  logoAkhir: 'Blog',
  tagline: 'Catatan perjalanan, kuliner, dan tips praktis dari Nusantara.',
  deskripsi:
    'Blog perjalanan dan gaya hidup: destinasi, kuliner, akomodasi, serta tips praktis yang ditulis dari pengalaman langsung.',
  email: 'halo@example.com',
  bahasa: 'id',

  // Slot iklan placeholder "728 × 90" di halaman artikel.
  // true = tampil (seperti tema acuan), false = disembunyikan total.
  tampilkanSlotIklan: true,

  // Banner persetujuan cookie di bagian bawah layar.
  tampilkanBannerCookie: true,

  // Jumlah artikel yang tampil pertama kali di "Artikel Terbaru"
  // dan jumlah tambahan tiap klik "Muat Lebih Banyak".
  artikelPerBatch: 6,
};

// Menu utama (header desktop + drawer mobile).
// Item dengan `anak` menjadi accordion di drawer mobile dan
// dropdown sederhana saat hover/fokus di desktop.
export const menu = [
  { label: 'Beranda', href: '/' },
  { label: 'Destinasi', href: '/kategori/destinasi/' },
  { label: 'Kuliner', href: '/kategori/kuliner/' },
  { label: 'Tips & Trik', href: '/kategori/tips-trik/' },
  {
    label: 'Halaman',
    href: '#',
    anak: [
      { label: 'Tentang', href: '/tentang/' },
      { label: 'Kontak', href: '/kontak/' },
      { label: 'Artikel Terbaru', href: '/#artikel-terbaru' },
    ],
  },
  { label: 'Tentang', href: '/tentang/' },
];

// Kategori blog. `slug` harus sama dengan yang dihasilkan dari
// nama kategori di frontmatter artikel (huruf kecil, spasi &
// tanda "&" menjadi "-"). Deskripsi tampil di halaman arsip kategori.
export const kategoriInfo: Record<string, { nama: string; deskripsi: string }> = {
  destinasi: {
    nama: 'Destinasi',
    deskripsi: 'Panduan tempat menarik di berbagai penjuru Nusantara, dari danau vulkanik sampai pantai selatan.',
  },
  kuliner: {
    nama: 'Kuliner',
    deskripsi: 'Cerita rasa: warung legendaris, pasar malam, dan kopi dari daerah penghasilnya.',
  },
  akomodasi: {
    nama: 'Akomodasi',
    deskripsi: 'Ulasan dan panduan memilih tempat menginap, dari homestay keluarga sampai hotel dekat stasiun.',
  },
  'tips-trik': {
    nama: 'Tips & Trik',
    deskripsi: 'Trik praktis bepergian: packing, anggaran, transportasi, dan hal kecil yang menghemat banyak.',
  },
  pengalaman: {
    nama: 'Pengalaman',
    deskripsi: 'Catatan perjalanan personal: kereta malam, matahari terbit, dan momen yang tidak direncanakan.',
  },
  tutorial: {
    nama: 'Tutorial',
    deskripsi: 'Panduan langkah demi langkah, dari memotret perjalanan dengan ponsel sampai menulis blog.',
  },
  'web-development': {
    nama: 'Web Development',
    deskripsi: 'Catatan teknis mengelola blog: kecepatan, SEO dasar, dan perawatan situs statis.',
  },
};

// Penulis. Kunci harus sama persis dengan kolom `author` di frontmatter.
export const penulis: Record<string, { nama: string; bio: string; inisial: string }> = {
  'Nadia Prameswari': {
    nama: 'Nadia Prameswari',
    bio: 'Penulis perjalanan yang suka naik kereta dan berburu sarapan di pasar tradisional. Sudah menulis catatan dari 20 provinsi lebih.',
    inisial: 'NP',
  },
  'Rizky Ramadhan': {
    nama: 'Rizky Ramadhan',
    bio: 'Fotografer amatir dan pengelola blog ini. Tertarik pada situs statis yang cepat dan kopi tubruk yang kental.',
    inisial: 'RR',
  },
};

// Tautan sosial di footer. Ganti "#" dengan URL profilmu;
// hapus baris yang tidak dipakai.
export const sosial = [
  { nama: 'Facebook', href: '#', ikon: 'facebook' },
  { nama: 'X', href: '#', ikon: 'x' },
  { nama: 'Instagram', href: '#', ikon: 'instagram' },
  { nama: 'YouTube', href: '#', ikon: 'youtube' },
  { nama: 'LinkedIn', href: '#', ikon: 'linkedin' },
  { nama: 'TikTok', href: '#', ikon: 'tiktok' },
  { nama: 'Pinterest', href: '#', ikon: 'pinterest' },
  { nama: 'Threads', href: '#', ikon: 'threads' },
];

// Halaman statis untuk widget "Laman" di footer.
export const lamanFooter = [
  { label: 'Tentang', href: '/tentang/' },
  { label: 'Kontak', href: '/kontak/' },
  { label: 'Beranda', href: '/' },
  { label: 'Pencarian', href: '/cari/' },
];
