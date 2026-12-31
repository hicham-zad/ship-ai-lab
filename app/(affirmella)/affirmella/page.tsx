import type { Metadata } from 'next';
import Image from 'next/image';
import StructuredData from '@/components/StructuredData';
import StoreBadges from '@/components/StoreBadges';
import { AffFooter, AffHeader } from '@/components/affirmella/Shell';
import { AFF_EMAIL, AFF_NAME, AFF_PACKAGE, AFF_PUBLISHER, PLAY_URL, PRICE_ANNUAL, PRICE_LIFETIME, TRIAL_DAYS, affUrl, playUrl } from '@/data/affirmella/config';
import { FAQ, FREE_FEATURES, METHODS, PRO_FEATURES } from '@/data/affirmella/content';

// Target queries (Google Keyword Planner, US, 2026-11-23): "affirmation app" 12.1k/mo, "vision board app" 1.3k,
// "manifestation app" 590, "daily affirmations app" 1.3k, "free vision board app" 390, "free affirmations app" 260.
// "offline manifestation app" and "369 method app" show 0, so offline is the angle, not the keyword.
// SERP read 2026-11-23: page 1 for "affirmation app" and "vision board app" is App Store listings only
// (Affirmations for You, Affirm Me, Vision Board App). Gaps this page fills: none of them combine affirmations
// + vision board + named methods (369, scripting, 55x5), none state prices up front, none work without an account.

const title = 'Affirmella: Affirmation & Vision Board App, Offline';
const description =
  'Affirmation app and vision board in one. Record affirmations in your own voice, do the 369 method and scripting. Works offline, no account, no ads.';
const url = affUrl('/');

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ['affirmation app', 'vision board app', 'manifestation app', 'daily affirmations app', '369 method', 'scripting manifestation', 'offline affirmation app'],
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: AFF_NAME,
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/affirmella/og.png', width: 1200, height: 630, alt: 'Affirmella app: affirmations in your own voice, vision board and 369 method' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/affirmella/og.png'] },
};

