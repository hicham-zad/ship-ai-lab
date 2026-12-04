import { NP_AR_GUIDES, NP_GUIDES, NP_PAGES, NP_UPDATED_ISO, npUrl } from '@/data/nurseprep/config';

// English <-> Arabic guide pairs, so each URL lists both language versions (hreflang).
const PAIRS: Record<string, { en: string; ar: string }> = {};
for (const g of NP_GUIDES) if (g.ar) PAIRS[g.path] = PAIRS[g.ar] = { en: g.path, ar: g.ar };
for (const g of NP_AR_GUIDES) if (g.en) PAIRS[g.path] = PAIRS[g.en] = { en: g.en, ar: g.path };

const alt = (path: string) => {
  const p = PAIRS[path];
  if (!p) return '';
  return `<xhtml:link rel="alternate" hreflang="en" href="${npUrl(p.en)}"/><xhtml:link rel="alternate" hreflang="ar" href="${npUrl(p.ar)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${npUrl(p.en)}"/>`;
};

// nurseprep.shipailab.com/sitemap.xml (proxy.ts rewrites it here).
export function GET() {
  const urls = NP_PAGES.map((p) => `  <url><loc>${npUrl(p.path)}</loc>${alt(p.path)}<lastmod>${p.lastmod ?? NP_UPDATED_ISO}</lastmod><priority>${p.priority}</priority></url>`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
