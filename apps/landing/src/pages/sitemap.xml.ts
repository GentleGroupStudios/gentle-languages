import type { APIRoute } from 'astro';
import { locales, defaultLocale, pages, pathFor, t } from '../i18n/locales';

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const urls = pages.flatMap((page) =>
    locales.map((l) => {
      const alts = locales
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${t(a).htmlLang}" href="${abs(pathFor(a, page))}"/>`)
        .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(pathFor(defaultLocale, page))}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${abs(pathFor(l, page))}</loc>\n${alts}\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
