import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Blocks, ExamenFooter, Nav, basePath } from '@/components/ExamenLegal';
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
import { APP, BRAND, LANDING, PLAY_URL } from '../content';
import { examenStyles } from '../examen-styles';

export const dynamicParams = false;

const LANGS: Lang[] = ['en', 'fr'];

export function generateStaticParams() {
  return LANGS.flatMap((lang) => FEATURES[lang].map((f) => ({ locale: lang, slug: f.slug })));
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

const css = `
.ecf-hero { background: linear-gradient(180deg, var(--tint) 0%, var(--bg) 100%); padding: 40px 24px 56px; }
.ecf-crumbs { max-width: 1080px; margin: 0 auto 28px; font-size: 14px; color: var(--ink-faint); }
.ecf-crumbs a { color: var(--ink-soft); text-decoration: none; font-weight: 600; }
.ecf-crumbs a:hover { color: var(--brand); }
.ecf-hero-inner { max-width: 1080px; margin: 0 auto; display: grid; grid-template-columns: 1.2fr .8fr; gap: 48px; align-items: center; }
.ecf-title { font-weight: 800; font-size: clamp(32px, 4.4vw, 52px); line-height: 1.08; letter-spacing: -1.2px; margin: 0 0 18px; color: var(--navy); }
.ecf-title span { color: var(--brand); }
.ecf-lede { font-size: 19px; line-height: 1.6; color: var(--ink-soft); margin: 0 0 26px; max-width: 560px; }
.ecf-tag { display: inline-block; font-size: 12px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; padding: 5px 12px; border-radius: 999px; background: var(--card); color: var(--brand); margin-bottom: 16px; }
.ecf-note { font-size: 13px; color: var(--ink-faint); margin-top: 12px; }
.ecf-shot { margin: 0; justify-self: center; max-width: 280px; }
.ecf-shot img { display: block; width: 100%; height: auto; border-radius: 28px; border: 1px solid var(--line); box-shadow: 0 30px 60px -24px rgba(30,58,138,.35); }
.ecf-shot figcaption { font-size: 14px; color: var(--ink-soft); text-align: center; margin-top: 14px; line-height: 1.5; }
.ecf-body { max-width: 780px; margin: 0 auto; padding: 56px 24px 24px; }
.ecf-body h2 { font-weight: 800; font-size: 28px; letter-spacing: -.5px; color: var(--navy); margin: 44px 0 14px; line-height: 1.2; }
.ecf-body p { font-size: 17px; line-height: 1.8; color: var(--ink-soft); margin: 0 0 16px; }
.ecf-answer { background: var(--card); border: 1px solid var(--line); border-left: 4px solid var(--brand); border-radius: 16px; padding: 18px 22px; margin: 0 0 20px; }
.ecf-answer strong { display: block; font-size: 12px; letter-spacing: 1.2px; text-transform: uppercase; color: var(--brand); margin-bottom: 6px; }
.ecf-body .ecf-answer p { margin: 0; color: var(--ink); }
.ecf-facts { width: 100%; border-collapse: collapse; background: var(--card); border: 1px solid var(--line); margin: 0 0 14px; }
.ecf-facts caption { text-align: left; font-size: 12px; font-weight: 800; letter-spacing: 1.2px; text-transform: uppercase; color: var(--ink-faint); padding: 0 0 8px; }
.ecf-facts th, .ecf-facts td { text-align: left; padding: 11px 16px; font-size: 15px; border-bottom: 1px solid var(--line); vertical-align: top; }
.ecf-facts th { width: 34%; color: var(--navy); font-weight: 700; background: var(--card-muted); }
.ecf-facts td { color: var(--ink-soft); }
.ecf-facts tr:last-child th, .ecf-facts tr:last-child td { border-bottom: 0; }
.ecf-body p.ecf-updated { font-size: 14px; color: var(--ink-faint); margin: 0 0 8px; }
.ecf-updated a { color: var(--brand); font-weight: 700; text-decoration: none; }
.ecf-steps { list-style: none; counter-reset: s; padding: 0; margin: 0 0 8px; display: grid; gap: 14px; }
.ecf-steps li { counter-increment: s; position: relative; background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 18px 20px 18px 64px; }
.ecf-steps li::before { content: counter(s); position: absolute; left: 18px; top: 18px; width: 32px; height: 32px; border-radius: 50%; background: var(--brand); color: #fff; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.ecf-steps strong { display: block; font-size: 17px; color: var(--navy); margin-bottom: 4px; }
.ecf-steps span { font-size: 15.5px; line-height: 1.65; color: var(--ink-soft); }
.ecf-uses { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
.ecf-use { background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 20px; }
.ecf-use h3 { margin: 0 0 6px; font-size: 17px; font-weight: 700; color: var(--navy); }
.ecf-body .ecf-use p { margin: 0; font-size: 15px; line-height: 1.65; }
.ecf-limits { background: #FFF4E0; border: 1px solid #F0D9A8; border-radius: 16px; padding: 18px 22px 18px 40px; margin: 0; }
.ecf-limits li { font-size: 15.5px; line-height: 1.7; color: #5A4A2A; margin-bottom: 8px; }
.ecf-faq { display: grid; gap: 12px; }
.ecf-related { max-width: 1080px; margin: 0 auto; padding: 24px 24px 72px; }
.ecf-related h2 { font-weight: 800; font-size: 26px; color: var(--navy); margin: 0 0 18px; }
.ecf-rel-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
.ecf-rel { display: block; background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 20px; text-decoration: none; transition: transform .15s, box-shadow .15s; }
.ecf-rel:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(30,58,138,.12); }
.ecf-rel strong { display: block; font-size: 17px; color: var(--navy); margin-bottom: 6px; }
.ecf-rel span { font-size: 14.5px; line-height: 1.55; color: var(--ink-soft); }
@media (max-width: 860px) {
  .ecf-hero-inner { grid-template-columns: 1fr; gap: 32px; }
  .ecf-shot { max-width: 230px; }
  .ecf-body h2 { font-size: 24px; }
}
`;

export default async function ExamenFeaturePage({ params }: Props) {
  const { locale, slug } = await params;
  const lang = langFrom(locale);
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
      sameAs: [PLAY_URL],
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
      <style>{css}</style>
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
