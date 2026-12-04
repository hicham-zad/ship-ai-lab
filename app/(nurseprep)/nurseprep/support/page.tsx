import Link from 'next/link';
import type { Metadata } from 'next';
import { NP_EMAIL, NP_NAME, NP_PUBLISHER, NP_UPDATED, npUrl } from '@/data/nurseprep/config';

const title = 'Support | SNLE Prep';
const description = 'Help for SNLE Prep: report a wrong question, find out where your progress is stored, and contact us by email.';
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: npUrl('/support') } };

export default function Page() {
  return (
    <main className="np-doc">
      <h1>Support</h1>
      <p className="np-muted">Help for {NP_NAME}.</p>
      <h2>Contact</h2>
      <p>Email <a href={`mailto:${NP_EMAIL}`} title={`Email ${NP_EMAIL}`}>{NP_EMAIL}</a>. Please tell us your phone model and Android version if something is not working.</p>
      <h2>Report a wrong or unclear question</h2>
      <p>Send the question (or its first words), the section, and what is wrong. We correct questions in app updates.</p>
      <h2>Where is my progress?</h2>
      <p>Only on your phone. If you uninstall the app or clear its data, it is deleted and we cannot restore it.</p>
      <h2>Does it need internet?</h2>
      <p>No. The app works fully offline.</p>
      <h2>Switch language or text size</h2>
      <p>Open Settings (the sliders icon on the home screen). You can change the language between English and Arabic, make the text larger, and turn on dark mode.</p>
      <h2>Is this the official exam?</h2>
      <p>No. {NP_NAME} is an independent study app, not affiliated with SCFHS or Prometric. See the <Link href="/disclaimer" title="disclaimer">disclaimer</Link>.</p>
    </main>
  );
}
