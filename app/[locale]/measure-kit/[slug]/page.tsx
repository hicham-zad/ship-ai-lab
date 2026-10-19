import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import StoreBadges from '@/components/StoreBadges';
import StructuredData from '@/components/StructuredData';
import { FEATURES, GEO, MK_BASE, MK_FEATURES_UPDATED, MK_PLAY_URL, getFeature } from '@/data/measure-kit/features';
import { measureKitStyles } from '../measure-kit-styles';

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) return {};
  const url = `${MK_BASE}/${f.slug}`;
  const og = `/measure-kit/${f.shot.file}`;
  return {
    title: { absolute: f.metaTitle },
    description: f.metaDescription,
    keywords: f.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: f.metaTitle,
      description: f.metaDescription,
      url,
      siteName: 'Measure Kit',
      type: 'article',
      modifiedTime: MK_FEATURES_UPDATED,
      images: [{ url: og, width: 720, height: 1564, alt: f.shot.alt }],
    },
    twitter: { card: 'summary_large_image', title: f.metaTitle, description: f.metaDescription, images: [og] },
  };
}

const featureStyles = `
.mkf-hero { background: linear-gradient(180deg, var(--peach-tint) 0%, var(--bg) 100%); padding: 40px 24px 56px; }
.mkf-crumbs { max-width: 1080px; margin: 0 auto 28px; font-size: 14px; color: var(--ink-faint); }
.mkf-crumbs a { color: var(--ink-soft); text-decoration: none; font-weight: 600; }
.mkf-crumbs a:hover { color: var(--peach-strong); }
.mkf-hero-inner { max-width: 1080px; margin: 0 auto; display: grid; grid-template-columns: 1.2fr .8fr; gap: 48px; align-items: center; }
.mkf-title { font-weight: 900; font-size: clamp(34px, 4.6vw, 56px); line-height: 1.06; letter-spacing: -1.4px; margin: 0 0 18px; color: var(--espresso); }
.mkf-title span { color: var(--peach-strong); }
.mkf-lede { font-size: 19px; line-height: 1.6; color: var(--ink-soft); margin: 0 0 26px; max-width: 560px; }
.mkf-tier { display: inline-block; font-size: 12px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; padding: 5px 12px; border-radius: 999px; background: var(--card); color: var(--peach-strong); margin-bottom: 16px; }
.mkf-shot { margin: 0; justify-self: center; max-width: 280px; }
.mkf-shot img { display: block; width: 100%; height: auto; border-radius: 28px; border: 1px solid var(--line); box-shadow: 0 30px 60px -24px rgba(29,74,94,.35); }
.mkf-shot figcaption { font-size: 14px; color: var(--ink-soft); text-align: center; margin-top: 14px; line-height: 1.5; }
.mkf-body { max-width: 780px; margin: 0 auto; padding: 56px 24px 24px; }
.mkf-body h2 { font-weight: 800; font-size: 28px; letter-spacing: -.5px; color: var(--espresso); margin: 44px 0 14px; line-height: 1.2; }
.mkf-body h2:first-child { margin-top: 0; }
.mkf-body p { font-size: 17px; line-height: 1.8; color: var(--ink-soft); margin: 0 0 16px; }
.mkf-steps { list-style: none; counter-reset: s; padding: 0; margin: 0 0 8px; display: grid; gap: 14px; }
.mkf-steps li { counter-increment: s; position: relative; background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 18px 20px 18px 64px; }
.mkf-steps li::before { content: counter(s); position: absolute; left: 18px; top: 18px; width: 32px; height: 32px; border-radius: 50%; background: var(--peach-strong); color: #fff; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.mkf-steps strong { display: block; font-size: 17px; color: var(--espresso); margin-bottom: 4px; }
.mkf-steps span { font-size: 15.5px; line-height: 1.65; color: var(--ink-soft); }
.mkf-uses { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
.mkf-use { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 20px; }
.mkf-use h3 { margin: 0 0 6px; font-size: 17px; font-weight: 700; color: var(--espresso); }
.mkf-use p { margin: 0; font-size: 15px; line-height: 1.65; }
.mkf-limits { background: #FFF4E0; border: 1px solid #F0D9A8; border-radius: 16px; padding: 18px 22px 18px 40px; margin: 0; }
.mkf-limits li { font-size: 15.5px; line-height: 1.7; color: #5A4A2A; margin-bottom: 8px; }
.mkf-faq { display: grid; gap: 12px; }
.mkf-related { max-width: 1080px; margin: 0 auto; padding: 24px 24px 72px; }
.mkf-related h2 { font-weight: 800; font-size: 26px; color: var(--espresso); margin: 0 0 18px; }
.mkf-rel-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
.mkf-rel { display: block; background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 20px; text-decoration: none; transition: transform .15s, box-shadow .15s; }
.mkf-rel:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(29,74,94,.1); }
.mkf-rel strong { display: block; font-size: 17px; color: var(--espresso); margin-bottom: 6px; }
.mkf-rel span { font-size: 14.5px; line-height: 1.55; color: var(--ink-soft); }
.mkf-answer { background: var(--card); border: 1px solid var(--line); border-left: 4px solid var(--peach-strong); border-radius: 16px; padding: 18px 22px; margin: 0 0 20px; }
.mkf-answer strong { display: block; font-size: 12px; letter-spacing: 1.2px; text-transform: uppercase; color: var(--peach-strong); margin-bottom: 6px; }
.mkf-answer p { margin: 0; font-size: 17px; line-height: 1.7; color: var(--ink); }
.mkf-facts { width: 100%; border-collapse: collapse; background: var(--card); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; margin: 0 0 14px; }
.mkf-facts caption { text-align: left; font-size: 12px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: var(--ink-faint); padding: 0 0 8px; }
.mkf-facts th, .mkf-facts td { text-align: left; padding: 11px 16px; font-size: 15px; border-bottom: 1px solid var(--line); vertical-align: top; }
.mkf-facts th { width: 34%; color: var(--espresso); font-weight: 700; background: var(--card-muted); }
.mkf-facts td { color: var(--ink-soft); }
.mkf-facts tr:last-child th, .mkf-facts tr:last-child td { border-bottom: 0; }
.mkf-body p.mkf-updated { font-size: 14px; color: var(--ink-faint); margin: 0 0 8px; }
.mkf-updated a { color: var(--peach-strong); font-weight: 700; text-decoration: none; }
@media (max-width: 860px) {
  .mkf-hero-inner { grid-template-columns: 1fr; gap: 32px; }
  .mkf-shot { max-width: 230px; }
  .mkf-body h2 { font-size: 24px; }
}
`;

