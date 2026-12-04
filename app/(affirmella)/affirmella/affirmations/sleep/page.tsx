// SEO (Google Ads Keyword Planner via ElixRank, US, 2026-12-03, research/kp-1203/aff-us.csv): "affirmations for sleep" 1,000/mo US.
// Facts: only the studies in data/affirmella/research.ts. No claim that affirmations treat anxiety, sleep or relationships. Some lines come from the app's
// peace/love categories (manifest-app/content/affirmations.json).
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = "/affirmations/sleep";
const title = "30 Affirmations for Sleep: A Calm Bedtime Routine";
const description = "30 affirmations for sleep for racing thoughts, tomorrow worries and winding down, plus a 5-minute bedtime routine and how to record them in your voice.";
const image = '/affirmella/guides/affirmation-sleep-routine.webp';

export const metadata: Metadata = guideMetadata({ path, title, description, image, keywords: ["affirmations for sleep", "sleep affirmations", "bedtime affirmations", "affirmations for sleeping", "calming affirmations"] });

const LISTS: { h: string; note: string; lines: string[] }[] = [
  { h: "Letting go of the day", note: "when you replay it", lines: ["Today is finished and I did enough.", "I let the day go.", "I can leave today's problems until tomorrow.", "Whatever happened, it is over for tonight.", "I did what I could.", "I forgive myself for today.", "I am allowed to stop now.", "Nothing more is needed from me tonight.", "I close this day with kindness.", "Tomorrow can wait until tomorrow."] },
  { h: "Racing thoughts", note: "when your mind is loud", lines: ["My thoughts can wait until morning.", "I do not have to figure it out tonight.", "I can notice a thought and let it pass.", "I breathe in calm and breathe out worry.", "My mind can be quiet.", "Nothing needs solving right now.", "I come back to my breath.", "I am safe right now, in this moment.", "I let my thoughts float by.", "I rest even if I do not sleep yet."] },
  { h: "Tomorrow worries", note: "when the to-do list follows you to bed", lines: ["I have written it down, so I can let it go.", "Tomorrow I will take one thing at a time.", "I trust myself to handle tomorrow.", "I will feel clearer after rest.", "I trust the timing of my life.", "Rest helps me do my best tomorrow.", "I do not need to plan any more tonight.", "I am ready to rest.", "The list will still be there, and so will I.", "I give myself permission to sleep."] }
];

const FAQ = [
  { q: 'Do sleep affirmations work?', a: "No study cited here tests affirmations for sleep, so this page makes no promise that they help you fall asleep. What is documented is the wording risk: in a 2009 study (Wood, Perunovic and Lee), people with low self-esteem who repeated a big positive line felt worse. So these lines describe letting go, not forcing a feeling. Use them as part of a wind-down routine you enjoy." },
  { q: 'How many should I say?', a: 'Two or three lines, slowly, kept the same for a week. More is not better.' },
  { q: 'What if a line feels fake?', a: 'Rewrite it until it is true on a normal day. Add words like "can", "today" or "learning", and make it smaller.' },
  { q: 'When should I get professional help?', a: "If sleep problems last for weeks or you feel unwell during the day, please talk to a doctor. Affirmations are a relaxing habit, not a treatment for insomnia." },
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-03', modified: '2026-12-03', image };
  return (
    <GuideShell path={path} crumb={"Affirmations for sleep"} title={"30 affirmations for sleep: a calm bedtime routine"} lede={"Sleep affirmations are short, quiet lines you read or hear as you wind down. This list is grouped by what is keeping you up, with a 5-minute routine."} updated={{ label: 'Updated', iso: g.modified, text: 'December 3, 2026' }} schema={[articleSchema(g), faqSchema(FAQ)]}>
      <div className="aff-answer">
        <p><strong>Quick answer</strong>{' '}Choose 3 quiet lines about letting go of the day, read or play them slowly in bed with the lights low, then stop. They are a wind-down habit, not a medical treatment for sleep problems.</p>
      </div>

      <section id="routine">
        <h2>A 5-minute bedtime affirmation routine</h2>
        <Figure name="affirmation-sleep-routine" alt="Hand-drawn 5-minute bedtime affirmation routine: screens off, write tomorrow down, pick 3 lines, read or play slowly, stop and rest" title="A 5-minute bedtime affirmation routine" />
        <ol>
          <li><strong>Screens off.</strong>{" "}Lights low.</li>
          <li><strong>Write it down.</strong>{" "}Tomorrow's list, then close it.</li>
          <li><strong>Pick 3 lines.</strong>{" "}Quiet ones.</li>
          <li><strong>Read or play slowly.</strong>{" "}Your own recorded voice.</li>
          <li><strong>Stop.</strong>{" "}Then rest.</li>
        </ol>
      </section>

      <section id="list">
        <h2>30 affirmations for sleep</h2>
        {LISTS.map((l) => (
          <div key={l.h}>
            <h3>{l.h} <span style={{ fontWeight: 400 }}>({l.note})</span></h3>
            <ul>{l.lines.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </section>

      <AppCta title="Hear them in your own voice" text="Write your lines in Affirmella, record them in your own voice and play them as a playlist. Free, offline, no account." />

      <section id="research">
        <h2>What research says</h2>
        <p>
          No study cited here tests affirmations for sleep, so this page makes no promise that they help you fall asleep. What is documented is the wording risk: in a 2009 study (<a href={STUDIES.wood2009.url} target="_blank" rel="noopener noreferrer" title={STUDIES.wood2009.label}>Wood, Perunovic and Lee</a>), people with low self-esteem who repeated a big positive line felt worse. So these lines describe letting go, not forcing a feeling. Use them as part of a wind-down routine you enjoy.
        </p>
        <p>
          More on wording that does not backfire: <Link href="/affirmations/self-love" title="self-love affirmations">self-love affirmations</Link> and{' '}
          <Link href="/affirmations/morning" title="morning affirmations">morning affirmations</Link>.
        </p>
        <p>If sleep problems last for weeks or you feel unwell during the day, please talk to a doctor. Affirmations are a relaxing habit, not a treatment for insomnia.</p>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote sources={[STUDIES.wood2009]} how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Some lines come from the app; the rest were written for this page. The images are drawn for this article." />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
