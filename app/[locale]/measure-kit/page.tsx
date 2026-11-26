import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import StoreBadges from '@/components/StoreBadges';
import { TOOLS as MK_TOOLS } from '@/data/measure-kit/tools';
import { measureKitStyles } from './measure-kit-styles';

export const metadata: Metadata = {
  title: 'Measure Kit: Tape Measure, Level & Ruler App',
  description:
    'Free ruler, bubble level, compass, protractor and decibel meter in one app, plus an AR tape measure. No account, no ads. Get it on Google Play.',
  keywords: ['tape measure app', 'measure app', 'bubble level app', 'ruler app', 'spirit level app', 'compass app', 'protractor app', 'decibel meter app', 'AR tape measure', 'magnetic field detector', 'measuring tools android', 'free measuring app'],
  alternates: { canonical: 'https://shipailab.com/measure-kit' },
  openGraph: {
    title: 'Measure Kit: Tape Measure, Level & Ruler App',
    description: 'Seven measuring tools in one clean app. No account, no ads.',
    url: 'https://shipailab.com/measure-kit',
    siteName: 'Measure Kit',
    images: [{ url: '/measure-kit-app-icon.png', width: 512, height: 512, alt: 'Measure Kit app icon' }],
    type: 'website',
  },
};

const featureSlug: Record<string, string> = {
  'Ruler': 'ruler-app',
  'Bubble level': 'bubble-level-app',
  'Compass': 'compass-app',
  'Protractor': 'protractor-app',
  'Decibel meter': 'decibel-meter-app',
  'AR tape measure': 'ar-tape-measure-app',
  'Magnetic field detector': 'magnetic-field-detector-app',
  'History & export': 'measurement-history-export',
};

const features = [
  ['Ruler', 'On-screen ruler in cm/mm and inches with draggable handles, plus a quick bank-card calibration.'],
  ['Bubble level', 'Surface and edge modes, live degrees, a haptic tick at 0.0° and a set-zero calibration.'],
  ['Compass', 'Heading with cardinal direction, true or magnetic north, and a hint when it needs calibrating.'],
  ['Protractor', 'Two draggable arms with angle and reflex angle readout.'],
  ['Decibel meter', 'Live dB with min, average and max on a quiet-to-dangerous scale. Nothing is recorded.'],
  ['AR tape measure', 'Tap two points on a surface to measure. Paths and rectangle areas too. Pro.'],
  ['Magnetic field detector', 'Live µT reading, graph and a beep when the field spikes, to find magnets and steel. Pro.'],
  ['History & export', 'Save measurements with notes and AR photos, then export to CSV or PDF. Pro.'],
];

const compare: [string, boolean][] = [
  ['Ruler, bubble level & compass', true],
  ['Protractor & decibel meter', true],
  ['Save up to 3 measurements', true],
  ['AR tape measure (ARKit / ARCore)', false],
  ['Magnetic field detector', false],
  ['Unlimited history with notes & AR photos', false],
  ['CSV & PDF export', false],
];

const shots: [string, string, string][] = [
  ['home.png', 'Home', 'Measure Kit home screen with ruler, bubble level, compass, protractor, decibel meter, AR tape measure and magnetic field detector tiles'],
  ['ruler.png', 'Ruler', 'Measure Kit on-screen ruler with centimeter and inch scales'],
  ['level.png', 'Bubble level', 'Measure Kit bubble level showing the live angle of the phone'],
  ['compass.png', 'Compass', 'Measure Kit compass showing true north and heading'],
  ['decibel.png', 'Decibel meter', 'Measure Kit decibel meter with a live dB reading'],
];

const PLAY_URL = 'https://play.google.com/store/apps/details?id=app.measurekit.tools';

const useCases: [string, string][] = [
  ['Hang a picture or shelf straight', 'Rest the phone on the frame and read the live angle on the bubble level, then mark the wall with the on-screen ruler.'],
  ['Measure furniture before you buy', 'Use the AR tape measure to check that a sofa, desk or appliance fits the space, then save the result with a note and a photo.'],
  ['Check angles for DIY and woodwork', 'The protractor reads any angle between two arms, including the reflex angle, so mitres and brackets are easy to set up.'],
  ['Find true north or a heading', 'The compass shows a heading with the cardinal direction, switches between true and magnetic north and tells you when it needs calibrating.'],
  ['See how loud a room really is', 'The decibel meter shows live, minimum, average and maximum levels on a quiet-to-dangerous scale. Nothing is recorded.'],
  ['Find magnets and steel', 'The magnetic field detector shows a live µT reading and beeps when the field spikes near hidden metal.'],
];

