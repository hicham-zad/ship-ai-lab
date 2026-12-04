// SEO: "snle exam" (140 SA + 260 IN + 320 PH /mo), "scfhs exam" 260 IN (KD 5), "snle passing score" (KP + DFS 2026-12-02).
// SERP read 2026-12-02: SCFHS applicant guide PDFs, Neelim, IAU, open-exam-prep, Lecturio. Third-party pages disagree on total time (3 h vs 4 h)
// and cite the blueprint without the official +/-5% note. Gap: one clear page that quotes only the official guideline (Sept 2025) on format,
// blueprint, eligibility, attempts, results and test day, with the source named. Source text: scfhs-prep-app/sources/scfhs_snle_content_guideline_2025-09.txt.
import Link from 'next/link';
import type { Metadata } from 'next';
import { SampleQuestions } from '@/components/nurseprep/SampleQuestions';
import { GuideLink, NpFigure, NpGuide, npGuideMetadata, type QA } from '@/components/nurseprep/Guide';

const path = '/snle-exam';
const title = 'SNLE Exam 2026: Format, Blueprint, Pass Mark, Attempts';
const description =
  'The Saudi Nursing Licensure Exam (SNLE) explained from the official SCFHS guideline: 200 MCQs, 2 parts of 120 min, pass mark 500, blueprint and attempts.';

export const metadata: Metadata = npGuideMetadata({
  path,
  title,
  description,
  keywords: ['snle exam', 'saudi nursing licensure exam', 'scfhs exam', 'snle passing score', 'snle blueprint'],
});

const FAQ: QA[] = [
  {
    q: 'What is the SNLE passing score?',
    a: 'The pass mark is 500 on a reporting scale of 200 to 800. It was set by a panel of 14 Saudi nurses in April 2017 and approved by the SCFHS Central Assessment Committee.',
  },
  {
    q: 'How many questions are on the SNLE?',
    a: '200 multiple-choice questions with four options and one best answer, in two parts of 100. Up to 10% can be unscored pilot questions.',
  },
  {
    q: 'How long is the SNLE?',
    a: 'Two blocks of 120 minutes each, with a 30-minute scheduled break between them: 4 hours of testing time plus the break.',
  },
  {
    q: 'How many times can I take the SNLE?',
    a: 'Up to four times a year until you pass. After passing, you can sit two more times to improve your score for residency selection, then once a year after that.',
  },
  {
    q: 'When do SNLE results come out?',
    a: 'Not on the day. Results are announced 2 to 6 weeks after the testing window closes, with a statement of results and a feedback report.',
  },
  {
    q: 'Is there an official SNLE mock exam?',
    a: 'Yes. SCFHS offers an SNLE practice exam sampled from its item bank; apply for it on the SCFHS website.',
  },
];

