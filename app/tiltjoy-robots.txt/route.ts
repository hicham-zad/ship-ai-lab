import { tjUrl } from '@/data/tiltjoy/config';

// tiltjoy.shipailab.com/robots.txt (proxy.ts rewrites it here).
export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${tjUrl('/sitemap.xml')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
