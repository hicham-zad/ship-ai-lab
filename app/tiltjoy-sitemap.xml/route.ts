import { TJ_PAGES, TJ_UPDATED_ISO, tjUrl } from '@/data/tiltjoy/config';

// tiltjoy.shipailab.com/sitemap.xml (proxy.ts rewrites it here).
export function GET() {
  const urls = TJ_PAGES.map((p) => `  <url><loc>${tjUrl(p.path)}</loc><lastmod>${TJ_UPDATED_ISO}</lastmod><priority>${p.priority}</priority></url>`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
