import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import FeaturePage from '@/components/pcos/FeaturePage';
import GuidePage from '@/components/pcos/GuidePage';
import { GUIDES, PCOS_GUIDES_UPDATED, getGuide } from '@/data/pcos/guides';
import { PCOS_ANSWERS } from '@/data/pcos/answers';
import { FEATURES, PCOS_BASE, PCOS_FEATURES_UPDATED, getFeature } from '@/data/pcos/features';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...FEATURES, ...GUIDES].map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  if (g) {
    const url = `${PCOS_BASE}/${g.slug}`;
    return {
      title: g.metaTitle,
      description: g.metaDescription,
      keywords: g.keywords,
      alternates: { canonical: url },
      openGraph: { title: g.metaTitle, description: g.metaDescription, url, siteName: 'PCOS & Endo Tracker', type: 'article', modifiedTime: PCOS_ANSWERS[g.slug]?.updated ?? PCOS_GUIDES_UPDATED, images: [{ url: `/pcos/og/${g.slug}.png`, width: 1200, height: 630, alt: g.metaTitle }] },
      twitter: { card: 'summary_large_image', title: g.metaTitle, description: g.metaDescription, images: [`/pcos/og/${g.slug}.png`] },
    };
  }
  const f = getFeature(slug);
  if (!f) return {};
  const url = `${PCOS_BASE}/${f.slug}`;
  const og = `/pcos/og/${f.slug}.png`;
  return {
    title: f.metaTitle,
    description: f.metaDescription,
    keywords: f.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: f.metaTitle,
      description: f.metaDescription,
      url,
      siteName: 'PCOS & Endo Tracker',
      type: 'article',
      modifiedTime: PCOS_ANSWERS[f.slug]?.updated ?? PCOS_FEATURES_UPDATED,
      images: [{ url: og, width: 1200, height: 630, alt: f.metaTitle }],
    },
    twitter: { card: 'summary_large_image', title: f.metaTitle, description: f.metaDescription, images: [og] },
  };
}

export default async function PcosFeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (g) return <GuidePage g={g} />;
  const f = getFeature(slug);
  if (!f) notFound();
  return <FeaturePage f={f} />;
}
