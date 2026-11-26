import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import StoreBadges from '@/components/StoreBadges';
import StructuredData from '@/components/StructuredData';
import { FEATURES, GEO, MK_BASE, MK_FEATURES_UPDATED, MK_PLAY_URL, getFeature } from '@/data/measure-kit/features';
import { featureStyles, measureKitStyles } from '../measure-kit-styles';
import { toolForFeature } from '@/data/measure-kit/tools';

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


export default async function MeasureKitFeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = getFeature(slug);
  if (!f) notFound();
  const url = `${MK_BASE}/${f.slug}`;
  const geo = GEO[f.slug];
  const tool = toolForFeature(f.slug);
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
              {tool && (
                <p className="mk-soon-note">
                  No phone handy? Try the <Link href={`/measure-kit/tools/${tool.slug}`}>free {tool.name.toLowerCase()} in your browser</Link>.
                </p>
              )}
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
