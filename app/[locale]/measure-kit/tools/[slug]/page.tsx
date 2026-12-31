import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import OnlineCompass from '@/components/measure-kit/OnlineCompass';
import OnlineDecibelMeter from '@/components/measure-kit/OnlineDecibelMeter';
import OnlineProtractor from '@/components/measure-kit/OnlineProtractor';
import OnlineRuler from '@/components/measure-kit/OnlineRuler';
import SquareFootageCalculator from '@/components/measure-kit/SquareFootageCalculator';
import StoreBadges from '@/components/StoreBadges';
import StructuredData from '@/components/StructuredData';
import { MK_BASE, MK_PLAY_URL, getFeature } from '@/data/measure-kit/features';
import { MK_TOOLS_BASE, MK_TOOLS_UPDATED, TOOLS, getTool } from '@/data/measure-kit/tools';
import { featureStyles, measureKitStyles } from '../../measure-kit-styles';

export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTool(slug);
  if (!t) return {};
  const url = `${MK_TOOLS_BASE}/${t.slug}`;
  return {
    title: { absolute: t.metaTitle },
    description: t.metaDescription,
    keywords: t.keywords,
    alternates: { canonical: url },
    openGraph: { title: t.metaTitle, description: t.metaDescription, url, siteName: 'Measure Kit', type: 'article', modifiedTime: MK_TOOLS_UPDATED },
    twitter: { card: 'summary', title: t.metaTitle, description: t.metaDescription },
  };
}

const toolStyles = `
.mkt-tool { background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 22px; margin: 0 0 8px; }
.mkt-step { margin: 0 0 20px; }
.mkt-step > strong { display: block; font-size: 17px; color: var(--espresso); margin-bottom: 6px; }
.mkt-step p, .mkt-note { font-size: 15px; line-height: 1.6; color: var(--ink-soft); margin: 0 0 8px; }
.mkt-note { margin: 10px 0 0; }
.mkt-toggle { display: flex; flex-wrap: wrap; gap: 10px; margin: 8px 0 12px; align-items: center; }
.mkt-toggle button, .mkt-file { font: inherit; font-weight: 700; font-size: 15px; padding: 10px 16px; border-radius: 999px; border: 2px solid var(--line); background: #fff; color: var(--espresso); cursor: pointer; }
.mkt-toggle button.on, .mkt-toggle button[aria-pressed='true'] { background: var(--peach-strong); border-color: var(--peach-strong); color: #fff; }
.mkt-file input { display: none; }
.mkt-ruler { overflow-x: auto; border: 1px solid var(--line); border-radius: 12px; background: #fff7ea; }
.mkt-ruler svg { display: block; max-width: none; }
.mkt-readout { display: flex; flex-direction: column; gap: 2px; margin-bottom: 12px; font-size: 15px; color: var(--ink-soft); }
.mkt-big { font-size: 44px; font-weight: 900; color: var(--espresso); letter-spacing: -1px; line-height: 1.1; }
.mkt-proto { width: 100%; max-width: 440px; height: auto; border-radius: 14px; border: 1px solid var(--line); display: block; }
.mkt-bar { height: 16px; background: #e7eef1; border-radius: 999px; overflow: hidden; margin: 6px 0 12px; }
.mkt-bar div { height: 100%; background: linear-gradient(90deg, #6bbf8a, #f3c64a, #e8743b); transition: width .1s linear; }
.mkt-offset { display: block; font-size: 15px; color: var(--ink-soft); margin-top: 8px; }
.mkt-offset input { display: block; width: 100%; max-width: 420px; margin-top: 6px; }
.mkt-shot { margin: 8px 0 24px; text-align: center; }
.mkt-shot img { max-width: 100%; height: auto; border-radius: 22px; border: 1px solid var(--line); }
.mkt-shot figcaption { font-size: 14px; color: var(--ink-soft); margin-top: 8px; }
.mkt-cta { max-width: 780px; margin: 0 auto 8px; padding: 0 24px; }
.mkt-cta p { font-size: 16px; color: var(--ink-soft); margin: 0 0 12px; }
`;

// App screenshots in public/measure-kit for each tool. Square footage has none.
const TOOL_SHOT: Record<string, { file: string; alt: string }> = {
  'online-ruler': { file: 'ruler.png', alt: 'Measure Kit ruler with two draggable lines showing 5.0 cm' },
  'online-protractor': { file: 'protractor.png', alt: 'Measure Kit protractor with two arms set to an angle' },
  'online-decibel-meter': { file: 'decibel.png', alt: 'Measure Kit decibel meter showing a live level with min, average and max' },
  'online-compass': { file: 'compass.png', alt: 'Measure Kit compass showing a heading in degrees' },
};

