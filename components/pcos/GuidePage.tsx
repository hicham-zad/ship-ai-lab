import Image from 'next/image';
import Link from 'next/link';
import StoreBadges from '@/components/StoreBadges';
import { PcosShellBare } from '@/components/PcosLegal';
import { pcosStyles } from '@/app/[locale]/pcos/pcos-styles';
import { PCOS_APP_LD, PCOS_AUTHOR, PCOS_AUTHOR_LD, PCOS_BASE, PCOS_PLAY_URL, pcosDate } from '@/data/pcos/features';
import { PCOS_ANSWERS } from '@/data/pcos/answers';
import { PCOS_INFO_IMAGES, pcosInfoUrl } from '@/data/pcos/info-images';
import { PCOS_GUIDES_UPDATED, pcosCard, type Guide, type GuideSection } from '@/data/pcos/guides';
import { PcosTool } from './Calculators';
import Reveal from './Reveal';

function Block({ s }: { s: GuideSection }) {
  return (
    <>
      <h2 className="pcx-h2">{s.h2}</h2>
      {s.paras?.map((p) => (
        <p key={p.slice(0, 40)} className="pcx-p">{p}</p>
      ))}
      {s.list && (
        <ul className="pcx-list">
          {s.list.map((x) => (
            <li key={x.slice(0, 40)}>{x}</li>
          ))}
        </ul>
      )}
      {s.table && (
        <div className="pcx-table-wrap">
          <table className="pcx-table">
            <thead>
              <tr>{s.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {s.table.rows.map((r) => (
                <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

export default function GuidePage({ g }: { g: Guide }) {
  const url = `${PCOS_BASE}/${g.slug}`;
  const related = g.related.map(pcosCard).filter(Boolean) as { slug: string; name: string; short: string }[];
  const ans = PCOS_ANSWERS[g.slug];
  const info = PCOS_INFO_IMAGES[g.slug];
  const modified = ans?.updated ?? PCOS_GUIDES_UPDATED;
  const updated = pcosDate(modified);
  const ld = [
    PCOS_APP_LD,
    {
      '@context': 'https://schema.org',
      '@type': g.kind === 'tool' ? 'WebPage' : 'Article',
      headline: g.metaTitle,
      description: g.metaDescription,
      url,
      dateModified: modified,
      image: info
        ? [{ '@type': 'ImageObject', url: pcosInfoUrl(info.file), width: 1200, height: 900, caption: info.caption }, `https://shipailab.com/pcos/og/${g.slug}.png`]
        : `https://shipailab.com/pcos/og/${g.slug}.png`,
      author: PCOS_AUTHOR_LD,
      publisher: { '@type': 'Organization', name: 'Ship AI Solutions LLC', url: 'https://shipailab.com' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: g.faq.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'PCOS & Endo Tracker', item: PCOS_BASE },
        { '@type': 'ListItem', position: 2, name: g.name, item: url },
      ],
    },
  ];

  return (
    <PcosShellBare>
      <style>{pcosStyles}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <section className="pcx-hero" style={{ paddingBottom: 32 }}>
        <div className="pcx-sec-inner" style={{ position: 'relative', zIndex: 1 }}>
          <div className="pcx-crumbs"><Link href="/pcos">PCOS &amp; Endo Tracker</Link> / {g.name}</div>
          <h1 className="pcx-h1">{g.h1[0]}<em>{g.h1[1]}</em></h1>
          <p className="pcx-lede">{g.lede}</p>
          {ans && (
            <div className="pcx-answer">
              <b>{ans.q}</b>
              {ans.a}
            </div>
          )}
          <div className="pcx-tags">
            {g.tags.map((t, i) => (
              <span key={t} className={`pcx-tag${i === 0 ? ' free' : ''}`}>{t}</span>
            ))}
          </div>
          {info && (
            <figure className="pcx-figure">
              <Image src={`/pcos/info/${info.file}`} alt={info.alt} width={1200} height={900} priority sizes="(max-width: 760px) 100vw, 720px" />
              <figcaption>{info.caption}</figcaption>
            </figure>
          )}
          <p className="pcx-byline">By {PCOS_AUTHOR.name}, {PCOS_AUTHOR.role.replace(/^M/, 'm')} · Updated <time dateTime={modified}>{updated}</time></p>
        </div>
      </section>

      {g.tool && (
        <section className="pcx-sec alt">
          <div className="pcx-sec-inner">
            <h2 className="pcx-h2">{g.toolH2}</h2>
            <PcosTool kind={g.tool} />
          </div>
        </section>
      )}

      {g.sections.map((s, i) => (
        <section key={s.h2} className={`pcx-sec${(i + (g.tool ? 0 : 1)) % 2 ? ' alt' : ''}`}>
          <div className="pcx-sec-inner">
            <Block s={s} />
          </div>
        </section>
      ))}

      <section className="pcx-sec alt">
        <div className="pcx-sec-inner">
          <Reveal>
            <h2 className="pcx-h2">Track it in the app</h2>
            {ans?.cta && <p className="pcx-p"><strong>{ans.cta}</strong></p>}
            <p className="pcx-p">
              PCOS &amp; Endo Tracker logs periods, pain, symptoms, food and blood sugar in about 20 seconds a day, and turns it into a
              summary for your doctor. Free to log, no account, your data stays on your phone.
            </p>
            <StoreBadges playUrl={PCOS_PLAY_URL} />
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec">
        <div className="pcx-sec-inner pcx-faq">
          <Reveal>
            <h2 className="pcx-h2">Questions</h2>
            {g.faq.map((x) => (
              <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>
            ))}
            <h2 className="pcx-h2" style={{ marginTop: 36, fontSize: 22 }}>Sources</h2>
            <ol className="pcx-src">
              {g.sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
              ))}
            </ol>
            <p className="pcx-sample">
              Written by {PCOS_AUTHOR.name}, {PCOS_AUTHOR.role.replace(/^M/, 'm')}, from the sources above. General information, not medical advice. Updated {updated}.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pcx-sec alt">
        <div className="pcx-sec-inner">
          <Reveal>
            <h2 className="pcx-h2">Related</h2>
            <div className="pcx-more">
              {related.map((r) => (
                <Link key={r.slug} href={`/pcos/${r.slug}`}><strong>{r.name}</strong><span>{r.short}</span></Link>
              ))}
              <Link href="/pcos"><strong>All features</strong><span>Back to the app overview, with every feature and what is free.</span></Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PcosShellBare>
  );
}
