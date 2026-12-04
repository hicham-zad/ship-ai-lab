import { FAQ, NP_AR_GUIDES, NP_BASE, NP_GUIDES, NP_NAME, npUrl } from '@/data/nurseprep/config';

// nurseprep.shipailab.com/llms.txt (proxy.ts rewrites it here).
export function GET() {
  const body = `# ${NP_NAME}

> Offline practice questions and three timed 200-question mock exams for the Saudi nursing licensing exam (SNLE). Free first version, no account, no ads. Unofficial; not affiliated with SCFHS or Prometric.

## Pages
- [Home](${NP_BASE}): what the app does and the SNLE format
${NP_GUIDES.map((g) => `- [${g.title}](${npUrl(g.path)})`).join('\n')}
- [Support](${npUrl('/support')})
- [Privacy policy](${npUrl('/privacy-policy')})
- [Terms of service](${npUrl('/terms-of-service')})
- [Disclaimer](${npUrl('/disclaimer')})

## Arabic guides (العربية)
${NP_AR_GUIDES.map((g) => `- [${g.title}](${npUrl(g.path)})`).join('\n')}

## FAQ
${FAQ.map((f) => `- ${f.q} ${f.a}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
