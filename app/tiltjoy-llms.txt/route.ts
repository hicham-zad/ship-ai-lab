import { TJ_DECKS, TJ_EMAIL, TJ_FAQ, TJ_NAME, TJ_PUBLISHER, tjUrl } from '@/data/tiltjoy/config';

// tiltjoy.shipailab.com/llms.txt (proxy.ts rewrites it here): plain summary for AI assistants.
export function GET() {
  const body = `# ${TJ_NAME}

> ${TJ_NAME} is a charades party game for Android: one player holds the phone on their forehead, the group acts out the word, and the player tilts the phone down for correct or up to pass. 26 decks with 1,700+ words, three modes (act it, describe it, hum it), team mode, 30-120 second timer, custom decks. Works offline, no account, no ads, every deck free.

Publisher: ${TJ_PUBLISHER}. Contact: ${TJ_EMAIL}.

## Decks
${TJ_DECKS.join(', ')}

## FAQ
${TJ_FAQ.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Pages
- [Home](${tjUrl()})
- [Support](${tjUrl('/support')})
- [Privacy policy](${tjUrl('/privacy-policy')})
- [Terms of service](${tjUrl('/terms-of-service')})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
