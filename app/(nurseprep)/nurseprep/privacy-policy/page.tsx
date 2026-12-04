import type { Metadata } from 'next';
import { NP_EMAIL, NP_NAME, NP_PUBLISHER, NP_UPDATED, npUrl } from '@/data/nurseprep/config';

const title = 'Privacy Policy | SNLE Prep';
const description = 'SNLE Prep collects no personal data, has no account, no ads and no internet access. Your progress stays on your phone. Read the full privacy policy.';
export const metadata: Metadata = { title: { absolute: title }, description, alternates: { canonical: npUrl('/privacy-policy') } };

export default function Page() {
  return (
    <main className="np-doc">
      <h1>Privacy policy</h1>
      <p className="np-muted">For the {NP_NAME} app on Android and this website. Effective {NP_UPDATED}.</p>
      <div className="np-summary">
        <h2>The short version</h2>
        <ul>
          <li>We collect no personal data. The app has no account and no server of ours.</li>
          <li>The app has no internet access and works fully offline.</li>
          <li>No analytics, no advertising, no tracking, no data sharing.</li>
        </ul>
      </div>
      <h2>Who we are</h2>
      <p>{NP_NAME} (the “App”) is made by {NP_PUBLISHER} (“we”). Contact: <a href={`mailto:${NP_EMAIL}`} title={`Email ${NP_EMAIL}`}>{NP_EMAIL}</a>.</p>
      <h2>Data stored on your phone</h2>
      <p>The App keeps the following only on your device, so it can work: your answers and results, your mock exam progress, saved questions, and your settings (language, text size, dark mode, sounds, exam date). We never receive this data and cannot see, recover or delete it for you.</p>
      <h2>Permissions</h2>
      <p>The App asks for no permission that you need to approve. It does not request internet access, location, contacts, photos, camera or microphone. It uses vibration only for touch feedback.</p>
      <h2>What we do not collect</h2>
      <p>We do not collect your name, email, phone number, device identifiers, advertising ID, location or usage data. The App contains no third-party analytics, advertising or crash-reporting code.</p>
      <h2>Deleting your data</h2>
      <p>Uninstall the App, or clear its storage in Android Settings → Apps → {NP_NAME} → Storage. This removes everything the App has stored.</p>
      <h2>Children</h2>
      <p>The App is for adults preparing for a professional exam. It is not directed at children, and we collect no data from anyone.</p>
      <h2>This website</h2>
      <p>This website uses no cookies and no analytics. If you email us, we use your message only to reply to you.</p>
      <h2>Your rights</h2>
      <p>Because we hold no personal data about you, there is nothing for us to access, correct or erase. If you believe we hold data about you, write to us and we will respond.</p>
      <h2>Changes and contact</h2>
      <p>If this policy changes, we will update this page and its date. Questions: <a href={`mailto:${NP_EMAIL}`} title={`Email ${NP_EMAIL}`}>{NP_EMAIL}</a>.</p>
    </main>
  );
}
