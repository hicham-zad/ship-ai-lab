import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ARTICLES, type Article, type Block, type Shot } from '@/data/sobergirl/articles';
import { SG_BASE, SG_SITE, SG_UPDATED, articleUrl, updatedOf } from '@/data/sobergirl/config';
import { DE_ARTICLES } from '@/data/sobergirl/de';
import { EXTRA_RELATED } from '@/data/sobergirl/groups';
import { guideHref } from '@/data/sobergirl/moved';
import { SOURCES } from '@/data/sobergirl/sources';
import Chart, { chartSourceId } from './Charts';
import GetAppButton from './GetAppButton';
import AuditQuiz from './AuditQuiz';
import ChipMaker from './ChipMaker';
import LiveCounter from './LiveCounter';
import MoneyCalculator from './MoneyCalculator';
import SobrietyCalculator from './SobrietyCalculator';
import SobrietyCalendar from './SobrietyCalendar';
import StoreButtons from './StoreButtons';
import WeightCalculator from './WeightCalculator';
import DrinkCalculator from './DrinkCalculator';
import { SG_ARTICLE_CSS } from './styles';
import { IMAGE_LICENSE } from '@/lib/seo';

// Interface text per page language. German pages are written in German; the app itself is English for now.
const UI = {
  en: {
    quick: 'Quick answer', by: 'By the ShipAI Solutions team', updated: 'Updated', cited: (n: number) => `${n} sources cited`,
    noSources: 'No external sources needed', notAdvice: 'General information, not medical advice', toc: 'In this guide',
    faq: 'Frequently asked questions', sources: 'Sources', related: 'Keep reading',
    method: 'Every figure above links to the source it came from, and we label self-reported and observational results as such. Where we could not find a source we trust, the page says so instead of filling the gap. Sober Girl is made by ShipAI Lab and this is not medical advice. Sources were checked on 6 October 2026. If you spot an error, email us at integrateopenai@gmail.com.',
    methodTitle: 'How we write these.', ctaTitle: 'Today is day one.',
    cta: 'Sober Girl is a private sobriety tracker for women, on iPhone and Android: day counter, money saved, craving SOS and a tree that grows with you. Free to start.',
    sticky: 'Track it in Sober Girl. Free to start.', getApp: 'Get the app', stickyLabel: 'Get the Sober Girl app',
    support: 'Support', privacy: 'Privacy', terms: 'Terms', sourceN: (n: number) => `Source ${n}`,
    fitGood: 'A good fit if you', fitNot: 'Not the right fit if you',
    fitYes: ['use an iPhone or an Android phone', 'want a private tracker, with your journal kept on your device', 'want a day counter, money saved and a daily check-in in one calm place', 'want a Craving SOS with a breathing exercise and a 10-minute timer', 'want to start free and add Plus only if you need the journal, insights or milestone cards'],
    fitNo: ['want a community feed, live coaching or an AI chat', 'want a structured multi-week education program', 'need medical help for heavy drinking or withdrawal. An app is not treatment, so see the safety notes above'],
  },
  de: {
    quick: 'Kurze Antwort', by: 'Vom Team von ShipAI Solutions', updated: 'Aktualisiert', cited: (n: number) => `${n} Quellen`,
    noSources: 'Keine externen Quellen nötig', notAdvice: 'Allgemeine Informationen, keine medizinische Beratung', toc: 'In diesem Artikel',
    faq: 'Häufige Fragen', sources: 'Quellen', related: 'Weiterlesen',
    method: 'Jede Zahl oben verlinkt auf die Quelle, aus der sie stammt, und Selbstauskünfte oder Beobachtungsstudien sind als solche gekennzeichnet. Wo wir keine Quelle gefunden haben, der wir vertrauen, steht das auf der Seite, statt die Lücke zu füllen. Sober Girl wird von ShipAI Lab entwickelt, und dies ist keine medizinische Beratung. Quellen geprüft am 19. Oktober 2026. Wenn dir ein Fehler auffällt, schreib uns an integrateopenai@gmail.com.',
    methodTitle: 'So schreiben wir.', ctaTitle: 'Heute ist Tag eins.',
    cta: 'Sober Girl ist eine private App für Frauen, die ohne Alkohol leben wollen, für iPhone und Android: Tageszähler, gespartes Geld, Craving-SOS und ein Baum, der mit dir wächst. Kostenlos starten. Die App ist derzeit auf Englisch.',
    sticky: 'Zähl deine Tage mit Sober Girl. Kostenlos.', getApp: 'App holen', stickyLabel: 'Die Sober-Girl-App holen',
    support: 'Hilfe', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', sourceN: (n: number) => `Quelle ${n}`,
    fitGood: 'Passt gut, wenn du', fitNot: 'Passt eher nicht, wenn du',
    fitYes: ['ein iPhone oder ein Android-Handy nutzt', 'eine private App willst, bei der dein Tagebuch auf deinem Gerät bleibt', 'Tageszähler, gespartes Geld und einen täglichen Check-in an einem ruhigen Ort willst', 'einen Craving-SOS mit Atemübung und 10-Minuten-Timer willst', 'kostenlos starten und Plus nur für Tagebuch, Auswertungen oder Meilenstein-Karten nehmen willst'],
    fitNo: ['eine App auf Deutsch brauchst, denn Sober Girl ist derzeit auf Englisch', 'eine Community, Live-Coaching oder einen KI-Chat suchst', 'ärztliche Hilfe bei starkem Trinken oder Entzug brauchst. Eine App ist keine Behandlung, siehe die Sicherheitshinweise oben'],
  },
};
const ui = (a: Article) => UI[a.lang ?? 'en'];

