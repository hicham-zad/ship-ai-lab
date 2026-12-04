import type { Metadata } from 'next';
import { TjShell } from '../../Shell';
import { TJ_EMAIL, TJ_NAME, TJ_PUBLISHER, TJ_UPDATED, TJ_UPDATED_ISO, tjUrl } from '@/data/tiltjoy/config';

// Facts checked against charades-game/app on 2026-12-04: no analytics/ads/crash SDK of ours, no server, no purchases.
// Android vc3+ includes Google Play Games Services (modules/play-games): data goes to Google, see
// developer.android.com/games/pgs/data-collection. Play's Data safety form must match this page.

const title = `Privacy Policy | ${TJ_NAME}`;
const description = `${TJ_NAME} has no ads and no account of its own. Scores and custom decks stay on your phone. Optional Play Games on Android.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: tjUrl('/privacy-policy') },
  openGraph: { title, description, url: tjUrl('/privacy-policy'), siteName: TJ_NAME, images: ['/tiltjoy/og.png'] },
};

export default function TiltjoyPrivacy() {
  return (
    <TjShell>
      <article className="tj-doc">
        <h1>Privacy policy</h1>
        <p className="tj-meta">
          For the {TJ_NAME} app and tiltjoy.shipailab.com. Effective <time dateTime={TJ_UPDATED_ISO}>{TJ_UPDATED}</time>.
        </p>

        <h2>Who we are</h2>
        <p>
          {TJ_NAME} (the “App”) is made by {TJ_PUBLISHER} (“we”, “us”). Contact: <a href={`mailto:${TJ_EMAIL}`} title={`Email ${TJ_EMAIL}`}>{TJ_EMAIL}</a>.
        </p>

        <h2>The short version</h2>
        <ul>
          <li>We collect no personal data. The App has no account of its own, no server of ours, no ads and no tracking.</li>
          <li>The game works offline. All words are inside the App.</li>
          <li>On Android, the App uses Google Play Games for achievements. If you use Play Games, some data goes to Google.</li>
          <li>We do not sell or share any data.</li>
        </ul>

        <h2>Data stored on your phone</h2>
        <p>The App keeps these only on your device: your settings (decks, timer, team names, sound and tilt options), game scores, which words you have already seen, and custom decks you make. We never receive them.</p>

        <h2>Google Play Games (Android)</h2>
        <p>
          The App includes Google Play Games Services, which may sign you in automatically if you have a Play Games profile. Google then receives your Play Games identity (gamer name and avatar), the achievements you unlock and your progress toward them, and technical diagnostics and usage data about the Play Games software. Google uses this to run achievements and to keep and improve its services. The data is encrypted in transit.
        </p>
        <p>
          Your words, team names and custom decks are not sent. You can delete your Play Games data at <a href="https://play.google.com/games/profile" title="Your Play Games profile">your Play Games profile</a>. Google&apos;s <a href="https://policies.google.com/privacy" title="Google Privacy Policy">Privacy Policy</a> applies to this data.
        </p>

        <h2>Permissions and sensors</h2>
        <table>
          <tbody>
            <tr><td>Motion sensor (accelerometer)</td><td>Detects when you tilt the phone down or up during a turn. The readings are used live and never stored or sent.</td></tr>
            <tr><td>Vibration</td><td>Short haptic feedback for correct and pass.</td></tr>
            <tr><td>Keep screen on</td><td>Stops the screen from sleeping during a turn.</td></tr>
          </tbody>
        </table>
        <p>The App does not use the camera, microphone, location, contacts, photos or the advertising ID.</p>

        <h2>Ratings</h2>
        <p>After some games the App may show Google Play&apos;s in-app rating window. Google handles that window under its own privacy policy; we only see public reviews.</p>

        <h2>Deleting your data</h2>
        <p>Uninstall the App, or go to Settings → Apps → {TJ_NAME} → Storage → Clear storage. This deletes everything the App stored on your phone. We hold no data about you. To delete Play Games data held by Google, use your Play Games profile.</p>

        <h2>Children</h2>
        <p>We collect no data from anyone, including children. Play Games is only used by players who have a Play Games profile, under Google&apos;s age rules and privacy policy. The App contains no ads or purchases.</p>

        <h2>This website</h2>
        <p>tiltjoy.shipailab.com uses no analytics or advertising cookies. Our hosting providers may keep standard server logs (IP address, browser, time) for security. If you email us, we use your email only to reply.</p>

        <h2>Changes and contact</h2>
        <p>If this policy changes, we will update this page and the date at the top. If the App ever starts to collect data, we will say so here first. Questions: <a href={`mailto:${TJ_EMAIL}`} title={`Email ${TJ_EMAIL}`}>{TJ_EMAIL}</a>.</p>
      </article>
    </TjShell>
  );
}
