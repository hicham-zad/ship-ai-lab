import { AFF_PAGES, AFF_UPDATED_ISO, affUrl } from '@/data/affirmella/config';

// affirmella.shipailab.com/sitemap.xml (proxy.ts rewrites it here). The main sitemap lists shipailab.com only.
export function GET() {
  const shots = [
    { file: 'screen-affirm', title: 'Affirmella: affirmations recorded in your own voice' },
    { file: 'screen-m369', title: 'Affirmella: 369 method counter and 33-day grid' },
    { file: 'screen-board', title: 'Affirmella: vision board' },
    { file: 'screen-today', title: 'Affirmella: all manifestation methods' },
  ];
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const urls = AFF_PAGES.map((p) => {
    const images =
      p.path === '/'
        ? shots.map((s) => `<image:image><image:loc>${affUrl(`/affirmella/${s.file}.webp`)}</image:loc><image:title>${esc(s.title)}</image:title></image:image>`).join('')
        : '';
    return `  <url><loc>${affUrl(p.path)}</loc><lastmod>${p.lastmod ?? AFF_UPDATED_ISO}</lastmod><priority>${p.priority}</priority>${images}</url>`;
  });
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
