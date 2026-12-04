// SEO: "saudi prometric exam for nurses" (210 IN + 110 PH + 40 SA /mo, KD 0), "prometric test for nurses" 480 IN (KD 0),
// "prometric scfhs" 210 SA, "nursing exam in saudi arabia" 210 IN (KP + DFS 2026-12-02).
// SERP read 2026-12-02: prep apps, Udemy courses, allnurses threads, recruiters (Dynamic Health Staff), 1nurse. They disagree on question counts
// (70 vs 100 vs 200) because they mix old classification exams with the SNLE, and none give the official test-day rules. Gap: explain which exam
// you get (it is on your scheduling permit), the booking steps and the official test-day rules from the SCFHS guideline (Sept 2025) and the
// SCFHS classification-exams page (exam list incl. Nursing Technician, Midwifery Specialist; booking via Prometric).
// Fees (added 2026-12-02): data/nurseprep/scfhs-fees.ts (SCFHS fee schedule PDF + eligibility service guide node/1991).
import Link from 'next/link';
import type { Metadata } from 'next';
import { SampleQuestions } from '@/components/nurseprep/SampleQuestions';
import { GuideLink, NpFigure, NpGuide, npGuideMetadata, type QA } from '@/components/nurseprep/Guide';
import { ELIGIBILITY, FEE_SOURCE, NURSE_FEES } from '@/data/nurseprep/scfhs-fees';

const path = '/saudi-prometric-exam-for-nurses';
const title = 'Saudi Prometric Exam for Nurses: Booking and Test Day';
const description =
  'The Saudi Prometric exam for nurses: which SCFHS exam you take, how to book it, test-day rules, ID, late arrival, breaks, results and retakes.';

export const metadata: Metadata = npGuideMetadata({
  path,
  title,
  description,
  keywords: ['saudi prometric exam for nurses', 'prometric test for nurses', 'scfhs prometric', 'nursing exam in saudi arabia', 'prometric exam saudi arabia nursing'],
});

const FAQ: QA[] = [
  {
    q: 'Is the Saudi Prometric exam the same as the SNLE?',
    a: '"Saudi Prometric exam" is the common name for SCFHS exams taken at Prometric test centers. For BSN nurses that exam is the SNLE. SCFHS also runs classification exams for other roles, such as Nursing Technician. Your scheduling permit names the exam you are booked for.',
  },
  {
    q: 'How many questions are on the Saudi Prometric exam for nurses?',
    a: 'The SNLE has 200 multiple-choice questions in two parts of 100, with 120 minutes per part. Older posts that mention 70 or 100 questions describe other or older exams.',
  },
  {
    q: 'Can I take the Saudi Prometric exam outside Saudi Arabia?',
    a: 'Yes. SCFHS says candidates can test at any SCFHS-approved Prometric center in Saudi Arabia or abroad, as shown when you schedule.',
  },
  {
    q: 'How much does the Saudi Prometric exam cost for nurses?',
    a: 'SCFHS lists SAR 120 for licensure exam eligibility (which covers the SNLE). Classification and registration are separate: SAR 1,340 in total for a Nurse Specialist and SAR 760 for a Nursing Technician in the SCFHS fee schedule. The test booking fee is shown when you pay on the booking site.',
  },
  {
    q: 'What happens if I am late?',
    a: 'If you arrive more than 30 minutes after the time on your admission ticket, you cannot sit the test and it counts as an attempt, unless the supervising committee accepts a documented reason.',
  },
  {
    q: 'What ID do I need?',
    a: 'An unexpired passport, or a national or residence ID card for tests in Saudi Arabia, plus your scheduling permit on paper or on your phone. The name must match the permit exactly.',
  },
];

