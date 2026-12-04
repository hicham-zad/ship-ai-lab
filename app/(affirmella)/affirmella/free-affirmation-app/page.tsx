// SEO: "affirmation app" 12.1k/mo US (KD 58), "daily affirmations app" 1.3k (KD 45), "free affirmation app" 260 (KD 50),
// "i am affirmations app" 390 (KD 17) (KP + DFS 2026-12-02).
// SERP read 2026-12-02 for "free affirmation app": only App Store listings; the top one is "100% free, limited time offer". No page explains
// what a free affirmation app should include or how to use one. Gap: honest free-vs-paid list, how to write your own lines, own-voice recording.
// Facts about our app: data/affirmella/content.ts (FREE_FEATURES, PRO_FEATURES), checked against manifest-app 2026-12-02.
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';
import { PRICE_ANNUAL, PRICE_LIFETIME, TRIAL_DAYS } from '@/data/affirmella/config';
import { FREE_FEATURES, PRO_FEATURES } from '@/data/affirmella/content';

const path = '/free-affirmation-app';
const title = 'Free Affirmation App: Your Own Voice, Offline, No Ads';
const description =
  'A free affirmation app for daily affirmations: write your own, record them in your voice and play them on loop. Works offline, no account, no ads.';

export const metadata: Metadata = guideMetadata({
  path,
  title,
  description,
  keywords: ['free affirmation app', 'affirmation app', 'daily affirmations app', 'i am affirmations app', 'positive affirmations app'],
  image: '/affirmella/guides/affirmation-rewrite-i-will-to-i-am.webp',
});


const LIBRARY: { cat: string; lines: string[] }[] = [
  { cat: 'Morning', lines: ['Today I do the next small thing.', 'I start this day calm and clear.', 'I can handle what today brings.', 'I choose one thing to do well today.', 'My energy goes to what matters to me.', 'I am ready to learn something today.'] },
  { cat: 'Self-love', lines: ['I am learning to treat myself like a friend.', 'I am allowed to take up space.', 'My worth does not depend on today\'s results.', 'I can be proud of small steps.', 'I speak to myself with kindness.', 'I am enough while I keep growing.'] },
  { cat: 'Money', lines: ['I am getting better with money every month.', 'I spend on what I value.', 'I check my numbers without fear.', 'Every saved amount counts.', 'I am building a calm money habit.', 'I can learn anything about money I need to know.'] },
  { cat: 'Calm and anxiety', lines: ['This feeling is strong, and it will pass.', 'I can breathe slowly right now.', 'I do not have to solve everything today.', 'I have handled hard days before.', 'I can ask for help.', 'Right now, in this moment, I am safe.'] },
  { cat: 'Study and work', lines: ['I learn by practising, not by being perfect.', 'I can focus for the next 25 minutes.', 'Mistakes show me what to study next.', 'I prepare well and I trust my preparation.', 'I finish what I start today.', 'I am getting better at this every week.'] },
  { cat: 'Sleep', lines: ['I let today be finished.', 'My body knows how to rest.', 'Tomorrow can wait until tomorrow.', 'I did enough today.', 'I breathe out the day.', 'I am safe to sleep now.'] },
];

const FAQ = [
  {
    q: 'Is there a truly free affirmation app?',
    a: `Yes. In Affirmella you can write, edit and favorite your own affirmations, record them in your voice and play them on loop with rain under them, all free with no time limit and no ads. Pro is optional: ${PRICE_ANNUAL} a year or ${PRICE_LIFETIME} once.`,
  },
  {
    q: 'What is the best way to use an affirmation app?',
    a: 'Use five to ten lines that you wrote yourself, read or listen to them at the same time every day, and change a line when it stops feeling true or useful.',
  },
  {
    q: 'Why record affirmations in your own voice?',
    a: 'Many people find their own voice easier to believe than a stranger\'s. It also makes the lines personal: you say them the way you would actually say them.',
  },
  {
    q: 'Do affirmation apps need an internet connection?',
    a: 'Many do, because they load content from a server. Affirmella works fully offline; it only goes online when you buy or restore Pro.',
  },
];


