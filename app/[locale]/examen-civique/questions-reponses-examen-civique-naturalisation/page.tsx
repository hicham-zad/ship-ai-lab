// Hub: every official naturalisation question with its answer. Targets "questions naturalisation" (590/mo),
// "questionnaire nationalité française" (~720/mo x4 variants) and "test civique naturalisation" (2.9k). The ministry list is a
// PDF on immigration.interieur.gouv.fr (258 questions); prepacivique.fr and leqcmcivique.fr rank with the same kind of page.
import { notFound } from 'next/navigation';
import { QaHub, hubMetadata } from '@/components/examen/OfficialQa';

export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: 'fr' }];
export const metadata = hubMetadata('nat');

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  if ((await params).locale !== 'fr') notFound();
  return <QaHub list="nat" />;
}
