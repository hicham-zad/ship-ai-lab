import type { Metadata } from 'next';
import Link from 'next/link';
import { Blocks, ExamenFooter, Nav } from '@/components/ExamenLegal';
import StoreBadges from '@/components/StoreBadges';
import StructuredData from '@/components/StructuredData';
import { getFeatureById } from '@/data/examen-civique/features';
import { EXAMEN_BASE } from '@/data/examen-civique/features';
import { GUIDES, GUIDES_UPDATED, GUIDES_UPDATED_LABEL, SOURCES, getGuideById, guideUrl, type Guide } from '@/data/examen-civique/guides';
import Image from 'next/image';
import EligibilityChecker, { checkerCss } from '@/components/examen/EligibilityChecker';
import { EC_INFO_IMAGES, infoUrl, type InfoImage } from '@/data/examen-civique/info-images';
import { SAMPLE_QUESTIONS, type SampleQuestion } from '@/data/examen-civique/sample-questions';
import { APP, BRAND, LANDING, PLAY_URL } from '@/app/[locale]/examen-civique/content';
import { examenFeatureCss, examenStyles } from '@/app/[locale]/examen-civique/examen-styles';

const BASE = '/fr/examen-civique';
const APP_URL = `${EXAMEN_BASE}${BASE}`;

const LETTERS = ['A', 'B', 'C', 'D'];

function Figure({ im, priority }: { im: InfoImage; priority?: boolean }) {
  return (
    <figure style={{ margin: '0 0 28px' }}>
      <Image
        src={`/examen-civique/info/${im.file}.webp`}
        alt={im.alt}
        width={1200}
        height={900}
        priority={priority}
        sizes="(max-width: 760px) 100vw, 720px"
        style={{ width: '100%', height: 'auto', borderRadius: 16, border: '1px solid var(--line, #DCE3F3)' }}
      />
      <figcaption style={{ marginTop: 8, fontSize: 14.5, color: 'var(--ink-soft)' }}>{im.caption}</figcaption>
    </figure>
  );
}

/** Official question with the four choices visible and the answer behind a <details>, so it works without JS and stays crawlable. */
function QuizCard({ item, n }: { item: SampleQuestion; n: number }) {
  return (
    <div style={{ border: '1px solid var(--line, #e5e7eb)', borderRadius: 14, padding: '16px 18px', margin: '0 0 12px', background: 'var(--card, #fff)' }}>
      <p style={{ margin: '0 0 10px', fontWeight: 650, color: 'var(--ink, #111)', fontSize: 17 }}>
        {n}. {item.q}
      </p>
      <ol style={{ margin: '0 0 10px', padding: 0, listStyle: 'none', color: 'var(--ink-soft)', fontSize: 16, lineHeight: 1.7 }}>
        {item.choices.map((c, i) => (
          <li key={c}>
            <strong style={{ display: 'inline-block', width: 24 }}>{LETTERS[i]}</strong>
            {c}
          </li>
        ))}
      </ol>
      <details>
        <summary style={{ cursor: 'pointer', color: 'var(--brand)', fontWeight: 600, fontSize: 15 }}>Voir la réponse</summary>
        <p style={{ margin: '8px 0 0', fontSize: 15.5, color: 'var(--ink-soft)' }}>
          <strong style={{ color: 'var(--ink, #111)' }}>
            Réponse {LETTERS[item.answer]} : {item.choices[item.answer]}.
          </strong>{' '}
          {item.why}
        </p>
      </details>
    </div>
  );
}

export function guideMetadata(g: Guide): Metadata {
  const url = guideUrl(g);
  const updated = g.updated?.[0] ?? GUIDES_UPDATED;
  return {
    title: { absolute: g.metaTitle },
    description: g.metaDescription,
    keywords: g.keywords,
    alternates: { canonical: url },
    openGraph: { title: g.metaTitle, description: g.metaDescription, url, siteName: APP.short, type: 'article', locale: 'fr_FR', modifiedTime: updated },
    twitter: { card: 'summary', title: g.metaTitle, description: g.metaDescription },
  };
}