const TOOL_VIEW: Record<string, () => React.ReactNode> = {
  'online-ruler': () => <OnlineRuler />,
  'online-protractor': () => <OnlineProtractor />,
  'online-decibel-meter': () => <OnlineDecibelMeter />,
  'online-compass': () => <OnlineCompass />,
  'square-footage-calculator': () => <SquareFootageCalculator />,
};

export default async function MeasureKitToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = getTool(slug);
  if (!t) notFound();
  const url = `${MK_TOOLS_BASE}/${t.slug}`;
  const feature = getFeature(t.feature);
  const others = TOOLS.filter((o) => o.slug !== t.slug);
  const shot = TOOL_SHOT[t.slug];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      '@id': `${url}#tool`,
      name: t.name,
      url,
      description: t.metaDescription,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any (web browser)',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      isPartOf: { '@id': 'https://shipailab.com/#website' },
      author: { '@id': 'https://shipailab.com/#organization' },
      dateModified: MK_TOOLS_UPDATED,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ship AI Lab', item: 'https://shipailab.com' },
        { '@type': 'ListItem', position: 2, name: 'Measure Kit', item: MK_BASE },
        { '@type': 'ListItem', position: 3, name: t.name, item: url },
      ],
    },
  ];

  return (
    <>
      <StructuredData data={jsonLd} />
      <style>{measureKitStyles}</style>
      <style>{featureStyles}</style>
      <style>{toolStyles}</style>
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

        <header className="mkf-hero" style={{ paddingBottom: 32 }}>
          <div className="mkf-crumbs">
            <Link href="/measure-kit">Measure Kit</Link> › Free tools › {t.name}
          </div>
          <div style={{ maxWidth: 780, margin: '0 auto' }}>
            <span className="mkf-tier">Free browser tool</span>
            <h1 className="mkf-title">
              {t.h1[0]} <span>{t.h1[1]}</span>
            </h1>
            <p className="mkf-lede">{t.lede}</p>
            {TOOL_VIEW[t.slug]()}
          </div>
        </header>

        <article className="mkf-body">
          <div className="mkf-answer">
            <strong>Quick answer</strong>
            <p>{t.answer}</p>
          </div>
          <table className="mkf-facts">
            <caption>Key facts</caption>
            <tbody>
              {t.facts.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mkf-updated">
            By <a href="https://shipailab.com">Ship AI Lab</a>. Last updated <time dateTime={MK_TOOLS_UPDATED}>22 October 2026</time>.
          </p>
          {t.sections.map((s) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              {s.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}

          <h2>{t.stepsH2}</h2>
          <ol className="mkf-steps">
            {t.steps.map((s) => (
              <li key={s.t}>
                <strong>{s.t}</strong>
                <span>{s.d}</span>
              </li>
            ))}
          </ol>

          {shot && (
            <figure className="mkt-shot">
              <Image src={`/measure-kit/${shot.file}`} alt={shot.alt} width={260} height={565} />
              <figcaption>The same tool in the Measure Kit app.</figcaption>
            </figure>
          )}

          <h2>{t.limitsH2}</h2>
          <ul className="mkf-limits">
            {t.limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2>{t.name} questions, answered</h2>
          <div className="mkf-faq">
            {t.faq.map(([q, a]) => (
              <details key={q} className="mk-faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </article>

        <section className="mkt-cta">
          <h2 style={{ fontWeight: 800, fontSize: 24, color: 'var(--espresso)', margin: '8px 0 10px' }}>Take it with you</h2>
          <p>
            {t.appLine}
            {feature && (
              <>
                {' '}
                See the <Link href={`/measure-kit/${feature.slug}`}>{feature.name.toLowerCase()}</Link> in the app.
              </>
            )}
          </p>
          <StoreBadges playUrl={MK_PLAY_URL} />
          <p className="mk-soon-note">Available on Android. iPhone and iPad coming soon. No account, no ads.</p>
        </section>

        <section className="mkf-related">
          <h2>More free tools</h2>
          <div className="mkf-rel-grid">
            {others.map((o) => (
              <Link key={o.slug} href={`/measure-kit/tools/${o.slug}`} className="mkf-rel">
                <strong>{o.name}</strong>
                <span>{o.short}</span>
              </Link>
            ))}
            <Link href="/measure-kit" className="mkf-rel">
              <strong>All seven tools</strong>
              <span>Ruler, level, compass, protractor, decibel meter, AR tape measure and magnetic detector in one app.</span>
            </Link>
          </div>
        </section>

        <div className="mk-legal-strip">
          <p>
            All measurements are approximate and for reference only. The decibel meter is not a certified sound level meter.
          </p>
        </div>

        <footer className="mk-footer">
          <p>
            © {new Date().getFullYear()} Hicham Zaidi · <Link href="/measure-kit/privacy-policy">Privacy</Link> ·{' '}
            <Link href="/measure-kit/terms-of-service">Terms</Link> · <Link href="/measure-kit/support">Support</Link>
          </p>
        </footer>
      </div>
    </>
  );
}
