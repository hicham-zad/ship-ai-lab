import type { Metadata } from 'next';
import { NP_EMAIL, NP_NAME, NP_PUBLISHER, NP_UPDATED, npUrl } from '@/data/nurseprep/config';

const title = 'Disclaimer | SNLE Prep';
const description = 'SNLE Prep is an unofficial study app, not affiliated with SCFHS or Prometric. Its questions are practice items, not real exam questions.';
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: npUrl('/disclaimer') } };

export default function Page() {
  return (
    <main className="np-doc">
      <h1>Disclaimer</h1>
      <p className="np-muted">About {NP_NAME} and what it is not. Updated {NP_UPDATED}.</p>
      <h2>Unofficial and independent</h2>
      <p>{NP_NAME} is made by {NP_PUBLISHER}. It is not affiliated with, endorsed by or sponsored by the Saudi Commission for Health Specialties (SCFHS), Prometric or any licensing authority. “SNLE” and other exam names belong to their owners and are used only to describe what the App helps you study for.</p>
      <h2>Practice questions only</h2>
      <p>The questions are written for practice. They are not real exam questions and are not recalled from any exam. Real exam content is confidential, and we ask you not to send it to us.</p>
      <h2>Check the official source</h2>
      <p>Exam format, content outline, fees, rules and pass marks are set by the exam authority and can change. Always check the official SCFHS website for current requirements. The format described in the App follows the published SCFHS guideline at the time of writing.</p>
      <h2>Study use only</h2>
      <p>Nothing in the App is medical advice or a guide to patient care. Do not use it for clinical decisions.</p>
      <h2>No promise of results</h2>
      <p>Scores in the App do not predict whether you will pass the real exam.</p>
      <h2>Found a mistake?</h2>
      <p>Tell us at <a href={`mailto:${NP_EMAIL}`} title={`Email ${NP_EMAIL}`}>{NP_EMAIL}</a> and we will correct it in an update.</p>
    </main>
  );
}
