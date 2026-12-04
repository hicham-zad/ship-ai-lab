// SEO (Google Ads Keyword Planner via ElixRank, US, 2026-12-02, research/kp-1203/aff-us.csv): "how to manifest" 8,100/mo, "how do i manifest" 8,100,
// "how to manifest something" 5,400, "how do you manifest something" 5,400, "manifestation examples" 4,400.
// SERP read 2026-12-02: Bustle, AOL/Yahoo syndication, HowStuffWorks, TheHealthy, BetterUp, Insight Timer, Peloton, 101 Planners. Common steps: get
// specific, write it down, visualize, believe, act. Several say outright there is no scientific evidence. Gap: the steps that DO have research behind
// them (obstacle + if-then plan: Gollwitzer 2018; tracking: Harkin 2016), what only-imagining does (Sevincer 2020), the real risk (Dixon 2023),
// worked examples, and red flags. Evidence statement: Wikipedia, Law of attraction (New Thought).
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = '/manifestation/how-to-manifest';
const title = 'How to Manifest Something: 6 Steps That Hold Up';
const description =
  'How to manifest something in 6 steps: get specific, write it, picture it with the obstacle, plan if-then, act and track. Examples and honest evidence.';
const image = '/affirmella/guides/how-to-manifest-6-steps.webp';

export const metadata: Metadata = guideMetadata({
  path,
  title,
  description,
  image,
  keywords: ['how to manifest', 'how to manifest something', 'how do i manifest', 'manifestation examples', 'how to manifest what you want'],
});

const EXAMPLES: string[][] = [
  ['A new job', 'A product designer role in my city by June', 'I freeze in interviews', 'If I get an interview invite, I practise 3 answers out loud that evening', 'Apply to 2 roles this week'],
  ['More money', '3,000 saved by the end of the year', 'I spend on payday', 'If it is payday, I move savings before I open any shop app', 'Set up the transfer today'],
  ['A calmer life', 'Bed by 10:30 on weeknights', 'I scroll in bed', 'If it is 10 pm, my phone goes on the kitchen charger', 'Buy a cheap alarm clock'],
  ['Better grades', 'A B+ or higher in biology this term', 'I re-read instead of testing myself', 'If I finish a lesson, I write 5 questions from memory', 'Make tonight\'s 5 questions'],
  ['A relationship', 'Meet new people who share my interests', 'I stay home on weekends', 'If it is Saturday, I go to one class, club or event', 'Look up one local group'],
];

