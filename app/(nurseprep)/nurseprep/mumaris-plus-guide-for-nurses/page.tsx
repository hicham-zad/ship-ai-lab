// SEO: "mumaris plus" 110k SA / 8.1k IN / 2.4k PH (mostly login intent), "mumaris account" 320 SA + 390 PH + 90 IN,
// "mumaris plus registration" (KP 2026-12-02).
// SERP read 2026-12-02: consultancies (prometricmedical.com, gccmedlicense.com, saudicouncilassistance.com, nursehubgcc.com), ksaexpats.com,
// and the official SCFHS service guide node/1985. Third-party pages quote USD fees and timelines that do not match SCFHS's own pages.
// Gap: one page built only from official SCFHS service guides (node/1985, 1991, 2010, 2030, 2033) and the official fee schedule PDF, with
// the nurse fee rows, and an honest note on what SCFHS does not publish. Fees: data/nurseprep/scfhs-fees.ts. DataFlow (2026-12-03): data/nurseprep/dataflow.ts.
import Link from 'next/link';
import type { Metadata } from 'next';
import { NpFigure, NpGuide, npGuideMetadata, type QA } from '@/components/nurseprep/Guide';
import { ELIGIBILITY, FEE_SOURCE, NURSE_FEES, RECOGNITION_GUIDE, REFUND_GUIDE, REGISTRATION_GUIDE, STATUS_GUIDE } from '@/data/nurseprep/scfhs-fees';

const path = '/mumaris-plus-guide-for-nurses';
const title = 'Mumaris Plus for Nurses: Registration, Fees and SNLE';
const description =
  'Mumaris Plus for nurses from official SCFHS pages: registration steps, documents, nurse fees (SAR 1,340 for a nurse specialist) and SNLE eligibility.';

export const metadata: Metadata = npGuideMetadata({
  path,
  title,
  description,
  image: '/nurseprep/guides/mumaris-plus-steps.webp',
  keywords: ['mumaris plus', 'mumaris plus registration', 'mumaris account', 'mumaris plus for nurses', 'scfhs classification fees nursing'],
});

const ext = (href: string, label: string, text: React.ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer" title={label}>
    {text}
  </a>
);

const FAQ: QA[] = [
  {
    q: 'What is Mumaris Plus?',
    a: 'Mumaris Plus (Mumaris+) is the SCFHS online portal at portal.scfhs.org.sa. Health practitioners, including nurses, use it for professional classification and registration, licensure exam eligibility such as the SNLE, certificate recognition, and to follow their requests.',
  },
  {
    q: 'How much does SCFHS classification and registration cost for nurses?',
    a: 'In the SCFHS fee schedule, a Nurse Specialist pays SAR 1,340 in total (200 admin + 900 classification + 240 registration). A Senior Nurse Specialist pays SAR 1,420. A Nursing Technician or Health Assistant pays SAR 760. The amounts are the same whether the route is direct decision, assessment or exam.',
  },
  {
    q: 'How much is SNLE eligibility on Mumaris Plus?',
    a: 'The SCFHS "Professional Practice Licensure Exams Eligibility" service costs SAR 120 and takes 5 business days. It covers the SNLE and other licensure exams. The exam booking itself is separate.',
  },
  {
    q: 'How long does professional registration take?',
    a: 'SCFHS lists 7 business days for a direct decision, 45 for a practical assessment, 30 for the electronic written exam (Prometric or Pearson VUE) and 60 for the National Electronic Licensing Examination.',
  },
  {
    q: 'How do I check my Mumaris Plus application status?',
    a: 'Use the free SCFHS status search: enter your practitioner file number and click search. The result is instant.',
  },
];

