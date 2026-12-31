import type { Metadata } from 'next';
import { MpShell } from '../Shell';
import { MP_FAQ, MP_NAME, MP_PUBLISHER, MP_SYMPTOMS, PLAY_LIVE, PLAY_URL, mpUrl } from '@/data/menopause/config';

const title = 'Menopause Symptom Tracker: Hot Flash, HRT and Doctor Report App';
const description = 'Track hot flashes, symptoms, sleep, periods and HRT in one tap, then print a one-page report for your doctor. Android, offline, no account, no ads.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: mpUrl('/') },
  openGraph: { title, description, url: mpUrl('/'), siteName: MP_NAME, locale: 'en_US', type: 'website', images: ['/menopause/og.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/menopause/og.png'] },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MobileApplication',
      name: MP_NAME,
      operatingSystem: 'Android',
      applicationCategory: 'HealthApplication',
      description,
      url: mpUrl('/'),
      image: mpUrl('/menopause/logo-512.png'),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: MP_PUBLISHER },
    },
    {
      '@type': 'FAQPage',
      mainEntity: MP_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

const CARDS = [
  { h: 'Sleep and notes', t: 'Rate last night in one tap and add a line. Sleep is the first thing a doctor asks about and the easiest to forget.' },
  { h: 'Periods that fit your stage', t: 'Regular, irregular, stopped or after surgery. After 12 months without a period it becomes a bleeding log, with a note to tell your doctor.' },
  { h: 'Medication reminders', t: 'Set a time, get a nudge, tick it off. Your start date is on record for any before-and-after.' },
];

function Phone({ src, alt, className = '', priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`mp-phone ${className}`}>
      <img src={src} alt={alt} title={alt} width={540} height={1164} loading={priority ? 'eager' : 'lazy'} decoding="async" />
    </div>
  );
}

function CtaButton({ label }: { label: string }) {
  return PLAY_LIVE ? (
    <a className="mp-btn" href={PLAY_URL} title="Get Menopause Symptom Tracker on Google Play" rel="noopener">{label}</a>
  ) : (
    <span className="mp-btn" aria-disabled="true">Google Play: coming soon</span>
  );
}

export default function MenopauseHome() {
  return (
    <MpShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="mp-hero">
        <div>
          <span className="mp-eyebrow">Menopause and perimenopause tracker</span>
          <h1>Track your symptoms. <em>Walk in with the proof.</em></h1>
          <p className="lead">Log hot flashes, sleep, periods and HRT in a few taps a day. Before your appointment, share a one-page summary instead of trying to remember the last three months.</p>
          <CtaButton label="Get it on Google Play" />
          <ul className="mp-facts">
            <li>Works offline</li>
            <li>No account</li>
            <li>No ads</li>
            <li>Stays on your phone</li>
          </ul>
        </div>
        <div className="mp-stage" aria-label="App screens">
          <Phone className="p1" src="/menopause/calendar.webp" alt="Calendar view of symptoms by day in the menopause symptom tracker" />
          <Phone className="p2" src="/menopause/today.webp" alt="Today screen with hot flash counter and symptom tiles" priority />
          <Phone className="p3" src="/menopause/report.webp" alt="Doctor report screen with 90 day summary" />
        </div>
      </section>

      <div id="features" />
      <section className="mp-row">
        <div className="mp-copy">
          <span className="mp-kick">Every day, in under a minute</span>
          <h2>One tap for a hot flash. Four levels for everything else.</h2>
          <p>The Today screen is built for a tired brain at 11pm. Tap the counter when a flash hits, rate the symptoms that bothered you, and you are done. Everything saves the instant you tap.</p>
          <ul className="mp-ticks">
            <li>Hot flash counter with the time of each one</li>
            <li>22 symptoms: none, mild, moderate or severe</li>
            <li>Pin the ones you care about, add your own</li>
            <li>Tap any symptom for a plain explanation, sourced from the NHS</li>
          </ul>
        </div>
        <div className="mp-art"><Phone src="/menopause/today.webp" alt="Logging hot flashes and symptom severity on the Today screen" /></div>
      </section>

      <section className="mp-row flip">
        <div className="mp-copy">
          <span className="mp-kick">See what is really going on</span>
          <h2>Your month at a glance, and the patterns inside it.</h2>
          <p>The calendar colours each day by how rough it was. After two weeks of logging, the app points out simple things worth knowing, as plain counts and never as guesses about cause.</p>
          <ul className="mp-ticks">
            <li>Hot flashes on nights after poor sleep, compared with the rest</li>
            <li>Before and after you started a medication</li>
            <li>Which hours of the day your flashes cluster in</li>
          </ul>
        </div>
        <div className="mp-art"><Phone src="/menopause/calendar.webp" alt="Month calendar with each day coloured by symptom severity" /></div>
      </section>

      <section className="mp-row">
        <div className="mp-copy">
          <span className="mp-kick">For your appointment</span>
          <h2>A one-page report your doctor can read in a minute.</h2>
          <p>Pro turns your log into a PDF for the last 30, 90 or 180 days: hot flashes per day, how often each symptom happened and how severe, your periods, medication and notes. Appointments are short. A page that shows the pattern makes the time count.</p>
          <ul className="mp-ticks">
            <li>Share straight from your phone</li>
            <li>Yearly plan or a one-time lifetime purchase</li>
            <li>Everything else in the app is free</li>
          </ul>
        </div>
        <div className="mp-art"><Phone src="/menopause/report.webp" alt="Doctor report preview with hot flashes per day and symptom table" /></div>
      </section>

      <section className="mp-sec">
        <h2>Made for the whole transition</h2>
        <p>Whether your periods are still coming, have changed or have stopped, the app adapts to where you are.</p>
        <ul className="mp-cards">
          {CARDS.map((c) => (
            <li key={c.h}><b>{c.h}</b><span>{c.t}</span></li>
          ))}
        </ul>
        <ul className="mp-chips">
          {MP_SYMPTOMS.map((s) => <li key={s}>{s}</li>)}
          <li>and 6 more</li>
        </ul>
      </section>

      <section className="mp-sec">
        <h2>Private by design</h2>
        <p>There is no account and no server. What you log is saved on your phone the moment you tap, so nothing is lost if the app closes. No ads, no analytics, no tracking. Export everything as a CSV, or delete it all, from Settings.</p>
      </section>

      <section className="mp-sec" id="faq">
        <h2>Questions</h2>
        <div className="mp-faq">
          {MP_FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mp-cta">
        <h2>Know your pattern before your next appointment</h2>
        <p>Free to start. No account, no ads, and your entries never leave your phone.</p>
        <CtaButton label="Get it on Google Play" />
      </section>

      <p className="mp-disc">{MP_NAME} is a personal tracking tool. It does not diagnose, treat or give medical advice. Talk to a doctor about your symptoms and treatment.</p>
    </MpShell>
  );
}
