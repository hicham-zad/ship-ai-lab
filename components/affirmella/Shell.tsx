import Image from 'next/image';
import Link from 'next/link';
import StructuredData from '@/components/StructuredData';
import { AFF_EMAIL, AFF_NAME, AFF_PUBLISHER, affUrl } from '@/data/affirmella/config';

export function AffHeader() {
  return (
    <header className="aff-header">
      <div className="aff-wrap aff-header-in">
        <Link href="/" className="aff-brand">
          <Image src="/affirmella/logo-64.webp" alt="" width={34} height={34} priority />
          {AFF_NAME}
        </Link>
        <nav className="aff-nav" aria-label="Main">
          <Link href="/#methods" className="aff-hide-sm">Methods</Link>
          <Link href="/#pricing" className="aff-hide-sm">Pricing</Link>
          <Link href="/support" className="aff-hide-sm">Support</Link>
          <Link href="/#get" className="aff-pill">Get the app</Link>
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
          <div>© 2026 {AFF_PUBLISHER} · <a href={`mailto:${AFF_EMAIL}`}>{AFF_EMAIL}</a></div>
        </div>
        <nav aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/support">Support</Link>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-of-service">Terms of service</Link>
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
          <Link href="/">{AFF_NAME}</Link> / <span>{crumb}</span>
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
                  <a href={`#${t.id}`}>{t.label}</a>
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