export default function Page() {
  return (
    <NpGuide
      path={path}
      crumb="Saudi Prometric exam for nurses"
      h1="Saudi Prometric exam for nurses: booking and test day"
      title={title}
      description={description}
      lede={
        <>
          Test-day rules below are from the <GuideLink>SCFHS SNLE Examination Content Guideline (September 2025)</GuideLink> and the{' '}
          <a href="https://scfhs.org.sa/en/classification-exams?tid=47" target="_blank" rel="noopener noreferrer" title="SCFHS classification exams">
            SCFHS classification exams page
          </a>
          .
        </>
      }
      faq={FAQ}
      sources={[
        { label: 'Open RN Nursing Fundamentals 2e and Nursing Pharmacology (WisTech Open, CC BY 4.0)', url: 'https://wtcs.pressbooks.pub/nursingfundamentals/' },
        { label: 'SCFHS: Saudi Nursing Licensure Examination (SNLE) Examination Content Guideline, September 2025 (PDF)', url: 'https://scfhs.org.sa/sites/default/files/2025-09/SNLE%20Applicant%20Guide%20.pdf' },
        { label: 'SCFHS: Classification exams (booking via Prometric)', url: 'https://scfhs.org.sa/en/classification-exams?tid=47' },
      ]}
    >
      <p className="np-answer">
        <strong>Quick answer</strong>{' '}Apply to SCFHS, wait for your scheduling permit, book a Prometric date (up to 3 months ahead), and arrive early with your permit
        and an ID that matches it exactly. Late by more than 30 minutes counts as an attempt.
      </p>

      <h2>Which exam is the &quot;Saudi Prometric exam&quot;?</h2>
      <p>
        Nurses say &quot;Saudi Prometric&quot; because the Saudi Commission for Health Specialties (SCFHS) runs its exams at Prometric test centers. For nurses with a
        BSN that exam is the <Link href="/snle-exam" title="SNLE">SNLE</Link>{' '}(200 questions, two 120-minute parts). SCFHS also lists classification exams for other roles, such as
        Nursing Technician and Midwifery Specialist, each with its own blueprint. You don&apos;t choose freely: your scheduling permit says which exam you are booked
        for.
      </p>

      <NpFigure name="saudi-prometric-booking-steps" alt="Hand-drawn 5 steps from SCFHS application to permit, Prometric booking, test day and result" title="Saudi Prometric exam booking steps" />

      <h2>How to book</h2>
      <ol>
        <li>Apply online to SCFHS.</li>
        <li>When SCFHS processes the application, you get an email with your scheduling permit and eligibility period.</li>
        <li>Book on the testing website named in the permit. Dates open up to three months ahead; book early in the year to get the date you want.</li>
        <li>Choose any SCFHS-approved Prometric center, in Saudi Arabia or abroad, from the list shown when you schedule.</li>
        <li>Your test date must fall inside your eligibility period.</li>
      </ol>

      <h2>How much it costs</h2>
      <ul>
        <li>
          <strong>Exam eligibility:</strong>{' '}SAR {ELIGIBILITY.fee}, 5 business days, through the SCFHS{' '}
          <a href={ELIGIBILITY.url} target="_blank" rel="noopener noreferrer" title={ELIGIBILITY.label}>
            licensure exam eligibility service
          </a>{' '}
          in Mumaris Plus.
        </li>
        <li>
          <strong>Classification and registration:</strong>{' '}Nurse Specialist SAR {NURSE_FEES[0].total.toLocaleString('en-US')} in total, Nursing Technician SAR {NURSE_FEES[3].total}, in
          the{' '}
          <a href={FEE_SOURCE.url} target="_blank" rel="noopener noreferrer" title={FEE_SOURCE.label}>
            SCFHS fee schedule
          </a>
          . Full table in the <Link href="/mumaris-plus-guide-for-nurses" title="Mumaris Plus guide for nurses">Mumaris Plus guide</Link>.
        </li>
        <li>
          <strong>Test booking:</strong>{' '}the amount is shown when you pay on the booking site named in your permit. SCFHS lists both Prometric and Pearson VUE as
          providers of its electronic written exams.
        </li>
        <li>Turned away for no permit or an invalid ID: you pay a fee to reschedule.</li>
      </ul>

      <h2>Test day checklist</h2>
      <ul>
        <li>Centers open at 7:30 a.m. Arriving more than 30 minutes after your ticket time means no test, and it counts as an attempt.</li>
        <li>Bring your scheduling permit (paper or on your phone).</li>
        <li>Bring an unexpired passport, or a national or residence ID card for tests in Saudi Arabia. Your name must match the permit exactly.</li>
        <li>No permit or no valid ID: you are turned away and pay a fee to reschedule.</li>
        <li>Expect a security check, ID and possibly photo and fingerprint scans, and signing the log. You repeat this after every break.</li>
        <li>You get laminated writing boards and markers. Write only on them, not on your hand or tissue.</li>
        <li>Items you take off, like a jacket or jewelry, go in your locker.</li>
      </ul>

      <NpFigure name="saudi-prometric-test-day-checklist" alt="Hand-drawn test day checklist: scheduling permit, unexpired ID, same name, be on time, back early from break" title="Saudi Prometric test day checklist" />

      <h2>During the exam</h2>
      <table className="np-table">
        <tbody>
          <tr><th>Blocks</th><td>2 blocks of 100 questions, 120 minutes each</td></tr>
          <tr><th>Break</th><td>30 minutes in total between the blocks</td></tr>
          <tr><th>Over the break time</th><td>The next block starts by itself and the extra time comes off your test time</td></tr>
          <tr><th>Leaving during a block</th><td>The block clock keeps running; leaving without permission is reported</td></tr>
          <tr><th>Back from break</th><td>Be there 10 to 15 minutes early: sign-in can take about 10 minutes</td></tr>
          <tr><th>Computer problem</th><td>Tell the staff at once; the test restarts where it stopped</td></tr>
        </tbody>
      </table>
      <p>Once you start, you cannot cancel or reschedule that exam. Sharing exam questions afterwards, including online, is against the rules.</p>

      <h2>If something goes wrong on the day</h2>
      <table className="np-table">
        <thead>
          <tr>
            <th>What happens</th>
            <th>What the SCFHS guideline says</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>You arrive more than 30 minutes late</td><td>You cannot sit the test and it counts as an attempt, unless the committee accepts a documented reason</td></tr>
          <tr><td>You forgot the permit or your ID is expired</td><td>You are not admitted and must pay a fee to reschedule within your eligibility period</td></tr>
          <tr><td>The computer freezes</td><td>Tell the staff straight away; the software restarts the test where it stopped</td></tr>
          <tr><td>You need the toilet during a block</td><td>The block clock keeps running; leaving without permission is reported</td></tr>
          <tr><td>Your break runs long</td><td>Block 2 starts by itself and the extra minutes come off your test time</td></tr>
          <tr><td>You want to cancel after starting</td><td>Not possible once the exam has begun</td></tr>
          <tr><td>You booked two dates in one testing window</td><td>Only the first result counts; the second is an invalid attempt</td></tr>
        </tbody>
      </table>

      <h2>Myths about the Saudi Prometric exam for nurses</h2>
      <ul>
        <li>
          <strong>&quot;It is 70 or 100 questions.&quot;</strong>{' '}The SNLE is 200 questions in two blocks. Old forum posts describe older or different exams.
        </li>
        <li>
          <strong>&quot;You get your score when you finish.&quot;</strong>{' '}No. Results come 2 to 6 weeks after the testing window closes.
        </li>
        <li>
          <strong>&quot;Recalled questions are the best way to study.&quot;</strong>{' '}SCFHS rules forbid sharing exam content, and recalled lists are often wrong.
          Study the blueprint topics instead.
        </li>
        <li>
          <strong>&quot;Every question counts.&quot;</strong>{' '}Up to 10% can be unscored pilot questions, but you cannot tell which, so answer all of them.
        </li>
        <li>
          <strong>&quot;You can only test in Saudi Arabia.&quot;</strong>{' '}SCFHS-approved Prometric centers abroad are listed when you schedule.
        </li>
      </ul>

      <h2>The week before your exam</h2>
      <ol>
        <li>Check the name on your permit matches your passport or ID letter for letter.</li>
        <li>Check your ID will not expire before the test date.</li>
        <li>Find the center on a map and plan to arrive early; centers open at 7:30 a.m.</li>
        <li>Do one last timed block of 100 questions, then stop new topics and review your mistakes.</li>
        <li>Plan your 30-minute break: water, a snack, and back 10 to 15 minutes early for sign-in.</li>
        <li>Sleep. A rested brain reads scenario questions better than a tired one.</li>
      </ol>

      <h2>Try two practice questions</h2>
      <p>From the SNLE Prep bank, written for practice from open nursing textbooks. Both are &quot;what should the nurse do&quot; questions, the type the SNLE uses for decision-making.</p>
      <SampleQuestions ids={['SNLE-B7-008', 'SNLE-B17M-004']} />

      <h2>Results and retakes</h2>
      <ul>
        <li>No result on the day. Results come 2 to 6 weeks after the testing window closes.</li>
        <li>Pass mark for the SNLE: 500 on a 200 to 800 scale.</li>
        <li>Up to 4 SNLE attempts a year until you pass. Only one test per testing window counts.</li>
      </ul>

      <h2>For nurses from India and the Philippines</h2>
      <ul>
        <li>You can sit the exam at an approved Prometric center in your home country if one is listed when you schedule.</li>
        <li>Ask your recruiter or employer which exam type SCFHS assigned you, and check it on your permit before you study.</li>
        <li>The exam is in English. Questions are clinical scenarios, so practice choosing what the nurse should do first.</li>
      </ul>
    </NpGuide>
  );
}
