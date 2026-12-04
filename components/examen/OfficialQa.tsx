import type { Metadata } from 'next';
import Link from 'next/link';
import { Blocks, ExamenFooter, Nav } from '@/components/ExamenLegal';
import StoreBadges from '@/components/StoreBadges';
import StructuredData from '@/components/StructuredData';
import { EXAMEN_BASE } from '@/data/examen-civique/features';
import {
  OFFICIAL_QA,
  QA_LISTS,
  QA_TOPICS,
  QA_UPDATED,
  QA_UPDATED_LABEL,
  type QaList,
  type QaTopic,
} from '@/data/examen-civique/official-qa';
import { themeQuizFor } from '@/data/examen-civique/theme-quizzes';
import { APP, LANDING, PLAY_URL } from '@/app/[locale]/examen-civique/content';
import { examenFeatureCss, examenStyles } from '@/app/[locale]/examen-civique/examen-styles';

const BASE = '/fr/examen-civique';
const TEST = `${BASE}/test-examen-civique-gratuit`;
const LIST_SRC: Record<QaList, string> = {
  csp: 'https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/',
  cr: 'https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/',
  nat: 'https://www.immigration.interieur.gouv.fr/Integration-et-Acces-a-la-nationalite/La-nationalite-francaise/Les-procedures-d-acces-a-la-nationalite-francaise',
};
const LIST_PDF: Record<QaList, string> = { csp: 'csp', cr: 'carte-de-resident', nat: 'naturalisation' };
const LIST_ORDER: QaList[] = ['csp', 'cr', 'nat'];
const TOPIC_ORDER: QaTopic[] = ['principes', 'droits', 'histoire', 'institutions', 'societe'];

const qaCss = `
.qa-card { background: var(--card); border: 1px solid var(--line); border-radius: 20px; padding: 24px; margin: 0 0 16px; }
.qa-cta { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; background: linear-gradient(180deg, #fff, var(--tint)); border: 1px solid #CFDCF8; border-radius: 20px; padding: 20px 22px; margin: 24px 0; }
.qa-cta strong { display: block; color: var(--navy); font-size: 17px; margin-bottom: 4px; }
.qa-cta span { color: var(--ink-soft); font-size: 15px; }
.qa-btn { display: inline-flex; align-items: center; justify-content: center; background: var(--brand); color: #fff; font-weight: 700; font-size: 15.5px; padding: 13px 22px; border-radius: 999px; text-decoration: none; white-space: nowrap; box-shadow: 0 6px 18px rgba(30,58,138,.2); }
.qa-btn:hover { background: #24449e; }
.qa-toc { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 8px; }
.qa-toc a { font-size: 14px; font-weight: 700; color: var(--brand); background: var(--card); border: 1px solid var(--line); border-radius: 999px; padding: 7px 13px; text-decoration: none; }
.qa-item { border-bottom: 1px solid var(--line); padding: 16px 0; }
.qa-item:last-child { border-bottom: 0; }
.qa-item h3 { margin: 0 0 6px; font-size: 17px; line-height: 1.45; color: var(--navy); }
.ecf-body .qa-item p { margin: 0; font-size: 15.5px; line-height: 1.6; }
.qa-ans { color: #14512F; font-weight: 700; }
.qa-n { color: var(--ink-faint); font-weight: 700; margin-right: 6px; }
@media (max-width: 640px) { .qa-card { padding: 18px; } .qa-cta { flex-direction: column; align-items: stretch; } }
`;

