// Theme quiz page. Content: data/examen-civique/theme-quizzes.ts.
import { notFound } from 'next/navigation';
import { ThemeQuizPage, themeQuizMetadata } from '@/components/examen/ThemeQuizPage';
import { getThemeQuiz } from '@/data/examen-civique/theme-quizzes';

const t = getThemeQuiz('quiz-valeurs-de-la-republique')!;
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: 'fr' }];
export const metadata = themeQuizMetadata(t);

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  if ((await params).locale !== 'fr') notFound();
  return <ThemeQuizPage t={t} />;
}
