import Image from 'next/image';
import Link from 'next/link';
import { NP_AR_GUIDES, NP_BASE, NP_GUIDES, NP_NAME, NP_PUBLISHER, PLAY_LIVE, PLAY_URL, npUrl, type NpGuideEntry } from '@/data/nurseprep/config';

export type QA = { q: string; a: string };
type Lang = 'en' | 'ar';

const ALL: NpGuideEntry[] = [...NP_GUIDES, ...NP_AR_GUIDES];
const entry = (path: string) => ALL.find((x) => x.path === path)!;
/** English/Arabic twin paths of a guide, if it has a translation. */
const pair = (path: string) => {
  const g = entry(path);
  if (g.ar) return { en: g.path, ar: g.ar };
  if (g.en) return { en: g.en, ar: g.path };
  return null;
};

/** Link to the official SCFHS SNLE guideline (source of every exam rule on these pages). */
export const SCFHS_GUIDE_URL = 'https://scfhs.org.sa/sites/default/files/2025-09/SNLE%20Applicant%20Guide%20.pdf';
export function GuideLink({ children }: { children: React.ReactNode }) {
  return (
    <a href={SCFHS_GUIDE_URL} target="_blank" rel="noopener noreferrer" title="SCFHS SNLE Examination Content Guideline, September 2025 (PDF)">
      {children}
    </a>
  );
}

/** Hand-drawn 1600x900 figure from public/nurseprep/guides (scripts/guide-images). */
export function NpFigure({ name, alt, title }: { name: string; alt: string; title: string }) {
  return (
    <figure>
      <Image src={`/nurseprep/guides/${name}.webp`} alt={alt} title={title} width={1600} height={900} sizes="(max-width: 900px) 100vw, 900px" />
    </figure>
  );
}

/** Metadata for a nurseprep guide page (hreflang alternates when the guide has a twin in the other language). */
export function npGuideMetadata(g: { path: string; title: string; description: string; keywords: string[]; image?: string; lang?: Lang }) {
  const url = npUrl(g.path);
  const images = [g.image ?? '/nurseprep/screen-exam2.webp'];
  const p = pair(g.path);
  const languages = p ? { en: npUrl(p.en), ar: npUrl(p.ar), 'x-default': npUrl(p.en) } : undefined;
  const locale = g.lang === 'ar' ? 'ar_SA' : 'en_US';
  return {
    title: { absolute: g.title },
    description: g.description,
    keywords: g.keywords,
    authors: [{ name: 'Hicham Zaidi' }],
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: { title: g.title, description: g.description, url, siteName: NP_NAME, locale, type: 'article' as const, images },
    twitter: { card: 'summary' as const, title: g.title, description: g.description, images },
  };
}

const T = {
  en: {
    guides: 'Guides',
    by: 'By',
    updated: 'Updated',
    date: '2 December 2026',
    facts: 'Exam facts: SCFHS',
    switchTo: 'اقرأ هذا الدليل بالعربية',
    ctaTitle: 'Practice for it.',
    cta: `${NP_NAME} has 1,500+ practice questions with explanations and three timed mock exams in the SNLE format. Offline, no account, no ads.`,
    play: 'Get it on Google Play',
    soon: 'See the app (coming soon to Google Play)',
    faq: 'Questions nurses ask',
    sources: 'Sources',
    more: 'More guides',
    madeTitle: 'How this article was made.',
    made: `Hicham Zaidi publishes the ${NP_NAME} guides at ${NP_PUBLISHER}. This guide was drafted with AI assistance, then checked by hand. Every exam rule was checked against the SCFHS guideline listed above. The images are drawn for this article. ${NP_NAME} is an independent study app, not affiliated with SCFHS or Prometric. Rules can change: check scfhs.org.sa before you book.`,
  },
  ar: {
    guides: 'أدلة',
    by: 'بقلم',
    updated: 'آخر تحديث',
    date: '2 ديسمبر 2026',
    facts: 'معلومات الاختبار: الهيئة السعودية للتخصصات الصحية',
    switchTo: 'Read this guide in English',
    ctaTitle: 'تدرّب عليه.',
    cta: `تطبيق ${NP_NAME} فيه أكثر من 1,500 سؤال تدريبي مع الشرح، وثلاثة اختبارات تجريبية مؤقتة بنفس شكل اختبار SNLE. يعمل دون إنترنت، دون حساب، ودون إعلانات. الأسئلة بالإنجليزية مثل الاختبار، ومعها ملاحظات بالعربية.`,
    play: 'حمّله من Google Play',
    soon: 'تعرّف على التطبيق (قريباً على Google Play)',
    faq: 'أسئلة شائعة',
    sources: 'المصادر',
    more: 'أدلة أخرى',
    madeTitle: 'كيف كُتب هذا الدليل.',
    made: `ينشر Hicham Zaidi أدلة ${NP_NAME} لدى ${NP_PUBLISHER}. كُتبت مسودة هذا الدليل بمساعدة الذكاء الاصطناعي ثم رُوجعت يدوياً، وكل قاعدة عن الاختبار مأخوذة من دليل الهيئة المذكور في المصادر. الرسوم مرسومة لهذا الدليل. ${NP_NAME} تطبيق دراسي مستقل، غير تابع للهيئة السعودية للتخصصات الصحية ولا لبرومترك. القواعد قد تتغير، فراجع موقع scfhs.org.sa قبل الحجز.`,
  },
} as const;