export default function Page() {
  return (
    <NpGuide
      path={path}
      crumb="SNLE exam"
      h1="SNLE exam: format, blueprint, pass mark and attempts"
      title={title}
      description={description}
      lede={
        <>
          Everything on this page comes from the <GuideLink>SCFHS SNLE Examination Content Guideline (September 2025)</GuideLink>.
        </>
      }
      faq={FAQ}
      sources={[
        { label: 'Open RN Nursing Fundamentals 2e and Nursing Management and Professional Concepts 2e (WisTech Open, CC BY 4.0)', url: 'https://wtcs.pressbooks.pub/nursingfundamentals/' },
        { label: 'SCFHS: Saudi Nursing Licensure Examination (SNLE) Examination Content Guideline, September 2025 (PDF)', url: 'https://scfhs.org.sa/sites/default/files/2025-09/SNLE%20Applicant%20Guide%20.pdf' },
      ]}
    >
      <p className="np-answer">
        <strong>Quick answer</strong>{' '}The SNLE is a computer-based exam of 200 multiple-choice questions in two 120-minute parts with a 30-minute break. The pass mark is
        500 on a 200 to 800 scale.
      </p>

      <h2>What is the SNLE?</h2>
      <p>
        The Saudi Nursing Licensure Examination (SNLE) is the Saudi Commission for Health Specialties (SCFHS) exam that checks if a nurse is ready to practice or to
        start postgraduate training. It has recall questions that test knowledge and scenario questions that test interpretation, analysis, decision-making and
        problem-solving.
      </p>

      <h2>SNLE exam format</h2>
      <table className="np-table">
        <tbody>
          <tr><th>Questions</th><td>200 MCQs, 4 options, 1 best answer</td></tr>
          <tr><th>Pilot questions</th><td>Up to 10% (unscored)</td></tr>
          <tr><th>Parts</th><td>2 parts of 100 questions</td></tr>
          <tr><th>Time</th><td>120 minutes per part</td></tr>
          <tr><th>Break</th><td>30 minutes, between the parts</td></tr>
          <tr><th>Delivery</th><td>Computer-based, at SCFHS-approved Prometric centers in Saudi Arabia and abroad</td></tr>
          <tr><th>Score</th><td>Scale 200 to 800, pass mark 500</td></tr>
        </tbody>
      </table>

      <h2>SNLE blueprint</h2>
      <p>The share of each section can differ by up to 5% either way on a given exam.</p>
      <NpFigure name="snle-blueprint-chart" alt="Hand-drawn bar chart of the SNLE blueprint: Adult Nursing 40%, Maternal-Child 30%, Fundamentals 20%, Management 10%" title="SNLE blueprint chart" />
      <table className="np-table">
        <tbody>
          <tr><th>Nursing Fundamentals, 20% (about 40 Qs)</th><td>Fundamentals, physical assessment, pharmacology, basic sciences, plus the core competencies</td></tr>
          <tr><th>Adult Nursing, 40% (about 80 Qs)</th><td>Medical, surgical, critical care, community and mental health nursing</td></tr>
          <tr><th>Maternal-Child Nursing, 30% (about 60 Qs)</th><td>Maternity, gynecology, neonatal, pediatric medical and surgical</td></tr>
          <tr><th>Management and Leadership, 10% (about 20 Qs)</th><td>Coordinating care, frontline quality and safety, teams, nursing informatics, research</td></tr>
        </tbody>
      </table>
      <p>
        The core competencies tested across sections: professionalism, patient-centered care, evidence-based practice, leadership, quality and safety, health
        education, and communication and IT.
      </p>

      <NpFigure name="snle-exam-day-timeline" alt="Hand-drawn SNLE exam day timeline: block 1 of 120 minutes, 30-minute break, block 2 of 120 minutes" title="SNLE exam day timeline" />

      <h2>What each SNLE section covers</h2>
      <p>Short versions of the SCFHS definitions, so you know what kind of question to expect in each part.</p>
      <ul>
        <li>
          <strong>Nursing Fundamentals (20%).</strong>{' '}Basic human needs and the basic nursing skills to meet them, including how to prioritise care. Physical
          assessment, pharmacology and basic sciences sit here.
        </li>
        <li>
          <strong>Adult Nursing (40%).</strong>{' '}Medical and surgical care of adults in wards and clinics, from minor problems to acute and long-term illness, and
          patients with complex needs in critical care. Community and mental health nursing are part of it.
        </li>
        <li>
          <strong>Maternal-Child Nursing (30%).</strong>{' '}Care for pregnant women, mothers, newborns and their families, and for children up to adolescence, in
          hospital, clinic or day care.
        </li>
        <li>
          <strong>Nursing Management and Leadership (10%).</strong>{' '}Running care safely at unit level: planning, organising, staffing, directing and
          controlling, plus the basics of nursing informatics.
        </li>
      </ul>
      <p>
        Across all four, the guideline lists competencies that questions can test: professionalism, patient-centred care, evidence-based practice and research,
        leadership and management, quality and safety, health education and promotion, and communication and information technology.
      </p>

      <h2>Who can apply</h2>
      <ul>
        <li>Holders of a recognized BSN (or equivalent) from an accredited program.</li>
        <li>Nurses in their internship year.</li>
        <li>Students one year from graduation; Saudi university students can sit in their final year.</li>
      </ul>

      <h2>How to apply and book</h2>
      <ol>
        <li>Apply through the SCFHS e-application.</li>
        <li>When it is processed, you get a scheduling permit by email, with your eligibility period.</li>
        <li>Book a date on the testing website named in the permit. Dates open up to three months ahead.</li>
        <li>Plan your attempts early: SCFHS says finding a seat late in the year is your responsibility.</li>
      </ol>
      <p>
        Booking, test-day rules and what to bring are in our <Link href="/saudi-prometric-exam-for-nurses" title="Saudi Prometric exam guide">Saudi Prometric exam guide</Link>.
      </p>

      <h2>Attempts and results</h2>
      <ul>
        <li>Up to 4 attempts a year until you pass.</li>
        <li>You cannot test twice in the same testing window. If you do, the first result counts and the second is an invalid attempt.</li>
        <li>After passing: 2 more attempts to raise your score for residency selection, then 1 a year after another year.</li>
        <li>Results come 2 to 6 weeks after the window closes, with a feedback report comparing you to other candidates.</li>
      </ul>

      <h2>Sample SNLE-style practice questions</h2>
      <p>
        Four questions from the SNLE Prep bank, one per section. They are written for practice from open nursing sources, not taken from the exam. Try each one
        before you open the answer.
      </p>
      <SampleQuestions ids={['SNLE-B4-003', 'SNLE-B10-005', 'SNLE-B3-019', 'SNLE-B18-005']} />

      <h2>An 8-week SNLE study plan by blueprint weight</h2>
      <p>Time follows the blueprint: the bigger the section, the more weeks it gets. Adjust if your practice scores show a weak spot.</p>
      <table className="np-table">
        <thead>
          <tr>
            <th>Week</th>
            <th>Focus</th>
            <th>Practice</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>1</td><td>Fundamentals: assessment, infection control, safety, pharmacology basics</td><td>20 questions a day, review every wrong answer</td></tr>
          <tr><td>2 to 3</td><td>Adult medical and surgical nursing</td><td>30 a day, mixed with 5 Fundamentals</td></tr>
          <tr><td>4</td><td>Critical care, community and mental health nursing</td><td>30 a day plus your mistakes list</td></tr>
          <tr><td>5 to 6</td><td>Maternal-Child: maternity, newborn, paediatrics</td><td>30 a day, one timed block of 100 at the end of week 6</td></tr>
          <tr><td>7</td><td>Management and leadership, then your weakest section</td><td>One full 200-question mock with real timing</td></tr>
          <tr><td>8</td><td>Mistakes only, light review, sleep</td><td>Second full mock early in the week, then short sets</td></tr>
        </tbody>
      </table>

      <h2>Books SCFHS lists for each section</h2>
      <table className="np-table">
        <thead>
          <tr>
            <th>Section</th>
            <th>Examples from the SCFHS reference list</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Fundamentals</td><td>Timby&apos;s Fundamental Nursing Skills and Concepts; Kozier &amp; Erb&apos;s Fundamentals of Nursing; Bates&apos; Nursing Guide to Physical Examination; McCuistion&apos;s Pharmacology</td></tr>
          <tr><td>Adult Nursing</td><td>Brunner &amp; Suddarth&apos;s Medical-Surgical Nursing; Lewis&apos;s Medical-Surgical Nursing; Urden&apos;s Critical Care Nursing; Videbeck&apos;s Psychiatric Mental Health Nursing</td></tr>
          <tr><td>Maternal-Child</td><td>Murray and McKinney, Foundations of Maternal-Newborn and Women&apos;s Health Nursing; Ricci, Essentials of Maternity, Newborn, and Women&apos;s Health; Wong&apos;s Essentials of Pediatric Nursing</td></tr>
          <tr><td>Management</td><td>Marquis and Huston, Leadership Roles and Management Functions in Nursing; Polit and Beck, Essentials of Nursing Research; Sewell, Informatics and Nursing</td></tr>
        </tbody>
      </table>
      <p>SCFHS notes the list is a study aid and exam questions are not necessarily taken from these books.</p>

      <h2>How to prepare</h2>
      <ul>
        <li>Study by blueprint weight: Adult Nursing is 40%, so give it the most time.</li>
        <li>Practice scenario questions, not only recall: read the question stem for what the nurse should do first.</li>
        <li>Sit at least one full 200-question mock with the real timing to train your focus for 4 hours.</li>
        <li>Review every wrong answer and why the other options are wrong.</li>
      </ul>
    </NpGuide>
  );
}