/** Paragraph text with {{guideId|label}} turned into links to the other guides. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/\{\{([\w-]+)\|([^}]+)\}\}/);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    out.push(parts[i]);
    if (i + 2 < parts.length) {
      const SPECIAL: Record<string, string> = { test: 'test-examen-civique-gratuit', 'csp-qa': 'questions-reponses-examen-civique-csp', 'cr-qa': 'questions-reponses-examen-civique-carte-de-resident', 'nat-qa': 'questions-reponses-examen-civique-naturalisation', pdf: 'examen-civique-pdf', 'qz-principes': 'quiz-valeurs-de-la-republique', 'qz-droits': 'quiz-droits-et-devoirs', 'qz-histoire': 'quiz-histoire-de-france', 'qz-institutions': 'quiz-institutions-francaises', 'qz-societe': 'quiz-vivre-en-france' };
      const g = SPECIAL[parts[i + 1]] ? { slug: SPECIAL[parts[i + 1]] } : getGuideById(parts[i + 1]);
      out.push(g ? <Link key={i} href={`${BASE}/${g.slug}`} style={{ color: 'var(--brand)', fontWeight: 600 }}>{parts[i + 2]}</Link> : parts[i + 2]);
    }
  }
  return <>{out}</>;
}

/** A French guide page, in the same shell as the feature pages. Facts come from the sources listed at the bottom. */
export default function GuidePage({ guide: g }: { guide: Guide }) {
  const url = guideUrl(g);
  const [updated, updatedLabel] = g.updated ?? [GUIDES_UPDATED, GUIDES_UPDATED_LABEL];
  let qn = 0;
  const images = EC_INFO_IMAGES[g.id] ?? [];
  const relatedGuides = g.related.map((id) => getGuideById(id)).filter((x): x is Guide => Boolean(x));
  const relatedFeatures = ['mock-exam', 'practice'].map((id) => getFeatureById('fr', id)).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: g.metaTitle,
      description: g.metaDescription,
      abstract: g.answer,
      inLanguage: 'fr',
      datePublished: updated,
      dateModified: updated,
      mainEntityOfPage: url,
      isPartOf: { '@id': 'https://shipailab.com/#website' },
      publisher: { '@id': 'https://shipailab.com/#organization' },
      author: { '@id': 'https://shipailab.com/#organization' },
      citation: g.sources.map((s) => SOURCES[s].url),
      ...(images.length ? { image: images.map((im) => ({ '@type': 'ImageObject', url: infoUrl(im.file), width: 1200, height: 900, caption: im.caption, inLanguage: 'fr' })) } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'fr',
      mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ship AI Lab', item: 'https://shipailab.com' },
        { '@type': 'ListItem', position: 2, name: APP.short, item: APP_URL },
        { '@type': 'ListItem', position: 3, name: g.name, item: url },
      ],
    },
  ];

  return (
    <>
      <StructuredData data={jsonLd} />
      <style>{examenStyles}</style>
      <style>{examenFeatureCss}</style>
      {g.checker && <style>{checkerCss}</style>}
      <div className="ec-page" lang="fr">
        <Nav lang="fr" />

        <header className="ecf-hero" style={{ paddingBottom: 40 }}>
          <div className="ecf-crumbs">
            <Link href={BASE}>{APP.short}</Link> › {g.name}
          </div>
          <div style={{ maxWidth: 780, margin: '0 auto' }}>
            <span className="ecf-tag">Guide à jour · sources officielles</span>
            <h1 className="ecf-title">
              {g.h1[0]} <span>{g.h1[1]}</span>
            </h1>
            <p className="ecf-lede">{g.lede}</p>
          </div>
        </header>

        <article className="ecf-body">
          {images[0] && <Figure im={images[0]} priority />}
          <div className="ecf-answer">
            <strong>Réponse rapide</strong>
            <p>{g.answer}</p>
          </div>
          {g.checker && <EligibilityChecker />}
          {images[1] && <Figure im={images[1]} />}
          <table className="ecf-facts">
            <caption>En bref</caption>
            <tbody>
              {g.facts.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ecf-updated">
            Par <a href="https://shipailab.com">Ship AI Lab</a>. Dernière mise à jour <time dateTime={updated}>{updatedLabel}</time>. Rédigé à partir des sources officielles listées en bas de page, que nous n’éditons pas. Les règles peuvent changer : vérifiez sur le site du ministère de l’Intérieur.
          </p>

          {g.sections.map((s) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              {s.paras.map((p) => (
                <p key={p}><Rich text={p} /></p>
              ))}
              {s.list &&
                (() => {
                  const List = s.ordered ? 'ol' : 'ul';
                  return (
                    <List style={{ margin: '0 0 16px', paddingLeft: 22, lineHeight: 1.8, color: 'var(--ink-soft)', fontSize: 17, listStyle: s.ordered ? 'decimal' : 'disc' }}>
                      {s.list.map((li) => (
                        <li key={li}><Rich text={li} /></li>
                      ))}
                    </List>
                  );
                })()}
              {s.quiz && SAMPLE_QUESTIONS[s.quiz].map((item) => <QuizCard key={item.ref} item={item} n={++qn} />)}
              {s.h2 === 'S’entraîner avec une application' && (
                <>
                  <StoreBadges playUrl={PLAY_URL} lang="fr" />
                  <p className="ecf-note">Disponible sur Android. iPhone bientôt.</p>
                </>
              )}
            </section>
          ))}

          <h2>Questions fréquentes</h2>
          <div className="ecf-faq">
            {g.faq.map(([q, a]) => (
              <details key={q} className="ec-faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>

          <h2>Sources officielles</h2>
          <ul style={{ margin: '0 0 16px', paddingLeft: 22, lineHeight: 1.7, color: 'var(--ink-soft)', fontSize: 15.5, listStyle: 'disc' }}>
            {g.sources.map((s) => (
              <li key={s}>
                <a href={SOURCES[s].url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand)' }}>{SOURCES[s].label}</a>
              </li>
            ))}
          </ul>
          <p className="ecf-updated">
            {g.updated
              ? `Sources lues le ${updatedLabel}. Ce que les sources ne disent pas n’est pas indiqué ici.`
              : 'Pages du ministère lues le 22 octobre 2026. Ce que les sources ne disent pas (tarif, détail des dispenses, contenu du livret) n’est pas indiqué ici.'}
          </p>
          <div style={{ marginTop: 24 }}>
            <Blocks blocks={[{ p: LANDING.officialText.fr }]} lang="fr" />
          </div>
        </article>

        <section className="ecf-related">
          <h2>À lire aussi</h2>
          <div className="ecf-rel-grid">
            {relatedGuides.map((r) => (
              <Link key={r.id} href={`${BASE}/${r.slug}`} className="ecf-rel">
                <strong>{r.name}</strong>
                <span>{r.short}</span>
              </Link>
            ))}
            {relatedFeatures.map((r) => (
              <Link key={r.id} href={`${BASE}/${r.slug}`} className="ecf-rel">
                <strong>{r.name}</strong>
                <span>{r.short}</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="ec-legal-strip">
          <div>
            <Blocks blocks={[{ p: LANDING.strip.fr }]} lang="fr" />
          </div>
        </div>

        <ExamenFooter lang="fr" />
      </div>
    </>
  );
}

export { GUIDES, BRAND };
