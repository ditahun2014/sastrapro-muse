import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { semuaArtikel, urlArtikel } from '../lib/utils';

function escapeXml(teks: string): string {
  return teks
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const GET: APIRoute = async ({ site: siteUrl }) => {
  const artikel = await semuaArtikel();
  const items = artikel
    .map((a) => {
      const tautan = new URL(urlArtikel(a), siteUrl).href;
      return `    <item>
      <title>${escapeXml(a.data.title)}</title>
      <link>${tautan}</link>
      <guid isPermaLink="true">${tautan}</guid>
      <description>${escapeXml(a.data.description)}</description>
      <category>${escapeXml(a.data.category)}</category>
      <pubDate>${a.data.date.toUTCString()}</pubDate>
    </item>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(site.nama)}</title>
    <link>${new URL('/', siteUrl).href}</link>
    <description>${escapeXml(site.deskripsi)}</description>
    <language>id</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
