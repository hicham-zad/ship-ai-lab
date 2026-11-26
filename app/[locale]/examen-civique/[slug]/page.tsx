import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Blocks, ExamenFooter, Nav, basePath } from '@/components/ExamenLegal';
import GuidePage, { guideMetadata } from '@/components/examen/GuidePage';
import StoreBadges from '@/components/StoreBadges';
import StructuredData from '@/components/StructuredData';
import {
  EXAMEN_BASE,
  FEATURES,
  FEATURES_UPDATED,
  FEATURES_UPDATED_LABEL,
  type Lang,
  featureUrl,
  getFeature,
  getFeatureById,
} from '@/data/examen-civique/features';
import { GUIDES, getGuide } from '@/data/examen-civique/guides';
import { APP, BRAND, LANDING, PLAY_URL } from '../content';
import { examenFeatureCss, examenStyles } from '../examen-styles';

export const dynamicParams = false;

const LANGS: Lang[] = ['en', 'fr'];

export function generateStaticParams() {
  return [
    ...LANGS.flatMap((lang) => FEATURES[lang].map((f) => ({ locale: lang, slug: f.slug }))),
    ...GUIDES.map((g) => ({ locale: 'fr', slug: g.slug })),
  ];
}

const T = {
  quick: { fr: 'Réponse rapide', en: 'Quick answer' },
  facts: { fr: 'En bref', en: 'Key facts' },
  by: { fr: 'Par', en: 'By' },
  updated: { fr: 'Dernière mise à jour', en: 'Last updated' },
  basis: { fr: 'Rédigé à partir du fonctionnement réel de l\'application.', en: 'Written from how the app actually behaves.' },
  more: { fr: 'Autres fonctions', en: 'More features' },
  all: { fr: 'Toute l\'application', en: 'The whole app' },
  allText: {
    fr: '392 questions, examens blancs de 40 questions en 45 minutes, en français, anglais et arabe.',
    en: '392 questions and 40-question, 45-minute mock exams in French, English and Arabic.',
  },
  free: { fr: 'Gratuit pour commencer', en: 'Free to start' },
  faq: { fr: 'Questions fréquentes', en: 'Frequently asked questions' },
  soon: { fr: 'Disponible sur Android. iPhone bientôt.', en: 'Available on Android. iPhone coming soon.' },
} satisfies Record<string, Record<Lang, string>>;

const langFrom = (locale: string): Lang => (locale === 'fr' ? 'fr' : 'en');

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const lang = langFrom(locale);
  const guide = lang === 'fr' ? getGuide(slug) : undefined;
  if (guide) return guideMetadata(guide);
  const f = getFeature(lang, slug);
  if (!f) return {};
  const url = featureUrl(lang, f.id);
  const en = featureUrl('en', f.id);
  const og = `/examen-civique/${lang}/${f.shot}.png`;
  return {
    title: { absolute: f.metaTitle },
    description: f.metaDescription,
    keywords: f.keywords,
    alternates: { canonical: url, languages: { en, fr: featureUrl('fr', f.id), 'x-default': en } },
    openGraph: {
      title: f.metaTitle,
      description: f.metaDescription,
      url,
      siteName: APP.short,
      type: 'article',
      locale: lang === 'fr' ? 'fr_FR' : 'en_US',
      modifiedTime: FEATURES_UPDATED,
      images: [{ url: og, width: 720, height: 1561, alt: f.shotAlt }],
    },
    twitter: { card: 'summary_large_image', title: f.metaTitle, description: f.metaDescription, images: [og] },
  };
}


