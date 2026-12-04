// SEO (Google Ads Keyword Planner via ElixRank, 2026-12-02, research/kp-1203/np-*.csv): "dataflow scfhs" 340/mo (SA 260, IN 70, PH 10).
// Arabic twin /ar/dataflow-scfhs targets "داتا فلو" 2,400/mo SA.
// SERP read 2026-12-02: DataFlow's own pages, consultancy blogs (step order unsourced), an Omani MOH PDF, a 2017 DataFlow Arabic FAQ that links a
// dead site (dfscfhs.com). Gap: one page with DataFlow's CURRENT SCFHS fees, steps, timing, refund and appeal rules, from DataFlow's own documents.
// Facts: data/nurseprep/dataflow.ts (DataFlow SCFHS page, FAQ PDF uploaded 2026-12, reference kit PDF). Nothing else.
import Link from 'next/link';
import type { Metadata } from 'next';
import { NpFigure, NpGuide, npGuideMetadata, type QA } from '@/components/nurseprep/Guide';
import { DF_CLASSIFICATION_REQS, DF_FAQ, DF_KIT, DF_NURSE_FEES, DF_PAGE, DF_STATUS } from '@/data/nurseprep/dataflow';

const path = '/dataflow-scfhs-guide';
const title = 'DataFlow for SCFHS: Steps, Fees and Time for Nurses';
const description =
  'DataFlow verification for SCFHS from DataFlow\'s own documents: 9 steps, nurse fees (SAR 500 new licence), 15 to 25 working days, refunds and appeals.';

export const metadata: Metadata = npGuideMetadata({
  path,
  title,
  description,
  image: '/nurseprep/guides/dataflow-scfhs-steps.webp',
  keywords: ['dataflow scfhs', 'dataflow saudi arabia nurses', 'dataflow verification scfhs fees', 'scfhs primary source verification', 'dataflow status check'],
});

const ext = (href: string, label: string, text: React.ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer" title={label}>
    {text}
  </a>
);

const FAQ: QA[] = [
  {
    q: 'What is DataFlow for SCFHS?',
    a: 'DataFlow Group is the Saudi Commission for Health Specialties\' primary source verification partner. It contacts the university, hospital or regulator that issued each of your documents to confirm it is real, then shares the report with SCFHS.',
  },
  {
    q: 'How much does DataFlow cost for nurses?',
    a: 'In DataFlow\'s SCFHS reference kit, a new licence package for nurses and other non-physicians is SAR 500 (one qualification, one health licence). A fresh graduate package is SAR 600, renewal SAR 350, and each additional document SAR 300. Some issuing authorities charge their own fee on top.',
  },
  {
    q: 'How long does DataFlow take for SCFHS?',
    a: 'DataFlow\'s FAQ says usually 15 to 25 working days from payment and a complete set of documents. Its reference kit gives an average of 25 working days, or about 14 with the optional SAR 500 express service. Late replies from issuing authorities can make it longer.',
  },
  {
    q: 'Do I need attested or translated documents for DataFlow?',
    a: 'No. DataFlow says it does not need attestation, apostille, translations or physical copies, only clear and complete scans. Your employer or SCFHS may still ask for originals or attestation separately.',
  },
  {
    q: 'How do I check my DataFlow status?',
    a: 'For applications made before 10 March 2026, enter your DataFlow case number and passport number at dataflowstatus.com. For applications made on or after that date, log in to your DataFlow account.',
  },
];

