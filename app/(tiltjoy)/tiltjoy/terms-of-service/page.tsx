import type { Metadata } from 'next';
import Link from 'next/link';
import { TjShell } from '../../Shell';
import { TJ_EMAIL, TJ_NAME, TJ_PUBLISHER, TJ_UPDATED, TJ_UPDATED_ISO, tjUrl } from '@/data/tiltjoy/config';

const title = `Terms of Service | ${TJ_NAME}`;
const description = `Terms for using the ${TJ_NAME} charades party game: a free app with no ads or purchases, safe play, your custom decks and our limits.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: tjUrl('/terms-of-service') },
  openGraph: { title, description, url: tjUrl('/terms-of-service'), siteName: TJ_NAME, images: ['/tiltjoy/og.png'] },
};

export default function TiltjoyTerms() {
  return (
    <TjShell>
      <article className="tj-doc">
        <h1>Terms of service</h1>
        <p className="tj-meta">
          For the {TJ_NAME} app and tiltjoy.shipailab.com. Effective <time dateTime={TJ_UPDATED_ISO}>{TJ_UPDATED}</time>.
        </p>

        <h2>Agreement</h2>
        <p>
          These terms are between you and {TJ_PUBLISHER} (“we”, “us”), the maker of {TJ_NAME} (the “App”). By using the App you agree to them. If you do not agree, please do not use the App. The <Link href="/privacy-policy" title="Privacy policy">privacy policy</Link> explains how data is handled.
        </p>

        <h2>The App</h2>
        <p>{TJ_NAME} is a charades party game. It is free, with no ads and no purchases, and it works offline. We may add, change or remove decks and features over time.</p>

        <h2>Play safely</h2>
        <p>Players move around and hold a phone to their forehead. Clear some space, watch for stairs, furniture and other people, and never play while driving or crossing a road. Look after your phone. Children should play with an adult’s permission.</p>

        <h2>Your custom decks</h2>
        <p>Words and team names you add are yours and stay on your device. You are responsible for what you write. If you delete the App or lose your phone, we cannot recover them.</p>

        <h2>Google Play Games (Android)</h2>
        <p>
          Achievements use Google Play Games Services, which is provided by Google under <a href="https://policies.google.com/terms" title="Google Terms of Service">Google’s terms</a>.
        </p>

        <h2>Fair use</h2>
        <p>You may use the App for your own personal, non-commercial use, including at parties and gatherings. Do not copy, resell or reverse engineer the App, or use it to break the law.</p>

        <h2>Our content</h2>
        <p>The App, its design, artwork, sounds and word decks belong to {TJ_PUBLISHER}. Names of films, shows, songs and people that appear as game words belong to their owners, and no endorsement is implied. You may share photos and videos of your own games.</p>

        <h2>No warranty</h2>
        <p>The App is provided “as is” and “as available”. We work to keep it reliable, but we do not guarantee that it is free of errors or that tilt detection works on every phone.</p>

        <h2>Limits of liability</h2>
        <p>To the extent the law allows, we are not liable for indirect or consequential losses, or for loss of content. Nothing in these terms limits liability that cannot be limited by law.</p>

        <h2>Law and changes</h2>
        <p>These terms are governed by the laws of the State of Wyoming, USA, except where the law of your country of residence gives you rights that cannot be waived. We may update these terms; the date at the top shows the latest version, and continuing to use the App means you accept the update.</p>
        <p>
          Questions: <a href={`mailto:${TJ_EMAIL}`} title={`Email ${TJ_EMAIL}`}>{TJ_EMAIL}</a>
        </p>
      </article>
    </TjShell>
  );
}
