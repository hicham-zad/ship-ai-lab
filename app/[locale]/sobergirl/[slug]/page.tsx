import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ArticleView from '@/components/sobergirl/ArticleView';
import { ARTICLES, getArticle, type Article } from '@/data/sobergirl/articles';
import { SG_UPDATED, articleUrl, updatedOf } from '@/data/sobergirl/config';
import { DE_ARTICLES, deFor, getDeArticle } from '@/data/sobergirl/de';

export const dynamicParams = false;

// English guides render under every locale prefix (canonical stays English). German guides exist only under /de.
export function generateStaticParams({ params }: { params: { locale: string } }) {
  const slugs = ARTICLES.map((a) => ({ slug: a.slug }));
  return params.locale === 'de' ? [...slugs, ...DE_ARTICLES.map((a) => ({ slug: a.slug }))] : slugs;
}

function find(locale: string, slug: string): Article | undefined {
  return (locale === 'de' ? getDeArticle(slug) : undefined) ?? getArticle(slug);
}

/** hreflang pair for a guide that exists in English and German. */
function languagesOf(a: Article): Record<string, string> | undefined {
  const en = a.lang === 'de' ? getArticle(a.enSlug ?? '') : a;
  const de = a.lang === 'de' ? a : deFor(a.slug);
  if (!en || !de) return undefined;
  return { en: articleUrl(en), de: articleUrl(de), 'x-default': articleUrl(en) };
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = find(locale, slug);
  if (!a) return {};
  const url = articleUrl(a);
  const og = `/sobergirl/${a.slug}-og.png`;
  const languages = languagesOf(a);
  return {
    title: a.metaTitle,
    description: a.metaDescription,
    keywords: a.keywords,
    alternates: { canonical: url, ...(languages && { languages }) },
    openGraph: {
      title: a.metaTitle,
      description: a.metaDescription,
      url,
      siteName: 'Sober Girl',
      type: 'article',
      locale: a.lang === 'de' ? 'de_DE' : 'en_US',
      publishedTime: SG_UPDATED,
      modifiedTime: updatedOf(a),
      images: [{ url: og, width: 1200, height: 630, alt: a.heroAlt }],
    },
    twitter: { card: 'summary_large_image', title: a.metaTitle, description: a.metaDescription, images: [og] },
  };
}

export default async function SoberGirlArticle({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const article = find(locale, slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
