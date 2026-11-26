// Free online mock exam. Targets "test examen civique gratuit" (480/mo, FR), "examen civique blanc" (260), "qcm examen civique"
// (1.6k, shared with the qcm feature page) and "examen civique questions" (1k, shared with the questions guide).
// SERP read 2026-11-26: prepacivique.fr, franceaccueil.com, travail-industrie.com and testciviquefrance.fr offer free tests.
// Gaps we fill: the real theme split with 12 mises en situation, a score by theme, a full correction with explanations,
// a CSP / carte de résident choice of official list, and resume after reload.
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Blocks, ExamenFooter, Nav } from '@/components/ExamenLegal';
import MockExam, { mockExamCss } from '@/components/examen/MockExam';
import StructuredData from '@/components/StructuredData';
import { EXAMEN_BASE } from '@/data/examen-civique/features';
import { infoUrl } from '@/data/examen-civique/info-images';
import { APP, LANDING, PLAY_URL } from '../content';
import { examenFeatureCss, examenStyles } from '../examen-styles';

export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: 'fr' }];

const SLUG = 'test-examen-civique-gratuit';
const URL = `${EXAMEN_BASE}/fr/examen-civique/${SLUG}`;
const UPDATED = '2026-11-26';
const TITLE = 'Test examen civique gratuit : examen blanc de 40 questions en ligne';
const DESC = 'Test gratuit de l’examen civique : 40 questions officielles et mises en situation, 45 minutes, seuil de 32/40, score par thème et correction.';
const IMG = 'examen-civique-2026-format-40-questions-45-minutes';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: ['test examen civique gratuit', 'examen civique blanc', 'qcm examen civique', 'examen civique en ligne', 'simulation examen civique', 'test civique gratuit'],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESC, url: URL, siteName: APP.short, type: 'website', locale: 'fr_FR', images: [{ url: infoUrl(IMG), width: 1200, height: 900, alt: 'Format de l’examen civique : 40 questions, 45 minutes, 32/40 pour réussir' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [infoUrl(IMG)] },
};

