// One page per official examen civique question (CSP + CR lists). Data: data/examen-civique/official-qa.ts.
import { notFound } from 'next/navigation';
import { QuestionPage, questionMetadata } from '@/components/examen/OfficialQa';
import { OFFICIAL_QA, getQa } from '@/data/examen-civique/official-qa';

export const dynamicParams = false;
export const generateStaticParams = () => OFFICIAL_QA.map((x) => ({ locale: 'fr', slug: x.slug }));

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const x = locale === 'fr' ? getQa(slug) : undefined;
  return x ? questionMetadata(x) : {};
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  const x = locale === 'fr' ? getQa(slug) : undefined;
  if (!x) notFound();
  return <QuestionPage x={x} />;
}
