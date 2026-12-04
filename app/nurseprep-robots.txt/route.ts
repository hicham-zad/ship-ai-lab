import { npUrl } from '@/data/nurseprep/config';

// nurseprep.shipailab.com/robots.txt (proxy.ts rewrites it here). Same explicit AI-bot list as Affirmella.
export function GET() {
  const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
  const rules = ['User-agent: *\nAllow: /', ...bots.map((b) => `User-agent: ${b}\nAllow: /`)].join('\n\n');
  return new Response(`${rules}\n\nSitemap: ${npUrl('/sitemap.xml')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