const faq: [string, string][] = [
  ['Is Measure Kit free?', 'Yes. The ruler, bubble level, compass, protractor and decibel meter are free with no limits, and you can save up to 3 measurements. Pro adds the AR tape measure, the magnetic field detector, unlimited history with notes and AR photos, and CSV and PDF export. Pro is an annual subscription with a free trial or a one-time lifetime purchase.'],
  ['How accurate is the tape measure?', 'Measurements are approximate and for reference only. The on-screen ruler can be calibrated with a bank card, and AR measuring depends on lighting and how steady you hold the phone. Use a physical tape for anything where a small error matters.'],
  ['Does the AR tape measure work on my phone?', 'It needs a phone that supports ARKit (iPhone and iPad) or ARCore (Android). Tap two points on a surface to measure, or add more points for paths and rectangle areas.'],
  ['Does the decibel meter record my voice or sound?', 'No. The microphone is only used for live dB metering and nothing is recorded or sent anywhere. The meter is not a certified sound level meter.'],
  ['Do I need an account?', 'No. There is no account, no ads and no tracking. Your measurements stay on your device.'],
  ['Is Measure Kit available on iPhone?', 'It is on Google Play for Android now. The iPhone and iPad version is coming soon.'],
  ['Can I export my measurements?', 'Yes, with Pro you can save measurements with notes and AR photos and export them to CSV or PDF.'],
];

