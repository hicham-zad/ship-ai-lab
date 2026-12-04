import type { Metadata } from 'next';
import Link from 'next/link';
import { DocShell } from '@/components/affirmella/Shell';
import { AFF_EMAIL, AFF_NAME, AFF_PUBLISHER, AFF_UPDATED, AFF_UPDATED_ISO, PRICE_ANNUAL, PRICE_LIFETIME, TRIAL_DAYS, affUrl } from '@/data/affirmella/config';

const url = affUrl('/terms-of-service');
const title = `Terms of Service | ${AFF_NAME}`;
const description = `Terms for using ${AFF_NAME}: Free and Pro plans, the ${TRIAL_DAYS}-day trial, auto-renewal, cancelling, refunds, your content and our limits.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: AFF_NAME, locale: 'en_US', type: 'website', images: ['/affirmella/og.png'] },
  twitter: { card: 'summary_large_image', title, description, images: ['/affirmella/og.png'] },
};

const toc = [
  { id: 'agreement', label: 'Agreement' },
  { id: 'app', label: 'The App' },
  { id: 'plans', label: 'Free and Pro' },
  { id: 'trial', label: 'Trial and renewal' },
  { id: 'cancel', label: 'Cancelling and refunds' },
  { id: 'content', label: 'Your content' },
  { id: 'not-advice', label: 'Not advice, no promised results' },
  { id: 'use', label: 'Fair use' },
  { id: 'ip', label: 'Our content' },
  { id: 'warranty', label: 'No warranty' },
  { id: 'liability', label: 'Limits of liability' },
  { id: 'law', label: 'Law and changes' },
];

export default function AffirmellaTerms() {
  return (
    <DocShell
      path="/terms-of-service"
      crumb="Terms of service"
      title="Terms of service"
      lede={`The rules for using the ${AFF_NAME} app and this website.`}
      updated={{ label: 'Effective', iso: AFF_UPDATED_ISO, text: AFF_UPDATED }}
      toc={toc}
    >
      <section id="agreement">
        <h2>Agreement</h2>
        <p>
          These terms are between you and {AFF_PUBLISHER} (“we”, “us”), the maker of {AFF_NAME} (the “App”). By using the App you agree to them. If you do not agree,
          please do not use the App. The <Link href="/privacy-policy" title="privacy policy">privacy policy</Link> explains how data is handled.
        </p>
      </section>

      <section id="app">
        <h2>The App</h2>
        <p>
          {AFF_NAME} is a self-reflection tool: affirmations, voice recordings, a vision board, a scripting journal and guided manifestation methods. It works
          offline and stores your content on your device. We may add, change or remove features over time.
        </p>
      </section>

      <section id="plans">
        <h2>Free and Pro</h2>
        <p>Part of the App is free with no time limit. {AFF_NAME} Pro unlocks more methods and sounds. Pro is offered as:</p>
        <ul>
          <li>
            <strong>Yearly:</strong> {PRICE_ANNUAL} per year (US price), with a {TRIAL_DAYS}-day free trial for new subscribers;
          </li>
          <li>
            <strong>Lifetime:</strong> {PRICE_LIFETIME} once (US price), with no renewal.
          </li>
        </ul>
        <p>The store shows the final price in your currency, including any taxes, before you confirm. Prices may change; a change never affects a period you have already paid for.</p>
      </section>

      <section id="trial">
        <h2>Trial and renewal</h2>
        <ul>
          <li>Payment is taken by Google Play (or the App Store) from your store account.</li>
          <li>With the free trial, you are charged when the trial ends unless you cancel at least 24 hours before it ends.</li>
          <li>The yearly plan renews automatically each year at the then-current price unless you cancel at least 24 hours before the renewal date.</li>
          <li>Pro is tied to your store account. Use “Restore purchases” in the App to get it back on a new phone with the same account.</li>
        </ul>
      </section>

      <section id="cancel">
        <h2>Cancelling and refunds</h2>
        <p>
          Cancel in Google Play: profile → Payments and subscriptions → Subscriptions → {AFF_NAME} → Cancel. On iPhone: Settings → your name → Subscriptions.
          Deleting the App does not cancel a subscription. After cancelling, Pro stays on until the end of the paid period.
        </p>
        <p>
          Refunds are handled by the store under its own policies (
          <a href="https://support.google.com/googleplay/answer/2479637" target="_blank" rel="noopener noreferrer" title="Google Play refunds">
            Google Play refunds
          </a>
          ,{' '}
          <a href="https://support.apple.com/118223" target="_blank" rel="noopener noreferrer" title="Apple refunds">
            Apple refunds
          </a>
          ). This does not limit any rights you have under the law of your country.
        </p>
      </section>

      <section id="content">
        <h2>Your content</h2>
        <p>
          What you write, record and add (affirmations, journal entries, recordings, photos, boards) is yours. It stays on your device and we do not receive it. You
          are responsible for keeping backups; if you lose your phone or delete the App without a backup, we cannot recover your content. Only add photos you have
          the right to use.
        </p>
      </section>

      <section id="not-advice">
        <h2>Not advice, no promised results</h2>
        <p>
          Manifestation, affirmations and the methods in the App (such as 369, 55x5 or the law of assumption) are personal practices for reflection and motivation.
          The App is not medical, psychological, financial, legal or relationship advice, and it is not a substitute for a professional. We do not promise any
          outcome, such as money, a job, a relationship or a health change. If you are struggling with your mental health, please contact a doctor or a local crisis
          line.
        </p>
      </section>

      <section id="use">
        <h2>Fair use</h2>
        <p>
          You may use the App for your own personal, non-commercial use. Do not copy, resell, reverse engineer or break the App, get around its purchase checks, or use
          it to break the law.
        </p>
      </section>

      <section id="ip">
        <h2>Our content</h2>
        <p>
          The App, its design, illustrations, sounds and the affirmations and method guides we wrote belong to {AFF_PUBLISHER}. You may share cards you make in the
          App for personal use, for example on social media.
        </p>
      </section>

      <section id="warranty">
        <h2>No warranty</h2>
        <p>
          The App is provided “as is” and “as available”. We work to keep it reliable, but we do not guarantee that it will be free of errors or always available,
          or that reminders will always fire (phones can delay or block notifications).
        </p>
      </section>

      <section id="liability">
        <h2>Limits of liability</h2>
        <p>
          To the extent the law allows, we are not liable for indirect or consequential losses, or for loss of content, and our total liability is limited to the
          amount you paid for the App in the 12 months before the claim. Nothing in these terms limits liability that cannot be limited by law.
        </p>
      </section>

      <section id="law">
        <h2>Law and changes</h2>
        <p>
          These terms are governed by the laws of the State of Wyoming, USA, except where the law of your country of residence gives you rights that cannot be
          waived. We may update these terms; the date at the top shows the latest version, and continuing to use the App means you accept the update.
        </p>
        <div className="aff-contact">
          <p>
            Questions: <a href={`mailto:${AFF_EMAIL}`} title={`Email ${AFF_EMAIL}`}>{AFF_EMAIL}</a>
          </p>
        </div>
      </section>
    </DocShell>
  );
}
