import { sampleById } from '@/data/nurseprep/sample-questions';

const SECTION_AR: Record<string, string> = {
  'Nursing Fundamentals': 'أساسيات التمريض',
  'Adult Nursing': 'تمريض البالغين',
  'Maternal-Child Nursing': 'تمريض الأم والطفل',
  'Management & Leadership': 'الإدارة والقيادة',
};

/**
 * Practice questions with the answer hidden in <details>, source credited under each.
 * lang="ar": labels and the Arabic note are in Arabic; the stem and options stay in English (the SNLE is in English) inside an LTR block.
 */
export function SampleQuestions({ ids, lang = 'en' }: { ids: string[]; lang?: 'en' | 'ar' }) {
  const ar = lang === 'ar';
  return (
    <ol>
      {ids.map((id) => {
        const q = sampleById(id);
        return (
          <li key={id} style={{ marginBottom: 26 }}>
            {ar && (
              <p style={{ marginBottom: 6 }}>
                <em>{SECTION_AR[q.section] ?? q.section}</em>
              </p>
            )}
            <div dir="ltr" lang="en" style={{ textAlign: 'left' }}>
              <p style={{ marginBottom: 8 }}>
                {!ar && <em>{q.section}.</em>}
                {!ar && ' '}
                {q.stem}
              </p>
              <ul style={{ listStyle: 'none', paddingLeft: 0, paddingRight: 0 }}>
                {Object.entries(q.options).map(([k, v]) => (
                  <li key={k}>
                    <strong>{k}.</strong>{' '}
                    {v}
                  </li>
                ))}
              </ul>
            </div>
            <details>
              <summary>{ar ? 'أظهر الإجابة والشرح' : 'Show the answer'}</summary>
              {ar ? (
                <>
                  <p>
                    <strong>الإجابة الصحيحة: {q.key}</strong>
                    {q.arabic ? ' · ' : ''}
                    {q.arabic}
                  </p>
                  <p dir="ltr" lang="en" style={{ textAlign: 'left', fontSize: 16 }}>
                    {q.rationale}
                  </p>
                </>
              ) : (
                <p>
                  <strong>Answer: {q.key}.</strong>{' '}
                  {q.rationale}
                </p>
              )}
              <p style={{ fontSize: 15 }}>
                {ar ? 'المصدر: ' : 'Source: '}
                <a href={q.source_url} target="_blank" rel="noopener noreferrer" title={q.source_title} dir="ltr">
                  {q.source_title}
                </a>
              </p>
            </details>
          </li>
        );
      })}
    </ol>
  );
}
