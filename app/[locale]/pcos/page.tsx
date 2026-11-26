import StoreBadges from '@/components/StoreBadges';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PcosShellBare } from '@/components/PcosLegal';
import { Phone, PhoneStack } from '@/components/pcos/FeaturePage';
import CycleBars from '@/components/pcos/CycleBars';
import Reveal from '@/components/pcos/Reveal';
import ScoreCard from '@/components/pcos/ScoreCard';
import { FEATURES, PCOS_APP_LD, PCOS_AUTHOR, PCOS_PLAY_URL, SAMPLE_NOTE } from '@/data/pcos/features';
import { pcosCard } from '@/data/pcos/guides';
import { SCORE_EXAMPLES } from '@/data/pcos/scores';
import { pcosStyles } from './pcos-styles';

export const metadata: Metadata = {
  title: { absolute: 'Free PCOS Tracker App for PCOS & Endometriosis' },
  description:
    'Free PCOS tracker app for PCOS and endometriosis: irregular cycles, symptoms, pain, barcode food grades and a doctor report. No account needed.',
  keywords: ['PCOS tracker app', 'PCOS app', 'PCOS tracker', 'endometriosis tracker', 'irregular period tracker', 'PCOS food scanner', 'PCOS symptom log'],
  alternates: { canonical: 'https://shipailab.com/pcos' },
  openGraph: {
    title: 'PCOS Tracker App for PCOS & Endometriosis',
    description:
      'Free PCOS tracker app for PCOS and endometriosis: irregular cycles, symptoms, pain, barcode food grades and a doctor report. No account needed.',
    url: 'https://shipailab.com/pcos',
    siteName: 'PCOS & Endo Tracker',
    images: [{ url: '/pcos/og/pcos.png', width: 1200, height: 630, alt: 'PCOS & Endo Tracker: a PCOS tracker app for PCOS and endometriosis' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PCOS Tracker App for PCOS & Endometriosis',
    description: 'Irregular cycles, symptoms, pain, food grades and a doctor report. Free to log, no account.',
    images: ['/pcos/og/pcos.png'],
  },
};

const heroShots = [
  { file: 'home.png', alt: 'PCOS & Endo Tracker home screen with cycle day, pain level, added sugar and your Bloom streak (sample data)' },
  { file: 'log-period.png', alt: 'Daily log with period flow, clots and pain from 0 to 10 (sample entry)' },
  { file: 'scan-result-e.png', alt: 'Food scan result with grade E and the reason High added sugar (real product data)' },
];

const gallery = [
  { file: 'home.png', cap: 'Home: cycle day, pain, added sugar, streak', alt: 'Home screen (sample data)' },
  { file: 'log-symptoms.png', cap: 'Daily log: symptoms, mood, energy', alt: 'Daily log symptoms section (sample entry)' },
  { file: 'scan-result-b.png', cap: 'Food scan with the reason shown', alt: 'Food scan result, grade B (real product data)' },
  { file: 'trends-top.png', cap: 'Trends: pain and weight', alt: 'Trends screen (sample data)' },
  { file: 'trends-cycles.png', cap: 'Cycle history and an honest estimate', alt: 'Cycle history (sample data)' },
  { file: 'report.png', cap: 'The report for your doctor', alt: 'Doctor report screen (sample data)' },
];

const compare: [string, string, string][] = [
  ['Daily log, unlimited days', 'Yes', 'Yes'],
  ['Cycle history and late period check', 'Yes', 'Yes'],
  ['Food scans', '3 a day', 'Unlimited'],
  ['Trends', 'Last 7 days', '7 days, 1 month, 3 months'],
  ['Doctor report on screen, with questions to ask', 'Yes', 'Yes'],
  ['Doctor report as a PDF', 'No', 'Yes'],
  ['Pattern insights', 'No', 'Yes'],
  ['CSV export', 'No', 'Yes'],
  ['Share cards without the “Made with” badge', 'No', 'Yes'],
];

/*
 * Hub groups (2026-11-13). The flat grid of 30+ links was replaced by intent groups so the landing reads as a
 * topic hub; GSC on Nov 13 showed 7 tool pages "discovered, not indexed" and 9 unknown to Google.
 */
const hub: { h3: string; slugs: string[] }[] = [
  {
    h3: 'Quizzes and calculators',
    slugs: ['do-i-have-pcos-quiz', 'endometriosis-quiz', 'late-period-check', 'pcos-pregnancy-test', 'homa-ir-calculator', 'lh-fsh-ratio-calculator', 'free-androgen-index-calculator', 'ferriman-gallwey-score', 'period-blood-clots', 'period-every-2-weeks'],
  },
  {
    h3: 'PCOS explained',
    slugs: ['pcos-new-name-pmos', 'polycystic-ovaries-meaning', 'is-pcos-genetic', 'pcos-hair-loss', 'pcos-facial-hair', 'best-diet-for-pcos', 'getting-pregnant-with-pcos'],
  },
  { h3: 'Endometriosis', slugs: ['pcos-vs-endometriosis', 'endometriosis-flare-up', 'adenomyosis-vs-fibroids', 'endometriosis-pain-tracker'] },
  { h3: 'PCOS apps compared', slugs: ['best-pcos-apps', 'pcos-pal-alternative', 'cysterhood-alternative', 'pcos-polly-alternative'] },
];

// Same figures as /pcos/best-pcos-apps (US App Store, checked November 10, 2026). Re-check both together.
const apps: { app: string; bestFor: string; price: string; href?: string }[] = [
  { app: 'PCOS & Endo Tracker', bestFor: 'Irregular cycles, symptoms, endometriosis pain, doctor report', price: 'Logging free, no account; Premium optional' },
  { app: 'PCOS Pal', bestFor: 'Meal plans, weight, community', price: 'Annual $69.99; Lifetime $69 or $199', href: '/pcos/pcos-pal-alternative' },
  { app: 'Cysterhood', bestFor: 'Guided weight loss program by a dietitian', price: 'Monthly $27.99 to $29.99; annual $149.99 to $214.99', href: '/pcos/cysterhood-alternative' },
  { app: 'PCOS Polly', bestFor: 'Habits, recipes, workouts, AI chat', price: '$9.99 to $79.99', href: '/pcos/pcos-polly-alternative' },
  { app: 'AskPCOS', bestFor: 'Free information from the guideline team (Monash University)', price: 'Free' },
];

const faq: { q: string; a: string }[] = [
  { q: 'Is there a free PCOS tracker app?', a: 'Yes. PCOS & Endo Tracker lets you log periods, symptoms, pain, meals and blood sugar for free, with no limit on days and no account. Premium is optional and adds longer trends, insights, unlimited food scans and the PDF report.' },
  { q: 'What is the best app for PCOS?', a: 'It depends on what you need. For meal plans, PCOS Pal or Cysterhood (both paid). For free information, AskPCOS. For a private record of irregular cycles, symptoms and pain to show your doctor, PCOS & Endo Tracker. Prices from the store listings are compared on our best PCOS apps page.' },
  { q: 'Why not just use a normal period app?', a: 'Most period apps predict your next date from your last cycle. With PCOS, cycles of 30, 41, then 33 days make those predictions wrong more often than right. This app lists every cycle as it happened, marks the ones outside 21 to 35 days, and only shows an estimate after three completed cycles.' },
  { q: 'Can an app tell me if I have PCOS?', a: 'No. Only a doctor can diagnose PCOS. Our free PCOS quiz maps your answers to the 2023 international criteria so you know which tests to ask for, and the app keeps the record your doctor will want to see.' },
  { q: 'Does it work for endometriosis too?', a: 'Yes. You can log pain from 0 to 10 with where it is, bleeding, clots and flare-ups, and the doctor report summarises pain days and heavy days.' },
  { q: 'Is PCOS now called PMOS?', a: 'Yes. The new name, polyendocrine metabolic ovarian syndrome (PMOS), was published in The Lancet on May 12, 2026, after a global process led by Monash University. The switch takes about three years, so most doctors and apps still say PCOS. It is the same condition.' },
  { q: 'Is my data private?', a: 'Your log is stored only on your phone. There is no account and no cloud copy. When you scan a barcode, only the barcode number is sent to Open Food Facts to look up the product.' },
  { q: 'Is there an iPhone version?', a: 'The app is on Android now. The iPhone version is coming.' },
];

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
};

export default function PcosLanding() {
  return (
    <PcosShellBare>
      <style>{pcosStyles}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([PCOS_APP_LD, faqLd]) }} />

      <section className="pcx-hero">
        <div className="pcx-hero-inner">
          <div>
            <div className="nr-badge">Free to log</div>
            <h1 className="pcx-h1">A PCOS tracker app for <em>PCOS and endometriosis</em></h1>
            <p className="pcx-lede">
              Log symptoms, periods, pain, meals and blood sugar in about 20 seconds a day. See your cycles for what they
              are, scan a barcode and get the reasons behind a grade, and take a clear summary to your doctor. No
              account. Your log stays on your phone.
            </p>
            <StoreBadges playUrl={PCOS_PLAY_URL} />
            <div className="pcx-tags" style={{ marginTop: 18 }}>
              <span className="pcx-tag free">Free to log</span>
              <span className="pcx-tag">No account</span>
              <span className="pcx-tag">No ads</span>
              <span className="pcx-tag">Built for PCOS and endo</span>
            </div>
          </div>
          <PhoneStack shots={heroShots} priority />
        </div>
      </section>

      <section className="pcx-sec">
        <div className="pcx-sec-inner">
          <Reveal>
            <span className="nr-section-tag">Free tools and guides</span>
            <h2 className="pcx-h2">PCOS and endometriosis quizzes, calculators and guides</h2>
            <p className="pcx-p">Check your symptoms against the criteria doctors use, read a blood test, time a pregnancy test, or compare PCOS apps with prices copied from their store listings. Every tool runs in your browser and every page lists its sources.</p>
            {hub.map((grp) => (
              <div key={grp.h3}>
                <h3 className="pcx-h3" style={{ marginTop: 28 }}>{grp.h3}</h3>
                <div className="pcx-more" style={{ marginTop: 12 }}>
                  {grp.slugs.map((slug) => {
                    const c = pcosCard(slug);
                    return c ? (
                      <Link key={slug} href={`/pcos/${slug}`}>
                        <strong>{c.name}</strong>
                        <span>{c.short}</span>
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec alt">
        <div className="pcx-sec-inner">
          <Reveal>
            <span className="nr-section-tag">Compare</span>
            <h2 className="pcx-h2">PCOS tracker apps compared</h2>
            <p className="pcx-p">We make PCOS &amp; Endo Tracker, so every price below is copied from the US App Store listing (checked November 10, 2026). Each app is listed for what it is actually good at.</p>
            <div className="nr-table-wrap">
              <table className="nr-table">
                <thead>
                  <tr><th>App</th><th>Best for</th><th>Price</th></tr>
                </thead>
                <tbody>
                  {apps.map((a) => (
                    <tr key={a.app}>
                      <td>{a.href ? <Link href={a.href} style={{ color: 'var(--peach-strong)', fontWeight: 700 }}>{a.app}</Link> : <strong>{a.app}</strong>}</td>
                      <td>{a.bestFor}</td>
                      <td>{a.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="pcx-p" style={{ marginTop: 14 }}>
              General period apps like Flo and Clue predict the next date from the last cycle, which is a weak spot with PCOS.{' '}
              <Link href="/pcos/best-pcos-apps" style={{ color: 'var(--peach-strong)', fontWeight: 700 }}>Full comparison with ratings →</Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec">
        <div className="pcx-sec-inner">
          <Reveal>
            <span className="nr-section-tag">Food scanner</span>
            <h2 className="pcx-h2">A grade, and the reason for it</h2>
            <p className="pcx-p">
              Scan a barcode and the app shows sugar, fiber and protein, a grade from A to E and up to three reasons. The
              rules are short enough to read in a minute. These are real products, scored by the same code the app uses.
            </p>
            <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', marginTop: 8 }}>
              {SCORE_EXAMPLES.map((x) => (
                <ScoreCard key={x.name} s={x} />
              ))}
            </div>
            <p className="pcx-p" style={{ marginTop: 18 }}>
              <Link href="/pcos/pcos-food-scanner" style={{ color: 'var(--peach-strong)', fontWeight: 700 }}>How the scoring works →</Link>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec alt">
        <div className="pcx-sec-inner">
          <Reveal>
            <div className="pcx-split flip" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <CycleBars lengths={[31, 29, 38, 33, 41, 30]} />
              <div>
                <span className="nr-section-tag">Cycles</span>
                <h2 className="pcx-h2">Built for cycles that vary</h2>
                <p className="pcx-p">
                  Every cycle length is listed, and cycles outside 21 to 35 days are marked. A prediction only appears
                  after three completed cycles and is labelled an estimate. If a cycle runs past 35 days, a calm note says what that
                  can mean and when to mention it to your doctor.
                </p>
                <p className="pcx-p">
                  <Link href="/pcos/period-cycle-tracker" style={{ color: 'var(--peach-strong)', fontWeight: 700 }}>Cycle tracker →</Link>{' '}
                  <Link href="/pcos/late-period-check" style={{ color: 'var(--peach-strong)', fontWeight: 700, marginLeft: 14 }}>Late period check →</Link>
                </p>
                <p className="pcx-sample">Sample cycle lengths from the screenshots.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec">
        <div className="pcx-sec-inner">
          <Reveal>
            <span className="nr-section-tag">Screens</span>
            <h2 className="pcx-h2">The real app</h2>
            <div className="pcx-duo" style={{ marginTop: 22 }}>
              {gallery.map((g) => (
                <figure key={g.file + g.cap} style={{ margin: 0 }}>
                  <Phone shot={{ file: g.file, alt: g.alt }} />
                  <figcaption className="pcx-cap">{g.cap}</figcaption>
                </figure>
              ))}
            </div>
            <p className="pcx-sample">{SAMPLE_NOTE}</p>
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec alt">
        <div className="pcx-sec-inner">
          <Reveal>
            <span className="nr-section-tag">Pricing</span>
            <h2 className="pcx-h2">Free to log. Premium is optional.</h2>
            <p className="pcx-p">
              Everything you need to record your days is free. Premium is a weekly or yearly subscription, or a one-time Lifetime
              purchase, and adds longer trends, insights, unlimited scans and the PDF report.
            </p>
            <div className="nr-table-wrap">
              <table className="nr-table">
                <thead>
                  <tr><th>Feature</th><th>Free</th><th>Premium</th></tr>
                </thead>
                <tbody>
                  {compare.map(([a, b, c]) => (
                    <tr key={a}><td>{a}</td><td>{b}</td><td>{c}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec">
        <div className="pcx-sec-inner">
          <Reveal>
            <span className="nr-section-tag">Features</span>
            <h2 className="pcx-h2">Every feature, one page each</h2>
            <p className="pcx-p">What it does, how it works, what it does not do, and whether it is free.</p>
            <div className="pcx-more">
              {FEATURES.map((f) => (
                <Link key={f.slug} href={`/pcos/${f.slug}`}>
                  <strong>{f.name}</strong>
                  <span>{f.short}</span>
                  <span className={`pcx-tag ${f.tier === 'Free' ? 'free' : f.tier === 'Premium' ? 'premium' : ''}`} style={{ marginTop: 10, display: 'inline-block' }}>{f.tier}</span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec alt">
        <div className="pcx-sec-inner pcx-faq">
          <Reveal>
            <span className="nr-section-tag">FAQ</span>
            <h2 className="pcx-h2">PCOS tracker app questions</h2>
            {faq.map((x) => (
              <details key={x.q}>
                <summary>{x.q}</summary>
                <p>{x.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec">
        <div className="pcx-sec-inner">
          <Reveal>
            <span className="nr-section-tag">Who makes this</span>
            <h2 className="pcx-h2">Made by one developer, checked against the guidelines</h2>
            <p className="pcx-p">
              PCOS &amp; Endo Tracker and these pages are made by {PCOS_AUTHOR.name}. Medical facts come from the 2023 International
              PCOS Guideline, NICE, the NHS and WHO, and each page links to the sources it uses. App prices are copied from the store
              listings on the date shown. When a guideline or a price changes, the page is updated and its date changes.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec alt">
        <div className="pcx-sec-inner">
          <Reveal>
            <span className="nr-section-tag">Privacy</span>
            <h2 className="pcx-h2">No account, no cloud copy</h2>
            <p className="pcx-p">
              Your log is stored in a database on your phone. The only thing that goes online about your activity is the barcode
              number when you scan a product, to look it up on Open Food Facts. The app runs no analytics, advertising or tracking SDKs.
            </p>
            <p className="pcx-p">
              <Link href="/pcos/private-no-account" style={{ color: 'var(--peach-strong)', fontWeight: 700 }}>What stays and what does not →</Link>
            </p>
            <p className="pcx-sample">
              This app is not a medical device and does not replace professional medical advice. It records what you enter and
              never diagnoses or recommends treatment.
            </p>
            <div className="nr-bottom-links">
              <Link href="/pcos/privacy-policy">Privacy Policy</Link>
              <Link href="/pcos/terms-of-service">Terms of Service</Link>
              <Link href="/pcos/support">Support</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PcosShellBare>
  );
}
