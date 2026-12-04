// SEO: "369 method" 2.9k/mo US (KD 0), + "369 manifestation method" 1.6k, "3 6 9 method" 1.6k, "369 manifestation" 1.3k, "369 rule" 1.3k,
// "369 example" 590 (KP + DFS 2026-12-02).
// SERP read 2026-12-02: Calm, HowStuffWorks, ClickUp, Bustle, Reclaim, The List, 101 Planners. All repeat the Tesla quote (unverified) and the
// basic 3-6-9 schedule. Gaps: honest note on the Tesla quote and on evidence, what to do when you miss a session, 33 vs 45 days, real example
// lines per goal, and a tracker. App facts: manifest-app/content/methods.json id "369" (Morning 3 / Afternoon 6 from 12:00 / Night 9 from 18:00,
// 33-day program, free).
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = '/methods/369-method';
const title = 'The 369 Method: How to Do It, With Examples';
const description =
  'How to do the 369 manifestation method: write one line 3 times in the morning, 6 in the afternoon, 9 at night, for 33 days. Examples, tips and mistakes.';

export const metadata: Metadata = guideMetadata({
  path,
  title,
  description,
  keywords: ['369 method', '369 manifestation method', '3 6 9 method', '369 rule', '369 method examples'],
  image: '/affirmella/guides/369-method-3-6-9.webp',
});

const EXAMPLES: { goal: string; line: string }[] = [
  { goal: 'Money', line: 'I am so grateful now that I have $5,000 saved and I feel safe with money.' },
  { goal: 'Career', line: 'I am so happy now that I work as a nurse in a team that respects me.' },
  { goal: 'Study', line: 'I am so grateful now that I passed my exam and I know I earned it.' },
  { goal: 'Love', line: 'I am so happy now that I am in a calm, kind relationship.' },
  { goal: 'Health', line: 'I am so grateful now that I run 5 km and my body feels strong.' },
  { goal: 'Self-worth', line: 'I am enough as I am, and I treat myself like someone I love.' },
];

const FAQ = [
  {
    q: 'What is the 369 method?',
    a: 'A manifestation routine where you write one goal sentence 3 times in the morning, 6 times in the afternoon and 9 times at night, usually for 33 or 45 days.',
  },
  {
    q: 'How long do you do the 369 method?',
    a: 'Most people do 33 days. Some do 45. Pick one, keep the same sentence the whole time, and decide at the end whether to start a new round.',
  },
  {
    q: 'What if I miss a session?',
    a: 'Do the session when you remember, and carry on. If you miss a whole day, many people restart the count; others just continue. Consistency matters more than a perfect streak.',
  },
  {
    q: 'Did Nikola Tesla invent the 369 method?',
    a: 'No. The method is a recent social media trend. A quote about 3, 6 and 9 is often credited to Tesla, but there is no reliable source showing he said it.',
  },
  {
    q: 'Does the 369 method work?',
    a: 'There is no scientific evidence that writing numbers of lines changes outcomes. What it can do is make you think about one clear goal many times a day, which can help you notice chances and act on them.',
  },
  {
    q: 'Can I do the 369 method on my phone?',
    a: 'Yes. Typing works if you focus on each line. Affirmella has a free 369 counter with morning, afternoon and night parts and a 33-day grid.',
  },
];


