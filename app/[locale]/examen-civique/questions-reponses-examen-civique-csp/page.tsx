// Hub: every official csp question with its answer. Targets "examen civique csp questions réponses" and
// "examen civique 2026 question et réponse" (1.9k/mo, FR). Modeled on leqcmcivique.fr's "réponses" pages, which rank #3-4.
import { notFound } from 'next/navigation';
import { QaHub, hubMetadata } from '@/components/examen/OfficialQa';

export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: 'fr' }];
export const metadata = hubMetadata('csp');

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  if ((await params).locale !== 'fr') notFound();
  return <QaHub list="csp" />;
}
