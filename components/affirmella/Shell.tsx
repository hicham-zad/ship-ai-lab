import Image from 'next/image';
import Link from 'next/link';
import StructuredData from '@/components/StructuredData';
import { AFF_EMAIL, AFF_GUIDES, AFF_NAME, AFF_PUBLISHER, affUrl } from '@/data/affirmella/config';

export function AffHeader() {
  return (
    <header className="aff-header">
      <div className="aff-wrap aff-header-in">
        <Link href="/" className="aff-brand" title={`${AFF_NAME} home`}>
          <Image src="/affirmella/logo-64.webp" alt="Affirmella logo" title="Affirmella" width={34} height={34} priority />
          {AFF_NAME}
        </Link>
        <nav className="aff-nav" aria-label="Main">
          <Link href="/#methods" className="aff-hide-sm" title="Methods">Methods</Link>
          <Link href="/#pricing" className="aff-hide-sm" title="Pricing">Pricing</Link>
          <Link href="/support" className="aff-hide-sm" title="Support">Support</Link>
          <Link href="/#get" className="aff-pill" title="Get the app">Get the app</Link>
        </nav>
      </div>
    </header>
  );
}

export function AffFooter() {
  return (
    <footer className="aff-footer">
      <div className="aff-wrap aff-footer-in">
        <div>
          <strong style={{ color: 'var(--plum)' }}>{AFF_NAME}</strong>
          <div>Offline affirmations, vision board and manifestation methods.</div>
          <div>© 2026 {AFF_PUBLISHER} · <a href={`mailto:${AFF_EMAIL}`} title={`Email ${AFF_EMAIL}`}>{AFF_EMAIL}</a></div>
        </div>
        <nav aria-label="Footer">
          <Link href="/" title="Home">Home</Link>
          {AFF_GUIDES.map((g) => (
            <Link key={g.path} href={g.path} title={g.title}>
              {g.short}
            </Link>
          ))}
          <Link href="/support" title="Support">Support</Link>
          <Link href="/privacy-policy" title="Privacy policy">Privacy policy</Link>
          <Link href="/terms-of-service" title="Terms of service">Terms of service</Link>
        </nav>
      </div>
    </footer>
  );
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: affUrl(it.path) })),
  };
}

/** Layout for support and legal pages: header, breadcrumbs, title, optional contents list, footer. */
export function DocShell({
  path,
  crumb,
  title,
  lede,
  updated,
  toc,
  schema = [],
  children,
}: {
  path: string;
  crumb: string;
  title: string;
  lede: string;
  updated?: { label: string; iso: string; text: string };
  toc?: { id: string; label: string }[];
  schema?: object[];
  children: React.ReactNode;
}) {
  return (
    <>
      <StructuredData data={[breadcrumbSchema([{ name: AFF_NAME, path: '/' }, { name: crumb, path }]), ...schema]} />
      <AffHeader />
      <main className="aff-narrow aff-doc">
        <nav className="aff-crumbs" aria-label="Breadcrumb">
          <Link href="/" title={AFF_NAME}>{AFF_NAME}</Link> / <span>{crumb}</span>
        </nav>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
        {updated ? (
          <p className="meta">
            {updated.label}: <time dateTime={updated.iso}>{updated.text}</time>
          </p>
        ) : null}
        {toc ? (
          <nav className="aff-toc" aria-label="Contents">
            <strong>Contents</strong>
            <ol>
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} title={t.label}>{t.label}</a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {children}
      </main>
      <AffFooter />
    </>
  );
}

/** Article schema for guide pages (author = publisher, dates from the page). */
export function articleSchema(a: { path: string; title: string; description: string; published: string; modified: string; image?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    mainEntityOfPage: affUrl(a.path),
    image: affUrl(a.image ?? '/affirmella/og.png'),
    datePublished: a.published,
    dateModified: a.modified,
    author: { '@type': 'Person', name: 'Hicham Zaidi', worksFor: { '@type': 'Organization', name: AFF_PUBLISHER, url: 'https://shipailab.com' } },
    publisher: { '@type': 'Organization', name: AFF_PUBLISHER, logo: { '@type': 'ImageObject', url: affUrl('/affirmella/logo-512.webp') } },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  };
}

/** FAQ as expandable rows (same as the TikoNote blog posts). */
export function GuideFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section id="faq">
      <h2>Questions people ask</h2>
      {items.map((x) => (
        <details key={x.q}>
          <summary>{x.q}</summary>
          <p>{x.a}</p>
        </details>
      ))}
    </section>
  );
}