export default function Page() {
  const g = { path, title, description, published: '2026-12-02', modified: '2026-12-02', image: '/affirmella/guides/affirmation-rewrite-i-will-to-i-am.webp' };
  return (
    <GuideShell
      path={path}
      crumb="Free affirmation app"
      title="A free affirmation app that uses your own voice"
      lede="Most affirmation apps give you someone else's lines and a timer before the paywall. Affirmella lets you write your own, record them, and play them on loop, free."
      updated={{ label: 'Updated', iso: g.modified, text: 'December 2, 2026' }}
      schema={[articleSchema(g), faqSchema(FAQ)]}
    >
      <div className="aff-answer">
        <p>
          <strong>Quick answer</strong>{' '}Affirmella is free to use for daily affirmations with no time limit, no ads and no account. It works offline. An optional Pro
          plan adds more methods and sounds.
        </p>
      </div>

      <section id="free">
        <h2>What you get free</h2>
        <ul>
          {FREE_FEATURES.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <p>Nothing on that list has a trial clock. You can use it for years without paying.</p>
      </section>

      <AppCta
        title="Your affirmations, your voice"
        text="Tap the mic on any card to record it, then play the whole list as one playlist on loop, with rain under it and a sleep timer."
      />

      <section id="how">
        <h2>How to use an affirmation app every day</h2>
        <Figure name="daily-affirmation-routine" alt="Hand-drawn loop of a daily affirmation routine: write 5 lines, record them, play on loop, say them out loud, edit weekly" title="A daily affirmation routine" />
        <ol>
          <li>
            <strong>Start with 5 lines.</strong>{' '}One for each thing you care about most right now.
          </li>
          <li>
            <strong>Pick one time of day.</strong>{' '}Morning works for most people; bedtime is good if you use a sleep timer.
          </li>
          <li>
            <strong>Say them or listen to them.</strong>{' '}Out loud beats in your head. In your own voice beats a stranger&apos;s.
          </li>
          <li>
            <strong>Set a reminder.</strong>{' '}The habit matters more than the exact words.
          </li>
          <li>
            <strong>Edit weekly.</strong>{' '}Drop a line that feels fake, sharpen one that feels close.
          </li>
        </ol>
      </section>

      <section id="write">
        <h2>How to write your own affirmations</h2>
        <Figure name="affirmation-rewrite-i-will-to-i-am" alt="Hand-drawn examples rewriting affirmations from I will and I want into present tense I am sentences" title="How to write an affirmation in the present tense" />
        <ul>
          <li>
            <strong>Present tense:</strong>{' '}&quot;I am calm before exams&quot;, not &quot;I will be calm&quot;. The scripting journal in the app points out &quot;I
            will&quot; and &quot;I want&quot; and suggests &quot;I am&quot; and &quot;I have&quot;.
          </li>
          <li>
            <strong>Believable:</strong>{' '}if &quot;I am rich&quot; makes you laugh, try &quot;I am getting better with money every month&quot;.
          </li>
          <li>
            <strong>Short:</strong>{' '}one breath long. You will repeat it a lot.
          </li>
          <li>
            <strong>Yours:</strong>{' '}use the words you would use with a friend.
          </li>
        </ul>
        <p>
          Want a structure? The <Link href="/methods/369-method" title="369 method">369 method</Link> uses one line written 18 times a day. Want pictures with your lines? See the{' '}
          <Link href="/vision-board/digital-vision-board-app" title="digital vision board guide">digital vision board guide</Link>.
        </p>
      </section>

      <section id="research">
        <h2>Do affirmations work? What the research says</h2>
        <p>
          It depends on the line and on the person. In a 2009 study in Psychological Science (<a href={STUDIES.wood2009.url} target="_blank" rel="noopener noreferrer" title={STUDIES.wood2009.label}>Wood, Perunovic and Lee</a>), people with low self-esteem who repeated
          &quot;I&apos;m a lovable person&quot; felt <em>worse</em> afterwards than people who did not. People with high self-esteem felt a little better. The authors
          concluded that positive self-statements may help some people but backfire for the very people who need them most.
        </p>
        <p>What that means in practice:</p>
        <ul>
          <li>
            <strong>Pick lines you can almost believe.</strong>{' '}&quot;I am learning to like myself&quot; works better for many people than &quot;I love
            everything about myself&quot;.
          </li>
          <li>
            <strong>Use process words.</strong>{' '}&quot;Getting better&quot;, &quot;learning&quot;, &quot;today I&quot; leave room for a bad day.
          </li>
          <li>
            <strong>Drop a line that makes you argue back.</strong>{' '}If a voice in your head says &quot;no you are not&quot;, rewrite it.
          </li>
          <li>
            <strong>Pair it with an action.</strong>{' '}An affirmation about money plus a weekly check of your numbers beats the affirmation alone.
          </li>
        </ul>
      </section>

      <section id="examples">
        <h2>36 affirmations to start with</h2>
        <p>Copy the ones that feel true enough, change the words, and record them. Each one is written to be believable on a normal day.</p>
        {LIBRARY.map((c) => (
          <div key={c.cat}>
            <h3>{c.cat} affirmations</h3>
            <ul>
              {c.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section id="record">
        <h2>How to record affirmations in your own voice</h2>
        <ol>
          <li>
            <strong>Find a quiet room.</strong>{' '}Close the window, turn off the fan; the phone mic picks up more than you think.
          </li>
          <li>
            <strong>Hold the phone a hand away.</strong>{' '}Too close and every breath is loud.
          </li>
          <li>
            <strong>Speak slower than normal.</strong>{' '}About half your usual speed sounds calm on playback.
          </li>
          <li>
            <strong>One line per recording.</strong>{' '}Then you can drop or re-record a line without redoing the list.
          </li>
          <li>
            <strong>Say it like you mean it today.</strong>{' '}Not like a radio ad. Your normal voice is the point.
          </li>
          <li>
            <strong>Keep the list short.</strong>{' '}Ten lines with a short pause between them is a playlist of only a couple of minutes, easy to loop.
          </li>
        </ol>
      </section>

      <section id="check">
        <h2>What to check in any free affirmation app</h2>
        <table>
          <thead>
            <tr>
              <th>Question</th>
              <th>Why it matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Can I write my own lines?</td>
              <td>Your own words are easier to believe than a stranger&apos;s</td>
            </tr>
            <tr>
              <td>Is the free part time-limited?</td>
              <td>A 3-day &quot;free&quot; trial is not a free app</td>
            </tr>
            <tr>
              <td>Are there ads?</td>
              <td>An ad between calming lines ruins the point</td>
            </tr>
            <tr>
              <td>Does it need an account or internet?</td>
              <td>Your lines are private; offline means they stay on the phone</td>
            </tr>
            <tr>
              <td>Can I set a reminder?</td>
              <td>The habit matters more than the exact words</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="pro">
        <h2>What Pro adds (optional)</h2>
        <ul>
          {PRO_FEATURES.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <p>
          {PRICE_ANNUAL} a year with a {TRIAL_DAYS}-day free trial, or {PRICE_LIFETIME} once for lifetime. No weekly plan, no ads. US prices; Google Play shows
          yours.
        </p>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote sources={[STUDIES.wood2009]} how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Facts about the app come from the app itself. The images are drawn for this article." />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
