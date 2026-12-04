// SEO: "self love affirmations" 4.4k/mo US (KP 2026-12-02).
// SERP read 2026-12-02: Cosmopolitan/AOL (70-75 lines), mindbodygreen (101), Grammarly, Teachable ("a proven way", unsourced), Fearless Living,
// Passion Planner (102), Develop Good Habits (87). All lists; none mention that big self-love lines can backfire for people with low
// self-esteem (Wood 2009). Gap: "bridge" affirmations for hard days, a values exercise (the kind research supports: Epton 2015), prompts.
// Some lines come from the app's selfLove category (manifest-app/content/affirmations.json).
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = '/affirmations/self-love';
const title = '42 Self-Love Affirmations That Do Not Backfire';
const description =
  '42 self-love affirmations, from bridge lines for hard days to body, worth and boundaries, plus a 10-minute values exercise and 10 journal prompts.';
const image = '/affirmella/guides/self-love-affirmation-ladder.webp';

export const metadata: Metadata = guideMetadata({
  path,
  title,
  description,
  image,
  keywords: ['self love affirmations', 'affirmations for self love', 'self love affirmations for women', 'daily self love affirmations', 'positive self talk examples'],
});

const LISTS: { h: string; note: string; lines: string[] }[] = [
  { h: 'Bridge affirmations for hard days', note: 'start here if big lines feel fake', lines: ['I am learning to be on my own side.', 'I am willing to like myself a little more.', 'I can be kind to myself even today.', 'I do not have to love everything about me to take care of me.', 'I am a person who is trying, and that counts.', 'Some days are heavy. I can still be gentle.', 'I am starting to believe I matter.'] },
  { h: 'Self-love affirmations for your body', note: 'respect before love', lines: ['My body carries me through the day.', 'I feed my body because it works hard for me.', 'My body is my home and I treat it with care.', 'I wear what feels comfortable.', 'I rest when my body asks.', 'My worth is not my weight.', 'I thank my legs for every walk.'] },
  { h: 'Self-love affirmations for worth', note: 'when you feel not enough', lines: ['I am enough while I keep growing.', 'My worth is not up for debate.', 'I am allowed to take up space.', 'I deserve care I do not have to earn.', 'My needs are as real as anyone else\'s.', 'I am proud of how far I have come.', 'I can be proud of small steps.'] },
  { h: 'Self-love affirmations for boundaries', note: 'saying no without guilt', lines: ['No is a full sentence.', 'I can disappoint someone and still be a good person.', 'I protect my time and energy.', 'I let go of what no longer fits me.', 'People who respect me respect my limits.', 'I choose who gets my energy.', 'I do not owe everyone access to me.'] },
  { h: 'Self-love affirmations for mistakes', note: 'after you messed up', lines: ['I forgive my past self for what I did not know yet.', 'A mistake is something I did, not who I am.', 'I can learn from this without punishing myself.', 'I talk to myself like I would talk to a friend.', 'I can repair what I broke.', 'Growth is messy, and I am growing.', 'I give myself the patience I give others.'] },
  { h: 'Self-love affirmations for rest', note: 'when you feel guilty slowing down', lines: ['I deserve rest, softness and joy.', 'Rest is not a reward. It is a need.', 'I am allowed to do nothing for a while.', 'Slowing down is not falling behind.', 'I can be tired without being lazy.', 'My life is not a race.', 'Tonight I let today be finished.'] },
];

const PROMPTS = [
  'What is one thing I did well this week, however small?',
  'What would I say to a friend who felt the way I feel today?',
  'Which value matters most to me right now, and when did I live it recently?',
  'What does my body do for me every day that I never thank it for?',
  'Where do I need a boundary, and what is one sentence I could say?',
  'What am I still punishing myself for, and what would forgiveness look like?',
  'Who makes me feel like myself, and when can I see them?',
  'What is one thing I want to stop saying about myself?',
  'When did I last feel proud? What was I doing?',
  'What does a kind day for me look like, hour by hour?',
];

