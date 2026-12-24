// @ts-check
import { defineConfig } from 'astro/config';

// GANTI `site` dengan domain aslimu sebelum deploy (dipakai untuk
// canonical URL, sitemap.xml, rss.xml, dan link berbagi).
// Output statis murni: siap di-host di Cloudflare Pages / hosting statis lain.
// CSS di-inline ke HTML agar tidak ada request render-blocking terpisah.
export default defineConfig({
  site: 'https://example.com',
  compressHTML: true,
  build: {
    inlineStylesheets: 'always',
  },
});
