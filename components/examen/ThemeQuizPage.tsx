// Server template for the 5 theme quiz pages. Data: data/examen-civique/theme-quizzes.ts + official-qa.ts.
import type { Metadata } from 'next';
import Link from 'next/link';
import { Blocks, ExamenFooter, Nav } from '@/components/ExamenLegal';
import StoreBadges from '@/components/StoreBadges';
import StructuredData from '@/components/StructuredData';
import ThemeQuiz, { themeQuizCss } from '@/components/examen/ThemeQuiz';
import { EXAMEN_BASE } from '@/data/examen-civique/features';
import { OFFICIAL_QA, QA_LISTS, QA_TOPICS, QA_UPDATED, QA_UPDATED_LABEL, qaPath } from '@/data/examen-civique/official-qa';
import { THEME_QUIZZES, type ThemeQuiz as TQ } from '@/data/examen-civique/theme-quizzes';
import { APP, LANDING, PLAY_URL } from '@/app/[locale]/examen-civique/content';
import { examenFeatureCss, examenStyles } from '@/app/[locale]/examen-civique/examen-styles';

const BASE = '/fr/examen-civique';
const url = (t: TQ) => `${EXAMEN_BASE}${BASE}/${t.slug}`;

export function themeQuizMetadata(t: TQ): Metadata {
  return {
    title: { absolute: t.title },
    description: t.description,
    keywords: t.keywords,
    alternates: { canonical: url(t) },
    openGraph: { title: t.title, description: t.description, url: url(t), siteName: APP.short, type: 'website', locale: 'fr_FR' },
    twitter: { card: 'summary', title: t.title, description: t.description },
  };
}

const css = `
.tz-sheet { display: grid; gap: 10px; margin: 6px 0 10px; }
.tz-fact { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 14px 16px; display: grid; grid-template-columns: 210px 1fr; gap: 14px; }
.tz-fact dt { font-weight: 800; color: var(--navy); font-size: 15.5px; line-height: 1.45; }
.tz-fact dd { margin: 0; color: var(--ink-soft); font-size: 15.5px; line-height: 1.6; }
.tz-traps { list-style: none; padding: 0; margin: 6px 0 0; display: grid; gap: 8px; }
.tz-traps li { background: #FFF7EA; border: 1px solid #F3DDB5; border-radius: 14px; padding: 12px 14px 12px 44px; position: relative; color: var(--ink); font-size: 15.5px; line-height: 1.55; }
.tz-traps li:before { content: '!'; position: absolute; left: 14px; top: 12px; width: 20px; height: 20px; border-radius: 50%; background: #D9901C; color: #fff; font-weight: 800; font-size: 13px; display: flex; align-items: center; justify-content: center; }
.tz-list { columns: 2; column-gap: 24px; padding-left: 18px; margin: 6px 0 0; }
.tz-list li { break-inside: avoid; margin: 0 0 7px; font-size: 15px; line-height: 1.45; }
.tz-list a { color: var(--navy); text-decoration: none; }
.tz-list a:hover { color: var(--brand); text-decoration: underline; }
.tz-other { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; }
.tz-other a { font-size: 14px; font-weight: 700; color: var(--brand); background: var(--card); border: 1px solid var(--line); border-radius: 999px; padding: 8px 14px; text-decoration: none; }
.tz-other a:hover { background: var(--tint); }
@media (max-width: 640px) { .tz-fact { grid-template-columns: 1fr; gap: 4px; } .tz-list { columns: 1; } }
`;

