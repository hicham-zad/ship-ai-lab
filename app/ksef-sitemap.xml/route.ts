import { KSEF_PAGES, KSEF_UPDATED_ISO, ksefUrl } from '@/data/ksef/config';

const KSEF_LEGAL = ['/support', '/privacy-policy', '/terms-of-service'];

// ksef.shipailab.com/sitemap.xml (proxy.ts rewrites it here). The main sitemap lists shipailab.com only.
export function GET() {
  type Entry = { loc: string; lastmod: string; priority: number };
  // The app is not in any store, so its guides and feature pages are hidden from search (next.config.ts). Legal pages only.
  const entries: Entry[] = KSEF_PAGES.filter((p) => KSEF_LEGAL.includes(p.path)).map((p) => ({ loc: ksefUrl(p.path), lastmod: KSEF_UPDATED_ISO, priority: p.priority }));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${e.loc}</loc><lastmod>${e.lastmod}</lastmod><priority>${e.priority}</priority></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