export default async function MeasureKitFeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) notFound();
  const url = `${MK_BASE}/${f.slug}`;
  const geo = GEO[f.slug];
  const related = f.related.map((s) => getFeature(s)).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url,
      url,
      name: f.metaTitle,
      description: f.metaDescription,
      dateModified: MK_FEATURES_UPDATED,
      inLanguage: 'en',
      isPartOf: { '@id': 'https://shipailab.com/#website' },
      publisher: { '@id': 'https://shipailab.com/#organization' },
      author: { '@id': 'https://shipailab.com/#organization' },
      abstract: geo.answer,
      datePublished: '2026-10-16',
      about: { '@id': `${MK_BASE}#app` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `https://shipailab.com/measure-kit/${f.shot.file}` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      '@id': `${MK_BASE}#app`,
      name: 'Measure Kit',
      operatingSystem: 'Android',
      applicationCategory: 'UtilitiesApplication',
      url: MK_BASE,
      installUrl: MK_PLAY_URL,
      sameAs: [MK_PLAY_URL],
      image: 'https://shipailab.com/measure-kit-app-icon.png',
      author: { '@type': 'Organization', name: 'Ship AI Solutions', url: 'https://shipailab.com' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: f.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ship AI Lab', item: 'https://shipailab.com' },
        { '@type': 'ListItem', position: 2, name: 'Measure Kit', item: MK_BASE },
        { '@type': 'ListItem', position: 3, name: f.name, item: url },
      ],
    },
  ];

  return (
    <>
      <StructuredData data={jsonLd} />
      <style>{measureKitStyles}</style>
      <style>{featureStyles}</style>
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

        <header className="mkf-hero">
          <div className="mkf-crumbs">
            <Link href="/measure-kit">Measure Kit</Link> › {f.name}
          </div>
          <div className="mkf-hero-inner">
            <div>
              <span className="mkf-tier">{f.tier === 'Free' ? 'Free tool' : 'Pro tool'}</span>
              <h1 className="mkf-title">
                {f.h1[0]} <span>{f.h1[1]}</span>
              </h1>
              <p className="mkf-lede">{f.lede}</p>
              <StoreBadges playUrl={MK_PLAY_URL} />
              <p className="mk-soon-note">Available on Android. iPhone and iPad coming soon. No account, no ads.</p>
            </div>
            <figure className="mkf-shot">
              <Image src={`/measure-kit/${f.shot.file}`} alt={f.shot.alt} title={f.shot.alt} width={720} height={1564} sizes="(max-width: 860px) 230px, 280px" priority />
              <figcaption>{f.shot.caption}</figcaption>
            </figure>
          </div>
        </header>

        <article className="mkf-body">
          <div className="mkf-answer">
            <strong>Quick answer</strong>
            <p>{geo.answer}</p>
          </div>
          <table className="mkf-facts">
            <caption>Key facts</caption>
            <tbody>
              {geo.facts.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mkf-updated">
            By <a href="https://shipailab.com">Ship AI Lab</a>. Last updated <time dateTime={MK_FEATURES_UPDATED}>16 October 2026</time>. Written from how the Measure Kit app actually behaves.
          </p>
          {f.sections.map((s) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              {s.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}

          <h2>{f.stepsH2}</h2>
          <ol className="mkf-steps">
            {f.steps.map((s) => (
              <li key={s.t}>
                <strong>{s.t}</strong>
                <span>{s.d}</span>
              </li>
            ))}
          </ol>

          <h2>{f.usesH2}</h2>
          <div className="mkf-uses">
            {f.uses.map((u) => (
              <div key={u.t} className="mkf-use">
                <h3>{u.t}</h3>
                <p>{u.d}</p>
              </div>
            ))}
          </div>

          <h2>{f.limitsH2}</h2>
          <ul className="mkf-limits">
            {f.limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2>{f.name} questions, answered</h2>
          <div className="mkf-faq">
            {f.faq.map(([q, a]) => (
              <details key={q} className="mk-faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </article>

        <section className="mkf-related">
          <h2>More from the Measure Kit toolbox</h2>
          <div className="mkf-rel-grid">
            {related.map((r) => (
              <Link key={r.slug} href={`/measure-kit/${r.slug}`} className="mkf-rel">
                <strong>{r.name}</strong>
                <span>{r.short}</span>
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
            All measurements are approximate and for reference only. The decibel meter is not a certified sound level
            meter, and the magnetic field detector only reacts to magnetic materials.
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