const FAQ: [string, string][] = [
  ['Ce test est-il vraiment gratuit ?', 'Oui, sans inscription et sans limite. Vous pouvez refaire autant de tests que vous voulez : 40 nouvelles questions sont tirées à chaque fois.'],
  ['Les questions sont-elles officielles ?', 'Les questions de connaissance viennent mot pour mot des listes officielles CSP et carte de résident du ministère de l’Intérieur. Le ministère ne publie pas les mises en situation : les 12 de chaque test sont rédigées par nous dans le même style. Les réponses et explications sont les nôtres.'],
  ['Le test suit-il la répartition de l’examen réel ?', 'Oui : 11 questions sur les principes et valeurs (dont 6 mises en situation), 11 sur les droits et devoirs (dont 6 mises en situation), 8 en histoire, géographie et culture, 6 sur les institutions et 4 sur la vie en France, d’après l’organisme agréé CCIP.'],
  ['Pourquoi ne voit-on pas la correction pendant le test ?', 'Comme à l’examen, vous répondez sans savoir si c’est juste. La correction complète, avec une explication par question, s’affiche à la fin.'],
  ['Que se passe-t-il si je ferme la page ?', 'Le test est gardé sur votre appareil : rouvrez la page et cliquez sur « Reprendre ». Le chronomètre continue de tourner.'],
  ['Et pour la naturalisation ?', 'Le ministère publie une liste de questions propre à la naturalisation, qui n’est pas encore dans ce test. Les thèmes se recoupent en partie avec ceux des listes CSP et carte de résident.'],
];

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== 'fr') notFound();

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      '@id': `${URL}#app`,
      name: 'Test examen civique gratuit',
      url: URL,
      description: DESC,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      inLanguage: 'fr',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      image: { '@type': 'ImageObject', url: infoUrl(IMG), width: 1200, height: 900 },
      dateModified: UPDATED,
      publisher: { '@id': 'https://shipailab.com/#organization' },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'fr', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ship AI Lab', item: 'https://shipailab.com' },
        { '@type': 'ListItem', position: 2, name: APP.short, item: `${EXAMEN_BASE}/fr/examen-civique` },
        { '@type': 'ListItem', position: 3, name: 'Test gratuit', item: URL },
      ],
    },
  ];

  const link = { color: 'var(--brand)', fontWeight: 600 } as const;
  return (
    <>
      <StructuredData data={jsonLd} />
      <style>{examenStyles}</style>
      <style>{examenFeatureCss}</style>
      <style>{mockExamCss}</style>
      <div className="ec-page" lang="fr">
        <Nav lang="fr" />
        <header className="ecf-hero" style={{ paddingBottom: 48 }}>
          <div className="ecf-crumbs" style={{ maxWidth: 720, margin: '0 auto 14px' }}>
            <Link href="/fr/examen-civique">{APP.short}</Link> › Test gratuit
          </div>
          <div style={{ maxWidth: 720, margin: '0 auto 26px', textAlign: 'center' }}>
            <span className="ecf-tag">Gratuit · sans inscription</span>
            <h1 className="ecf-title" style={{ marginTop: 12 }}>
              Test examen civique gratuit : <span>examen blanc de 40 questions</span>
            </h1>
            <p className="ecf-lede" style={{ margin: '0 auto' }}>
              Passez l’examen civique en conditions réelles : questions officielles, 12 mises en situation, 45 minutes. Score par thème et correction expliquée à la fin.
            </p>
          </div>
          <MockExam playUrl={PLAY_URL} />
        </header>

        <article className="ecf-body">
          <h2>Comment fonctionne ce test</h2>
          <p>Choisissez votre démarche : carte de séjour pluriannuelle ou carte de résident. Le test tire 40 questions au hasard, dans les mêmes proportions que l’examen réel, et lance un chronomètre de 45 minutes. Vous répondez sans correction, comme le jour de l’examen, puis vous voyez votre score, votre résultat par thème et l’explication de chaque erreur.</p>
          <table className="ecf-facts">
            <caption>Ce que reprend le test</caption>
            <tbody>
              <tr><th scope="row">Principes et valeurs de la République</th><td>11 questions, dont 6 mises en situation</td></tr>
              <tr><th scope="row">Droits et devoirs</th><td>11 questions, dont 6 mises en situation</td></tr>
              <tr><th scope="row">Histoire, géographie et culture</th><td>8 questions</td></tr>
              <tr><th scope="row">Système institutionnel et politique</th><td>6 questions</td></tr>
              <tr><th scope="row">Vivre dans la société française</th><td>4 questions</td></tr>
              <tr><th scope="row">Pour réussir</th><td>32 bonnes réponses sur 40, en 45 minutes au maximum</td></tr>
            </tbody>
          </table>
          <p className="ecf-updated">Répartition d’après la CCI Paris Île-de-France, organisme agréé. Mis à jour le <time dateTime={UPDATED}>26 novembre 2026</time>.</p>

          <h2>Comment lire votre score</h2>
          <p>Au-dessus de 32, vous êtes au niveau du seuil, mais visez une marge : refaites plusieurs tests jusqu’à dépasser 34 ou 35 de façon régulière. Regardez surtout le score par thème. Les principes et valeurs et les droits et devoirs pèsent 22 questions sur 40 : c’est là qu’une faiblesse coûte le plus cher. Pour réviser un thème, partez des listes complètes corrigées,{' '}<Link href="/fr/examen-civique/questions-reponses-examen-civique-csp" style={link}>CSP</Link>{' '}et{' '}<Link href="/fr/examen-civique/questions-reponses-examen-civique-carte-de-resident" style={link}>carte de résident</Link>, et du{' '}<Link href="/fr/examen-civique/livret-du-citoyen" style={link}>livret du citoyen</Link>.</p>

          <h2>Les mises en situation</h2>
          <p>Le ministère ne publie pas les mises en situation. Elles décrivent une scène de la vie courante, au travail, à l’école ou avec un voisin, et demandent la bonne attitude ou la règle qui s’applique. Les nôtres suivent ce format et portent sur les deux thèmes concernés : principes et valeurs, droits et devoirs.</p>

          <h2>Après le test</h2>
          <p>Une fois prêt, vérifiez{' '}<Link href="/fr/examen-civique/centre-examen-civique" style={link}>où passer l’examen</Link>,{' '}<Link href="/fr/examen-civique/prix-examen-civique" style={link}>ce qu’il coûte</Link>{' '}et{' '}<Link href="/fr/examen-civique/resultat-examen-civique" style={link}>comment se passent les résultats</Link>. Si vous n’êtes pas sûr d’être concerné, lisez{' '}<Link href="/fr/examen-civique/dispense-examen-civique" style={link}>notre page sur les dispenses</Link>.</p>

          <h2>Questions fréquentes</h2>
          <div className="ecf-faq">
            {FAQ.map(([q, a]) => (
              <details key={q} className="ec-faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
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