export default async function ExamenFeaturePage({ params }: Props) {
  const { locale, slug } = await params;
  const lang = langFrom(locale);
  const guide = lang === 'fr' ? getGuide(slug) : undefined;
  if (guide) return <GuidePage guide={guide} />;
  const f = getFeature(lang, slug);
  if (!f) notFound();
  const b = basePath(lang);
  const url = featureUrl(lang, f.id);
  const appUrl = `${EXAMEN_BASE}${lang === 'fr' ? '/fr' : ''}/examen-civique`;
  const related = f.related.map((id) => getFeatureById(lang, id)).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url,
      url,
      name: f.metaTitle,
      description: f.metaDescription,
      abstract: f.answer,
      inLanguage: lang,
      datePublished: FEATURES_UPDATED,
      dateModified: FEATURES_UPDATED,
      isPartOf: { '@id': 'https://shipailab.com/#website' },
      publisher: { '@id': 'https://shipailab.com/#organization' },
      author: { '@id': 'https://shipailab.com/#organization' },
      about: { '@id': `${appUrl}#app` },
      primaryImageOfPage: { '@type': 'ImageObject', url: `https://shipailab.com/examen-civique/${lang}/${f.shot}.png` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      '@id': `${appUrl}#app`,
      name: APP.name,
      operatingSystem: 'Android',
      applicationCategory: 'EducationalApplication',
      inLanguage: ['fr', 'en', 'ar'],
      url: appUrl,
      installUrl: PLAY_URL,
      sameAs: [PLAY_URL.split('&')[0]],
      image: 'https://shipailab.com/examen-civique-icon.png',
      author: { '@type': 'Organization', name: BRAND, url: 'https://shipailab.com' },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: f.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Ship AI Lab', item: 'https://shipailab.com' },
        { '@type': 'ListItem', position: 2, name: APP.short, item: appUrl },
        { '@type': 'ListItem', position: 3, name: f.name, item: url },
      ],
    },
  ];

  return (
    <>
      <StructuredData data={jsonLd} />
      <style>{examenStyles}</style>
      <style>{examenFeatureCss}</style>
      <div className="ec-page" lang={lang}>
        <Nav lang={lang} />

        <header className="ecf-hero">
          <div className="ecf-crumbs">
            <Link href={b}>{APP.short}</Link> › {f.name}
          </div>
          <div className="ecf-hero-inner">
            <div>
              <span className="ecf-tag">{T.free[lang]}</span>
              <h1 className="ecf-title">
                {f.h1[0]} <span>{f.h1[1]}</span>
              </h1>
              <p className="ecf-lede">{f.lede}</p>
              <StoreBadges playUrl={PLAY_URL} lang={lang} />
              <p className="ecf-note">{T.soon[lang]}</p>
            </div>
            <figure className="ecf-shot">
              <Image src={`/examen-civique/${lang}/${f.shot}.png`} alt={f.shotAlt} title={f.shotAlt} width={720} height={1561} sizes="(max-width: 860px) 230px, 280px" priority />
              <figcaption>{f.shotCaption}</figcaption>
            </figure>
          </div>
        </header>

        <article className="ecf-body">
          <div className="ecf-answer">
            <strong>{T.quick[lang]}</strong>
            <p>{f.answer}</p>
          </div>
          <table className="ecf-facts">
            <caption>{T.facts[lang]}</caption>
            <tbody>
              {f.facts.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ecf-updated">
            {T.by[lang]} <a href="https://shipailab.com">Ship AI Lab</a>. {T.updated[lang]}{' '}
            <time dateTime={FEATURES_UPDATED}>{FEATURES_UPDATED_LABEL[lang]}</time>. {T.basis[lang]}
          </p>

          {f.sections.map((s) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              {s.paras.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}

          <h2>{f.stepsH2}</h2>
          <ol className="ecf-steps">
            {f.steps.map((s) => (
              <li key={s.t}>
                <strong>{s.t}</strong>
                <span>{s.d}</span>
              </li>
            ))}
          </ol>

          <h2>{f.usesH2}</h2>
          <div className="ecf-uses">
            {f.uses.map((u) => (
              <div key={u.t} className="ecf-use">
                <h3>{u.t}</h3>
                <p>{u.d}</p>
              </div>
            ))}
          </div>

          <h2>{f.limitsH2}</h2>
          <ul className="ecf-limits">
            {f.limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2>{T.faq[lang]}</h2>
          <div className="ecf-faq">
            {f.faq.map(([q, a]) => (
              <details key={q} className="ec-faq-item">
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <Blocks blocks={[{ p: LANDING.officialText[lang] }]} lang={lang} />
          </div>
        </article>

        <section className="ecf-related">
          <h2>{T.more[lang]}</h2>
          <div className="ecf-rel-grid">
            {related.map((r) => (
              <Link key={r.id} href={`${b}/${r.slug}`} className="ecf-rel">
                <strong>{r.name}</strong>
                <span>{r.short}</span>
              </Link>
            ))}
            <Link href={b} className="ecf-rel">
              <strong>{T.all[lang]}</strong>
              <span>{T.allText[lang]}</span>
            </Link>
          </div>
        </section>

        <div className="ec-legal-strip">
          <div>
            <Blocks blocks={[{ p: LANDING.strip[lang] }]} lang={lang} />
          </div>
        </div>

        <ExamenFooter lang={lang} />
      </div>
    </>
  );
}