const FAQ = [
  {
    q: 'How do I manifest something?',
    a: 'Decide on one specific goal, write it in the present tense, picture having it and the main obstacle in your way, make an if-then plan for that obstacle, then act on it daily and track progress. The thinking steps help you start; the actions get the result.',
  },
  {
    q: 'Does manifesting really work?',
    a: 'There is no scientific evidence that thoughts attract things on their own. What research does support is the part most manifesting methods include: a clear goal, picturing the obstacle, an if-then plan, and tracking progress.',
  },
  {
    q: 'How long does it take to manifest something?',
    a: 'No one can give an honest number of days. A goal you can act on weekly, like saving or applying for jobs, shows progress in weeks; bigger goals take months. Track the actions, not the waiting.',
  },
  {
    q: 'What is the fastest way to manifest?',
    a: 'Pick something small and specific you can act on today, make one if-then plan for the obstacle, and do the first action now. Fast results come from small goals, not from stronger wishing.',
  },
  {
    q: 'Can manifesting be harmful?',
    a: 'It can be if it replaces action or care. A 2023 study linked strong manifestation beliefs with more interest in risky investments and more past bankruptcy. Never skip medical care, money advice or safety steps because you are manifesting.',
  },
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-03', modified: '2026-12-03', image };
  return (
    <GuideShell
      path={path}
      crumb="How to manifest"
      title="How to manifest something: 6 steps that hold up"
      lede="Most guides say: get specific, believe, and wait. Here are the manifesting steps that research on goals actually supports, five worked examples, and the red flags to watch for."
      updated={{ label: 'Updated', iso: g.modified, text: 'December 3, 2026' }}
      schema={[articleSchema(g), faqSchema(FAQ)]}
    >
      <div className="aff-answer">
        <p>
          <strong>Quick answer</strong>{' '}To manifest something: choose one specific goal, write it in the present tense, picture having it <em>and</em>{' '}the obstacle
          in the way, make an if-then plan, then act daily and track progress. The wishing gets you started; the plan and the action do the work.
        </p>
      </div>

      <section id="what">
        <h2>What manifesting means</h2>
        <p>
          Manifesting comes from the New Thought idea of the law of attraction: that focused thoughts bring matching things into your life. Encyclopedias note there is
          no empirical scientific evidence for that claim (
          <a href={STUDIES.loaWiki.url} target="_blank" rel="noopener noreferrer" title={STUDIES.loaWiki.label}>
            law of attraction
          </a>
          ). People still find the practice useful, and parts of it overlap with well-studied goal habits. This guide keeps those parts.
        </p>
      </section>

      <section id="steps">
        <h2>How to manifest something in 6 steps</h2>
        <Figure
          name="how-to-manifest-6-steps"
          alt="Hand-drawn 6 steps to manifest something: get specific, write it in the present tense, picture it with the obstacle, make an if-then plan, act daily, track progress"
          title="How to manifest something in 6 steps"
        />
        <ol>
          <li>
            <strong>Get specific.</strong>{' '}Not &quot;more money&quot; but &quot;3,000 saved by December&quot;. One goal at a time.
          </li>
          <li>
            <strong>Write it in the present tense.</strong>{' '}&quot;I am saving 250 a month.&quot; Keep it believable; big lines you do not believe can make you feel
            worse (
            <a href={STUDIES.wood2009.url} target="_blank" rel="noopener noreferrer" title={STUDIES.wood2009.label}>
              Wood and colleagues, 2009
            </a>
            ).
          </li>
          <li>
            <strong>Picture it, then picture the obstacle.</strong>{' '}Spend a minute on how it feels to have it, then name the main thing inside you that gets in the
            way: a habit, a fear, a time you give up.
          </li>
          <li>
            <strong>Make an if-then plan.</strong>{' '}&quot;If [obstacle happens], then I will [action].&quot; This is the step studies support most.
          </li>
          <li>
            <strong>Act daily, even small.</strong>{' '}One action a day that the goal points to. Ten minutes counts.
          </li>
          <li>
            <strong>Track progress on paper.</strong>{' '}A tick a day or a number a week. Writing progress down is linked with reaching goals.
          </li>
        </ol>
      </section>

      <section id="examples">
        <h2>Manifestation examples, worked through</h2>
        <Figure
          name="manifest-wish-to-plan"
          alt="Hand-drawn manifestation example from wish to plan: a new job becomes a specific role by June, the obstacle is freezing in interviews, the if-then plan is practising 3 answers"
          title="Manifestation example: from wish to plan"
        />
        <table>
          <thead>
            <tr>
              <th>Wish</th>
              <th>Specific</th>
              <th>Obstacle</th>
              <th>If-then plan</th>
              <th>First action</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map((r) => (
              <tr key={r[0]}>
                {r.map((c) => (
                  <td key={c}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <AppCta
        title="Keep the goal in front of you"
        text="Affirmella lets you write your goal lines, record them in your own voice and play them every morning, with a 7-tile vision board for the picture side. Free, offline, no account."
      />

      <section id="research">
        <h2>What research says about manifesting</h2>
        <ul>
          <li>
            <strong>Only imagining the dream can lower effort.</strong>{' '}Work on positive fantasies (
            <a href={STUDIES.sevincer2020.url} target="_blank" rel="noopener noreferrer" title={STUDIES.sevincer2020.label}>
              Sevincer, Wagner and Oettingen, 2020
            </a>
            ) found that people who only imagine the perfect future tend to put in less effort.
          </li>
          <li>
            <strong>Wish + obstacle + plan helps.</strong>{' '}In a{' '}
            <a href={STUDIES.gollwitzer2018.url} target="_blank" rel="noopener noreferrer" title={STUDIES.gollwitzer2018.label}>
              2018 study
            </a>
            , nurses who named a wish, its obstacle and an if-then plan for 3 weeks reported less stress than two control groups.
          </li>
          <li>
            <strong>Tracking helps.</strong>{' '}A meta-analysis of 138 studies (
            <a href={STUDIES.harkin2016.url} target="_blank" rel="noopener noreferrer" title={STUDIES.harkin2016.label}>
              Harkin and colleagues, 2016
            </a>
            ) found that monitoring goal progress promotes reaching goals, more so when progress is physically recorded.
          </li>
          <li>
            <strong>Belief alone has a cost.</strong>{' '}In 3 studies with 1,023 people (
            <a href={STUDIES.dixon2023.url} target="_blank" rel="noopener noreferrer" title={STUDIES.dixon2023.label}>
              Dixon, Hornsey and Hartley, 2023
            </a>
            ), strong manifestation believers saw themselves as more successful, but were more drawn to risky investments and more likely to have experienced
            bankruptcy.
          </li>
        </ul>
      </section>

      <section id="methods">
        <h2>Popular manifesting methods, and where they fit</h2>
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>What you do</th>
              <th>Which step it helps</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><Link href="/methods/369-method" title="369 method">369 method</Link></td>
              <td>Write one line 3, 6 and 9 times a day</td>
              <td>Step 2, writing the goal</td>
            </tr>
            <tr>
              <td><Link href="/methods/law-of-assumption" title="law of assumption">Law of assumption</Link></td>
              <td>Picture one scene of the wish fulfilled before sleep</td>
              <td>Step 3, picturing it</td>
            </tr>
            <tr>
              <td><Link href="/vision-board/ideas" title="vision board ideas">Vision board</Link></td>
              <td>Pictures and words for your goals</td>
              <td>Steps 1 and 3, if each tile has an action</td>
            </tr>
            <tr>
              <td><Link href="/affirmations/morning" title="morning affirmations">Affirmations</Link></td>
              <td>Short believable lines said daily</td>
              <td>Step 2, and starting the day</td>
            </tr>
          </tbody>
        </table>
        <p>None of them replaces steps 4 to 6. Pair whichever you like with an if-then plan and a tracker.</p>
      </section>

      <section id="red-flags">
        <h2>Manifesting red flags</h2>
        <ul>
          <li>Being told to skip a doctor, a lawyer or a financial adviser and &quot;trust the universe&quot;.</li>
          <li>Being sold a course, crystal or &quot;signal&quot; that promises a result if you pay.</li>
          <li>Putting savings into something risky because you &quot;manifested&quot; it.</li>
          <li>Blaming yourself for illness, loss or bad luck because your thoughts were &quot;wrong&quot;.</li>
        </ul>
        <p>If any of these sound familiar, step back. A goal practice should make you more able to act, not less.</p>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote
        sources={[STUDIES.loaWiki, STUDIES.wood2009, STUDIES.sevincer2020, STUDIES.gollwitzer2018, STUDIES.harkin2016, STUDIES.dixon2023]}
        how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. The examples were written for this page. Facts about the app come from the app itself. The images are drawn for this article."
      />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
