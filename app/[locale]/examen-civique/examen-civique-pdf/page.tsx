// Free PDFs. Targets "examen civique 40 questions pdf gratuit" (3.6k/mo, FR), "examen civique 2026 pdf" (1.6k),
// "examen civique test gratuit pdf" (1k), "examen civique pdf" (480).
// SERP read 2026-11-26: franceaccueil.com (one 17-page PDF, 40 questions + grid + corrigé), integrationfrance.fr (list of PDFs),
// travail-industrie.com (quiz + PDF corrigé). Gaps we fill: the full official CSP and CR lists with every answer explained,
// a mock exam in real proportions with the 12 mises en situation, and an online test to pair with the PDF.
// PDFs are built by scripts/build-examen-pdfs.mjs.
import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Blocks, ExamenFooter, Nav } from '@/components/ExamenLegal';
import StoreBadges from '@/components/StoreBadges';
import StructuredData from '@/components/StructuredData';
import { EXAMEN_BASE } from '@/data/examen-civique/features';
import { APP, LANDING, PLAY_URL } from '../content';
import { examenFeatureCss, examenStyles } from '../examen-styles';

export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: 'fr' }];

const URL = `${EXAMEN_BASE}/fr/examen-civique/examen-civique-pdf`;
const UPDATED = '2026-11-26';
const TITLE = 'Examen civique PDF gratuit : 40 questions corrigées (2026)';
const DESC = 'Quatre PDF gratuits : un examen blanc de 40 questions corrigées et les listes officielles CSP, carte de résident et naturalisation avec réponses.';

const DOCS = [
  {
    file: 'examen-civique-40-questions-corrigees',
    name: 'Examen blanc : 40 questions corrigées',
    what: '28 questions de la liste officielle CSP et 12 mises en situation, dans les proportions de l’examen. Feuille de réponses, corrigé express sur une page à part, puis correction expliquée question par question.',
    alt: 'Première page du PDF Examen civique 2026 : 40 questions corrigées',
  },
  {
    file: 'examen-civique-csp-questions-reponses',
    name: 'Liste officielle CSP : 190 questions avec réponses',
    what: 'Toutes les questions de connaissance de la carte de séjour pluriannuelle, classées par thème, chacune avec la bonne réponse et une explication courte.',
    alt: 'Première page du PDF Examen civique CSP : les 190 questions officielles avec réponses',
  },
  {
    file: 'examen-civique-carte-de-resident-questions-reponses',
    name: 'Liste officielle carte de résident : 177 questions avec réponses',
    what: 'Toutes les questions de connaissance de la carte de résident, souvent plus précises que celles de la CSP, avec la bonne réponse et une explication.',
    alt: 'Première page du PDF Examen civique carte de résident : les 177 questions officielles avec réponses',
  },
  {
    file: 'examen-civique-naturalisation-questions-reponses',
    name: 'Liste officielle naturalisation : 258 questions avec réponses',
    what: 'Toutes les questions de connaissance de la naturalisation, la liste la plus longue (Union européenne, géographie, culture), classées par thème avec la bonne réponse et une explication.',
    alt: 'Première page du PDF Examen civique naturalisation : les 258 questions officielles avec réponses',
  },
];

function info(file: string) {
  const p = path.join(process.cwd(), 'public/examen-civique/pdf', `${file}.pdf`);
  const buf = fs.readFileSync(p);
  const pages = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  return { kb: Math.round(buf.length / 1024), pages };
}

const FAQ: [string, string][] = [
  ['Ces PDF sont-ils gratuits ?', 'Oui, sans inscription et sans adresse e-mail. Vous pouvez les télécharger, les imprimer et les partager, mais pas les revendre.'],
  ['Les questions sont-elles officielles ?', 'Les questions de connaissance sont copiées mot pour mot des listes officielles publiées par le ministère de l’Intérieur. Le ministère ne publie ni les réponses ni les mises en situation : celles des PDF sont rédigées par nous.'],
  ['Existe-t-il un PDF officiel avec les réponses ?', 'Non. Le ministère publie les listes de questions sur formation-civique.interieur.gouv.fr, sans corrigé. Aucun document officiel ne donne les réponses.'],
  ['Quel PDF choisir ?', 'Commencez par l’examen blanc pour mesurer votre niveau. Ensuite, révisez avec la liste de votre démarche : CSP pour une carte de séjour pluriannuelle, CR pour une carte de résident, naturalisation pour une demande de nationalité.'],
  ['Y a-t-il un PDF pour la naturalisation ?', 'Oui. La naturalisation a sa propre liste officielle de 258 questions, publiée par le ministère de l’Intérieur sur le site de l’immigration. Notre PDF la reprend en entier avec les réponses.'],
  ['Le PDF suffit-il pour réussir ?', 'Il aide à réviser, mais l’examen se passe sur écran en 45 minutes. Entraînez-vous aussi en conditions réelles avec le test en ligne gratuit.'],
];

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ['examen civique pdf', 'examen civique 40 questions pdf gratuit', 'examen civique 2026 pdf', 'examen civique test gratuit pdf', 'questions examen civique pdf', 'examen civique questions réponses pdf'],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, siteName: APP.short, type: 'website', locale: 'fr_FR', images: [{ url: `${EXAMEN_BASE}/examen-civique/pdf/${DOCS[0].file}.webp`, width: 720, height: 1018, alt: DOCS[0].alt }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
};

