// SEO (Google Ads Keyword Planner via ElixRank, 2026-12-02/03, research/kp-1203/np-*.csv): "scfhs" 18,080/mo (SA 14,800, IN 2,400, PH 880),
// "scfhs license" 540, "saudi commission for health specialties" 18,470. Hub page: one path from DataFlow to the exam, linking the detail guides.
// Facts only from data/nurseprep/scfhs-fees.ts (SCFHS service guides + fee schedule), data/nurseprep/dataflow.ts (DataFlow's own PDFs) and the SNLE guideline.
import Link from 'next/link';
import type { Metadata } from 'next';
import { NpFigure, NpGuide, npGuideMetadata, type QA } from '@/components/nurseprep/Guide';
import { ELIGIBILITY, FEE_SOURCE, NURSE_FEES, REGISTRATION_GUIDE } from '@/data/nurseprep/scfhs-fees';
import { DF_CLASSIFICATION_REQS, DF_KIT } from '@/data/nurseprep/dataflow';

const path = '/scfhs-registration-for-nurses';
const title = 'SCFHS Registration for Nurses: The Full Path';
const description =
  'SCFHS registration for nurses in order: Mumaris Plus, classification, DataFlow, exam eligibility, the SNLE and fees, with official sources for every step.';

export const metadata: Metadata = npGuideMetadata({
  path,
  title,
  description,
  image: '/nurseprep/guides/scfhs-path-for-nurses.webp',
  keywords: ['scfhs', 'scfhs registration', 'scfhs license', 'saudi commission for health specialties nurses', 'scfhs classification nursing'],
});

const FAQ: QA[] = [
  { q: 'What is SCFHS?', a: 'The Saudi Commission for Health Specialties. It classifies and registers health practitioners, including nurses, and runs licensure exams such as the SNLE.' },
  { q: 'What is the order of steps for a nurse?', a: 'Register on Mumaris Plus and check your classification, verify your documents through DataFlow, apply for registration or exam eligibility, take the exam if your route needs one, then receive your registration. Your own application shows which route you get.' },
  { q: 'How much does SCFHS cost for a nurse?', a: 'The SCFHS fee schedule lists SAR 1,340 in total for a Nurse Specialist and SAR 760 for a Nursing Technician, exam eligibility is SAR 120, and DataFlow verification is SAR 500 for a new licence package.' },
  { q: 'How long does it take?', a: 'SCFHS lists 7 to 60 business days by route, and DataFlow says 15 to 25 working days for verification. The two run separately, so plan for both.' },
];

