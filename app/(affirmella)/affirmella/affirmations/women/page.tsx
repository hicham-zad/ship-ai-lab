// SEO (Google Ads Keyword Planner via ElixRank, US, 2026-12-02, research/kp-1203/aff-us.csv): "positive affirmations for women" 8,100/mo,
// "affirmations for women" 6,600, "daily affirmations for women" 6,600, "daily affirmation for women" 6,600.
// SERP read 2026-12-02: mindbodygreen (170), The Everygirl, Fairygodboss (100+), thegoodbody (60), mentalhealth.com (200), Grow Therapy, AOL (50).
// Long theme lists; one says "science has shown" with no study. Gap: lines by real-life situation (work, body, motherhood, hard seasons, boundaries,
// ambition), believable wording (Wood 2009), the values exercise research supports (Epton 2015), a 1-minute daily routine. No unsourced claims.
// Some lines come from the app's confidence, career, glowUp and peace categories (manifest-app/content/affirmations.json).
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = '/affirmations/women';
const title = '56 Positive Affirmations for Women, by Situation';
const description =
  '56 positive affirmations for women for work, confidence, body, motherhood, hard seasons and boundaries, plus a 1-minute routine and what research says.';
const image = '/affirmella/guides/affirmations-for-women-situations.webp';

export const metadata: Metadata = guideMetadata({
  path,
  title,
  description,
  image,
  keywords: ['positive affirmations for women', 'affirmations for women', 'daily affirmations for women', 'empowering affirmations for women', 'confidence affirmations for women'],
});

const LISTS: { h: string; note: string; lines: string[] }[] = [
  { h: 'Confidence', note: 'before you walk into the room', lines: ['My voice matters and I use it.', 'I trust myself to figure it out.', 'I am allowed to take up space.', 'I do not shrink to make others comfortable.', 'I can be nervous and still speak up.', 'I am proud of who I am becoming.', 'I back myself, even when it is hard.', 'I do not need permission to want more.'] },
  { h: 'Work and ambition', note: 'for meetings, raises and big goals', lines: ['My ideas deserve to be heard.', 'I can ask for what my work is worth.', 'I finish what I start.', 'I am building something I am proud of.', 'I learn fast and I ask good questions.', 'I can lead in my own way.', 'Saying I am good at this is not bragging.', 'I am allowed to be ambitious and kind.'] },
  { h: 'Body', note: 'respect first, love when it comes', lines: ['My body carries me through every day.', 'I take care of my body with love.', 'I move because it feels good, not to punish myself.', 'My worth is not a number on a scale.', 'I rest when my body asks.', 'I dress for comfort and for joy.', 'I listen to my body without judging it.', 'I am more than how I look today.'] },
  { h: 'Motherhood and caring for others', note: 'when you give a lot', lines: ['I am a good mother on the messy days too.', 'Taking care of me helps me take care of them.', 'I do not have to do it all to be enough.', 'I can ask for help and still be strong.', 'My children need a present mother, not a perfect one.', 'Rest is part of caring for my family.', 'I am allowed time that is only mine.', 'I am doing better than I give myself credit for.'] },
  { h: 'Hard seasons', note: 'breakups, loss, burnout', lines: ['This is a hard chapter, not the whole story.', 'I can feel this and still get through today.', 'I have survived hard days before.', 'I am allowed to go slowly.', 'I let people who love me help.', 'Healing is not a straight line.', 'One small step today is enough.', 'I will be kind to myself until this passes.'] },
  { h: 'Boundaries', note: 'saying no without guilt', lines: ['No is a full sentence.', 'I can disappoint someone and still be a good person.', 'I protect my energy with ease.', 'I choose who gets my time.', 'I do not have to explain my limits.', 'People who respect me respect my no.', 'I stop saying sorry for things that are not my fault.', 'My peace is a priority.'] },
  { h: 'Peace and self-trust', note: 'for anxious days', lines: ['I am calm, safe and grounded.', 'I release what I cannot control.', 'I breathe in calm and breathe out worry.', 'I trust the timing of my life.', 'I move slowly and with intention.', 'My mind can be quiet.', 'I am at peace with my past.', 'I am learning to trust myself again.'] },
];

