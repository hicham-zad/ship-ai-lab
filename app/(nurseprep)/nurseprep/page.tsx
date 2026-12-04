import Link from 'next/link';
import type { Metadata } from 'next';
import { FAQ, NP_BASE, NP_EMAIL, NP_NAME, NP_PACKAGE, NP_PUBLISHER, PLAY_LIVE, PLAY_URL, npUrl } from '@/data/nurseprep/config';

const title = 'SNLE Prep: Saudi Nursing Exam Practice Questions and Mock Exams';
const description = 'Practice for the Saudi nursing licensing exam (SNLE) with explained questions and three timed 200-question mock exams. Works offline. No account, no ads.';
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: npUrl() },
  openGraph: { title, description, url: npUrl(), siteName: NP_NAME, locale: 'en_US', type: 'website', images: [{ url: '/nurseprep/screen-home.webp', width: 540, height: 1200, alt: 'SNLE Prep home screen' }] },
  twitter: { card: 'summary', title, description, images: ['/nurseprep/screen-home.webp'] },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MobileApplication',
      '@id': `${NP_BASE}/#app`,
      name: NP_NAME,
      alternateName: 'SNLE Prep: Nurse Exam Practice',
      description,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Android',
      inLanguage: ['en', 'ar'],
      isAccessibleForFree: true,
      url: NP_BASE,
      image: `${NP_BASE}/nurseprep/logo-512.webp`,
      screenshot: ['home', 'section', 'q2', 'exam2'].map((n) => `${NP_BASE}/nurseprep/screen-${n}.webp`),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@type': 'Organization', name: NP_PUBLISHER, url: 'https://shipailab.com', email: NP_EMAIL },
      installUrl: PLAY_LIVE ? PLAY_URL : undefined,
      identifier: NP_PACKAGE,
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

const shot = (name: string, alt: string, className = 'np-phone np-phone-solo') => (
  <div className={className}><img src={`/nurseprep/screen-${name}.webp`} width={540} height={1200} alt={alt} title={alt} loading="lazy" /></div>
);

export default function NursePrepHome() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="np-hero">
        <div>
          <h1>Practice for the Saudi nursing licensing exam</h1>
          <p className="np-lede">
            Over 1,500 practice questions with explanations, and three timed mock exams in the same two-block format as the SNLE. It works offline, with no account and no ads.
          </p>
          {PLAY_LIVE ? (
            <a className="np-status" href={PLAY_URL} style={{ textDecoration: 'none' }} title="Get it on Google Play">Get it on Google Play</a>
          ) : (
            <span className="np-status">Coming soon to Google Play</span>
          )}
          <p className="np-fine">Free first version. English and Arabic screens. Questions in English.</p>
        </div>
        <div className="np-phones" aria-hidden={false}>
          <div className="np-phone"><img src="/nurseprep/screen-home.webp" width={540} height={1200} alt="SNLE Prep home screen with four exam sections" title="SNLE Prep home screen with four exam sections" /></div>
          <div className="np-phone"><img src="/nurseprep/screen-q2.webp" width={540} height={1200} alt="A practice question with the correct answer and explanation" title="A practice question with the correct answer and explanation" loading="lazy" /></div>
        </div>
      </section>

      <section className="np-section">
        <div className="np-split">
          {shot('section', 'Fundamentals section with done and mistakes counts')}
          <div>
            <h2>Practice by exam section</h2>
            <p>The question bank follows the four SNLE sections. Pick one, choose 10, 20 or 50 questions, and start. Narrow it down by topic or level when you want to.</p>
            <ul className="np-list">
              <li><strong>Tutor mode</strong> shows the answer and a short explanation after every tap.</li>
              <li><strong>Exam mode</strong> keeps answers hidden until the end, like the real test.</li>
              <li><strong>Mistakes</strong> are collected for you. Review them until they stop coming back.</li>
              <li>A daily set of 10 mixes due reviews with new questions from your weakest section.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="np-section">
        <div className="np-split np-flip">
          <div>
            <h2>Three timed mock exams</h2>
            <p>Each mock has 200 questions in two blocks of 100, with 120 minutes per block and a 30-minute break. The mixes follow the exam blueprint, and no question is repeated across the three mocks or in regular practice.</p>
            <ul className="np-list">
              <li>Flag questions and jump to any of them from the question grid.</li>
              <li>Pause at any time. The timer stops when you leave the exam.</li>
              <li>Your place is saved if the app closes.</li>
              <li>Results show your score by section and every answer with its explanation.</li>
            </ul>
          </div>
          {shot('exam2', 'A mock exam question with timer, flag and question grid')}
        </div>
      </section>

      <section className="np-section" id="format">
        <h2>The SNLE format</h2>
        <p className="np-intro">What the app mock exams copy. The exam rules come from the SCFHS guideline, so check the SCFHS website for the current version before you sit the test.</p>
        <table className="np-table">
          <tbody>
            <tr><th>Questions</th><td>200 multiple choice</td></tr>
            <tr><th>Blocks</th><td>2 blocks of 100 questions</td></tr>
            <tr><th>Time</th><td>120 minutes per block, 30-minute break</td></tr>
            <tr><th>Scoring</th><td>Scale 200 to 800, pass mark 500</td></tr>
            <tr><th>Fundamentals of nursing</th><td>20% (40 questions)</td></tr>
            <tr><th>Adult nursing</th><td>40% (80 questions)</td></tr>
            <tr><th>Maternal and child nursing</th><td>30% (60 questions)</td></tr>
            <tr><th>Nursing management</th><td>10% (20 questions)</td></tr>
          </tbody>
        </table>
      </section>

      <section className="np-section">
        <h2>Built to stay out of your way</h2>
        <ul className="np-list">
          <li><strong>Offline.</strong> The app has no internet permission at all.</li>
          <li><strong>Private.</strong> No account, no analytics, no ads. Progress stays on your phone.</li>
          <li><strong>Bilingual screens.</strong> Switch the app between English and Arabic at any time. The questions stay in English, as on the exam.</li>
          <li><strong>Readable.</strong> Large text and dark mode.</li>
        </ul>
        <div className="np-note">
          <strong>Please note.</strong> {NP_NAME} is an unofficial study aid from {NP_PUBLISHER}. It is not affiliated with SCFHS or Prometric. The questions are practice questions, not real exam items, and they are not for clinical decisions.{' '}
          <Link href="/disclaimer" title="Read the full disclaimer">Read the full disclaimer</Link>.
        </div>
      </section>

      <section className="np-section np-faq" id="faq">
        <h2>Questions people ask</h2>
        {FAQ.map((f) => (
          <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
        ))}
        <p style={{ marginTop: 20 }}>More help: <Link href="/support" title="Support">Support</Link> or <a href={`mailto:${NP_EMAIL}`} title={`Email ${NP_EMAIL}`}>{NP_EMAIL}</a>.</p>
      </section>
    </main>
  );
}
