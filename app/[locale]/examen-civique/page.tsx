import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Blocks, ExamenFooter, Nav, basePath, langOf, pageMeta } from '@/components/ExamenLegal';
import StoreBadges from '@/components/StoreBadges';
import { FEATURES } from '@/data/examen-civique/features';
import { GUIDES } from '@/data/examen-civique/guides';
import { examenStyles } from './examen-styles';
import { APP, BRAND, LANDING, PLAY_URL } from './content';

const HERO_SHOTS = LANDING.screens.filter((sc) => ['mock-exam', 'answers', 'score'].includes(sc.file));

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langOf((await params).locale);
  return { ...pageMeta(lang, '', LANDING.metaTitle[lang], LANDING.metaDesc[lang]), keywords: LANDING.keywords[lang] };
}

export default async function ExamenLanding({ params }: Props) {
  const lang = langOf((await params).locale);
  const b = basePath(lang);
  const url = lang === 'fr' ? 'https://shipailab.com/fr/examen-civique' : 'https://shipailab.com/examen-civique';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MobileApplication',
        name: APP.name,
        operatingSystem: 'Android',
        installUrl: PLAY_URL,
        applicationCategory: 'EducationalApplication',
        inLanguage: ['fr', 'en', 'ar'],
        description: LANDING.metaDesc[lang],
        url,
        image: 'https://shipailab.com/examen-civique-icon.png',
        author: { '@type': 'Organization', name: BRAND, url: 'https://shipailab.com' },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', description: lang === 'fr' ? 'Gratuit, achat unique pour tout débloquer' : 'Free, one-time purchase to unlock everything' },
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: LANDING.faq.map(([q, a]) => ({ '@type': 'Question', name: q[lang], acceptedAnswer: { '@type': 'Answer', text: a[lang] } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ship AI Lab', item: 'https://shipailab.com' },
          { '@type': 'ListItem', position: 2, name: APP.short, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{examenStyles}</style>
      <div className="ec-page" lang={lang}>
        <Nav lang={lang} />

        <section className="ec-land-hero">
          <div className="ec-land-inner">
            <div>
              <div className="ec-badge">{LANDING.badge[lang]}</div>
              <h1 className="ec-land-title">{LANDING.title[lang]}</h1>
              <p className="ec-land-sub">{LANDING.sub[lang]}</p>
              <StoreBadges playUrl={PLAY_URL} lang={lang} />
              <p className="ec-soon-note">{LANDING.soonNote[lang]}</p>
            </div>
            <div className="ec-trio">
              {HERO_SHOTS.map((sc, i) => (
                <div key={sc.file} className={`ec-trio-phone ec-trio-${i}`}>
                  <Image src={`/examen-civique/${lang}/${sc.file}.png`} alt={sc.alt[lang]} title={sc.title[lang]} width={720} height={1561} sizes="(max-width: 860px) 30vw, 180px" priority />
                </div>
              ))}
            </div>
          </div>

          <div className="ec-stats">
            {LANDING.stats.map((s) => (
              <div key={s.n} className="ec-stat"><span className="ec-stat-num">{s.n}</span><span className="ec-stat-label">{s.label[lang]}</span></div>
            ))}
          </div>
        </section>

        <section className="ec-sec ec-sec-alt">
          <div className="ec-sec-inner">
            <div style={{ maxWidth: 560, margin: "0 auto" }}>
              <div className="ec-table-wrap">
                <table className="ec-table">
                  <thead>
                    <tr><th colSpan={2}>{LANDING.formatTitle[lang]}</th></tr>
                  </thead>
                  <tbody>
                    {LANDING.format.map(([label, value]) => (
                      <tr key={label.en}><td>{label[lang]}</td><td><strong>{value}</strong></td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="ec-soon-note"><Blocks blocks={[{ p: LANDING.formatNote[lang] }]} lang={lang} /></div>
            </div>
          </div>
        </section>

        <section className="ec-sec">
          <div className="ec-sec-inner">
            <span className="ec-section-tag">{LANDING.featuresTag[lang]}</span>
            <h2 className="ec-section-title">{LANDING.featuresTitle[lang]}</h2>
            <div className="ec-features">
              {LANDING.features.map(([t, d]) => (
                <div key={t.en} className="ec-feature">
                  <div className="ec-feature-title">{t[lang]}</div>
                  <p className="ec-feature-desc">{d[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ec-sec ec-sec-alt">
          <div className="ec-sec-inner">
            <span className="ec-section-tag">{LANDING.topicsTag[lang]}</span>
            <h2 className="ec-section-title">{LANDING.topicsTitle[lang]}</h2>
            <p className="ec-sec-sub">{LANDING.topicsSub[lang]}</p>
            <div className="ec-features">
              {LANDING.topics.map(([t, d]) => (
                <div key={t.en} className="ec-feature">
                  <h3 className="ec-feature-title">{t[lang]}</h3>
                  <p className="ec-feature-desc">{d[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ec-sec ec-sec-alt">
          <div className="ec-sec-inner">
            <span className="ec-section-tag">{lang === 'fr' ? 'Guides par fonction' : 'Guides by feature'}</span>
            <h2 className="ec-section-title">{lang === 'fr' ? 'Chaque fonction en détail' : 'Every feature in detail'}</h2>
            <div className="ec-features">
              {FEATURES[lang].map((f) => (
                <div key={f.id} className="ec-feature">
                  <h3 className="ec-feature-title">
                    <Link href={`${b}/${f.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>{f.name}</Link>
                  </h3>
                  <p className="ec-feature-desc">{f.short}</p>
                  <p className="ec-feature-desc" style={{ marginTop: 10 }}>
                    <Link href={`${b}/${f.slug}`} style={{ color: 'var(--brand)', fontWeight: 700, textDecoration: 'none' }}>
                      {lang === 'fr' ? 'Voir le guide →' : 'Full guide →'}
                    </Link>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ec-sec">
          <div className="ec-sec-inner">
            <span className="ec-section-tag">{LANDING.howTag[lang]}</span>
            <h2 className="ec-section-title">{LANDING.howTitle[lang]}</h2>
            <div className="ec-features">
              {LANDING.how.map(([t, d]) => (
                <div key={t.en} className="ec-feature">
                  <h3 className="ec-feature-title">{t[lang]}</h3>
                  <p className="ec-feature-desc">{d[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ec-sec ec-sec-alt">
          <div className="ec-sec-inner">
            <span className="ec-section-tag">{LANDING.screensTag[lang]}</span>
            <h2 className="ec-section-title">{LANDING.screensTitle[lang]}</h2>
            <p className="ec-sec-sub">{LANDING.screensSub[lang]}</p>
            <div className="ec-screens">
              {LANDING.screens.map((sc) => (
                <figure key={sc.file} className="ec-screen">
                  <Image src={`/examen-civique/${lang}/${sc.file}.png`} alt={sc.alt[lang]} title={sc.title[lang]} width={720} height={1561} sizes="(max-width: 700px) 60vw, 240px" />
                  <figcaption>{sc.cap[lang]}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="ec-sec">
          <div className="ec-sec-inner">
            <span className="ec-section-tag">{LANDING.planTag[lang]}</span>
            <h2 className="ec-section-title">{LANDING.planTitle[lang]}</h2>
            <p className="ec-sec-sub">{LANDING.planSub[lang]}</p>
            <div className="ec-table-wrap">
              <table className="ec-table">
                <thead>
                  <tr>{LANDING.compareHead.map((h) => <th key={h.en}>{h[lang]}</th>)}</tr>
                </thead>
                <tbody>
                  {LANDING.compare.map(([label, free]) => (
                    <tr key={label.en}>
                      <td>{label[lang]}</td>
                      <td>{free ? <span className="ec-check">✓</span> : <span className="ec-dash">–</span>}</td>
                      <td><span className="ec-check">✓</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="ec-sec ec-sec-alt">
          <div className="ec-sec-inner">
            <span className="ec-section-tag">{LANDING.faqTag[lang]}</span>
            <h2 className="ec-section-title">{LANDING.faqTitle[lang]}</h2>
            <div className="ec-faq">
              {LANDING.faq.map(([q, a]) => (
                <details key={q.en} className="ec-faq-item">
                  <summary>{q[lang]}</summary>
                  <p>{a[lang]}</p>
                </details>
              ))}
            </div>
            <div className="ec-sec-sub" style={{ marginTop: 28 }}><Blocks blocks={[{ p: LANDING.officialText[lang] }]} lang={lang} /></div>
          </div>
        </section>

        {lang === 'fr' && (
          <section className="ec-sec">
            <div className="ec-sec-inner">
              <span className="ec-section-tag">Guides</span>
              <h2 className="ec-section-title">L’examen civique 2026, expliqué</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>
                <li>
                  <Link href={`${b}/test-examen-civique-gratuit`} style={{ fontWeight: 800, color: 'var(--brand)', textDecoration: 'none' }}>Test examen civique gratuit</Link>
                  <span style={{ color: 'var(--ink-soft)' }}> · Examen blanc en ligne : 40 questions, 45 minutes, score par thème et correction.</span>
                </li>
                <li>
                  <Link href={`${b}/quiz-histoire-de-france`} style={{ fontWeight: 800, color: 'var(--brand)', textDecoration: 'none' }}>Quiz par thème</Link>
                  <span style={{ color: 'var(--ink-soft)' }}> · <Link href={`${b}/quiz-valeurs-de-la-republique`}>valeurs</Link>, <Link href={`${b}/quiz-droits-et-devoirs`}>droits et devoirs</Link>, <Link href={`${b}/quiz-histoire-de-france`}>histoire</Link>, <Link href={`${b}/quiz-institutions-francaises`}>institutions</Link>, <Link href={`${b}/quiz-vivre-en-france`}>vivre en France</Link>.</span>
                </li>
                <li>
                  <Link href={`${b}/examen-civique-pdf`} style={{ fontWeight: 800, color: 'var(--brand)', textDecoration: 'none' }}>Examen civique PDF gratuit</Link>
                  <span style={{ color: 'var(--ink-soft)' }}> · 40 questions corrigées et les listes officielles avec réponses, à imprimer.</span>
                </li>
                <li>
                  <Link href={`${b}/questions-reponses-examen-civique-csp`} style={{ fontWeight: 800, color: 'var(--brand)', textDecoration: 'none' }}>Questions et réponses CSP</Link>
                  <span style={{ color: 'var(--ink-soft)' }}> · Les 190 questions officielles de la carte de séjour pluriannuelle, corrigées.</span>
                </li>
                <li>
                  <Link href={`${b}/questions-reponses-examen-civique-carte-de-resident`} style={{ fontWeight: 800, color: 'var(--brand)', textDecoration: 'none' }}>Questions et réponses carte de résident</Link>
                  <span style={{ color: 'var(--ink-soft)' }}> · Les 177 questions officielles de la carte de résident, corrigées.</span>
                </li>
                <li>
                  <Link href={`${b}/questions-reponses-examen-civique-naturalisation`} style={{ fontWeight: 800, color: 'var(--brand)', textDecoration: 'none' }}>Questions et réponses naturalisation</Link>
                  <span style={{ color: 'var(--ink-soft)' }}> · Les 258 questions officielles de la naturalisation, corrigées.</span>
                </li>
                {GUIDES.map((g) => (
                  <li key={g.id}>
                    <Link href={`${b}/${g.slug}`} style={{ fontWeight: 800, color: 'var(--brand)', textDecoration: 'none' }}>{g.name}</Link>
                    <span style={{ color: 'var(--ink-soft)' }}> · {g.short}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="ec-cta">
          <h2>{LANDING.ctaTitle[lang]}</h2>
          <p>{LANDING.ctaText[lang]}</p>
          <Link href={`${b}/privacy-policy`} className="ec-btn ec-btn-brand">{LANDING.ctaButton[lang]}</Link>
        </section>

        <div className="ec-legal-strip">
          <div><Blocks blocks={[{ p: LANDING.strip[lang] }]} lang={lang} /></div>
        </div>

        <ExamenFooter lang={lang} />
      </div>
    </>
  );
}
