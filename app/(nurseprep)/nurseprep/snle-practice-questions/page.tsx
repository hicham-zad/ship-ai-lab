// SEO: "prometric exam questions for nurses" / "nursing prometric exam questions" (~210/mo IN, KD 40), "latest saudi prometric question and
// answer" 90 IN (KP + DFS 2026-12-02).
// SERP read 2026-12-02: an App Store app, a Udemy practice-test course, old SCFHS applicant guides, and many spam "sample questions PDF" pages
// on unrelated domains. Nothing gives free questions with explanations and a source per question. Gap: 20 free questions weighted like the
// blueprint, answers hidden, explanation + open source link each, clearly not recalled exam items.
// Questions: data/nurseprep/sample-questions.ts (SNLE Prep bank, VERIFIED, Open RN CC BY 4.0 / WHO). Arabic twin: /ar/snle-sample-questions.
import Link from 'next/link';
import type { Metadata } from 'next';
import { SampleQuestions } from '@/components/nurseprep/SampleQuestions';
import { NpFigure, NpGuide, npGuideMetadata, type QA } from '@/components/nurseprep/Guide';

const path = '/snle-practice-questions';
const title = 'SNLE Practice Questions: 20 Free Prometric Questions';
const description =
  '20 free SNLE practice questions for the Saudi Prometric nursing exam, weighted like the SCFHS blueprint, with answers, explanations and a source for each.';

export const metadata: Metadata = npGuideMetadata({
  path,
  title,
  description,
  image: '/nurseprep/guides/snle-scenario-question-steps.webp',
  keywords: ['snle practice questions', 'prometric exam questions for nurses', 'saudi prometric exam questions for nurses', 'nursing prometric exam questions', 'scfhs exam questions'],
});

const FAQ: QA[] = [
  {
    q: 'Are these real SNLE questions?',
    a: 'No. They were written for practice from open nursing textbooks (Open RN, CC BY 4.0) and WHO guidelines, and each one links its source. Real exam items are confidential and SCFHS rules forbid sharing them.',
  },
  {
    q: 'How many questions are on the real SNLE?',
    a: '200 multiple-choice questions with four options and one best answer, in two parts of 100, with 120 minutes per part. Up to 10% can be unscored pilot questions.',
  },
  {
    q: 'Why are the 20 questions split this way?',
    a: 'They roughly follow the SCFHS blueprint: Adult Nursing is the biggest section (40%), then Maternal-Child (30%), Fundamentals (20%) and Management and Leadership (10%).',
  },
  {
    q: 'Are "latest Saudi Prometric questions" PDFs worth it?',
    a: 'Usually not. They are recalled items shared against SCFHS rules, often with wrong answers and no source. Questions with an explanation and a source teach you more.',
  },
  {
    q: 'Where can I get more practice questions?',
    a: 'SCFHS offers an official SNLE practice exam on its website. SNLE Prep has 1,500+ practice questions with explanations and three timed 200-question mock exams.',
  },
];