export function ThemeQuizPage({ t }: { t: TQ }) {
  const topic = QA_TOPICS[t.topic];
  const items = OFFICIAL_QA.filter((x) => x.topic === t.topic);
  const quizItems = items.map(({ slug, q, choices, why }) => ({ slug, q, choices, why }));
  const others = THEME_QUIZZES.filter((o) => o.slug !== t.slug);
  const link = { color: 'var(--brand)', fontWeight: 700 } as const;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Quiz',
      '@id': `${url(t)}#quiz`,
      name: t.title,
      description: t.description,
      about: { '@type': 'Thing', name: topic.name },
      inLanguage: 'fr',
      educationalUse: 'Préparation à l’examen civique',
      isAccessibleForFree: true,
      dateModified: QA_UPDATED,
      provider: { '@id': 'https://shipailab.com/#organization' },
      hasPart: items.slice(0, 20).map((x) => ({
        '@type': 'Question',
        eduQuestionType: 'Multiple choice',
        text: x.q,
        url: `${EXAMEN_BASE}${qaPath(x)}`,
        acceptedAnswer: { '@type': 'Answer', text: x.choices[0] },
      })),
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'fr', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: APP.short, item: `${EXAMEN_BASE}${BASE}` },
        { '@type': 'ListItem', position: 2, name: `Quiz ${t.short}`, item: url(t) },
      ],
    },
  ];
  return (
    <>
      <StructuredData data={jsonLd} />
      <style>{examenStyles}</style>
      <style>{examenFeatureCss}</style>
      <style>{themeQuizCss}</style>
      <style>{css}</style>
      <div className="ec-page" lang="fr">
        <Nav lang="fr" />
        <article className="ecf-body" style={{ paddingTop: 28 }}>
          <div className="ecf-crumbs" style={{ margin: '0 0 18px' }}>
            <Link href={BASE}>{APP.short}</Link> › Quiz {t.short}
          </div>
          <span className="ecf-tag">Quiz gratuit · {topic.exam}</span>
          <h1 className="ecf-title" style={{ marginTop: 12 }}>
            {t.h1[0]} <span>{t.h1[1]}</span>
          </h1>
          <p className="ecf-lede">{t.lede}</p>

          <ThemeQuiz items={quizItems} theme={t.short} storageKey={`ec-theme-best-${t.topic}`} />

          <div className="ecf-answer">
            <strong>À savoir</strong>
            <p>{t.answer}</p>
          </div>

          {t.sheet.map((s) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              {s.intro && <p>{s.intro}</p>}
              <dl className="tz-sheet">
                {s.facts.map(([k, v]) => (
                  <div key={k} className="tz-fact">
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}

          <h2>Les pièges fréquents</h2>
          <ul className="tz-traps">
            {t.traps.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>

          <h2>Les {items.length} questions officielles du thème</h2>
          <p>
            Chaque question ouvre sa page avec la bonne réponse et l’explication. Elles viennent des listes officielles{' '}
            <Link href={`${BASE}/${QA_LISTS.csp.hub}#${t.topic}`} style={link}>CSP</Link> et{' '}
            <Link href={`${BASE}/${QA_LISTS.cr.hub}#${t.topic}`} style={link}>carte de résident</Link>.
          </p>
          <ol className="tz-list">
            {items.map((x) => (
              <li key={x.slug}>
                <Link href={qaPath(x)}>{x.q}</Link>
              </li>
            ))}
          </ol>

          <h2>Questions fréquentes</h2>
          <div className="ecf-faq">
            {t.faq.map(([q, a]) => (
              <details key={q} className="ec-faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>

          <h2>Les autres quiz par thème</h2>
          <div className="tz-other">
            {others.map((o) => (
              <Link key={o.slug} href={`${BASE}/${o.slug}`}>
                Quiz {o.short}
              </Link>
            ))}
            <Link href={`${BASE}/test-examen-civique-gratuit`}>Examen blanc complet (40 questions)</Link>
            <Link href={`${BASE}/examen-civique-pdf`}>PDF gratuits</Link>
          </div>

          <h2>Réviser tous les thèmes avec l’application</h2>
          <p>Examen Civique Prépa reprend toute la liste officielle, ajoute les mises en situation, chronomètre vos examens blancs et vous repropose vos erreurs jusqu’à ce que vous les sachiez. En français, anglais et arabe, hors ligne.</p>
          <StoreBadges playUrl={PLAY_URL} lang="fr" />
          <p className="ecf-note">Disponible sur Android. iPhone bientôt. Application indépendante, non affiliée au ministère de l’Intérieur.</p>
          <p className="ecf-updated" style={{ marginTop: 20 }}>
            Questions tirées mot pour mot des listes officielles du ministère de l’Intérieur (formation-civique.interieur.gouv.fr). Réponses, explications et fiches : Ship AI Lab. Mis à jour le <time dateTime={QA_UPDATED}>{QA_UPDATED_LABEL}</time>.
          </p>
        </article>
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
