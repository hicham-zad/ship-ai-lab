import type { Metadata } from 'next';
import { DocShell } from '@/components/affirmella/Shell';
import { AFF_EMAIL, AFF_NAME, AFF_PUBLISHER, AFF_UPDATED, AFF_UPDATED_ISO, affUrl } from '@/data/affirmella/config';

// Facts checked against manifest-app on 2026-12-17: PostHog usage events (lib/analytics.ts), no ads/crash SDK, no account.
// Network use = store billing + RevenueCat (anonymous app user ID), app updates, PostHog (random per-install ID).
// Android permissions: notifications, microphone (expo-audio), photos (expo-image-picker), save to gallery
// (expo-media-library), media playback foreground service. AD_ID, location and exact alarms are blocked in app.json.
// Keep the Play Console Data safety form in line with this page.

const url = affUrl('/privacy-policy');
const title = `Privacy Policy | ${AFF_NAME}`;
const description = `How ${AFF_NAME} handles your data: no account, no ads, anonymous usage statistics only. Affirmations, recordings, journal and vision boards stay on your phone.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: AFF_NAME, locale: 'en_US', type: 'website', images: ['/affirmella/og.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/affirmella/og.png'] },
};

const toc = [
  { id: 'who', label: 'Who we are' },
  { id: 'short', label: 'The short version' },
  { id: 'on-device', label: 'Data on your phone' },
  { id: 'permissions', label: 'Permissions' },
  { id: 'purchases', label: 'Purchases' },
  { id: 'usage', label: 'Usage statistics' },
  { id: 'backup', label: 'Backups and sharing' },
  { id: 'not-collected', label: 'What we never collect' },
  { id: 'delete', label: 'Deleting your data' },
  { id: 'children', label: 'Children' },
  { id: 'website', label: 'This website' },
  { id: 'rights', label: 'Your rights' },
  { id: 'changes', label: 'Changes and contact' },
];

export default function AffirmellaPrivacy() {
  return (
    <DocShell
      path="/privacy-policy"
      crumb="Privacy policy"
      title="Privacy policy"
      lede={`For the ${AFF_NAME} app on Android and iPhone, and the website affirmella.shipailab.com.`}
      updated={{ label: 'Effective', iso: AFF_UPDATED_ISO, text: AFF_UPDATED }}
      toc={toc}
    >
      <section id="who">
        <h2>Who we are</h2>
        <p>
          {AFF_NAME} (the “App”) is made by {AFF_PUBLISHER} (“we”, “us”). We are responsible for the App and this website. Contact:{' '}
          <a href={`mailto:${AFF_EMAIL}`} title={`Email ${AFF_EMAIL}`}>{AFF_EMAIL}</a>.
        </p>
      </section>

      <section id="short" className="aff-summary">
        <h2>The short version</h2>
        <ul>
          <li>The App has no accounts and no server of ours. What you create stays on your phone.</li>
          <li>The App collects anonymous usage statistics to help us improve it. It has no advertising, no tracking across other apps or websites, and no AI services.</li>
          <li>The App works offline. It goes online to buy or restore Pro (through Google Play or the App Store and our payment provider RevenueCat), to fetch app updates and to send usage statistics.</li>
          <li>We do not sell or share your personal data.</li>
        </ul>
      </section>

      <section id="on-device">
        <h2>Data stored on your phone</h2>
        <p>The App stores the following only on your device:</p>
        <ul>
          <li>your affirmations, favorites and decks, including cards you write or edit,</li>
          <li>voice recordings you make of your affirmations,</li>
          <li>your scripting journal, gratitude lines and method lines (for example your 369 line),</li>
          <li>your vision board, including the photos you add to it,</li>
          <li>your progress: counters, streaks and program days,</li>
          <li>your choices from setup (areas and feelings) and settings such as reminder times and sounds.</li>
        </ul>
        <p>We never receive this data. We cannot see it, recover it or delete it for you.</p>
      </section>

      <section id="permissions">
        <h2>Permissions</h2>
        <table>
          <thead>
            <tr>
              <th>Permission</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Notifications</td>
              <td>Reminders you turn on, such as the 3 daily 369 reminders and your daily affirmation. They are scheduled on the phone.</td>
            </tr>
            <tr>
              <td>Microphone</td>
              <td>Only when you tap record on an affirmation. The recording is saved in the App on your phone.</td>
            </tr>
            <tr>
              <td>Photos</td>
              <td>Only the photos you pick for your vision board. The App copies them into its own storage on your phone.</td>
            </tr>
            <tr>
              <td>Save to photos</td>
              <td>Only when you tap save on your vision board.</td>
            </tr>
            <tr>
              <td>Background audio</td>
              <td>Keeps your affirmation playlist playing when the screen is off.</td>
            </tr>
          </tbody>
        </table>
        <p>The App does not use location, contacts, the camera or the advertising ID. You can turn any permission off in your phone settings; only the feature that needs it stops working.</p>
      </section>

      <section id="purchases">
        <h2>Purchases</h2>
        <p>
          Pro is sold through Google Play (and the App Store on iPhone). The store handles payment; we never see your card details, name or email. To check and restore
          Pro, the App uses RevenueCat, Inc., our payment provider. RevenueCat receives an anonymous ID created by the App, your purchase receipts and history, and
          basic technical data (device model, OS version, app version, country and IP address). It uses this data only to give us this service.
        </p>
        <ul>
          <li>
            <a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer" title="RevenueCat privacy policy">RevenueCat privacy policy</a>
          </li>
          <li>
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" title="Google privacy policy">Google privacy policy</a>
          </li>
          <li>
            <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer" title="Apple privacy policy">Apple privacy policy</a>
          </li>
        </ul>
      </section>

      <section id="usage">
        <h2>Usage statistics</h2>
        <p>
          The App sends usage events to PostHog, Inc., our analytics provider, on servers in the United States: for example that the App was opened, which screens and
          methods were used, setup steps, the life areas and feelings picked during setup, reminder choices, and paywall and purchase steps. Each install gets a random
          ID, and events include the platform and app version. PostHog also receives your IP address, which can show your approximate location. We never send your
          affirmations, journal, recordings or photos. We use this only to improve the App, not for advertising.
        </p>
        <ul>
          <li>
            <a href="https://posthog.com/privacy" target="_blank" rel="noopener noreferrer" title="PostHog privacy policy">PostHog privacy policy</a>
          </li>
        </ul>
      </section>

      <section id="backup">
        <h2>Backups and sharing</h2>
        <p>
          Settings → Your data → Back up makes one file with your cards, recordings, board, scripts and streaks. You choose where to save or send it (for example your
          Google Drive or email). We never receive it. When you share a card or your board, it goes only to the app you choose.
        </p>
      </section>

      <section id="not-collected">
        <h2>What we never collect</h2>
        <p>
          We do not collect your name, email, phone number, precise location, contacts, health data, the content of your affirmations or journal, your recordings or your
          photos. The App contains no crash reporting or advertising SDKs.
        </p>
      </section>

      <section id="delete">
        <h2>Deleting your data</h2>
        <p>
          Uninstalling the App deletes everything it stored. On Android you can also go to Settings → Apps → {AFF_NAME} → Storage → Clear storage. Make a backup
          first if you want to keep your data. To ask for the purchase data held by RevenueCat or the usage statistics held by PostHog to be deleted, email us.
        </p>
      </section>

      <section id="children">
        <h2>Children</h2>
        <p>The App is not directed at children under 13, and we do not knowingly collect data from them.</p>
      </section>

      <section id="website">
        <h2>This website</h2>
        <p>
          affirmella.shipailab.com uses Google Tag Manager, which may load Google Analytics, to count visits and see which pages are read. These tools may set cookies and
          receive your IP address and browser details. If you email us, we use your email only to reply.
        </p>
      </section>

      <section id="rights">
        <h2>Your rights</h2>
        <p>
          Depending on where you live (for example under the GDPR in the EU and UK, or the CCPA in California), you may have the right to access, correct or delete
          your personal data, or to object to its use. Because the App keeps your data on your phone, you control it directly. For anything we, RevenueCat or PostHog hold,
          email <a href={`mailto:${AFF_EMAIL}`} title={`Email ${AFF_EMAIL}`}>{AFF_EMAIL}</a>. You can also complain to your local data protection authority.
        </p>
      </section>

      <section id="changes">
        <h2>Changes and contact</h2>
        <p>If we change this policy, we will update this page and the date at the top. If the App ever starts to collect new data, we will say so here first.</p>
        <div className="aff-contact">
          <p>
            Questions: <a href={`mailto:${AFF_EMAIL}`} title={`Email ${AFF_EMAIL}`}>{AFF_EMAIL}</a>
          </p>
        </div>
      </section>
    </DocShell>
  );
}
