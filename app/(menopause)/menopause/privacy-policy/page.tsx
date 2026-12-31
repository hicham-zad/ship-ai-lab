import type { Metadata } from 'next';
import { MpShell } from '../../Shell';
import { MP_EMAIL, MP_NAME, MP_PUBLISHER, MP_UPDATED, MP_UPDATED_ISO, mpUrl } from '@/data/menopause/config';

const title = `Privacy Policy | ${MP_NAME}`;
const description = `${MP_NAME} has no account, no ads and no analytics. Everything you log stays on your phone.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: mpUrl('/privacy-policy') },
  openGraph: { title, description, url: mpUrl('/privacy-policy'), siteName: MP_NAME, images: ['/menopause/og.png'] },
};

export default function MenopausePrivacy() {
  return (
    <MpShell>
      <article className="mp-doc">
        <h1>Privacy policy</h1>
        <p className="mp-meta">
          For the {MP_NAME} app and menopause.shipailab.com. Effective <time dateTime={MP_UPDATED_ISO}>{MP_UPDATED}</time>.
        </p>

        <h2>Who we are</h2>
        <p>
          {MP_NAME} (the “App”) is made by {MP_PUBLISHER} (“we”, “us”). Contact: <a href={`mailto:${MP_EMAIL}`} title={`Email ${MP_EMAIL}`}>{MP_EMAIL}</a>.
        </p>

        <h2>What stays on your phone</h2>
        <p>
          Everything you log (hot flashes, symptoms, sleep, notes, periods or bleeding, medication and supplements, reminder times, and your menopause stage) is stored in a database on your device only.
          There is no account and no server. We cannot see it, and we cannot recover it for you. Deleting the app, or Settings › Delete all data, removes it.
        </p>

        <h2>What we collect</h2>
        <p>
          We do not collect your health entries, your name, your email, your location or your contacts. The App uses no advertising, no analytics and no crash-reporting service.
          It does not use the camera, microphone, contacts or location.
        </p>

        <h2>Purchases</h2>
        <p>
          Pro is sold through Google Play. We use RevenueCat to check and restore purchases. RevenueCat receives an anonymous app user ID and the purchase information needed to unlock Pro,
          never your health entries. See <a href="https://www.revenuecat.com/privacy" rel="noopener" title="RevenueCat privacy policy">RevenueCat’s privacy policy</a> and Google’s for how they handle it.
        </p>

        <h2>Reports and exports</h2>
        <p>
          The doctor report PDF and the CSV export are created on your phone. They leave the App only when you choose to share or save them, using Android’s share sheet. What happens
          after that depends on the app you share to.
        </p>

        <h2>Reminders</h2>
        <p>Medication reminders are local notifications scheduled on your phone. They need the notification permission, which you can refuse. The App works without it.</p>

        <h2>Children</h2>
        <p>The App is for adults. It is not directed at children under 13 and we do not knowingly collect their data.</p>

        <h2>Your choices</h2>
        <p>
          Export your data as CSV or delete it all from Settings at any time. For questions about purchase records, email <a href={`mailto:${MP_EMAIL}`} title={`Email ${MP_EMAIL}`}>{MP_EMAIL}</a>.
        </p>

        <h2>Changes</h2>
        <p>If this policy changes, we will update the date above and, for material changes, tell you in the App.</p>
      </article>
    </MpShell>
  );
}