const css = `
.pdf-grid { display: grid; gap: 16px; margin: 8px 0 28px; }
.pdf-card { display: grid; grid-template-columns: 150px 1fr; gap: 20px; align-items: center; background: var(--card); border: 1px solid var(--line); border-radius: 20px; padding: 18px; }
.pdf-card img { width: 150px; height: auto; border-radius: 8px; border: 1px solid var(--line); box-shadow: 0 6px 18px rgba(30,58,138,.10); display: block; }
.pdf-card h2 { font-size: 20px !important; margin: 0 0 6px !important; letter-spacing: -.2px !important; }
.ecf-body .pdf-card p { font-size: 15.5px; margin: 0 0 12px; line-height: 1.6; }
.pdf-meta { font-size: 13px; color: var(--ink-faint); margin-bottom: 12px; }
.pdf-btn { display: inline-flex; align-items: center; gap: 8px; background: var(--brand); color: #fff; font-weight: 700; font-size: 15.5px; padding: 12px 20px; border-radius: 999px; text-decoration: none; box-shadow: 0 6px 18px rgba(30,58,138,.2); }
.pdf-btn:hover { background: #24449e; }
.pdf-cmp { width: 100%; border-collapse: collapse; background: var(--card); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; margin: 8px 0 18px; font-size: 15px; }
.pdf-cmp th, .pdf-cmp td { padding: 11px 14px; border-bottom: 1px solid var(--line); text-align: left; color: var(--ink-soft); }
.pdf-cmp th { color: var(--navy); background: var(--tint); }
.pdf-cmp tr:last-child td { border-bottom: 0; }
@media (max-width: 640px) { .pdf-card { grid-template-columns: 1fr; } .pdf-card img { width: 60%; margin: 0 auto; } }
`;

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  if ((await params).locale !== 'fr') notFound();
  const docs = DOCS.map((d) => ({ ...d, ...info(d.file), url: `/examen-civique/pdf/${d.file}.pdf` }));
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${URL}#page`,
      name: TITLE,
      description: DESC,
      inLanguage: 'fr',
      dateModified: UPDATED,
      isPartOf: { '@id': 'https://shipailab.com/#website' },
      hasPart: docs.map((d) => ({
        '@type': 'DigitalDocument',
        name: d.name,
        description: d.what,
        url: `${EXAMEN_BASE}${d.url}`,
        encodingFormat: 'application/pdf',
        isAccessibleForFree: true,
        inLanguage: 'fr',
        numberOfPages: d.pages,
        thumbnailUrl: `${EXAMEN_BASE}/examen-civique/pdf/${d.file}.webp`,
        publisher: { '@id': 'https://shipailab.com/#organization' },
      })),
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'fr', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: APP.short, item: `${EXAMEN_BASE}/fr/examen-civique` },
        { '@type': 'ListItem', position: 2, name: 'PDF gratuits', item: URL },
      ],
    },
  ];
  const link = { color: 'var(--brand)', fontWeight: 700 } as const;
  return (
    <>
      <StructuredData data={jsonLd} />
      <style>{examenStyles}</style>
      <style>{examenFeatureCss}</style>
      <style>{css}</style>
      <div className="ec-page" lang="fr">
        <Nav lang="fr" />
        <article className="ecf-body" style={{ paddingTop: 28 }}>
          <div className="ecf-crumbs" style={{ margin: '0 0 18px' }}>
            <Link href="/fr/examen-civique">{APP.short}</Link> › PDF gratuits
          </div>
          <span className="ecf-tag">Gratuit · sans inscription · à imprimer</span>
          <h1 className="ecf-title" style={{ marginTop: 12 }}>
            Examen civique PDF : <span>40 questions corrigées et listes officielles</span>
          </h1>
          <p className="ecf-lede">Quatre PDF à télécharger et imprimer : un examen blanc complet avec sa correction, et les trois listes officielles de questions (CSP, carte de résident, naturalisation), chacune avec toutes les réponses expliquées.</p>
          <div className="ecf-answer">
            <strong>Réponse rapide</strong>
            <p>Le ministère de l’Intérieur publie les listes de questions de l’examen civique, mais sans les réponses, et il n’existe pas de PDF officiel corrigé. Nos PDF reprennent les questions officielles mot pour mot et ajoutent une réponse et une explication à chacune. L’examen blanc suit les proportions de l’examen réel : 40 questions, dont 12 mises en situation, 45 minutes, 32 bonnes réponses pour réussir.</p>
          </div>

          <div className="pdf-grid">
            {docs.map((d) => (
              <section key={d.file} className="pdf-card">
                <a href={d.url} download aria-label={`Télécharger ${d.name}`}>
                  <Image src={`/examen-civique/pdf/${d.file}.webp`} alt={d.alt} width={720} height={1018} sizes="150px" />
                </a>
                <div>
                  <h2>{d.name}</h2>
                  <p>{d.what}</p>
                  <div className="pdf-meta">PDF · {d.pages} pages · {d.kb} Ko · mis à jour le 26 novembre 2026</div>
                  <a href={d.url} download className="pdf-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0l-5-5m5 5l5-5M5 21h14" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    Télécharger le PDF
                  </a>
                </div>
              </section>
            ))}
          </div>

          <h2>Comment réviser avec ces PDF</h2>
          <ol className="ecf-steps">
            <li><strong>Mesurez votre niveau.</strong> Imprimez l’examen blanc, chronométrez 45 minutes, répondez sur la feuille de réponses sans regarder le corrigé.</li>
            <li><strong>Corrigez-vous.</strong> Le corrigé express est sur une page à part. Lisez ensuite l’explication de chaque erreur.</li>
            <li><strong>Révisez la bonne liste.</strong> CSP pour une carte de séjour pluriannuelle, carte de résident pour une CR, naturalisation pour une demande de nationalité. Un thème par jour suffit, avec{' '}<Link href="/fr/examen-civique/quiz-histoire-de-france" style={link}>les quiz par thème</Link>{' '}pour vérifier.</li>
            <li><strong>Repassez un examen.</strong> Avec{' '}<Link href="/fr/examen-civique/test-examen-civique-gratuit" style={link}>le test en ligne gratuit</Link>, 40 nouvelles questions sont tirées à chaque fois, sur écran comme le jour J.</li>
          </ol>

          <h2>PDF ou test en ligne ?</h2>
          <table className="pdf-cmp">
            <thead><tr><th scope="col"></th><th scope="col">PDF</th><th scope="col">Test en ligne</th></tr></thead>
            <tbody>
              <tr><td>Révision au calme, sur papier</td><td>Oui</td><td>Non</td></tr>
              <tr><td>Nouvelles questions à chaque test</td><td>Non, toujours les mêmes 40</td><td>Oui</td></tr>
              <tr><td>Chronomètre et score par thème</td><td>À faire vous-même</td><td>Automatiques</td></tr>
              <tr><td>Conditions de l’examen (écran)</td><td>Non</td><td>Oui</td></tr>
            </tbody>
          </table>
          <p>Les questions sont aussi en ligne, une par page :{' '}<Link href="/fr/examen-civique/questions-reponses-examen-civique-csp" style={link}>liste CSP</Link>,{' '}<Link href="/fr/examen-civique/questions-reponses-examen-civique-carte-de-resident" style={link}>liste carte de résident</Link>{' '}et{' '}<Link href="/fr/examen-civique/questions-reponses-examen-civique-naturalisation" style={link}>liste naturalisation</Link>.</p>

          <h2>Questions fréquentes</h2>
          <div className="ecf-faq">
            {FAQ.map(([q, a]) => (
              <details key={q} className="ec-faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>

          <h2>Pour aller plus loin</h2>
          <p>Examen Civique Prépa reprend toutes les questions officielles, ajoute des mises en situation, chronomètre vos examens blancs et vous repropose vos erreurs. En français, anglais et arabe, hors ligne.</p>
          <StoreBadges playUrl={PLAY_URL} lang="fr" />
          <p className="ecf-note">Disponible sur Android. iPhone bientôt.</p>
          <p className="ecf-updated" style={{ marginTop: 20 }}>
            Questions tirées des listes officielles publiées sur formation-civique.interieur.gouv.fr. Réponses, explications et mises en situation : Ship AI Lab. Documents indépendants, non affiliés au ministère de l’Intérieur. Mis à jour le <time dateTime={UPDATED}>26 novembre 2026</time>.
          </p>
          <div style={{ marginTop: 24 }}>
            <Blocks blocks={[{ p: LANDING.officialText.fr }]} lang="fr" />
          </div>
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