export default function Page() {
  const g = { path, title, description, published: '2026-12-02', modified: '2026-12-02', image: '/affirmella/guides/369-method-3-6-9.webp' };
  return (
    <GuideShell
      path={path}
      crumb="369 method"
      title="The 369 method: how to do it, with examples"
      lede="One sentence, written 18 times a day, for 33 days. Here is the full routine, real example lines, and what to do when life gets in the way."
      updated={{ label: 'Updated', iso: g.modified, text: 'December 2, 2026' }}
      schema={[articleSchema(g), faqSchema(FAQ)]}
    >
      <div className="aff-answer">
        <p>
          <strong>Quick answer</strong>{' '}Choose one goal, write it as one present-tense sentence, then write that sentence 3 times in the morning, 6 times in the
          afternoon and 9 times at night, every day for 33 days.
        </p>
      </div>

      <section id="how">
        <h2>How to do the 369 method</h2>
        <Figure name="369-method-3-6-9" alt="Hand-drawn 369 method diagram: 3 lines in the morning, 6 in the afternoon, 9 at night" title="The 369 method in one day" />
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>How many times</th>
              <th>Tip</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Morning</td>
              <td>3</td>
              <td>Right after you wake up, before your phone</td>
            </tr>
            <tr>
              <td>Afternoon (from noon)</td>
              <td>6</td>
              <td>Lunch break; set a reminder</td>
            </tr>
            <tr>
              <td>Night (from 6 pm)</td>
              <td>9</td>
              <td>Before sleep, slowly, feeling each line</td>
            </tr>
          </tbody>
        </table>
        <ol>
          <li>Pick one goal. Only one per round.</li>
          <li>Write it as a short sentence in the present tense, as if it already happened.</li>
          <li>Use the same notebook (or the same counter in an app) for the whole round.</li>
          <li>Write slowly. Picture it for a second after each line.</li>
          <li>Repeat for 33 days. Keep the sentence the same the whole time.</li>
        </ol>
      </section>

      <AppCta
        title="Free 369 counter in Affirmella"
        text="Tap after each line you write. The counter switches between Morning 3, Afternoon 6 and Night 9 by the time of day, and a 33-day grid shows your streak, with a grace day if you miss one."
      />

      <section id="examples">
        <h2>369 method examples</h2>
        <table>
          <thead>
            <tr>
              <th>Goal</th>
              <th>Example line</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map((e) => (
              <tr key={e.goal}>
                <td>{e.goal}</td>
                <td>&quot;{e.line}&quot;</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Change the details to your own. A specific number or name beats a vague wish.</p>
      </section>

      <section id="write">
        <h2>How to write your 369 line</h2>
        <ul>
          <li>
            <strong>Present tense:</strong>{' '}&quot;I have&quot;, &quot;I am&quot;, not &quot;I will&quot; or &quot;I want&quot;.
          </li>
          <li>
            <strong>Add a feeling:</strong>{' '}&quot;...and I feel safe&quot;, &quot;...and I am proud&quot;.
          </li>
          <li>
            <strong>Keep it short:</strong>{' '}you will write it 594 times over 33 days.
          </li>
          <li>
            <strong>Start with thanks if it helps:</strong>{' '}&quot;I am so grateful now that...&quot; is a common opener.
          </li>
        </ul>
      </section>

      <Figure name="369-method-33-days" alt="Hand-drawn grid of 33 days for the 369 method, 18 lines a day, 594 lines in total" title="369 method 33-day tracker" />
      <section id="mistakes">
        <h2>Common 369 method mistakes</h2>
        <ul>
          <li>
            <strong>Changing the sentence every few days.</strong>{' '}Pick one and stay with it for the round.
          </li>
          <li>
            <strong>Several goals at once.</strong>{' '}Do one round per goal.
          </li>
          <li>
            <strong>Rushing the lines.</strong>{' '}18 fast lines while scrolling does little. Slow down.
          </li>
          <li>
            <strong>Quitting after one missed day.</strong>{' '}Do it when you remember and keep going.
          </li>
          <li>
            <strong>Only writing.</strong>{' '}Add one small real action toward the goal each week.
          </li>
        </ul>
      </section>

      <section id="day">
        <h2>What a full 369 day looks like</h2>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>What you do</th>
              <th>Takes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>7:30 am</td>
              <td>Write the line 3 times before checking messages. Read it once out loud.</td>
              <td>2 minutes</td>
            </tr>
            <tr>
              <td>1:00 pm</td>
              <td>Write it 6 times on your lunch break. Picture one moment of the goal being true.</td>
              <td>3 minutes</td>
            </tr>
            <tr>
              <td>9:30 pm</td>
              <td>Write it 9 times, slowly. Note one small thing you did today toward it.</td>
              <td>5 minutes</td>
            </tr>
          </tbody>
        </table>
        <p>About 10 minutes a day in total. Set three phone reminders on day one so you do not have to remember.</p>
      </section>

      <section id="tracker">
        <h2>369 method tracker: your first week</h2>
        <p>Copy this into your notebook, or tick it in the app. Write a short note each night: one real action you took toward the goal.</p>
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Morning 3</th>
              <th>Afternoon 6</th>
              <th>Night 9</th>
              <th>One action today</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5, 6, 7].map((d) => (
              <tr key={d}>
                <td>Day {d}</td>
                <td>☐</td>
                <td>☐</td>
                <td>☐</td>
                <td></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="research">
        <h2>What research says that helps the 369 method</h2>
        <p>No study has tested the 369 method itself. Three findings from goal research fit it well:</p>
        <ul>
          <li>
            <strong>Write your progress down.</strong>{' '}A 2016 meta-analysis of 138 studies (<a href={STUDIES.harkin2016.url} target="_blank" rel="noopener noreferrer" title={STUDIES.harkin2016.label}>Harkin and colleagues</a>) found that monitoring progress helped people
            reach goals, more so when it was physically recorded or shared. The night note in the tracker above does that.
          </li>
          <li>
            <strong>Choose a line you can believe.</strong>{' '}In a 2009 study (<a href={STUDIES.wood2009.url} target="_blank" rel="noopener noreferrer" title={STUDIES.wood2009.label}>Wood, Perunovic and Lee</a>), people with low self-esteem felt worse after repeating
            &quot;I&apos;m a lovable person&quot;. If your 369 line feels like a lie, soften it: &quot;I am becoming...&quot;.
          </li>
          <li>
            <strong>Plan for the obstacle.</strong>{' '}Nurses who spent 3 weeks naming a wish, its obstacle and an if-then plan reported less stress than two
            control groups (<a href={STUDIES.gollwitzer2018.url} target="_blank" rel="noopener noreferrer" title={STUDIES.gollwitzer2018.label}>Gollwitzer and colleagues, 2018</a>). Add one if-then plan under your 369 line.
          </li>
        </ul>
      </section>

      <section id="compare">
        <h2>369 vs 55x5 vs scripting</h2>
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>How it works</th>
              <th>How long</th>
              <th>Good when</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>369</td>
              <td>One line: 3 in the morning, 6 in the afternoon, 9 at night</td>
              <td>33 days</td>
              <td>You want a steady daily habit</td>
            </tr>
            <tr>
              <td>55x5</td>
              <td>One short line 55 times a day</td>
              <td>5 days</td>
              <td>You want a short, intense push</td>
            </tr>
            <tr>
              <td>33x3</td>
              <td>One line 33 times a day</td>
              <td>3 days</td>
              <td>You want to try the idea quickly</td>
            </tr>
            <tr>
              <td>Scripting</td>
              <td>A page about your goal as if it already happened</td>
              <td>Any day</td>
              <td>You think better in stories than in one line</td>
            </tr>
          </tbody>
        </table>
        <p>All four are guided in Affirmella; 369 and scripting are free, 55x5 and 33x3 are in Pro.</p>
      </section>

      <section id="troubleshooting">
        <h2>369 method problems and fixes</h2>
        <table>
          <thead>
            <tr>
              <th>Problem</th>
              <th>Fix</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>I keep forgetting the afternoon</td>
              <td>Tie it to lunch, not to a time. Set a reminder for 12:30.</td>
            </tr>
            <tr>
              <td>Writing 9 lines at night feels like homework</td>
              <td>Write slower and picture one scene; quality over speed.</td>
            </tr>
            <tr>
              <td>The line feels fake</td>
              <td>Change it on day 1 to something you can almost believe, then keep it.</td>
            </tr>
            <tr>
              <td>33 days passed and nothing changed</td>
              <td>Look at your night notes: which actions moved you? Start a new round with a smaller, clearer goal.</td>
            </tr>
            <tr>
              <td>I want to manifest two things</td>
              <td>Run two rounds one after the other, not at the same time.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="honest">
        <h2>Tesla, and what the evidence says</h2>
        <p>
          Almost every 369 article quotes Nikola Tesla on &quot;the magnificence of 3, 6 and 9&quot;. There is no reliable source showing he said it, and the method
          itself is a recent social media trend. There is also no scientific evidence that the numbers matter. Treat the 369 method as a focus habit: it makes you
          think about one clear goal many times a day, and that part is useful.
        </p>
        <p>
          Pairs well with: a <Link href="/vision-board/how-to-make-a-vision-board" title="vision board">vision board</Link> for the same goal, and{' '}
          <Link href="/free-affirmation-app" title="affirmations in your own voice">affirmations in your own voice</Link>.
        </p>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote sources={[STUDIES.harkin2016, STUDIES.wood2009, STUDIES.gollwitzer2018]} how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Facts about the app come from the app itself. The images are drawn for this article. The note on the Tesla quote reflects that no reliable source for it was found." />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
