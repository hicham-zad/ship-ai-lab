import type { Metadata } from 'next';
import { TjShell } from '../../Shell';
import { TJ_EMAIL, TJ_FAQ, TJ_NAME, tjUrl } from '@/data/tiltjoy/config';

const title = `Support | ${TJ_NAME}`;
const description = `Help with the ${TJ_NAME} charades app: tilt not working, decks, teams, and how to contact us.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: tjUrl('/support') },
  openGraph: { title, description, url: tjUrl('/support'), siteName: TJ_NAME, images: ['/tiltjoy/og.png'] },
};

export default function TiltjoySupport() {
  return (
    <TjShell>
      <article className="tj-doc">
        <h1>Support</h1>
        <p>
          Email <a href={`mailto:${TJ_EMAIL}`} title={`Email ${TJ_EMAIL}`}>{TJ_EMAIL}</a> with your phone model and what happened. We usually reply within 2 working days. Word
          ideas and new deck requests are welcome too.
        </p>
        <h2>Common questions</h2>
        {TJ_FAQ.map((f) => (
          <section key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </section>
        ))}
        <h3>Where are my scores and custom decks saved?</h3>
        <p>Only on your phone. Uninstalling the app deletes them.</p>
      </article>
    </TjShell>
  );
}