function formatDate(iso: string, lang: 'en' | 'de' = 'en') {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function renderInline(text: string, article: Article): ReactNode[] {
  const out: ReactNode[] = [];
  // [[id]] cites a source, [text](/sobergirl/slug) or [text](/de/sobergirl/slug) links to another page, **bold**, *italic*.
  const re = /\[\[(\w+)\]\]|\[([^\[\]]+)\]\((\/(?:de\/)?sobergirl[a-z0-9/-]*)\)|\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      const n = article.sources.indexOf(m[1]) + 1;
      if (n === 0) throw new Error(`Uncited source id "${m[1]}" in ${article.slug}`);
      out.push(
        <sup key={i++}>
          <a href={`#src-${n}`} aria-label={ui(article).sourceN(n)}>[{n}]</a>
        </sup>,
      );
    } else if (m[2]) {
      out.push(<Link key={i++} href={guideHref(m[3])}>{m[2]}</Link>);
    } else if (m[4]) out.push(<strong key={i++}>{renderInline(m[4], article)}</strong>);
    else if (m[5]) out.push(<em key={i++}>{m[5]}</em>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function renderBlock(b: Block, k: number, article: Article): ReactNode {
  switch (b.t) {
    case 'p':
      return <p key={k}>{renderInline(b.x, article)}</p>;
    case 'h3':
      return <h3 key={k}>{b.x}</h3>;
    case 'ul':
      return <ul key={k}>{b.items.map((x, i) => <li key={i}>{renderInline(x, article)}</li>)}</ul>;
    case 'ol':
      return <ol key={k}>{b.items.map((x, i) => <li key={i}>{renderInline(x, article)}</li>)}</ol>;
    case 'callout':
      return (
        <aside key={k} className={`sga-callout ${b.kind}`}>
          <strong>{b.title}</strong>
          <p>{renderInline(b.x, article)}</p>
        </aside>
      );
    case 'chart': {
      const sid = chartSourceId(b.id);
      const n = article.sources.indexOf(sid ?? '') + 1;
      if (n === 0) throw new Error(`Chart "${b.id}" source not cited in ${article.slug}`);
      return <Chart key={k} id={b.id} num={n} />;
    }
    case 'table':
      return (
        <div key={k} className="sga-tablewrap">
          <table className="sga-table">
            <thead>
              <tr>{b.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, ci) => (ci === 0 ? <th key={ci} scope="row" style={{ background: 'var(--petal)', color: 'inherit', fontFamily: 'inherit', fontSize: 14 }}>{renderInline(c, article)}</th> : <td key={ci}>{renderInline(c, article)}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
          {b.caption && <div className="sga-cap">{renderInline(b.caption, article)}</div>}
        </div>
      );
    case 'calc':
      return <MoneyCalculator key={k} />;
    case 'sobcal':
      return <SobrietyCalendar key={k} />;
    case 'sobcalc':
      return <SobrietyCalculator key={k} />;
    case 'counter':
      return <LiveCounter key={k} />;
    case 'chipmaker':
      return <ChipMaker key={k} />;
    case 'quiz':
      return <AuditQuiz key={k} />;
    case 'weightcalc':
      return <WeightCalculator key={k} />;
    case 'drinkcalc':
      return <DrinkCalculator key={k} />;
    case 'figure':
      return (
        <figure key={k} className="sga-figure">
          <img src={b.src} alt={b.alt} title={b.title} width={b.w} height={b.h} loading="lazy" decoding="async" />
          <figcaption>{renderInline(b.caption, article)}</figcaption>
        </figure>
      );
    case 'cta':
      return (
        <aside key={k} className="sga-inline-cta">
          <div>
            <strong>{b.title}</strong>
            <p>{b.x}</p>
          </div>
          <StoreButtons campaign={`${article.slug}-inline`} lang={article.lang} />
        </aside>
      );
    case 'fit': {
      const t = ui(article);
      return (
        <div key={k} className="sga-fit">
          <div className="sga-fit-col good">
            <strong>{t.fitGood}</strong>
            <ul>{t.fitYes.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="sga-fit-col not">
            <strong>{t.fitNot}</strong>
            <ul>{t.fitNo.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      );
    }
  }
}

function Shots({ shots }: { shots: Shot[] }) {
  return (
    <div className="sga-shots">
      {shots.map((sh) => (
        <figure key={sh.file} className="sga-shot">
          <Image
            src={`/sobergirl/screens/${sh.file}.png`}
            alt={sh.alt}
            title={sh.title}
            width={720}
            height={1565}
            sizes="(max-width: 700px) 60vw, 240px"
            style={{ width: '100%', height: 'auto' }}
          />
          <figcaption>{sh.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Blocks that are interactive in-browser tools. */
const TOOL_BLOCKS: Block['t'][] = ['sobcalc', 'counter', 'calc', 'sobcal', 'chipmaker', 'quiz', 'weightcalc', 'drinkcalc'];

function figuresOf(a: Article) {
  return a.sections.flatMap((s) => s.blocks).filter((b): b is Extract<Block, { t: 'figure' }> => b.t === 'figure');
}

export function articleJsonLd(a: Article) {
  const url = articleUrl(a);
  const figures = figuresOf(a);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        inLanguage: a.lang ?? 'en',
        headline: a.h1,
        description: a.metaDescription,
        image: [
          ...(a.heroImage ? [`${SG_SITE}/sobergirl/pseo/${a.heroImage}.webp`] : []),
          `${SG_BASE}/${a.slug}-og.png`,
          ...figures.map((f) => `${SG_SITE}${f.src}`),
          ...(a.shots ?? []).map((sh) => `${SG_BASE}/screens/${sh.file}.png`),
        ],
        datePublished: SG_UPDATED,
        dateModified: updatedOf(a),
        author: { '@type': 'Organization', name: 'ShipAI Solutions team', url: SG_SITE },
        abstract: a.quickAnswer.replace(/\[\[\w+\]\]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'),
        publisher: { '@type': 'Organization', name: 'ShipAI Lab', url: SG_SITE },
        mainEntityOfPage: url,
        citation: a.sources.map((id) => SOURCES[id].url),
      },
      ...(a.heroImage
        ? [{ '@type': 'ImageObject', ...IMAGE_LICENSE, contentUrl: `${SG_SITE}/sobergirl/pseo/${a.heroImage}.webp`, url: `${SG_SITE}/sobergirl/pseo/${a.heroImage}.webp`, name: a.heroTitle ?? a.h1, description: a.heroAlt, width: 1200, height: 630 }]
        : []),
      ...figures.map((f) => ({
        '@type': 'ImageObject',
        contentUrl: `${SG_SITE}${f.src}`,
        ...IMAGE_LICENSE,
        url: `${SG_SITE}${f.src}`,
        name: f.title,
        description: f.alt,
        caption: f.caption,
        width: f.w,
        height: f.h,
      })),
      ...(a.shots ?? []).map((sh) => ({
        '@type': 'ImageObject',
        contentUrl: `${SG_BASE}/screens/${sh.file}.png`,
        ...IMAGE_LICENSE,
        url: `${SG_BASE}/screens/${sh.file}.png`,
        name: sh.title,
        description: sh.alt,
        caption: sh.caption,
        width: 720,
        height: 1565,
        creator: { '@type': 'Organization', name: 'ShipAI Lab', url: SG_SITE },
        creditText: 'Sober Girl',
        copyrightNotice: '© ShipAI Lab',
      })),
      // Free in-browser tools are also described as web apps, so search and AI answers can surface them as tools.
      ...(a.sections.some((s) => s.blocks.some((b) => TOOL_BLOCKS.includes(b.t)))
        ? [{
            '@type': 'WebApplication',
            name: a.metaTitle.split(/[:(]/)[0].trim(),
            url,
            description: a.metaDescription,
            applicationCategory: 'HealthApplication',
            operatingSystem: 'Any (runs in the browser)',
            isAccessibleForFree: true,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            publisher: { '@type': 'Organization', name: 'ShipAI Lab', url: SG_SITE },
          }]
        : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sober Girl', item: SG_BASE },
          { '@type': 'ListItem', position: 2, name: a.h1, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: a.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
}

export default function ArticleView({ article }: { article: Article }) {
  const t = ui(article);
  const de = article.lang === 'de';
  const relatedSlugs = de ? article.related : [...new Set([...article.related, ...(EXTRA_RELATED[article.slug] ?? [])])];
  const related = relatedSlugs
    .map((s) => (de ? DE_ARTICLES : ARTICLES).find((x) => x.slug === s))
    .filter((x): x is Article => Boolean(x));

  // Screenshots sit after the first section that holds the inline app prompt, or after the first section.
  const ctaIndex = article.sections.findIndex((s) => s.blocks.some((b) => b.t === 'cta'));
  const shotsIndex = ctaIndex === -1 ? 0 : ctaIndex;
  // On tool pages the tool sits right under the intro line, above the quick answer, hero and contents, so it is visible without scrolling on a phone.
  const toolFirst = article.sections[0]?.blocks.some((b) => TOOL_BLOCKS.includes(b.t)) ?? false;
  const renderSection = (s: Article['sections'][number], si: number) => (
    <section key={s.id} id={s.id}>
      <h2>{s.h2}</h2>
      {s.blocks.map((b, i) => renderBlock(b, i, article))}
      {article.shots && si === shotsIndex && <Shots shots={article.shots} />}
    </section>
  );

  return (
    <>
      <style>{SG_ARTICLE_CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article)) }} />
      <div className="sga">
        <nav className="sga-nav">
          <Link href="/sobergirl" className="sga-brand">
            <Image src="/sobergirl-icon.png" alt="Sober Girl" width={34} height={34} style={{ borderRadius: 10 }} />
            <span>sober girl</span>
          </Link>
          <div className="sga-nav-links">
            {!de && (
              <>
                <Link href="/sobergirl/sobriety-calculator">Calculator</Link>
                <Link href="/sobergirl/best-sober-tracker-apps">Compare apps</Link>
                <Link href="/sobergirl/guides">Guides</Link>
              </>
            )}
            <Link href="/sobergirl/support">{t.support}</Link>
          </div>
          <GetAppButton campaign={`${article.slug}-nav`} lang={article.lang} />
        </nav>

        <main className="sga-wrap">
          <div className="sga-crumbs">
            <Link href="/sobergirl">Sober Girl</Link> / {article.kicker}
          </div>
          <span className="sga-kicker">{article.kicker}</span>
          <h1>{article.h1}</h1>
          <p className="sga-dek">{article.dek}</p>
          {toolFirst && <div className="sga-body">{renderSection(article.sections[0], 0)}</div>}
          <section className="sga-quick" aria-label={t.quick}>
            <strong>{t.quick}</strong>
            <p>{renderInline(article.quickAnswer, article)}</p>
          </section>
          <div className="sga-meta">
            {t.by} · {t.updated} {formatDate(updatedOf(article), article.lang)} · {article.sources.length > 0 ? t.cited(article.sources.length) : (article.metaNote ?? t.noSources)} · {t.notAdvice}
          </div>

          <div className="sga-hero">
            <img src={article.heroImage ? `/sobergirl/pseo/${article.heroImage}.webp` : `/sobergirl/${article.slug}-hero.svg`} alt={article.heroAlt} width={1200} height={630} fetchPriority="high" />
          </div>

          <nav className="sga-toc" aria-label={t.toc}>
            <strong>{t.toc}</strong>
            <ol>
              {article.sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`}>{s.h2}</a></li>
              ))}
              <li><a href="#faq">{t.faq}</a></li>
              {article.sources.length > 0 && <li><a href="#sources">{t.sources}</a></li>}
            </ol>
          </nav>

          <div className="sga-body">
            {article.sections.map((s, si) => (toolFirst && si === 0 ? null : renderSection(s, si)))}

            <section id="faq" className="sga-faq">
              <h2>{t.faq}</h2>
              {article.faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </section>

            {article.sources.length > 0 && (
            <section id="sources" className="sga-sources">
              <h2>{t.sources}</h2>
              <ol>
                {article.sources.map((id, i) => {
                  const s = SOURCES[id];
                  return (
                    <li key={id} id={`src-${i + 1}`}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer nofollow">{s.title}</a>. {s.publisher}.{(de ? s.noteDe : s.note) ? ` ${de ? s.noteDe : s.note}` : ''}
                    </li>
                  );
                })}
              </ol>
              <p className="sga-method">
                <strong>{t.methodTitle}</strong> {t.method}
              </p>
            </section>
            )}

            {related.length > 0 && (
              <>
                <h2>{t.related}</h2>
                <div className="sga-related">
                  {related.map((r) => (
                    <Link key={r.slug} href={guideHref(`${de ? '/de' : ''}/sobergirl/${r.slug}`)}>{r.h1}</Link>
                  ))}
                </div>
              </>
            )}

            <div className="sga-cta">
              <h2>{t.ctaTitle}</h2>
              <p>{t.cta}</p>
              <StoreButtons light campaign={`${article.slug}-footer`} lang={article.lang} />
            </div>
          </div>
        </main>

        <div className="sga-sticky" role="complementary" aria-label={t.stickyLabel}>
          <span>{t.sticky}</span>
          <GetAppButton campaign={`${article.slug}-sticky`} lang={article.lang} />
        </div>

        <footer className="sga-foot">
          <div className="sga-foot-in">
            <div>
              <Link href="/sobergirl">Sober Girl</Link>
              <Link href="/sobergirl/support">{t.support}</Link>
              <Link href="/sobergirl/privacy-policy">{t.privacy}</Link>
              <Link href="/sobergirl/terms-of-service">{t.terms}</Link>
            </div>
            <div>© {new Date().getFullYear()} Ship AI Solutions, LLC</div>
          </div>
        </footer>
      </div>
    </>
  );
}
