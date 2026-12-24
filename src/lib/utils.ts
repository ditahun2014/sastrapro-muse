import { getCollection, type CollectionEntry } from 'astro:content';

export type Artikel = CollectionEntry<'blog'>;

/** "Tips & Trik" -> "tips-trik", "Web Development" -> "web-development" */
export function slugify(teks: string): string {
  return teks
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export async function semuaArtikel(): Promise<Artikel[]> {
  const daftar = await getCollection('blog');
  return daftar.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

const formatTanggal = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function tanggalIndonesia(tanggal: Date): string {
  return formatTanggal.format(tanggal);
}

/** Perkiraan waktu baca dari isi Markdown mentah (200 kata/menit). */
export function waktuBaca(isi: string | undefined): number {
  const kata = (isi ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(kata / 200));
}

export function urlArtikel(artikel: Artikel): string {
  return `/artikel/${artikel.id}/`;
}

export function urlKategori(kategori: string): string {
  return `/kategori/${slugify(kategori)}/`;
}
