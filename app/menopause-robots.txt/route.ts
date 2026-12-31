import { mpUrl } from '@/data/menopause/config';

// menopause.shipailab.com/robots.txt (proxy.ts rewrites it here).
export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${mpUrl('/sitemap.xml')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