function Shell({ crumbs, children }: { crumbs: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <style>{examenStyles}</style>
      <style>{examenFeatureCss}</style>
      <style>{qaCss}</style>
      <div className="ec-page" lang="fr">
        <Nav lang="fr" />
        <div className="ecf-crumbs" style={{ maxWidth: 780, padding: '28px 24px 0', margin: '0 auto' }}>{crumbs}</div>
        {children}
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

function TestCta({ text }: { text: string }) {
  return (
    <div className="qa-cta">
      <div>
        <strong>{text}</strong>
        <span>40 questions, 45 minutes, score par thème. Gratuit, sans inscription.</span>
      </div>
      <Link href={TEST} className="qa-btn">Faire le test gratuit</Link>
    </div>
  );
}

const crumbBase = (
  <>
    <Link href={BASE}>{APP.short}</Link> ›{' '}
  </>
);

// ---------------------------------------------------------------- hub per list

const HUB: Record<QaList, { title: string; desc: string; h1: [string, string]; keywords: string[]; lede: string }> = {
  csp: {
    title: 'Examen civique CSP : toutes les questions officielles et réponses',
    desc: 'Les 190 questions officielles de l’examen civique pour la carte de séjour pluriannuelle (CSP), avec la bonne réponse et une explication, par thème.',
    h1: ['Examen civique CSP :', 'questions officielles et réponses'],
    keywords: ['examen civique csp questions réponses', 'examen civique carte de séjour pluriannuelle questions', 'liste officielle questions csp', 'examen civique 2026 question et réponse', 'examen civique questions réponses'],
    lede: 'Toute la liste officielle des questions de connaissance pour la carte de séjour pluriannuelle, avec la bonne réponse et une explication courte. Classée par thème.',
  },
  cr: {
    title: 'Examen civique carte de résident : questions officielles et réponses',
    desc: 'Les 177 questions officielles de l’examen civique pour la carte de résident (CR), avec la bonne réponse et une explication, classées par thème.',
    h1: ['Examen civique carte de résident :', 'questions et réponses'],
    keywords: ['examen civique carte de résident questions', 'examen civique carte de résident questions réponses', 'liste officielle questions cr', 'examen civique cr questions', 'examen civique 2026 question et réponse'],
    lede: 'Toute la liste officielle des questions de connaissance pour la carte de résident, avec la bonne réponse et une explication courte. Ces questions sont souvent plus précises que celles de la CSP.',
  },
  nat: {
    title: 'Examen civique naturalisation : questions officielles et réponses',
    desc: 'Les 258 questions officielles de l’examen civique pour la naturalisation, avec la bonne réponse et une explication courte, classées par thème.',
    h1: ['Examen civique naturalisation :', 'questions et réponses'],
    keywords: ['questions naturalisation', 'examen civique naturalisation questions', 'questionnaire nationalité française', 'test civique naturalisation', 'questions officielles naturalisation réponses'],
    lede: 'Toute la liste officielle des questions de connaissance pour la naturalisation, avec la bonne réponse et une explication courte. C’est la liste la plus longue : elle ajoute l’Union européenne, la géographie et la culture française.',
  },
};

export function hubMetadata(list: QaList): Metadata {
  const h = HUB[list];
  const url = `${EXAMEN_BASE}${BASE}/${QA_LISTS[list].hub}`;
  return {
    title: { absolute: h.title },
    description: h.desc,
    keywords: h.keywords,
    alternates: { canonical: url },
    openGraph: { title: h.title, description: h.desc, url, siteName: APP.short, type: 'article', locale: 'fr_FR', modifiedTime: QA_UPDATED },
    twitter: { card: 'summary', title: h.title, description: h.desc },
  };
}

export function QaHub({ list }: { list: QaList }) {
  const h = HUB[list];
  const meta = QA_LISTS[list];
  const items = OFFICIAL_QA.filter((x) => x.lists.includes(list));
  const others = LIST_ORDER.filter((l) => l !== list);
  const url = `${EXAMEN_BASE}${BASE}/${meta.hub}`;
  let n = 0;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Quiz',
      '@id': `${url}#quiz`,
      name: h.title,
      inLanguage: 'fr',
      educationalLevel: meta.name,
      dateModified: QA_UPDATED,
      hasPart: items.map((x) => ({
        '@type': 'Question',
        eduQuestionType: 'Multiple choice',
        text: x.q,
        acceptedAnswer: { '@type': 'Answer', text: x.choices[0] },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: APP.short, item: `${EXAMEN_BASE}${BASE}` },
        { '@type': 'ListItem', position: 2, name: `Questions ${meta.short}`, item: url },
      ],
    },
  ];
  return (
    <Shell crumbs={<>{crumbBase}Questions et réponses {meta.short}</>}>
      <StructuredData data={jsonLd} />
      <article className="ecf-body" style={{ paddingTop: 20 }}>
        <span className="ecf-tag">Liste officielle {meta.short} · {items.length} questions</span>
        <h1 className="ecf-title" style={{ marginTop: 12 }}>
          {h.h1[0]} <span>{h.h1[1]}</span>
        </h1>
        <p className="ecf-lede">{h.lede}</p>
        <div className="ecf-answer">
          <strong>Réponse rapide</strong>
          <p>
            Le ministère de l’Intérieur publie {items.length} questions de connaissance pour la mention {meta.name.toLowerCase()}, sans les réponses. À l’examen, une partie des 40 questions vient de cette liste, avec 12 mises en situation qui ne sont pas publiées. Il faut 32 bonnes réponses en 45 minutes. Ci-dessous, chaque question avec sa bonne réponse et une explication rédigée par nous.
          </p>
        </div>
        <TestCta text="Prêt ? Passez un examen blanc chronométré." />
        <nav className="qa-toc" aria-label="Thèmes">
          {TOPIC_ORDER.map((t) => (
            <a key={t} href={`#${t}`}>
              {QA_TOPICS[t].name} ({items.filter((x) => x.topic === t).length})
            </a>
          ))}
        </nav>
        {TOPIC_ORDER.map((t) => {
          const rows = items.filter((x) => x.topic === t);
          return (
            <section key={t} id={t} style={{ scrollMarginTop: 90 }}>
              <h2>{QA_TOPICS[t].name}</h2>
              <p>
                {QA_TOPICS[t].exam}. {QA_TOPICS[t].about}{' '}
                <Link href={`${BASE}/${themeQuizFor(t).slug}`} style={{ color: 'var(--brand)', fontWeight: 700 }}>Faire le quiz de ce thème →</Link>
              </p>
              <div className="qa-card" style={{ padding: '4px 22px' }}>
                {rows.map((x) => (
                  <div key={x.slug} className="qa-item">
                    <h3>
                      <span className="qa-n">{++n}.</span>
                      {x.q}
                    </h3>
                    <p>
                      <span className="qa-ans">{x.choices[0]}.</span> {x.why}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
        <h2>Les autres listes</h2>
        <p>
          Chaque démarche a sa liste :{' '}
          {others.map((o, i) => (
            <span key={o}>
              {i > 0 && ' et '}
              <Link href={`${BASE}/${QA_LISTS[o].hub}`} style={{ color: 'var(--brand)', fontWeight: 700 }}>les {OFFICIAL_QA.filter((y) => y.lists.includes(o)).length} questions {QA_LISTS[o].short}</Link>
            </span>
          ))}
          . Beaucoup de questions se retrouvent sur plusieurs listes. Pour savoir quelle mention choisir, lisez{' '}
          <Link href={`${BASE}/examen-civique-carte-de-resident`} style={{ color: 'var(--brand)', fontWeight: 700 }}>notre page CSP et carte de résident</Link>.
        </p>
        <p className="ecf-updated">
          Questions tirées mot pour mot de la <a href={LIST_SRC[list]} target="_blank" rel="noopener noreferrer">liste officielle {meta.short}</a> (ministère de l’Intérieur). Réponses et explications : Ship AI Lab. Mis à jour le <time dateTime={QA_UPDATED}>{QA_UPDATED_LABEL}</time>.
        </p>
        <TestCta text="Vérifiez votre niveau sur 40 questions tirées au hasard." />
        <p>
          Pour réviser sur papier : <a href={`/examen-civique/pdf/examen-civique-${LIST_PDF[list]}-questions-reponses.pdf`} download style={{ color: 'var(--brand)', fontWeight: 700 }}>cette liste en PDF</a>, ou{' '}
          <Link href={`${BASE}/examen-civique-pdf`} style={{ color: 'var(--brand)', fontWeight: 700 }}>tous nos PDF gratuits</Link>.
        </p>
        <StoreBadges playUrl={PLAY_URL} lang="fr" />
        <p className="ecf-note">Examen Civique Prépa : toute la liste, examens blancs illimités, hors ligne. Disponible sur Android. iPhone bientôt.</p>
      </article>
    </Shell>
  );
}