const FAQ = [
  {
    q: 'What are self-love affirmations?',
    a: 'Short sentences that build a kinder way of talking to yourself, about your worth, your body, your limits and your mistakes. They work best when they feel at least partly true.',
  },
  {
    q: 'Why do self-love affirmations feel fake?',
    a: 'Because a line like "I love everything about myself" clashes with what you believe today. A 2009 study found that people with low self-esteem felt worse after repeating "I\'m a lovable person". Start with bridge lines such as "I am learning to be on my own side", then move up.',
  },
  {
    q: 'How long until self-love affirmations work?',
    a: 'There is no fixed number of days. Use the same few lines daily for a few weeks, notice whether they feel more true, and rewrite any line you keep arguing with.',
  },
  {
    q: 'Are affirmations enough for low self-esteem?',
    a: 'They can be one small part. If negative self-talk is constant or you have thoughts of harming yourself, talk to a doctor, a therapist or a local crisis line; affirmations are not a replacement for that help.',
  },
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-02', modified: '2026-12-02', image };
  return (
    <GuideShell
      path={path}
      crumb="Self-love affirmations"
      title="42 self-love affirmations that do not backfire"
      lede="Big self-love lines can make you feel worse if you do not believe them yet. This list starts with bridge lines for hard days and moves up, with a values exercise and journal prompts that do the deeper work."
      updated={{ label: 'Updated', iso: g.modified, text: 'December 2, 2026' }}
      schema={[articleSchema(g), faqSchema(FAQ)]}
    >
      <div className="aff-answer">
        <p>
          <strong>Quick answer</strong>{' '}If &quot;I love myself&quot; makes you wince, use a bridge line like &quot;I am learning to be on my own side&quot; for a
          few weeks, then climb. Pair the lines with a 10-minute values exercise, the kind of self-affirmation research supports best.
        </p>
      </div>

      <section id="backfire">
        <h2>Why some self-love affirmations backfire</h2>
        <p>
          In a 2009 study in Psychological Science (
          <a href={STUDIES.wood2009.url} target="_blank" rel="noopener noreferrer" title={STUDIES.wood2009.label}>
            Wood, Perunovic and Lee
          </a>
          ), people with low self-esteem who repeated &quot;I&apos;m a lovable person&quot; ended up feeling worse than people who did not. People with high
          self-esteem felt a little better. The authors&apos; summary: positive self-statements may help some people but backfire for the very people who
          &quot;need&quot; them most.
        </p>
        <p>The fix is not to stop. It is to start lower on the ladder, with lines your mind can accept, and climb as they start to feel true.</p>
        <Figure
          name="self-love-affirmation-ladder"
          alt="Hand-drawn self-love affirmation ladder from I am learning to be on my own side, to I can be kind to myself today, to I treat myself with care, to I am enough as I am"
          title="The self-love affirmation ladder"
        />
      </section>

      <section id="list">
        <h2>42 self-love affirmations</h2>
        {LISTS.map((l) => (
          <div key={l.h}>
            <h3>
              {l.h} <span style={{ fontWeight: 400 }}>({l.note})</span>
            </h3>
            <ul>
              {l.lines.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <AppCta
        title="Your self-love lines, in your voice"
        text="Affirmella has a self-love category to start from. Edit any line until it feels true, record it, and play your list on loop at bedtime with rain under it."
      />

      <section id="values">
        <h2>A 10-minute values exercise (the researched kind)</h2>
        <p>
          The self-affirmation studied in research is not repeating compliments. It is reflecting on important values, attributes or relationships. A meta-analysis of
          144 experimental tests (
          <a href={STUDIES.epton2015.url} target="_blank" rel="noopener noreferrer" title={STUDIES.epton2015.label}>
            Epton and colleagues, 2015
          </a>
          ) found small but reliable positive effects of this kind of exercise on health intentions and behaviour.
        </p>
        <Figure
          name="self-love-values-exercise"
          alt="Hand-drawn 3-step values exercise: circle your top value, write why it matters, write a recent time you lived it"
          title="A 10-minute values exercise"
        />
        <ol>
          <li>
            <strong>Circle your top value.</strong>{' '}Family, honesty, creativity, faith, kindness, learning, health, humour, independence, friendship.
          </li>
          <li>
            <strong>Write why it matters to you</strong>{' '}(5 minutes, no editing).
          </li>
          <li>
            <strong>Write one recent time you lived it.</strong>{' '}A real moment, even a tiny one.
          </li>
        </ol>
        <p>Then read your bridge affirmation. It tends to land better after you have just written evidence for it.</p>
      </section>

      <section id="prompts">
        <h2>10 self-love journal prompts</h2>
        <ol>
          {PROMPTS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      </section>

      <section id="use">
        <h2>How to use self-love affirmations every day</h2>
        <ul>
          <li>Pick 3 lines from the level that feels almost true. Not the top of the ladder.</li>
          <li>Say them at the same time daily: at the mirror, or with the{' '}<Link href="/affirmations/morning" title="morning affirmations">morning routine</Link>.</li>
          <li>Notice the voice that argues back. Rewrite the line until it stops arguing.</li>
          <li>Every two weeks, try one line from the next level up.</li>
          <li>On bad days, go back down a level. That is the ladder working, not failing.</li>
        </ul>
        <p>
          If negative self-talk is constant, or you have thoughts of harming yourself, please talk to a doctor, a therapist or a local crisis line. Affirmations are a
          small daily habit, not a replacement for care.
        </p>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote
        sources={[STUDIES.wood2009, STUDIES.epton2015]}
        how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Some lines come from the self-love category in the app; the rest were written for this page. The images are drawn for this article."
      />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