/** Flat, text-only call to action. */
export function AppCta({ title, text }: { title: string; text: string }) {
  return (
    <div className="cta">
      <strong>{title}</strong>
      <p>
        {text}{' '}
        <Link href="/#get" title={`Get ${AFF_NAME}`}>
          Get {AFF_NAME}
        </Link>
      </p>
    </div>
  );
}

/** Hand-drawn 1600x900 figure from public/affirmella/guides (scripts/guide-images). */
export function Figure({ name, alt, title, caption }: { name: string; alt: string; title: string; caption?: string }) {
  return (
    <figure>
      <Image src={`/affirmella/guides/${name}.webp`} alt={alt} title={title} width={1600} height={900} sizes="(max-width: 900px) 100vw, 900px" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

/** "How this article was made" note + sources list. */
export function MadeNote({ how, sources = [] }: { how: string; sources?: { label: string; url: string }[] }) {
  return (
    <>
      {sources.length ? (
        <section id="sources">
          <h2>Sources</h2>
          <ul className="src">
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" title={s.label}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <div className="made">
        <strong>How this article was made.</strong> {how}
      </div>
    </>
  );
}

/** Links to the other guides at the end of a guide. */
export function RelatedGuides({ current }: { current: string }) {
  return (
    <nav aria-label="More guides">
      <h2>More guides</h2>
      <ul>
        {AFF_GUIDES.filter((g) => g.path !== current).map((g) => (
          <li key={g.path}>
            <Link href={g.path} title={g.title}>
              {g.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Guide page layout: site header, one white reading column (TikoNote blog format), site footer. */
export function GuideShell({
  path,
  crumb,
  title,
  lede,
  updated,
  schema = [],
  children,
}: {
  path: string;
  crumb: string;
  title: string;
  lede: string;
  updated: { label: string; iso: string; text: string };
  toc?: unknown;
  schema?: object[];
  children: React.ReactNode;
}) {
  return (
    <>
      <StructuredData data={[breadcrumbSchema([{ name: AFF_NAME, path: '/' }, { name: crumb, path }]), ...schema]} />
      <AffHeader />
      <div className="guide-wrap">
        <main className="guide-article">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href="/" title={AFF_NAME}>
              {AFF_NAME}
            </Link>{' '}
            › Guides › {crumb}
          </nav>
          <h1>{title}</h1>
          <p className="byline">
            By <strong>Hicham Zaidi</strong> · {updated.label} <time dateTime={updated.iso}>{updated.text}</time>
          </p>
          <p>{lede}</p>
          {children}
        </main>
      </div>
      <AffFooter />
    </>
  );
}

/** Metadata for a guide page: canonical on the subdomain, OG + Twitter, keywords, author. */
export function guideMetadata(g: { path: string; title: string; description: string; keywords: string[]; image?: string }) {
  const url = affUrl(g.path);
  const images = [g.image ?? '/affirmella/og.png'];
  return {
    title: { absolute: g.title },
    description: g.description,
    keywords: g.keywords,
    authors: [{ name: 'Hicham Zaidi' }],
    alternates: { canonical: url },
    openGraph: { title: g.title, description: g.description, url, siteName: AFF_NAME, locale: 'en_US', type: 'article' as const, images },
    twitter: { card: 'summary_large_image' as const, title: g.title, description: g.description, images },
  };
}