/** Article + breadcrumb + FAQ JSON-LD, crumbs, H1, lede, updated date; the page body goes in children. */
export function NpGuide({
  path,
  crumb,
  h1,
  title,
  description,
  lede,
  faq,
  sources,
  children,
  lang = 'en',
}: {
  path: string;
  crumb: string;
  h1: string;
  title: string;
  description: string;
  lede: React.ReactNode;
  faq: QA[];
  sources: { label: string; url: string }[];
  children: React.ReactNode;
  lang?: Lang;
}) {
  const g = entry(path);
  const t = T[lang];
  const p = pair(path);
  const twin = p ? (lang === 'en' ? p.ar : p.en) : null;
  const siblings = (lang === 'ar' ? NP_AR_GUIDES : NP_GUIDES).filter((x) => x.path !== path);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: title,
        description,
        inLanguage: lang,
        mainEntityOfPage: npUrl(path),
        image: `${NP_BASE}/nurseprep/screen-exam2.webp`,
        datePublished: g.published,
        dateModified: g.modified,
        author: { '@type': 'Person', name: 'Hicham Zaidi', worksFor: { '@type': 'Organization', name: NP_PUBLISHER, url: 'https://shipailab.com' } },
        publisher: { '@type': 'Organization', name: NP_PUBLISHER, logo: { '@type': 'ImageObject', url: `${NP_BASE}/nurseprep/logo-512.webp` } },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: NP_NAME, item: NP_BASE },
          { '@type': 'ListItem', position: 2, name: crumb, item: npUrl(path) },
        ],
      },
      { '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  };
  return (
    <main className="guide-article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav className="crumb" aria-label="Breadcrumb">
        <Link href="/" title={NP_NAME}>
          {NP_NAME}
        </Link>{' '}
        › {t.guides} › {crumb}
      </nav>
      <h1>{h1}</h1>
      <p className="byline">
        {t.by} <strong>Hicham Zaidi</strong> · {t.updated} <time dateTime={g.modified}>{t.date}</time> · {t.facts}
        {twin && (
          <>
            {' · '}
            <bdi>
              <Link href={twin} hrefLang={lang === 'en' ? 'ar' : 'en'} lang={lang === 'en' ? 'ar' : 'en'} title={t.switchTo}>
                {t.switchTo}
              </Link>
            </bdi>
          </>
        )}
      </p>
      <p>{lede}</p>
      {children}
      <div className="cta">
        <strong>{t.ctaTitle}</strong>
        <p>
          {t.cta}{' '}
          {PLAY_LIVE ? (
            <a href={PLAY_URL} title={t.play}>
              {t.play}
            </a>
          ) : (
            <Link href="/" title={NP_NAME}>
              {t.soon}
            </Link>
          )}
          .
        </p>
      </div>
      <h2 id="faq">{t.faq}</h2>
      {faq.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
      <h2 id="sources">{t.sources}</h2>
      <ul className="src">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" title={s.label}>
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <h2>{t.more}</h2>
      <ul>
        {siblings.map((x) => (
          <li key={x.path}>
            <Link href={x.path} title={x.title}>
              {x.title}
            </Link>
          </li>
        ))}
      </ul>
      <div className="made">
        <strong>{t.madeTitle}</strong> {t.made}
      </div>
    </main>
  );
}
