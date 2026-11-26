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
  type OfficialQa,
  type QaList,
  type QaTopic,
  displayChoices,
  qaPath,
  qaUrl,
  relatedQa,
} from '@/data/examen-civique/official-qa';
import { themeQuizFor } from '@/data/examen-civique/theme-quizzes';
import { APP, LANDING, PLAY_URL } from '@/app/[locale]/examen-civique/content';
import { examenFeatureCss, examenStyles } from '@/app/[locale]/examen-civique/examen-styles';

const BASE = '/fr/examen-civique';
const TEST = `${BASE}/test-examen-civique-gratuit`;
const LETTERS = ['A', 'B', 'C', 'D'];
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
.qa-meta { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.qa-chip { font-size: 12px; font-weight: 800; letter-spacing: .5px; text-transform: uppercase; color: var(--brand); background: var(--tint); border-radius: 999px; padding: 4px 11px; text-decoration: none; }
.qa-chip.list { color: #A86A12; background: #FBEED8; }
.qa-choices { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
.qa-choices li { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 14px; border: 1px solid var(--line); background: var(--bg); font-size: 16.5px; color: var(--ink); line-height: 1.45; }
.qa-choices li.right { background: #DCF1E4; border-color: #BFE3CC; color: #14512F; font-weight: 700; }
.qa-choices li em { margin-left: auto; font-style: normal; font-size: 12.5px; font-weight: 800; color: #1F7A4D; white-space: nowrap; }
.qa-l { flex: 0 0 30px; height: 30px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; font-size: 13.5px; color: var(--ink-faint); background: var(--card); border: 1px solid var(--line); }
.qa-choices li.right .qa-l { background: #1F7A4D; border-color: #1F7A4D; color: #fff; }
.ecf-body p.qa-why { margin: 16px 0 0; padding-top: 14px; border-top: 1px dashed var(--line); font-size: 16.5px; color: var(--ink); }
.qa-cta { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; background: linear-gradient(180deg, #fff, var(--tint)); border: 1px solid #CFDCF8; border-radius: 20px; padding: 20px 22px; margin: 24px 0; }
.qa-cta strong { display: block; color: var(--navy); font-size: 17px; margin-bottom: 4px; }
.qa-cta span { color: var(--ink-soft); font-size: 15px; }
.qa-btn { display: inline-flex; align-items: center; justify-content: center; background: var(--brand); color: #fff; font-weight: 700; font-size: 15.5px; padding: 13px 22px; border-radius: 999px; text-decoration: none; white-space: nowrap; box-shadow: 0 6px 18px rgba(30,58,138,.2); }
.qa-btn:hover { background: #24449e; }
.qa-rel { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
.qa-rel li { background: var(--card); border: 1px solid var(--line); border-radius: 16px; padding: 14px 16px; }
.qa-rel a { color: var(--navy); font-weight: 700; text-decoration: none; font-size: 16px; line-height: 1.4; }
.qa-rel a:hover { color: var(--brand); }
.ecf-body .qa-rel p { margin: 6px 0 0; font-size: 15px; line-height: 1.55; }
.qa-toc { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 8px; }
.qa-toc a { font-size: 14px; font-weight: 700; color: var(--brand); background: var(--card); border: 1px solid var(--line); border-radius: 999px; padding: 7px 13px; text-decoration: none; }
.qa-item { border-bottom: 1px solid var(--line); padding: 16px 0; }
.qa-item:last-child { border-bottom: 0; }
.qa-item h3 { margin: 0 0 6px; font-size: 17px; line-height: 1.45; }
.qa-item h3 a { color: var(--navy); text-decoration: none; font-weight: 700; }
.qa-item h3 a:hover { color: var(--brand); }
.ecf-body .qa-item p { margin: 0; font-size: 15.5px; line-height: 1.6; }
.qa-ans { color: #14512F; font-weight: 700; }
.qa-n { color: var(--ink-faint); font-weight: 700; margin-right: 6px; }
@media (max-width: 640px) { .qa-card { padding: 18px; } .qa-choices li { font-size: 15.5px; } .qa-cta { flex-direction: column; align-items: stretch; } }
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

// ---------------------------------------------------------------- one question

const clip = (s: string, n: number) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

export function questionMetadata(x: OfficialQa): Metadata {
  const title = clip(`${x.q.replace(/\s*:$/, '')} – réponse examen civique`, 68);
  let description = clip(`Réponse : ${x.choices[0]}. ${x.why}`, 155);
  if (description.length < 70) description = clip(`${description} Question officielle de l’examen civique, avec la correction.`, 155);
  const url = qaUrl(x);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: APP.short, type: 'article', locale: 'fr_FR', modifiedTime: QA_UPDATED },
    twitter: { card: 'summary', title, description },
  };
}

export function QuestionPage({ x }: { x: OfficialQa }) {
  const t = QA_TOPICS[x.topic];
  const list = QA_LISTS[x.lists[0]];
  const rel = relatedQa(x);
  const choices = displayChoices(x);
  const url = qaUrl(x);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Quiz',
      '@id': `${url}#quiz`,
      name: x.q,
      about: { '@type': 'Thing', name: `Examen civique : ${t.name}` },
      educationalLevel: list.name,
      inLanguage: 'fr',
      dateModified: QA_UPDATED,
      isPartOf: { '@id': 'https://shipailab.com/#website' },
      hasPart: [
        {
          '@type': 'Question',
          eduQuestionType: 'Multiple choice',
          learningResourceType: 'Practice problem',
          text: x.q,
          suggestedAnswer: x.choices.slice(1).map((c) => ({ '@type': 'Answer', text: c })),
          acceptedAnswer: { '@type': 'Answer', text: x.choices[0], answerExplanation: { '@type': 'Comment', text: x.why } },
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: APP.short, item: `${EXAMEN_BASE}${BASE}` },
        { '@type': 'ListItem', position: 2, name: `Questions ${list.short}`, item: `${EXAMEN_BASE}${BASE}/${list.hub}` },
        { '@type': 'ListItem', position: 3, name: clip(x.q, 60), item: url },
      ],
    },
  ];

  return (
    <Shell crumbs={<>{crumbBase}<Link href={`${BASE}/${list.hub}`}>Questions {list.short}</Link> › {t.name}</>}>
      <StructuredData data={jsonLd} />
      <article className="ecf-body" style={{ paddingTop: 20 }}>
        <div className="qa-meta">
          <Link href={`${BASE}/${list.hub}#${x.topic}`} className="qa-chip">{t.name}</Link>
          {x.lists.map((l) => (
            <span key={l} className="qa-chip list">Liste officielle {QA_LISTS[l].short}</span>
          ))}
        </div>
        <h1 className="ecf-title" style={{ fontSize: 'clamp(26px, 3.6vw, 38px)', margin: '0 0 22px' }}>{x.q}</h1>

        <div className="qa-card">
          <ol className="qa-choices" aria-label="Propositions">
            {choices.map((c, i) => (
              <li key={c.text} className={c.right ? 'right' : ''}>
                <span className="qa-l">{LETTERS[i]}</span>
                <span>{c.text}</span>
                {c.right && <em>Bonne réponse</em>}
              </li>
            ))}
          </ol>
          <p className="qa-why">
            <strong>Réponse : {x.choices[0]}.</strong> {x.why}
          </p>
        </div>

        <p className="ecf-updated">
          Question tirée mot pour mot de la{' '}
          <a href={LIST_SRC[x.lists[0]]} target="_blank" rel="noopener noreferrer">liste officielle {list.short}</a> du ministère de l’Intérieur. Le ministère ne publie pas les réponses : la correction est rédigée par Ship AI Lab, éditeur d’Examen Civique Prépa. Mis à jour le <time dateTime={QA_UPDATED}>{QA_UPDATED_LABEL}</time>.
        </p>

        <TestCta text="Cette question peut tomber à l’examen. Testez-vous sur 40 questions." />

        <h2>Thème : {t.name}</h2>
        <p>{t.about} {t.exam}.</p>
        <p>
          <Link href={`${BASE}/${themeQuizFor(x.topic).slug}`} style={{ color: 'var(--brand)', fontWeight: 700 }}>
            Faire le quiz « {themeQuizFor(x.topic).short} » : 20 questions corrigées →
          </Link>
        </p>

        <h2>Questions proches du même thème</h2>
        <ul className="qa-rel">
          {rel.map((r) => (
            <li key={r.slug}>
              <Link href={qaPath(r)}>{r.q}</Link>
              <p>
                <span className="qa-ans">{r.choices[0]}.</span> {r.why}
              </p>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 16 }}>
          <Link href={`${BASE}/${list.hub}`} style={{ color: 'var(--brand)', fontWeight: 700 }}>
            Voir les {OFFICIAL_QA.filter((y) => y.lists.includes(x.lists[0])).length} questions officielles {list.short} avec leurs réponses →
          </Link>
        </p>

        <h2>Réviser avec l’application</h2>
        <p>Examen Civique Prépa reprend toute la liste officielle, ajoute des mises en situation et vous repropose vos erreurs jusqu’à ce que vous les sachiez. Examens blancs illimités, en français, anglais et arabe.</p>
        <StoreBadges playUrl={PLAY_URL} lang="fr" />
        <p className="ecf-note">Disponible sur Android. iPhone bientôt. Application indépendante, non affiliée au ministère de l’Intérieur.</p>
      </article>
    </Shell>
  );
}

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
        url: qaUrl(x),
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
                      <Link href={qaPath(x)}>{x.q}</Link>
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
