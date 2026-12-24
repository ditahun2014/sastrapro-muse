import type { APIRoute } from 'astro';
import { semuaArtikel, slugify, urlArtikel } from '../lib/utils';

export const GET: APIRoute = async ({ site }) => {
  const artikel = await semuaArtikel();
  const kategori = [...new Set(artikel.map((a) => slugify(a.data.category)))];
  const halaman = [
    '',
    'tentang/',
    'kontak/',
    'cari/',
    ...kategori.map((k) => `kategori/${k}/`),
    ...artikel.map((a) => urlArtikel(a).slice(1)),
  ];
  const urls = halaman
    .map((h) => `  <url><loc>${new URL(h, site).href}</loc></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
