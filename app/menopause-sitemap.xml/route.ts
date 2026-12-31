import { MP_PAGES, MP_UPDATED_ISO, mpUrl } from '@/data/menopause/config';

// menopause.shipailab.com/sitemap.xml (proxy.ts rewrites it here).
export function GET() {
  const urls = MP_PAGES.map((p) => `  <url><loc>${mpUrl(p.path)}</loc><lastmod>${MP_UPDATED_ISO}</lastmod><priority>${p.priority}</priority></url>`);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