export default function MeasureKitLanding() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MobileApplication',
        name: 'Measure Kit',
        operatingSystem: 'Android',
        applicationCategory: 'UtilitiesApplication',
        description: 'Ruler, bubble level, compass, protractor, decibel meter, AR tape measure and magnetic field detector in one app. No account, no ads.',
        url: 'https://shipailab.com/measure-kit',
        installUrl: PLAY_URL,
        image: 'https://shipailab.com/measure-kit-app-icon.png',
        author: { '@type': 'Organization', name: 'Ship AI Solutions', url: 'https://shipailab.com' },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free, with optional Pro subscription or lifetime purchase' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ship AI Lab', item: 'https://shipailab.com' },
          { '@type': 'ListItem', position: 2, name: 'Measure Kit', item: 'https://shipailab.com/measure-kit' },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{measureKitStyles}</style>
      <div className="mk-page">
        <nav className="mk-nav">
          <Link href="/measure-kit" className="mk-brand">
            <Image src="/measure-kit-app-icon.png" alt="Measure Kit" width={32} height={32} style={{ borderRadius: 9 }} />
            <span className="mk-wordmark">Measure Kit</span>
          </Link>
          <div className="mk-nav-links">
            <Link href="/measure-kit/support" className="mk-nav-link mk-keep">Support</Link>
            <Link href="/measure-kit/privacy-policy" className="mk-nav-link">Privacy</Link>
            <Link href="/measure-kit/terms-of-service" className="mk-nav-link">Terms</Link>
          </div>
        </nav>

        <section className="mk-land-hero">
          <div className="mk-land-inner">
            <div>
              <div className="mk-badge">Tape measure, level & ruler app</div>
              <h1 className="mk-land-title">Measure anything, <span>right from your phone.</span></h1>
              <p className="mk-land-sub">
                Ruler, bubble level, compass, protractor and decibel meter for free. Add an AR tape measure and a
                magnetic field detector with Pro. No account, no ads.
              </p>
              <StoreBadges playUrl={PLAY_URL} />
              <p className="mk-soon-note">Available on Android. iPhone and iPad coming soon. 11 languages.</p>
            </div>
            <div className="mk-trio">
              {[shots[1], shots[0], shots[2]].map(([file, , alt], i) => (
                <div key={file} className={`mk-trio-phone mk-trio-${i}`}>
                  <Image src={`/measure-kit/${file}`} alt={alt} title={alt} width={720} height={1565} sizes="(max-width: 860px) 30vw, 200px" priority />
                </div>
              ))}
            </div>
          </div>
          <div className="mk-stats">
            <div className="mk-stat"><span className="mk-stat-num">7</span><span className="mk-stat-label">Tools</span></div>
            <div className="mk-stat"><span className="mk-stat-num">0</span><span className="mk-stat-label">Accounts</span></div>
            <div className="mk-stat"><span className="mk-stat-num">0</span><span className="mk-stat-label">Ads or trackers</span></div>
          </div>
        </section>

        <section className="mk-sec">
          <div className="mk-sec-inner">
            <span className="mk-section-tag">Tools</span>
            <h2 className="mk-section-title">Everything in one toolbox</h2>
            <div className="mk-features">
              {features.map(([t, d]) => (
                <div key={t} className="mk-feature">
                  <h3 className="mk-feature-title">
                    <Link href={`/measure-kit/${featureSlug[t]}`} style={{ color: 'inherit', textDecoration: 'none' }}>{t}</Link>
                  </h3>
                  <p className="mk-feature-desc">{d}</p>
                  <p className="mk-feature-desc" style={{ marginTop: 10 }}>
                    <Link href={`/measure-kit/${featureSlug[t]}`} style={{ color: 'var(--peach-strong)', fontWeight: 700, textDecoration: 'none' }}>
                      Full guide →
                    </Link>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mk-sec mk-sec-alt">
          <div className="mk-sec-inner">
            <span className="mk-section-tag">Use cases</span>
            <h2 className="mk-section-title">What you can measure with your phone</h2>
            <div className="mk-features">
              {useCases.map(([t, d]) => (
                <div key={t} className="mk-feature">
                  <h3 className="mk-feature-title">{t}</h3>
                  <p className="mk-feature-desc">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mk-sec">
          <div className="mk-sec-inner">
            <span className="mk-section-tag">Screens</span>
            <h2 className="mk-section-title">Simple, clear, and ready in one tap</h2>
            <div className="mk-shots">
              {shots.map(([file, label, alt]) => (
                <figure key={file}>
                  <Image src={`/measure-kit/${file}`} alt={alt} title={alt} width={720} height={1565} sizes="(max-width: 700px) 45vw, 220px" />
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="mk-sec mk-sec-alt">
          <div className="mk-sec-inner">
            <span className="mk-section-tag">Free & Pro</span>
            <h2 className="mk-section-title">Start free. Upgrade when you need more.</h2>
            <p className="mk-sec-sub">
              Five tools are free with no limits. Measure Kit Pro is available as an annual subscription with a free
              trial or as a one-time lifetime purchase. Prices are shown in the app before you buy.
            </p>
            <div className="mk-table-wrap">
              <table className="mk-table">
                <thead>
                  <tr><th>Feature</th><th>Free</th><th>Pro</th></tr>
                </thead>
                <tbody>
                  {compare.map(([label, free]) => (
                    <tr key={label}>
                      <td>{label}</td>
                      <td>{free ? <span className="mk-check">✓</span> : <span className="mk-dash">–</span>}</td>
                      <td><span className="mk-check">✓</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mk-sec">
          <div className="mk-sec-inner">
            <span className="mk-section-tag">Free online tools</span>
            <h2 className="mk-section-title">Try it in your browser first</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
              {MK_TOOLS.map((t) => (
                <li key={t.slug}>
                  <Link href={`/measure-kit/tools/${t.slug}`} style={{ fontWeight: 800, color: 'var(--peach-strong)', textDecoration: 'none' }}>{t.name}</Link>
                  <span style={{ color: 'var(--ink-soft)' }}> · {t.short}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mk-sec">
          <div className="mk-sec-inner">
            <span className="mk-section-tag">FAQ</span>
            <h2 className="mk-section-title">Measure Kit questions, answered</h2>
            <div className="mk-faq">
              {faq.map(([q, a]) => (
                <details key={q} className="mk-faq-item">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mk-cta">
          <h2>Private by design</h2>
          <p>Your measurements stay on your device. The microphone is only used for live dB metering, never recording.</p>
          <Link href="/measure-kit/privacy-policy" className="mk-btn mk-btn-peach">Read the privacy policy</Link>
        </section>

        <div className="mk-legal-strip">
          <p>
            All measurements are approximate and for reference only. The decibel meter is not a certified sound level
            meter, and the magnetic field detector only reacts to magnetic materials.
          </p>
        </div>

        <footer className="mk-footer">
          <p>
            © {new Date().getFullYear()} Hicham Zaidi ·{' '}
            <Link href="/measure-kit/privacy-policy">Privacy</Link> · <Link href="/measure-kit/terms-of-service">Terms</Link> ·{' '}
            <Link href="/measure-kit/support">Support</Link>
          </p>
        </footer>
      </div>
    </>
  );
}
