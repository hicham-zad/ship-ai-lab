import type { Metadata } from 'next';
import { MpShell } from '../../Shell';
import { MP_EMAIL, MP_FAQ, MP_NAME, mpUrl } from '@/data/menopause/config';

const title = `Support | ${MP_NAME}`;
const description = `Help with the ${MP_NAME} app: logging, reminders, the doctor report, restoring Pro, and how to contact us.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: mpUrl('/support') },
  openGraph: { title, description, url: mpUrl('/support'), siteName: MP_NAME, images: ['/menopause/og.png'] },
};

export default function MenopauseSupport() {
  return (
    <MpShell>
      <article className="mp-doc">
        <h1>Support</h1>
        <p>
          Email <a href={`mailto:${MP_EMAIL}`} title={`Email ${MP_EMAIL}`}>{MP_EMAIL}</a> with your phone model and what happened. We usually reply within 2 working days.
        </p>
        <h2>Common questions</h2>
        {MP_FAQ.map((f) => (
          <section key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </section>
        ))}
        <h3>I bought Pro and it is locked</h3>
        <p>Open the Report tab, tap the doctor report, then Restore purchases on the upgrade screen. Use the same Google account you bought with.</p>
        <h3>My reminders do not appear</h3>
        <p>Allow notifications for the app in Android settings, and turn off battery restrictions for it. Reminders are set per medication in the Meds tab.</p>
        <h3>I changed phone</h3>
        <p>Data is stored on the phone only. Export a CSV from Settings before you switch. A Google backup may restore app data on a new phone, but this is not guaranteed.</p>
        <p className="mp-disc">This app does not give medical advice. For urgent symptoms, contact a doctor or emergency services.</p>
      </article>
    </MpShell>
  );
}
