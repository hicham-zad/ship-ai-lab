import { AFF_EMAIL, AFF_GUIDES, AFF_NAME, AFF_PUBLISHER, PRICE_ANNUAL, PRICE_LIFETIME, TRIAL_DAYS, affUrl } from '@/data/affirmella/config';
import { FAQ, METHODS } from '@/data/affirmella/content';

// affirmella.shipailab.com/llms.txt (proxy.ts rewrites it here): a plain summary for AI assistants,
// built from the same data as the landing page so it never drifts from it.
export function GET() {
  const methods = METHODS.map((m) => `- ${m.name} (${m.pro ? 'Pro' : 'Free'}, ${m.short}): ${m.line}`).join('\n');
  const faq = FAQ.map((f) => `### ${f.q}\n${f.a}`).join('\n\n');
  const body = `# ${AFF_NAME}

> ${AFF_NAME} is an affirmation, vision board and manifestation app for Android (iPhone version in progress). It works fully offline, has no account and no ads, and keeps everything on the phone. Users record affirmations in their own voice and loop them, build a vision board from their own photos, write in a scripting journal that suggests present-tense wording, and follow 11 guided methods such as the 369 method and 55x5.

Publisher: ${AFF_PUBLISHER}. Contact: ${AFF_EMAIL}. Pricing: free tier with no time limit; Pro ${PRICE_ANNUAL}/year with a ${TRIAL_DAYS}-day free trial, or ${PRICE_LIFETIME} lifetime (US prices).

## Methods
${methods}

## FAQ
${faq}

## Pages
- [Home](${affUrl()})
${AFF_GUIDES.map((g) => `- [${g.title}](${affUrl(g.path)})`).join('\n')}
- [Support](${affUrl('/support')})
- [Privacy policy](${affUrl('/privacy-policy')})
- [Terms of service](${affUrl('/terms-of-service')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