export default function Page() {
  return (
    <NpGuide
      path={path}
      crumb="Mumaris Plus for nurses"
      h1="Mumaris Plus for nurses: registration, fees and the SNLE"
      title={title}
      description={description}
      lede={
        <>
          Everything here comes from official SCFHS service guides and the {ext(FEE_SOURCE.url, FEE_SOURCE.label, 'SCFHS fee schedule')}. Where SCFHS does not publish
          something, we say so instead of guessing.
        </>
      }
      faq={FAQ}
      sources={[REGISTRATION_GUIDE, ELIGIBILITY, FEE_SOURCE, STATUS_GUIDE, RECOGNITION_GUIDE, REFUND_GUIDE].map((s) => ({ label: s.label, url: s.url }))}
    >
      <p className="np-answer">
        <strong>Quick answer</strong>{' '}Mumaris Plus is SCFHS&apos;s portal for classification and registration. For a Nurse Specialist the official fees total SAR
        1,340, and SNLE eligibility is a separate SAR 120 service. Log in at portal.scfhs.org.sa, pick the service, upload documents, pay, and track the request.
      </p>

      <h2>What is Mumaris Plus?</h2>
      <p>
        Mumaris Plus (often written Mumaris+, in Arabic ممارس بلس) is the Saudi Commission for Health Specialties portal at{' '}
        {ext('https://portal.scfhs.org.sa/', 'Mumaris Plus portal', 'portal.scfhs.org.sa')}. Most searches for it are people trying to log in. If that is you, the
        link above is the official login. The rest of this page is for nurses who want to know what to do in it.
      </p>

      <h2>What nurses do in Mumaris Plus</h2>
      <table className="np-table">
        <thead>
          <tr>
            <th>Service</th>
            <th>What it is for</th>
            <th>Official fee and time</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{ext(REGISTRATION_GUIDE.url, REGISTRATION_GUIDE.label, 'Professional registration')}</td>
            <td>Registering as a practitioner, including review of qualifications and experience</td>
            <td>See the fee table below; 7 to 60 business days by route</td>
          </tr>
          <tr>
            <td>{ext(ELIGIBILITY.url, ELIGIBILITY.label, 'Licensure exam eligibility')}</td>
            <td>Getting eligibility for the SNLE (and other licensure exams)</td>
            <td>SAR {ELIGIBILITY.fee}, {ELIGIBILITY.days} business days</td>
          </tr>
          <tr>
            <td>{ext(RECOGNITION_GUIDE.url, RECOGNITION_GUIDE.label, 'Certificate recognition')}</td>
            <td>Recognition of a further professional certificate or a course of at least one academic year, for classified practitioners</td>
            <td>SAR {RECOGNITION_GUIDE.fee}, 10 business days</td>
          </tr>
          <tr>
            <td>{ext(STATUS_GUIDE.url, STATUS_GUIDE.label, 'Request status')}</td>
            <td>Checking a registration or classification request with your file number</td>
            <td>Free, instant</td>
          </tr>
        </tbody>
      </table>

      <NpFigure
        name="mumaris-plus-steps"
        alt="Hand-drawn Mumaris Plus registration steps: log in, choose the service, fill in data, upload documents, pay, submit, SCFHS review, registration card"
        title="Mumaris Plus registration steps"
      />

      <h2>Mumaris Plus registration: the official steps</h2>
      <p>From the SCFHS Professional Registration service guide:</p>
      <ol>
        <li>Log in to your account on Mumaris Plus.</li>
        <li>Choose the Professional Registration service.</li>
        <li>Complete the application data.</li>
        <li>Upload the documents for your professional category.</li>
        <li>Review that everything is accurate.</li>
        <li>Confirm the information and accept the terms.</li>
        <li>Pay the service fees.</li>
        <li>Submit the application.</li>
        <li>SCFHS reviews it and checks the requirements, then notifies you of the status.</li>
        <li>If approved, the professional registration card is issued.</li>
      </ol>

      <h2>Documents SCFHS lists for registration</h2>
      <ul>
        <li>An employment letter, if you are currently employed, issued within the 3 months before you apply and confirming clinical practice in your specialty.</li>
        <li>National ID (Saudi applicants) or residence permit (non-Saudi applicants).</li>
        <li>A medical report, for applicants over 65.</li>
      </ul>
      <p>
        For certificate recognition, SCFHS also asks for your qualification documents, academic record, internship certificate, and an authentication result from a
        verification company it recognizes. DataFlow Group describes itself as SCFHS&apos;s verification partner, and its guide says to review your classification in
        Mumaris Plus before you apply there. Fees and steps: <Link href="/dataflow-scfhs-guide" title="DataFlow for SCFHS">DataFlow for SCFHS guide</Link>.
      </p>

      <h2>SCFHS fees for nurses</h2>
      <NpFigure
        name="mumaris-plus-nurse-fees"
        alt="Hand-drawn table of SCFHS fees for nurses: Nurse Specialist SAR 1,340, Senior Nurse Specialist SAR 1,420, Nursing Technician SAR 760, SNLE eligibility SAR 120"
        title="SCFHS fees for nurses"
      />
      <table className="np-table">
        <thead>
          <tr>
            <th>Grade</th>
            <th>Admin</th>
            <th>Classification</th>
            <th>Registration</th>
            <th>Total (SAR)</th>
          </tr>
        </thead>
        <tbody>
          {NURSE_FEES.map((r) => (
            <tr key={r.en}>
              <td>{r.en}</td>
              <td>{r.admin}</td>
              <td>{r.classification}</td>
              <td>{r.registration}</td>
              <td>
                <strong>{r.total.toLocaleString('en-US')}</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Source: the {ext(FEE_SOURCE.url, FEE_SOURCE.label, 'SCFHS fee schedule')} linked from the registration service guide. The amounts are the same for all three
        routes (direct decision, assessment, exam). SNLE eligibility (SAR {ELIGIBILITY.fee}) is a separate service, and the exam booking with the test provider is
        paid separately again.
      </p>
      <p>
        Refunds: under the {ext(REFUND_GUIDE.url, REFUND_GUIDE.label, 'SCFHS refund service')}, 50% is refunded if you cancel within one month of paying and before
        the professional assessment.
      </p>

      <h2>How long registration takes</h2>
      <table className="np-table">
        <thead>
          <tr>
            <th>Route</th>
            <th>SCFHS service time</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Direct decision</td><td>7 business days</td></tr>
          <tr><td>Electronic written exam (Prometric, Pearson VUE)</td><td>30 business days</td></tr>
          <tr><td>Practical assessment</td><td>45 business days</td></tr>
          <tr><td>National Electronic Licensing Examination</td><td>60 business days</td></tr>
        </tbody>
      </table>
      <p>SCFHS does not say on that page which route each profession gets; your application shows it.</p>

      <h2>Where the SNLE fits</h2>
      <ol>
        <li>Apply for licensure exam eligibility in Mumaris Plus (SAR {ELIGIBILITY.fee}, 5 business days).</li>
        <li>SCFHS issues a scheduling permit with your eligibility period, by email.</li>
        <li>Book the exam on the website named in the permit.</li>
        <li>Results come 2 to 6 weeks after the testing window closes.</li>
      </ol>
      <p>
        Exam format and blueprint: <Link href="/snle-exam" title="SNLE exam guide">SNLE exam guide</Link>. Booking and test day:{' '}
        <Link href="/saudi-prometric-exam-for-nurses" title="Saudi Prometric exam for nurses">Saudi Prometric exam guide</Link>. Practice:{' '}
        <Link href="/snle-practice-questions" title="SNLE practice questions">20 free SNLE practice questions</Link>.
      </p>

      <h2>What SCFHS does not publish (be careful with numbers online)</h2>
      <ul>
        <li>
          Consultancy blogs quote totals like &quot;USD 650 to 1,200&quot; and exam fees in dollars. Those are not on SCFHS&apos;s own pages. The official nurse
          totals are in riyals in the table above.
        </li>
        <li>The SCFHS service pages we read do not include an account-creation guide or verification timelines. DataFlow&apos;s own timeline (15 to 25 working days) is in the DataFlow guide.</li>
        <li>Old posts describe other or older exams (70, 100 or 150 questions). The current SNLE is 200 questions.</li>
        <li>Fees and steps change. Check the linked SCFHS pages, or call SCFHS on 920019393, before you pay.</li>
      </ul>
    </NpGuide>
  );
}
