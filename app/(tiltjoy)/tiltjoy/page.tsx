import type { Metadata } from 'next';
import { TjShell } from '../Shell';
import { PLAY_LIVE, PLAY_URL, TJ_DECKS, TJ_FAQ, TJ_NAME, TJ_PUBLISHER, tjUrl } from '@/data/tiltjoy/config';

const title = 'Tiltjoy: Charades Party Game for Android, Offline';
const description = 'Charades on your forehead: act it out, tilt down when you guess the word. 26 decks, 1,700+ words, team mode, works offline, no ads.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: tjUrl('/') },
  openGraph: { title, description, url: tjUrl('/'), siteName: TJ_NAME, locale: 'en_US', type: 'website', images: ['/tiltjoy/og.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/tiltjoy/og.png'] },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MobileApplication',
      name: TJ_NAME,
      operatingSystem: 'Android',
      applicationCategory: 'GameApplication',
      description,
      url: tjUrl('/'),
      image: tjUrl('/tiltjoy/logo-512.webp'),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: TJ_PUBLISHER },
    },
    {
      '@type': 'FAQPage',
      mainEntity: TJ_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

export default function TiltjoyHome() {
  return (
    <TjShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="tj-hero">
        <div>
          <h1>
            Charades on your <em>forehead</em>
          </h1>
          <p>Hold the phone to your head. Your friends act it out. Tilt down when you guess the word, tilt up to pass. 26 decks, works offline, no ads.</p>
          {PLAY_LIVE ? (
            <a className="tj-btn" href={PLAY_URL} title="Get Tiltjoy on Google Play" rel="noopener">Get it on Google Play</a>
          ) : (
            <span className="tj-btn" aria-disabled="true">Google Play: coming soon</span>
          )}
          <p className="tj-note">Android. Free, every deck included.</p>
        </div>
        <img src="/tiltjoy/mark-240.webp" alt="Tiltjoy mascot with a question card on its head" title="Tiltjoy charades game" width={240} height={240} />
      </section>

      <section className="tj-sec">
        <h2>How to play charades with Tiltjoy</h2>
        <ol className="tj-steps">
          <li><b>1. Pick decks</b>Choose one or more decks, a timer (30 to 120 seconds) and your team names.</li>
          <li><b>2. Phone on forehead</b>Screen faces your team. They act it out, describe it or hum it. No peeking.</li>
          <li><b>3. Tilt to answer</b>Tilt down for correct, tilt up to pass. Most words before time runs out wins.</li>
        </ol>
      </section>

      <section className="tj-sec">
        <h2>26 decks, 1,700+ words</h2>
        <ul className="tj-decks">
          {TJ_DECKS.map((d) => <li key={d}>{d}</li>)}
        </ul>
        <p>Three ways to play: <strong>Act it</strong> (classic charades, no talking), <strong>Describe it</strong> (talk, but don&apos;t say the word) and <strong>Hum it</strong> (songs, no words). Words don&apos;t repeat until a deck is used up, and you can make your own custom deck.</p>
      </section>

      <section className="tj-sec tj-faq">
        <h2>Questions</h2>
        {TJ_FAQ.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>
    </TjShell>
  );
}
