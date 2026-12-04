import type { Metadata } from 'next';
import { NP_EMAIL, NP_NAME, NP_PUBLISHER, NP_UPDATED, npUrl } from '@/data/nurseprep/config';

const title = 'Terms of Service | SNLE Prep';
const description = 'The terms for using the SNLE Prep app: personal study use, no guarantee of exam results, and how questions and content may be used.';
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: npUrl('/terms-of-service') } };

export default function Page() {
  return (
    <main className="np-doc">
      <h1>Terms of service</h1>
      <p className="np-muted">For the {NP_NAME} app. Effective {NP_UPDATED}.</p>
      <h2>1. Using the App</h2>
      <p>By installing or using {NP_NAME} (the “App”), you agree to these terms. If you do not agree, do not use the App. The App is provided by {NP_PUBLISHER} (“we”).</p>
      <h2>2. What the App is</h2>
      <p>The App is an independent study aid with practice questions and mock exams for nurses preparing for licensing exams. It is not an official product of, and is not affiliated with, endorsed by or sponsored by the Saudi Commission for Health Specialties (SCFHS) or Prometric. Names of exams and organisations are used only to say what the App helps you study for.</p>
      <h2>3. No guarantee of results</h2>
      <p>We do not promise that using the App will help you pass any exam. Mock exam scores show how you did on a set of practice questions. They do not predict your result on the real exam.</p>
      <h2>4. Practice questions, not real exam items</h2>
      <p>The questions in the App are practice questions written for study. They are not copied from real exams. Do not send us real exam questions or other confidential exam material.</p>
      <h2>5. Not for clinical use</h2>
      <p>Content in the App is for exam study only. Do not use it to make clinical decisions or to care for patients. Always follow your institution’s protocols and current official guidelines.</p>
      <h2>6. Accuracy</h2>
      <p>We work to keep the content accurate, but questions and explanations may contain mistakes or become out of date. If you find one, please tell us at <a href={`mailto:${NP_EMAIL}`} title={`Email ${NP_EMAIL}`}>{NP_EMAIL}</a>.</p>
      <h2>7. Your licence and our rights</h2>
      <p>We give you a personal, non-exclusive, non-transferable licence to use the App on your own devices for your own study. The App, its questions, design and artwork belong to us or our licensors. You may not copy, sell, republish or scrape the questions, or reverse engineer the App, except where the law allows it.</p>
      <h2>8. Availability and changes</h2>
      <p>The App is provided “as is” and “as available”. We may change or remove features or content, including in free versions, and may add paid features in the future. Any paid feature will be shown clearly in the App and the store before you buy it.</p>
      <h2>9. Liability</h2>
      <p>To the fullest extent the law allows, we are not liable for indirect or consequential loss, or for loss arising from exam results, missed exams or reliance on the App’s content. Nothing in these terms limits liability that cannot be limited by law.</p>
      <h2>10. Changes and contact</h2>
      <p>We may update these terms and will change the date above when we do. Continued use after a change means you accept it. Questions: <a href={`mailto:${NP_EMAIL}`} title={`Email ${NP_EMAIL}`}>{NP_EMAIL}</a>.</p>
    </main>
  );
}