export default function Page() {
  return (
    <NpGuide
      path={path}
      crumb="DataFlow for SCFHS"
      h1="DataFlow for SCFHS: steps, fees and time for nurses"
      title={title}
      description={description}
      lede={
        <>
          Every number on this page comes from DataFlow&apos;s own SCFHS documents: its {ext(DF_PAGE.url, DF_PAGE.label, 'SCFHS page')}, its{' '}
          {ext(DF_FAQ.url, DF_FAQ.label, 'FAQ for SCFHS applications')} and its {ext(DF_KIT.url, DF_KIT.label, 'SCFHS reference kit')}. Old blog posts with other
          prices are not used.
        </>
      }
      faq={FAQ}
      sources={[DF_PAGE, DF_FAQ, DF_KIT, DF_CLASSIFICATION_REQS]}
    >
      <p className="np-answer">
        <strong>Quick answer</strong>{' '}DataFlow checks your degree and licence with the places that issued them, for SCFHS. For a nurse with a previous licence the package is
        SAR 500. Apply online, upload clear scans, sign the authorization, pay, and expect about 15 to 25 working days.
      </p>

      <h2>What DataFlow does for SCFHS</h2>
      <p>
        DataFlow calls this <strong>Primary Source Verification (PSV)</strong>. Instead of trusting your copy of a certificate, it asks the issuing university, hospital
        or licensing body directly whether the document is genuine, and checks that the issuer is accredited. DataFlow describes itself as SCFHS&apos;s verification
        partner, and says the finished report is shared with SCFHS and a copy is available for you to download.
      </p>
      <p>
        DataFlow&apos;s reference kit says to review your classification by registering on Mumaris Plus <em>before</em>{' '}you start, and to submit documents that
        match that classification. See the <Link href="/mumaris-plus-guide-for-nurses" title="Mumaris Plus guide for nurses">Mumaris Plus guide</Link> for that
        part.
      </p>

      <h2>DataFlow steps for SCFHS (from DataFlow&apos;s guide)</h2>
      <NpFigure
        name="dataflow-scfhs-steps"
        alt="Hand-drawn DataFlow steps for SCFHS: register with email and mobile, OTP, log in, choose Saudi Arabia and SCFHS, upload documents, sign the letter of authorization, review, pay, verification starts"
        title="DataFlow application steps for SCFHS"
      />
      <ol>
        <li>Register with a valid email address and mobile number.</li>
        <li>Enter the one-time code (OTP) sent to your email and phone.</li>
        <li>Log in.</li>
        <li>Choose the territory Saudi Arabia, then SCFHS.</li>
        <li>Fill in your details and upload documents: passport, education certificate, health licence, experience certificate and so on.</li>
        <li>Sign the Letter of Authorization (LOA) digitally.</li>
        <li>Review everything. Use Edit to fix mistakes now; you cannot add documents for free later.</li>
        <li>On the Payment page, check the total and click Submit Application.</li>
        <li>After payment you get a receipt, and verification starts. A confirmation email from notifications@dataflowgroup.com gives your DataFlow case number.</li>
      </ol>

      <h2>Documents DataFlow asks for</h2>
      <ul>
        <li>Passport copy (needed for every package).</li>
        <li>The documents to verify: degree or diploma, transcript, professional qualifications, employment certificate, health licence(s), good standing certificate.</li>
        <li>A name change certificate, if a name on any document differs from your passport.</li>
        <li>No health licence from your last country of work? The kit says to fill in an endorsement letter explaining that and submit your experience certificate.</li>
      </ul>
      <p>
        Scans must be complete, clear and uncut. DataFlow does not ask for attestation, apostille, translations or physical copies. Everything must go in at
        submission: documents added later cost extra and delay the report.
      </p>

      <h2>DataFlow fees for SCFHS (nurses)</h2>
      <NpFigure
        name="dataflow-scfhs-fees"
        alt="Hand-drawn DataFlow SCFHS fees for nurses: new licence SAR 500, fresh graduate SAR 600, renewal SAR 350, each extra document SAR 300, express SAR 500"
        title="DataFlow SCFHS fees for nurses"
      />
      <table className="np-table">
        <thead>
          <tr>
            <th>Package or service</th>
            <th>What it covers</th>
            <th>SAR</th>
          </tr>
        </thead>
        <tbody>
          {DF_NURSE_FEES.map((f) => (
            <tr key={f.en}>
              <td>{f.en}</td>
              <td>{f.noteEn}</td>
              <td>
                <strong>{f.sar}</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Source: {ext(DF_KIT.url, DF_KIT.label, 'DataFlow Customer Reference Kit for SCFHS')}. Some issuing authorities charge their own fee to release a
        verification; the portal shows it when you pick the authority. DataFlow fees are separate from the{' '}
        <Link href="/mumaris-plus-guide-for-nurses" title="Mumaris Plus guide for nurses">SCFHS classification and registration fees</Link>.
      </p>

      <h2>How long DataFlow takes</h2>
      <table className="np-table">
        <thead>
          <tr>
            <th>Option</th>
            <th>Time DataFlow gives</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Standard</td><td>Usually 15 to 25 working days (FAQ); average 25 (reference kit)</td></tr>
          <tr><td>Express (SAR 500 extra)</td><td>Average about 14 working days</td></tr>
          <tr><td>Report transfer (no new documents)</td><td>New SCFHS report within 5 days</td></tr>
        </tbody>
      </table>
      <p>The clock starts after payment and a complete set of documents. Missing documents or a slow university or hospital reply are the usual delays.</p>

      <h2>Status, report, refund and appeal</h2>
      <ul>
        <li>
          <strong>Status and report:</strong>{' '}applied before 10 March 2026, use {ext(DF_STATUS, 'DataFlow status check', 'dataflowstatus.com')} with your case
          number and passport number. Applied on or after that date, log in to your DataFlow account.
        </li>
        <li>
          <strong>Refund:</strong>{' '}request it within 48 hours of paying the verification fee.
        </li>
        <li>
          <strong>Discrepancy or Unable to Verify:</strong>{' '}you can ask for one free re-verification (an &quot;Appeal&quot;) within 180 days of the report.
          There is a charge if the problem was missing documents or details from you.
        </li>
        <li>
          <strong>Already verified for another Gulf regulator?</strong>{' '}Use Report Transfer (SAR 200) instead of paying for a new verification.
        </li>
        <li>
          <strong>Support:</strong>{' '}scfhssupport@dataflowgroup.com, +966 114 869 142. DataFlow&apos;s SCFHS page says its Riyadh office is temporarily
          closed and support continues online.
        </li>
      </ul>

      <h2>Before you pay: three checks</h2>
      <ol>
        <li>
          Check what your title needs on the {ext(DF_CLASSIFICATION_REQS.url, DF_CLASSIFICATION_REQS.label, 'SCFHS classification requirements')}. DataFlow&apos;s
          FAQ notes every title requires professional experience.
        </li>
        <li>Make sure the name on every document matches your passport, or add a name change certificate.</li>
        <li>Upload everything at once. Extra documents later cost SAR 300 each and delay the report.</li>
      </ol>
      <p>
        After DataFlow and classification comes the exam: see the <Link href="/snle-exam" title="SNLE exam guide">SNLE exam guide</Link> and{' '}
        <Link href="/snle-practice-questions" title="SNLE practice questions">20 free practice questions</Link>.
      </p>
    </NpGuide>
  );
}