const FAQ = [
  {
    q: 'What is a good positive affirmation for women?',
    a: 'One that feels almost true for you today and points to how you want to act, such as "I can be nervous and still speak up" or "I can ask for what my work is worth". Short, present tense and believable works best.',
  },
  {
    q: 'How do I use daily affirmations for women?',
    a: 'Pick 3 lines for the season you are in. Say them slowly once a day at the same time, like at the mirror or before checking your phone, and keep them for a week before changing.',
  },
  {
    q: 'Do affirmations really work?',
    a: 'It depends on the kind. A 2009 study found that repeating a big positive line made people with low self-esteem feel worse. Reflecting on your own values, a different kind of self-affirmation, showed small but reliable positive effects across 144 experimental tests. Believable lines plus a values question are the safer mix.',
  },
  {
    q: 'Can affirmations help with anxiety?',
    a: 'Calming lines can help you pause, but they are not treatment. If anxiety is constant or stops you from living your life, talk to a doctor or therapist.',
  },
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-03', modified: '2026-12-03', image };
  return (
    <GuideShell
      path={path}
      crumb="Affirmations for women"
      title="56 positive affirmations for women, by situation"
      lede="Affirmations work best when they fit the day you are actually having. These are grouped by real situations, from a pay talk to a hard breakup, and written to be believable on a normal day."
      updated={{ label: 'Updated', iso: g.modified, text: 'December 3, 2026' }}
      schema={[articleSchema(g), faqSchema(FAQ)]}
    >
      <div className="aff-answer">
        <p>
          <strong>Quick answer</strong>{' '}Choose 3 affirmations below that fit the season you are in and feel almost true. Say them once a day, slowly, and add one
          question: &quot;What matters most to me today?&quot; Swap one line a week.
        </p>
      </div>

      <section id="situations">
        <h2>Pick affirmations by the day you are having</h2>
        <Figure
          name="affirmations-for-women-situations"
          alt="Hand-drawn guide to affirmations for women by situation: confidence, work, body, motherhood, hard seasons, boundaries and peace, with one example line each"
          title="Affirmations for women by situation"
        />
        <p>Read the headings first and start with the one that matches this week. You do not need all 56.</p>
      </section>

      <section id="list">
        <h2>56 positive affirmations for women</h2>
        {LISTS.map((l) => (
          <div key={l.h}>
            <h3>
              {l.h} affirmations for women <span style={{ fontWeight: 400 }}>({l.note})</span>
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
        title="Your lines, in your own voice"
        text="Affirmella has confidence, career, glow-up and peace categories to start from. Edit a line until it fits, record it, and play your list every morning."
      />

      <section id="routine">
        <h2>A 1-minute daily affirmation routine</h2>
        <ol>
          <li>
            <strong>Same time, same place.</strong>{' '}The mirror after brushing your teeth, or with your first drink of the day.
          </li>
          <li>
            <strong>Three lines, slowly.</strong>{' '}Out loud if you can, or in your recorded voice.
          </li>
          <li>
            <strong>One value question.</strong>{' '}&quot;What matters most to me today?&quot; Answer in one sentence.
          </li>
          <li>
            <strong>One small act.</strong>{' '}The thing the line points to: send the email, take the walk, say the no.
          </li>
        </ol>
        <p>
          A longer version is in the <Link href="/affirmations/morning" title="morning affirmations">morning affirmations</Link> guide.
        </p>
      </section>

      <section id="research">
        <h2>What research says about affirmations</h2>
        <ul>
          <li>
            <strong>Big lines can backfire.</strong>{' '}In a 2009 study (
            <a href={STUDIES.wood2009.url} target="_blank" rel="noopener noreferrer" title={STUDIES.wood2009.label}>
              Wood, Perunovic and Lee
            </a>
            ), people with low self-esteem who repeated &quot;I&apos;m a lovable person&quot; felt worse than those who did not.
          </li>
          <li>
            <strong>Values reflection helps a little, reliably.</strong>{' '}A meta-analysis of 144 experimental tests (
            <a href={STUDIES.epton2015.url} target="_blank" rel="noopener noreferrer" title={STUDIES.epton2015.label}>
              Epton and colleagues, 2015
            </a>
            ) found small positive effects of reflecting on your values on health intentions and behaviour.
          </li>
        </ul>
        <p>
          Studies like these are not split by gender, so nothing here is a &quot;women-only&quot; effect. The lines are simply grouped by common situations; use any that
          fit you.
        </p>
      </section>

      <section id="rewrite">
        <h2>Make any affirmation believable</h2>
        <Figure
          name="affirmations-for-women-rewrite"
          alt="Hand-drawn rewrites of affirmations for women: I am fearless becomes I can be nervous and still speak up, I love my body becomes my body carries me through every day"
          title="Affirmations for women: from too big to believable"
        />
        <table>
          <thead>
            <tr>
              <th>Too big</th>
              <th>Believable</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>I am fearless.</td><td>I can be nervous and still speak up.</td></tr>
            <tr><td>I love my body.</td><td>My body carries me through every day.</td></tr>
            <tr><td>I am the perfect mother.</td><td>I am a good mother on the messy days too.</td></tr>
            <tr><td>I am completely over it.</td><td>This is a hard chapter, not the whole story.</td></tr>
          </tbody>
        </table>
        <p>
          For more on lines that do not backfire, see{' '}
          <Link href="/affirmations/self-love" title="self-love affirmations">self-love affirmations</Link>. If you are struggling every day, please talk to a doctor,
          a therapist or a local crisis line; affirmations are a small habit, not a replacement for care.
        </p>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote
        sources={[STUDIES.wood2009, STUDIES.epton2015]}
        how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Some lines come from the confidence, career, glow-up and peace categories in the app; the rest were written for this page. The images are drawn for this article."
      />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