export default function Page() {
  return (
    <NpGuide
      path={path}
      crumb="SNLE practice questions"
      h1="SNLE practice questions: 20 free Prometric-style questions with answers"
      title={title}
      description={description}
      lede="Twenty practice questions in the SNLE format, split roughly like the official blueprint. Try each one before you open the answer; every explanation links the open textbook or WHO guideline it comes from."
      faq={FAQ}
      sources={[
        { label: 'Open RN Nursing Fundamentals 2e (WisTech Open, CC BY 4.0)', url: 'https://wtcs.pressbooks.pub/nursingfundamentals/' },
        { label: 'Open RN Nursing Pharmacology (WisTech Open, CC BY 4.0)', url: 'https://wtcs.pressbooks.pub/pharmacology/' },
        { label: 'Open RN Nursing Management and Professional Concepts 2e (WisTech Open, CC BY 4.0)', url: 'https://wtcs.pressbooks.pub/nursingmpc/' },
        { label: 'WHO: The treatment of diarrhoea, a manual for physicians and other senior health workers (PDF)', url: 'https://cdn.who.int/media/docs/default-source/2021-dha-docs/pnadk428.pdf' },
        { label: 'SCFHS: Saudi Nursing Licensure Examination (SNLE) Examination Content Guideline, September 2025 (PDF)', url: 'https://scfhs.org.sa/sites/default/files/2025-09/SNLE%20Applicant%20Guide%20.pdf' },
      ]}
    >
      <p className="np-answer">
        <strong>Quick answer</strong>{' '}Below are 20 free SNLE-style questions: 6 Adult Nursing, 5 Maternal-Child, 5 Fundamentals and 4 Management. They are written for
        practice, not taken from the exam. Answers and explanations are hidden under each question.
      </p>

      <h2>How to answer SNLE scenario questions</h2>
      <p>
        Most SNLE questions describe a patient and ask what the nurse should do. Often two options are true, and you need the one that comes first. Five steps help:
      </p>
      <NpFigure
        name="snle-scenario-question-steps"
        alt="Hand-drawn 5 steps to answer an SNLE scenario question: read what is asked, find the patient and problem, spot priority words, cross out wrong options, choose the safest action"
        title="How to answer an SNLE scenario question"
      />
      <ol>
        <li>
          <strong>Read the last line first.</strong>{' '}It tells you the task: first action, best teaching, or which statement shows the client did not understand.
        </li>
        <li>
          <strong>Find the patient and the problem.</strong>{' '}Age, diagnosis, vital signs, the drug they take.
        </li>
        <li>
          <strong>Spot priority words.</strong>{' '}&quot;First&quot;, &quot;priority&quot;, &quot;most appropriate&quot; and &quot;immediately&quot; mean rank the
          options.
        </li>
        <li>
          <strong>Cross out the clearly wrong.</strong>{' '}Options with &quot;never&quot; or &quot;always&quot;, or that delay something urgent, are usually wrong.
        </li>
        <li>
          <strong>Choose the safest action.</strong>{' '}Airway, breathing, circulation first; acute before chronic; actual problems before potential ones.
        </li>
      </ol>

      <h2>Adult Nursing practice questions (40% of the SNLE)</h2>
      <p>The biggest section. These cover diabetes emergencies and anticoagulants, two topics where safe nursing action matters most.</p>
      <SampleQuestions ids={['SNLE-P015', 'SNLE-B10-005', 'SNLE-B10-007', 'SNLE-B10-008', 'SNLE-B10-009', 'SNLE-B10-013']} />

      <h2>Maternal-Child Nursing practice questions (30%)</h2>
      <p>Magnesium sulfate safety, postpartum haemorrhage and dehydration in children, from WHO guidance and open textbooks.</p>
      <SampleQuestions ids={['SNLE-P023', 'SNLE-B3-019', 'SNLE-P027', 'SNLE-B2-016', 'SNLE-B2-018']} />

      <h2>Nursing Fundamentals practice questions (20%)</h2>
      <p>Infection control, pressure injuries, fall prevention and medication safety.</p>
      <SampleQuestions ids={['SNLE-P002', 'SNLE-B4-003', 'SNLE-B7-008', 'SNLE-B17F-003', 'SNLE-B17F-004']} />

      <h2>Management and Leadership practice questions (10%)</h2>
      <p>Prioritising clients, speaking up about unsafe orders and reporting errors.</p>
      <SampleQuestions ids={['SNLE-B18-005', 'SNLE-B18-010', 'SNLE-B17M-004', 'SNLE-B17M-002']} />

      <h2>Words that change the answer</h2>
      <table className="np-table">
        <thead>
          <tr>
            <th>In the question</th>
            <th>What it means for you</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>First / priority</td><td>Several options may be right; pick the one that comes first</td></tr>
          <tr><td>Most appropriate</td><td>Best for this patient in this situation, not in general</td></tr>
          <tr><td>Needs further teaching</td><td>Find the statement that is wrong</td></tr>
          <tr><td>Notify the provider</td><td>Usually after the immediate safety step, not instead of it</td></tr>
          <tr><td>Contraindicated</td><td>Look for the reason in the patient&apos;s history or labs</td></tr>
          <tr><td>Assess</td><td>Assessment usually comes before intervention, except in emergencies</td></tr>
        </tbody>
      </table>

      <h2>How to get the most from practice questions</h2>
      <ul>
        <li>Answer first, then open the explanation. Guessing and checking teaches more than reading answers.</li>
        <li>Read why the other three options are wrong, not only why one is right.</li>
        <li>Open the source for any topic you missed and read the full section.</li>
        <li>Keep one mistakes list and review it every week.</li>
        <li>
          Know the format and blueprint first: see the <Link href="/snle-exam" title="SNLE exam guide">SNLE exam guide</Link>, and the{' '}
          <Link href="/saudi-prometric-exam-for-nurses" title="Saudi Prometric exam for nurses">booking and test-day guide</Link>.
        </li>
      </ul>
    </NpGuide>
  );
}