const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: AFF_NAME,
  url,
  operatingSystem: 'ANDROID',
  applicationCategory: 'LifestyleApplication',
  description,
  image: affUrl('/affirmella/logo-512.webp'),
  screenshot: ['today', 'affirm', 'board', 'm369'].map((s) => affUrl(`/affirmella/screen-${s}.webp`)),
  installUrl: PLAY_URL,
  identifier: AFF_PACKAGE,
  publisher: { '@type': 'Organization', name: AFF_PUBLISHER, email: AFF_EMAIL },
  offers: [
    { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
    { '@type': 'Offer', name: 'Pro yearly', price: PRICE_ANNUAL.replace('$', ''), priceCurrency: 'USD' },
    { '@type': 'Offer', name: 'Pro lifetime', price: PRICE_LIFETIME.replace('$', ''), priceCurrency: 'USD' },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: AFF_NAME,
  url,
  publisher: { '@type': 'Organization', name: AFF_PUBLISHER },
};

export default function AffirmellaHome() {
  return (
    <>
      <StructuredData data={[websiteSchema, appSchema, faqSchema]} />
      <AffHeader />
      <main className="aff-wrap">
        <section className="aff-hero" id="get">
          <div>
            <span className="aff-eyebrow">Android · iPhone soon</span>
            <h1>
              Affirmation and vision board app that <em>works offline</em>
            </h1>
            <p className="lede aff-lede">
              Record affirmations in your own voice and play them on loop. Build your vision board from your own photos. Follow the 369 method, scripting and 9
              more methods step by step. No account, no ads, your words never leave your phone.
            </p>
            <StoreBadges playUrl={playUrl} />
            <p className="aff-hero-note">
              Free to start. Pro is {PRICE_ANNUAL}/year or {PRICE_LIFETIME} once. No weekly plans.
            </p>
          </div>
          <div className="aff-phones">
            <Image className="aff-phone" src="/affirmella/screen-affirm.webp" alt="Affirmations screen: record each card in your own voice, loop with rain and a sleep timer" title="Affirmations screen: record each card in your own voice, loop with rain and a sleep timer" width={460} height={1000} priority />
            <Image className="aff-phone tilt" src="/affirmella/screen-m369.webp" alt="369 method screen with morning, afternoon and night counters and a 33-day grid" title="369 method screen with morning, afternoon and night counters and a 33-day grid" width={460} height={1000} priority />
          </div>
        </section>

        <ul className="aff-promises">
          <li>
            <strong>Works in airplane mode</strong>
            <span>Every method, recording and board works with no internet.</span>
          </li>
          <li>
            <strong>No account</strong>
            <span>No sign-up, no login. Your words, voice and photos stay on your phone.</span>
          </li>
          <li>
            <strong>Fair price</strong>
            <span>The basics are free. Pro is yearly or one payment for life. No ads.</span>
          </li>
        </ul>

        <section className="aff-section" id="methods">
          <header>
            <h2>11 manifestation methods, each a real tool</h2>
            <p>Not just a list of quotes. Each method has its own counter, timer or steps, reminders and a streak.</p>
          </header>
          <div className="aff-methods">
            {METHODS.map((m) => (
              <article key={m.id} className={`aff-method t-${m.tint}`}>
                <span className={`aff-tag${m.pro ? ' pro' : ''}`}>{m.pro ? 'Pro' : 'Free'}</span>
                <h3>{m.name}</h3>
                <div className="short">{m.short}</div>
                <p>{m.line}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="aff-feature" aria-labelledby="voice">
          <div>
            <h2 id="voice">Affirmations in your own voice</h2>
            <p>Record each card once, then let your own voice play while you get ready in the morning or fall asleep at night.</p>
            <ul>
              <li>Tap the mic on any card to record it</li>
              <li>Play every recording as one playlist, on loop, for free</li>
              <li>Rain under your voice (piano and waves with Pro)</li>
              <li>Sleep timer, and each card can repeat before the next</li>
              <li>Write your own cards or start from 144 we wrote for 12 areas of life</li>
            </ul>
          </div>
          <div className="aff-feature-shot t-sage">
            <Image src="/affirmella/screen-affirm.webp" alt="Affirmella affirmations list with record buttons and loop controls" title="Affirmella affirmations list with record buttons and loop controls" width={460} height={1000} />
          </div>
        </section>

        <section className="aff-feature flip" aria-labelledby="board">
          <div>
            <h2 id="board">A vision board from your own photos</h2>
            <p>Pick photos from your gallery or screenshots you saved, add a few words, and keep it on your phone where you will see it.</p>
            <ul>
              <li>Photo tiles and word tiles in a 2:3 layout</li>
              <li>Visualize mode: your board full screen with a timer</li>
              <li>Save it to your photos or share it</li>
            </ul>
          </div>
          <div className="aff-feature-shot t-peach">
            <Image src="/affirmella/screen-board.webp" alt="Affirmella vision board with 2027, self love and money tiles" title="Affirmella vision board with 2027, self love and money tiles" width={460} height={1000} />
          </div>
        </section>

        <section className="aff-feature" aria-labelledby="scripting">
          <div>
            <h2 id="scripting">Scripting that keeps you in the present tense</h2>
            <p>Scripting works when you write as if it already happened. While you type, the journal spots words like “I will”, “I want” and “someday” and suggests the present-tense version.</p>
            {[
              ['I will be calm at work', 'I am calm at work'],
              ['I want a home by the sea', 'I have a home by the sea'],
              ['I hope it works out', 'I know it works out'],
            ].map(([from, to]) => (
              <div className="aff-tense" key={from}>
                <p>
                  <span className="from">{from}</span>
                  <span className="arrow">→</span>
                  <span className="to">{to}</span>
                </p>
              </div>
            ))}
          </div>
          <div className="aff-feature-shot t-lilac">
            <Image src="/affirmella/screen-today.webp" alt="Affirmella home screen with today's affirmation and all methods" title="Affirmella home screen with today's affirmation and all methods" width={460} height={1000} />
          </div>
        </section>

        <section className="aff-section" id="pricing">
          <header>
            <h2>Free to start. Pay once if you want more.</h2>
            <p>Recording, looping and editing your own affirmations are free. You never pay to change your own words.</p>
          </header>
          <div className="aff-plans">
            <div className="aff-plan">
              <h3>Free</h3>
              <div className="price">$0</div>
              <p className="sub">No time limit, no ads.</p>
              <ul>
                {FREE_FEATURES.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="aff-plan pro">
              <h3>Pro</h3>
              <div className="price">
                {PRICE_ANNUAL} <small>/ year</small>
              </div>
              <p className="sub">
                {TRIAL_DAYS}-day free trial, or {PRICE_LIFETIME} once for life.
              </p>
              <ul>
                {PRO_FEATURES.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="aff-plans-note">US prices. Google Play shows the price in your currency. Cancel the yearly plan any time in Google Play.</p>
        </section>

        <section className="aff-section aff-faq" id="faq">
          <header>
            <h2>Questions</h2>
          </header>
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>

        <section className="aff-cta">
          <h2>Start with one line today</h2>
          <p>Pick your areas, get your first cards, and do your first 369 in a few minutes.</p>
          <StoreBadges playUrl={playUrl} center />
        </section>
      </main>
      <AffFooter />
    </>
  );
}
