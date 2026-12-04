// SEO: "law of assumption" 9.9k/mo US (KD 0) (KP + DFS 2026-12-02).
// SERP read 2026-12-02: Medium beginner guides, podcasts, course pages, Wikipedia (Neville Goddard). Most pages promise results and skip
// the evidence; none give a short, concrete bedtime routine with examples of "a scene that implies the wish". Gap: plain how-to with scene
// examples, what Goddard actually said (Wikipedia), what research says (no evidence for the law itself; Dixon 2023 on manifestation beliefs,
// Oettingen on positive fantasies), and how to pair it with a plan. App facts: manifest-app/content/methods.json ("assumption": Pro,
// 1/3/5-minute timer, "Tap to start, then close your eyes").
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = '/methods/law-of-assumption';
const title = 'Law of Assumption: What It Is and How to Do It Tonight';
const description =
  'The law of assumption explained: what Neville Goddard taught, a 5-step bedtime routine, 8 scene examples, what research says, and how to add a plan.';
const image = '/affirmella/guides/law-of-assumption-5-steps.webp';

export const metadata: Metadata = guideMetadata({
  path,
  title,
  description,
  image,
  keywords: ['law of assumption', 'neville goddard law of assumption', 'how to use the law of assumption', 'law of assumption vs law of attraction', 'state akin to sleep'],
});

const SCENES: [string, string][] = [
  ['A new job', 'You read the offer email on your phone, then call your mum and hear her say "I knew you would get it".'],
  ['Passing an exam', 'You open the results page and see "Pass", then text your study group a screenshot.'],
  ['Savings goal', 'You open your banking app and see the savings pot at the exact number you want.'],
  ['A trip', 'You hand your passport to the gate agent and hear the boarding announcement for your city.'],
  ['Running 5 km', 'You cross the finish line, check your watch, and your legs feel heavy and happy.'],
  ['A calmer home', 'You walk into a tidy room on a Sunday morning and sit down with coffee, nothing to fix.'],
  ['Confidence at work', 'You finish a presentation and your manager says "That was clear, thank you".'],
  ['Better sleep', 'You wake up before the alarm, rested, and notice you slept through the night.'],
];

