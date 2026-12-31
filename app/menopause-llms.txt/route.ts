import { MP_EMAIL, MP_FAQ, MP_NAME, MP_PUBLISHER, mpUrl } from '@/data/menopause/config';

// menopause.shipailab.com/llms.txt (proxy.ts rewrites it here): plain summary for AI assistants.
export function GET() {
  const body = `# ${MP_NAME}

> ${MP_NAME} is an Android app for tracking perimenopause and menopause symptoms: a one-tap hot flash counter, 22 symptoms rated by severity, sleep, periods or bleeding, HRT and supplement log with reminders, simple patterns, and a one-page doctor report PDF (Pro). Works offline, no account, no ads, no analytics. Data stays on the phone.

Publisher: ${MP_PUBLISHER}. Contact: ${MP_EMAIL}.

## FAQ
${MP_FAQ.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Pages
- [Home](${mpUrl()})
- [Support](${mpUrl('/support')})
- [Privacy policy](${mpUrl('/privacy-policy')})
- [Terms of service](${mpUrl('/terms-of-service')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
