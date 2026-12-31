import type { Metadata } from 'next';
import { MpShell } from '../../Shell';
import { MP_EMAIL, MP_NAME, MP_PUBLISHER, MP_UPDATED, MP_UPDATED_ISO, mpUrl } from '@/data/menopause/config';

const title = `Terms of Service | ${MP_NAME}`;
const description = `Terms for using the ${MP_NAME} app: personal tracking tool, not medical advice, Pro purchases.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: mpUrl('/terms-of-service') },
  openGraph: { title, description, url: mpUrl('/terms-of-service'), siteName: MP_NAME, images: ['/menopause/og.png'] },
};

export default function MenopauseTerms() {
  return (
    <MpShell>
      <article className="mp-doc">
        <h1>Terms of service</h1>
        <p className="mp-meta">
          Effective <time dateTime={MP_UPDATED_ISO}>{MP_UPDATED}</time>.
        </p>

        <h2>Not medical advice</h2>
        <p>
          {MP_NAME} is a personal tracking tool. It does not diagnose, treat or give medical advice. Patterns shown are simple counts of what you logged, not causes.
          Talk to a doctor about your symptoms and treatment, and seek care promptly for urgent symptoms or for bleeding after your periods have stopped.
        </p>

        <h2>Your data</h2>
        <p>Your entries live on your phone. You are responsible for exporting anything you want to keep before changing or resetting a device.</p>

        <h2>Pro</h2>
        <p>
          Pro unlocks the doctor report PDF. It is sold as a yearly subscription, which renews automatically unless cancelled at least 24 hours before the period ends (manage it in Google Play › Subscriptions),
          or as a one-time lifetime purchase. Refunds follow Google Play’s refund policy.
        </p>

        <h2>Use of the app</h2>
        <p>The App is provided as is, without warranties. To the extent the law allows, {MP_PUBLISHER} is not liable for decisions made from information in the App.</p>

        <h2>Contact</h2>
        <p>
          <a href={`mailto:${MP_EMAIL}`} title={`Email ${MP_EMAIL}`}>{MP_EMAIL}</a>
        </p>
      </article>
    </MpShell>
  );
}
