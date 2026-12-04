import type { Metadata } from 'next';
import { DocShell } from '@/components/affirmella/Shell';
import { AFF_EMAIL, AFF_NAME, TRIAL_DAYS, affUrl } from '@/data/affirmella/config';

const url = affUrl('/support');
const title = `Support and Help | ${AFF_NAME}`;
const description = `${AFF_NAME} help: restore Pro, cancel the trial, move your affirmations and recordings to a new phone, fix reminders, and contact us.`;

const QA: { id: string; q: string; a: React.ReactNode; text: string }[] = [
  {
    id: 'restore',
    q: 'I paid for Pro but the App does not show it',
    text: 'Open Settings in the App and tap Restore purchases. Use the same Google account (or Apple ID) you bought Pro with, and make sure you are online.',
    a: (
      <p>
        Open Settings in the App and tap <strong>Restore purchases</strong>. Use the same Google account (or Apple ID) you bought Pro with, and make sure you are
        online for that moment. Still not working? Email us your order number (it starts with GPA. on Google Play).
      </p>
    ),
  },
  {
    id: 'cancel',
    q: 'How do I cancel the trial or yearly plan?',
    text: `In Google Play tap your profile, then Payments and subscriptions, Subscriptions, ${AFF_NAME}, Cancel. Cancel at least 24 hours before the ${TRIAL_DAYS}-day trial ends and you are not charged.`,
    a: (
      <>
        <ol>
          <li>Open Google Play and tap your profile picture.</li>
          <li>Tap Payments and subscriptions → Subscriptions.</li>
          <li>Tap {AFF_NAME} → Cancel subscription.</li>
        </ol>
        <p>
          Cancel at least 24 hours before the {TRIAL_DAYS}-day trial ends and you are not charged. Deleting the App does not cancel. On iPhone: Settings → your name
          → Subscriptions.
        </p>
      </>
    ),
  },
  {
    id: 'refund',
    q: 'Can I get a refund?',
    text: 'Payments go through the store, so refunds do too. On Google Play request one from your order history or the Google Play refund page. On iPhone use reportaproblem.apple.com.',
    a: (
      <p>
        Payments go through the store, so refunds do too. On Google Play you can request one from your{' '}
        <a href="https://play.google.com/store/account/orderhistory" target="_blank" rel="noopener noreferrer" title="order history">
          order history
        </a>{' '}
        or the{' '}
        <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer" title="Google Play refund page">
          Google Play refund page
        </a>
        . On iPhone use{' '}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer" title="reportaproblem.apple.com">
          reportaproblem.apple.com
        </a>
        .
      </p>
    ),
  },
  {
    id: 'new-phone',
    q: 'How do I move everything to a new phone?',
    text: 'On the old phone: Settings, Your data, Back up, and save the file somewhere you can reach (for example Google Drive). On the new phone install the App, then Settings, Your data, Restore from backup, and pick the file.',
    a: (
      <>
        <ol>
          <li>On the old phone: Settings → Your data → <strong>Back up</strong>. Save the file somewhere you can reach from the new phone, like Google Drive or email.</li>
          <li>On the new phone: install {AFF_NAME}, then Settings → Your data → <strong>Restore from backup</strong>{' '}and pick the file.</li>
          <li>Tap Restore purchases to bring Pro back.</li>
        </ol>
        <p>The backup holds your cards, voice recordings, vision board, scripts and streaks. Restoring replaces what is on the new phone.</p>
      </>
    ),
  },
  {
    id: 'reminders',
    q: 'My reminders do not arrive',
    text: 'Check that notifications are on for the App in phone settings, and turn off battery optimization for it. Some phones stop reminders for apps that are not opened for a few days.',
    a: (
      <ol>
        <li>Phone Settings → Apps → {AFF_NAME} → Notifications: make sure they are on.</li>
        <li>Phone Settings → Apps → {AFF_NAME} → Battery: choose Unrestricted (or turn off battery optimization).</li>
        <li>In the App, open Settings and turn the reminder off and on again to reschedule it.</li>
      </ol>
    ),
  },
  {
    id: 'audio',
    q: 'My playlist stops when the screen turns off',
    text: 'Turn off battery optimization for the App (phone Settings, Apps, Affirmella, Battery, Unrestricted). Some phones stop background audio to save power.',
    a: <p>Some phones stop background audio to save power. Set Phone Settings → Apps → {AFF_NAME} → Battery to Unrestricted, then start the playlist again.</p>,
  },
  {
    id: 'delete',
    q: 'How do I delete all my data?',
    text: 'Everything is stored on your phone. Uninstall the App, or go to phone Settings, Apps, Affirmella, Storage, Clear storage. Make a backup first if you want to keep anything.',
    a: (
      <p>
        Everything is stored on your phone, so you control it. Uninstall the App, or go to phone Settings → Apps → {AFF_NAME} → Storage → Clear storage. Make a
        backup first if you want to keep anything. We do not hold a copy.
      </p>
    ),
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: QA.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.text } })),
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: AFF_NAME, locale: 'en_US', type: 'website', images: ['/affirmella/og.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/affirmella/og.png'] },
};

export default function AffirmellaSupport() {
  return (
    <DocShell
      path="/support"
      crumb="Support"
      title="Help and support"
      lede="Quick answers to the most common questions. Can't find yours? Email us and a real person replies."
      toc={QA.map((x) => ({ id: x.id, label: x.q }))}
      schema={[faqSchema]}
    >
      <div className="aff-contact">
        <p>
          Email: <a href={`mailto:${AFF_EMAIL}?subject=${encodeURIComponent(`${AFF_NAME} help`)}`} title={`Email ${AFF_EMAIL}`}>{AFF_EMAIL}</a>. Tell us your phone model and what you tapped
          before the problem.
        </p>
      </div>
      {QA.map((x) => (
        <section key={x.id} id={x.id}>
          <h2>{x.q}</h2>
          {x.a}
        </section>
      ))}
    </DocShell>
  );
}