export default function Page() {
  return (
    <NpGuide
      path={path}
      crumb="SCFHS registration for nurses"
      h1="SCFHS registration for nurses: the full path, step by step"
      title={title}
      description={description}
      lede="One page that puts the steps in order and links the detail guide for each. Every number comes from SCFHS or DataFlow documents, and unknowns are marked as unknown."
      faq={FAQ}
      sources={[REGISTRATION_GUIDE, ELIGIBILITY, FEE_SOURCE, DF_KIT, DF_CLASSIFICATION_REQS].map((s) => ({ label: s.label, url: s.url }))}
    >
      <p className="np-answer">
        <strong>Quick answer</strong>{' '}The path is: Mumaris Plus and classification, DataFlow verification, registration or exam eligibility (SAR 120), the SNLE if your route needs it,
        then registration. For a Nurse Specialist the SCFHS fees total SAR 1,340.
      </p>

      <h2>The path in order</h2>
      <NpFigure
        name="scfhs-path-for-nurses"
        alt="Hand-drawn SCFHS path for nurses: Mumaris Plus and classification, DataFlow verification, registration or exam eligibility, the SNLE exam, registration card"
        title="The SCFHS registration path for nurses"
      />
      <ol>
        <li>
          <strong>Mumaris Plus and classification.</strong>{' '}Create your account and check which documents your title needs. See the{' '}
          <Link href="/mumaris-plus-guide-for-nurses" title="Mumaris Plus guide for nurses">Mumaris Plus guide</Link> and the SCFHS{' '}
          <a href={DF_CLASSIFICATION_REQS.url} target="_blank" rel="noopener noreferrer" title={DF_CLASSIFICATION_REQS.label}>classification requirements</a>.
        </li>
        <li>
          <strong>DataFlow verification.</strong>{' '}DataFlow checks your degree and licence with the issuers. Fees and steps are in the{' '}
          <Link href="/dataflow-scfhs-guide" title="DataFlow for SCFHS">DataFlow guide</Link>.
        </li>
        <li>
          <strong>Registration or exam eligibility.</strong>{' '}Apply for professional registration, and for exam eligibility (SAR {ELIGIBILITY.fee}, {ELIGIBILITY.days} business days) if your
          route includes an exam.
        </li>
        <li>
          <strong>The exam.</strong>{' '}For nurses this is the SNLE: 200 questions, pass mark 500. See the <Link href="/snle-exam" title="SNLE exam guide">SNLE exam guide</Link>,{' '}
          <Link href="/saudi-prometric-exam-for-nurses" title="Saudi Prometric exam for nurses">booking and test day</Link> and{' '}
          <Link href="/snle-practice-questions" title="SNLE practice questions">practice questions</Link>.
        </li>
        <li>
          <strong>Registration.</strong>{' '}SCFHS reviews the request and issues the professional registration card if approved.
        </li>
      </ol>

      <h2>What it costs</h2>
      <table className="np-table">
        <thead>
          <tr><th>Item</th><th>SAR</th></tr>
        </thead>
        <tbody>
          {NURSE_FEES.slice(0, 4).map((r) => (
            <tr key={r.en}><td>SCFHS classification and registration: {r.en}</td><td><strong>{r.total.toLocaleString('en-US')}</strong></td></tr>
          ))}
          <tr><td>SCFHS exam eligibility service</td><td><strong>{ELIGIBILITY.fee}</strong></td></tr>
          <tr><td>DataFlow, new licence package for nurses</td><td><strong>500</strong></td></tr>
        </tbody>
      </table>
      <p>The exam booking fee is shown on the booking site and is not listed by SCFHS in the documents we read. Check each amount on the linked official page before you pay.</p>

      <h2>How long it takes</h2>
      <ul>
        <li>SCFHS service times: 7 business days (direct decision), 30 (electronic written exam), 45 (practical assessment), 60 (national electronic exam).</li>
        <li>DataFlow: usually 15 to 25 working days from payment and complete documents.</li>
        <li>SNLE results: 2 to 6 weeks after the testing window closes.</li>
      </ul>

      <h2>SCFHS in plain terms (quick definitions)</h2>
      <dl>
        <dt><strong>SCFHS</strong></dt>
        <dd>The Saudi Commission for Health Specialties, the regulator that classifies and registers health practitioners and runs licensure exams.</dd>
        <dt><strong>Mumaris Plus</strong></dt>
        <dd>The SCFHS online portal at portal.scfhs.org.sa for classification, registration, exam eligibility, certificate recognition and request status.</dd>
        <dt><strong>Classification</strong></dt>
        <dd>The professional title SCFHS gives you from your qualification and experience. Fees depend on it: SAR 1,340 for a Nurse Specialist, SAR 1,420 for a Senior Nurse Specialist, SAR 760 for a Nursing Technician.</dd>
        <dt><strong>DataFlow (primary source verification)</strong></dt>
        <dd>A company that confirms your degree and licence directly with the issuers and shares the report with SCFHS.</dd>
        <dt><strong>SNLE</strong></dt>
        <dd>The Saudi Nursing Licensure Examination: 200 multiple-choice questions in two parts of 100, 120 minutes each, pass mark 500 on a 200 to 800 scale.</dd>
      </dl>

      <h2>Documents you will need</h2>
      <table className="np-table">
        <thead><tr><th>Where</th><th>What the official page lists</th></tr></thead>
        <tbody>
          <tr><td>SCFHS registration</td><td>An employment letter issued within the last 3 months (if employed), national ID or residence permit, and a medical report if you are over 65</td></tr>
          <tr><td>DataFlow</td><td>Passport copy, the documents to verify (degree, transcript, licence, experience and good standing certificates), and a name change certificate if names differ</td></tr>
          <tr><td>SNLE exam day</td><td>Your scheduling permit and valid identification whose name matches the permit exactly</td></tr>
        </tbody>
      </table>

      <h2>Attempts, results and refunds</h2>
      <ul>
        <li>You may take the SNLE up to four times a year, and not twice in the same testing window (the second counts as an invalid attempt).</li>
        <li>Results are announced 2 to 6 weeks after the window closes, with a statement of results and a feedback report.</li>
        <li>SCFHS refunds 50% of registration and classification fees if you cancel within one month of paying and before the assessment.</li>
        <li>DataFlow refunds must be requested within 48 hours of paying the verification fee.</li>
      </ul>

      <h2>Where to check your request</h2>
      <p>
        Use the free SCFHS status search with your practitioner file number for registration or classification requests, and the DataFlow account (or dataflowstatus.com
        for applications before 10 March 2026) for verification. SCFHS contact number: 920019393.
      </p>

      <h2>Common mistakes</h2>
      <ul>
        <li>Starting DataFlow before checking the classification, so the wrong documents are verified.</li>
        <li>Uploading documents later: DataFlow charges SAR 300 for each extra one and the report is delayed.</li>
        <li>Trusting dollar totals and &quot;discount booking&quot; ads. Only the riyal amounts on SCFHS and DataFlow pages count.</li>
      </ul>
    </NpGuide>
  );
}