const FAQ = [
  {
    q: 'What is the law of assumption?',
    a: 'It is a manifestation idea taught by Neville Goddard, a 20th-century New Thought writer. He taught that you should assume the feeling of your wish already being fulfilled, and that a persistent assumption shapes your life. There is no scientific evidence that it works as a law.',
  },
  {
    q: 'How is the law of assumption different from the law of attraction?',
    a: 'The law of attraction is usually explained as attracting what you think about. Goddard focused on assuming a state: feeling as if the wish is already true, often in a drowsy state before sleep, rather than on willpower or repeated positive thinking.',
  },
  {
    q: 'What is SATS?',
    a: 'SATS stands for "state akin to sleep", the drowsy, half-asleep state Goddard recommended for imagining a short scene that implies your wish came true.',
  },
  {
    q: 'How long should I do it?',
    a: 'A few minutes is enough. Many people loop one short scene for 1 to 5 minutes as they fall asleep. In Affirmella the law of assumption timer has 1, 3 and 5-minute options.',
  },
  {
    q: 'Does the law of assumption work?',
    a: 'There is no controlled research showing it does. Research on goals suggests that imagining a good outcome feels nice but works better when you also name the obstacle and plan the next step, which is why this guide pairs the bedtime scene with a short morning plan.',
  },
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-02', modified: '2026-12-02', image };
  return (
    <GuideShell
      path={path}
      crumb="Law of assumption"
      title="Law of assumption: what it is and how to do it tonight"
      lede="The law of assumption says you change your life by living, in your imagination, as if the wish is already true. Here is what its teacher actually said, a simple bedtime routine, and an honest look at the evidence."
      updated={{ label: 'Updated', iso: g.modified, text: 'December 2, 2026' }}
      schema={[articleSchema(g), faqSchema(FAQ)]}
    >
      <div className="aff-answer">
        <p>
          <strong>Quick answer</strong>{' '}The law of assumption is Neville Goddard&apos;s idea that you should &quot;assume the feeling of the wish fulfilled&quot;. In
          practice: before sleep, when you are drowsy, replay one short scene that would only happen if your wish came true. There is no scientific evidence for it,
          so use it as a calm bedtime ritual and pair it with a real plan.
        </p>
      </div>

      <section id="what">
        <h2>What is the law of assumption?</h2>
        <p>
          The law of assumption comes from{' '}
          <a href={STUDIES.goddardWiki.url} target="_blank" rel="noopener noreferrer" title={STUDIES.goddardWiki.label}>
            Neville Goddard
          </a>{' '}
          (1905 to 1972), a writer and speaker born in Barbados who taught in the New Thought movement. It was his main method for manifestation. He argued that to
          change your circumstances you must &quot;assume the feeling of the wish fulfilled&quot;: feel, in your mind, that you already have what you want.
        </p>
        <p>
          One line of his is quoted often: &quot;an assumption, though false, if persisted in, will harden into fact.&quot; Unlike New Thought teachers who leaned on
          willpower, Goddard put the work in a drowsy, half-asleep state he called the <strong>state akin to sleep</strong>{' '}(SATS). His short books{' '}
          <em>Feeling Is the Secret</em>{' '}(1944) and <em>The Power of Awareness</em>{' '}(1952) are where most people start.
        </p>
      </section>

      <section id="how">
        <h2>How to do the law of assumption in 5 steps</h2>
        <Figure
          name="law-of-assumption-5-steps"
          alt="Hand-drawn 5 steps of the law of assumption: pick one wish, choose a scene that implies it, make it short and sensory, loop it in a drowsy state, act from it the next day"
          title="Law of assumption in 5 steps"
        />
        <ol>
          <li>
            <strong>Pick one wish.</strong>{' '}One at a time. &quot;A job I like by spring&quot; works better than five wishes at once.
          </li>
          <li>
            <strong>Choose a scene that implies it is done.</strong>{' '}Not the wish itself, but a moment that would only happen after it came true: a phone call, a
            message, a sentence someone says to you.
          </li>
          <li>
            <strong>Make it short and sensory.</strong>{' '}A few seconds long. What do you see, hear, hold? Who is there? Keep it the same every night.
          </li>
          <li>
            <strong>Loop it when you are drowsy.</strong>{' '}In bed, lights off, let your body relax until you feel heavy. Replay the scene again and again for 1 to 5
            minutes, until you drift off.
          </li>
          <li>
            <strong>Act from it the next day.</strong>{' '}Ask: what would the person who already has this do today? Do one small thing.
          </li>
        </ol>
      </section>

      <section id="scenes">
        <h2>8 law of assumption scene examples</h2>
        <p>A good scene is short, specific and implies the end result. Borrow one and change the details to fit your life.</p>
        <table>
          <thead>
            <tr>
              <th>Wish</th>
              <th>Scene to replay</th>
            </tr>
          </thead>
          <tbody>
            {SCENES.map(([w, s]) => (
              <tr key={w}>
                <td>{w}</td>
                <td>{s}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <AppCta
        title="A bedtime timer for the law of assumption"
        text="Affirmella's law of assumption method gives you a 1, 3 or 5-minute timer: tap to start, close your eyes, and live one scene before sleep. It is part of Pro."
      />

      <section id="compare">
        <h2>Law of assumption vs law of attraction</h2>
        <Figure
          name="law-of-assumption-vs-attraction"
          alt="Hand-drawn comparison of the law of assumption and the law of attraction: feeling the wish as done in a drowsy state versus thinking positively to attract it"
          title="Law of assumption vs law of attraction"
        />
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Law of assumption</th>
              <th>Law of attraction</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Core idea</td>
              <td>Assume the feeling of the wish fulfilled</td>
              <td>Positive or negative thoughts attract matching experiences</td>
            </tr>
            <tr>
              <td>Main practice</td>
              <td>One scene, felt as real, often before sleep</td>
              <td>Positive thinking, affirmations, visualising</td>
            </tr>
            <tr>
              <td>Linked to</td>
              <td>Neville Goddard</td>
              <td>New Thought writers; later the book and film The Secret</td>
            </tr>
            <tr>
              <td>Evidence</td>
              <td colSpan={2}>No controlled research supports either as a law</td>
            </tr>
          </tbody>
        </table>
        <p>
          It also pairs with other methods: the <Link href="/methods/369-method" title="369 method">369 method</Link>{' '}gives you a daily line to write, and scripting
          lets you write the scene out in the present tense before you replay it.
        </p>
      </section>

      <section id="research">
        <h2>What research says</h2>
        <p>
          The{' '}
          <a href={STUDIES.loaWiki.url} target="_blank" rel="noopener noreferrer" title={STUDIES.loaWiki.label}>
            Wikipedia article on the law of attraction
          </a>{' '}
          sums up the evidence plainly: there is no empirical scientific evidence supporting it. Three findings are worth knowing:
        </p>
        <ul>
          <li>
            <strong>Believers feel more successful, and take more risks.</strong>{' '}In 3 studies with 1,023 people,{' '}
            <a href={STUDIES.dixon2023.url} target="_blank" rel="noopener noreferrer" title={STUDIES.dixon2023.label}>
              Dixon, Hornsey and Hartley (2023)
            </a>{' '}
            found over a third endorsed manifestation beliefs. Those people saw themselves as more successful, and were also more drawn to risky investments and more
            likely to have experienced bankruptcy.
          </li>
          <li>
            <strong>Pure positive fantasies can lower effort.</strong>{' '}Research by Gabriele Oettingen and colleagues, summed up in{' '}
            <a href={STUDIES.sevincer2020.url} target="_blank" rel="noopener noreferrer" title={STUDIES.sevincer2020.label}>
              Sevincer, Wagner and Oettingen (2020)
            </a>
            , found that people who only imagine the perfect future tend to put in less effort.
          </li>
          <li>
            <strong>Adding the obstacle and a plan helps.</strong>{' '}In a{' '}
            <a href={STUDIES.gollwitzer2018.url} target="_blank" rel="noopener noreferrer" title={STUDIES.gollwitzer2018.label}>
              2018 study
            </a>
            , nurses who named a wish, its obstacle and an if-then plan for 3 weeks reported less stress than two control groups.
          </li>
        </ul>
        <p>
          So the honest way to use the law of assumption: enjoy the scene at night, then each morning name one obstacle and write one if-then plan. &quot;If I feel like
          skipping the application, then I open the laptop and send just one.&quot;
        </p>
      </section>

      <section id="mistakes">
        <h2>Common mistakes</h2>
        <ul>
          <li>
            <strong>Replaying the wish, not a scene after it.</strong>{' '}&quot;I am rich&quot; is a sentence. Opening the banking app and seeing the number is a scene.
          </li>
          <li>
            <strong>Changing the scene every night.</strong>{' '}Keep one scene for a while so it becomes familiar.
          </li>
          <li>
            <strong>Checking for proof every hour.</strong>{' '}It turns a calm ritual into anxiety. Give it a set time, then get on with the day.
          </li>
          <li>
            <strong>Using it instead of real help.</strong>{' '}Not instead of a doctor, a budget, or a hard conversation. And it cannot make a specific person choose
            you; their choices are theirs.
          </li>
        </ul>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote
        sources={[STUDIES.goddardWiki, STUDIES.loaWiki, STUDIES.dixon2023, STUDIES.sevincer2020, STUDIES.gollwitzer2018]}
        how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Facts about the app come from the app itself. The images are drawn for this article."
      />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
