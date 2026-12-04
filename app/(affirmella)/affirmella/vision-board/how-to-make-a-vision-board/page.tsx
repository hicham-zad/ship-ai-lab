// SEO: "how to make a vision board" 8.1k/mo US (KP 2026-12-02, KD 10), "vision board template free" 880 (KD 11), "vision board 2027".
// SERP read 2026-12-02: Calm (6 steps), MasterClass, Success, Peloton, Notion, PicMonkey, Tom's of Maine. All cover paper boards
// (magazines, glue, cork board) and mention Canva in one line. Gaps we fill: free 2027 templates to download (none of the top 5 has one),
// a phone-first route (lock screen board), a short list of what to put on it per life area, and how to actually use it after day one.
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = '/vision-board/how-to-make-a-vision-board';
const title = 'How to Make a Vision Board + Free 2027 Templates';
const description =
  'Make a vision board in 7 steps, on paper or on your phone. Free 2027 templates: phone wallpaper, printable and desktop. What to put on it, how to use it.';

export const metadata: Metadata = guideMetadata({
  path,
  title,
  description,
  keywords: ['how to make a vision board', 'vision board template free', 'vision board 2027', 'vision board template', 'digital vision board'],
  image: '/affirmella/guides/vision-board-7-steps.webp',
});

const TEMPLATES = [
  { file: 'vision-board-2027-phone-wallpaper', name: 'Phone wallpaper', size: '1080 × 1920', w: 480, h: 853, note: 'Same 7-box layout as the board in the app. Set it as your lock screen.' },
  { file: 'vision-board-2027-printable', name: 'Printable', size: '2400 × 3600 (2:3)', w: 480, h: 720, note: 'Nine life areas. Prints well on Letter or A4.' },
  { file: 'vision-board-2027-desktop', name: 'Desktop wallpaper', size: '1920 × 1080', w: 480, h: 270, note: 'Eight areas with a "word of the year" box in the middle.' },
];

const AREAS: { area: string; ideas: string }[] = [
  { area: 'Health', ideas: 'a photo of the walk, class or meal you want to be normal for you; a water bottle; your sleep time written down' },
  { area: 'Money', ideas: 'the savings number, the debt you want gone, a photo of the thing you are saving for' },
  { area: 'Love and friends', ideas: 'people you want more time with, a place you want to go together, a word for how you want to feel' },
  { area: 'Career or study', ideas: 'the job title, the course, the grade, a photo of the kind of desk or office you want' },
  { area: 'Home', ideas: 'one room that feels finished, plants, a city or street you want to live on' },
  { area: 'Travel', ideas: 'one real trip with a month next to it, not ten dream trips' },
  { area: 'You', ideas: 'a hobby, a skill, a book list, a quote that sounds like you on a good day' },
];


const EXAMPLES: { who: string; picture: string; words: string; obstacle: string; plan: string }[] = [
  { who: 'Student, final year', picture: 'a photo of your graduation hall or a mock diploma', words: 'I pass every exam in June', obstacle: 'phone in the evening', plan: 'If it is 8 pm, then my phone goes in the kitchen and I study for 45 minutes' },
  { who: 'Saving for a move', picture: 'the street or city you want to live in', words: '$3,000 saved by September', obstacle: 'takeaway on weeknights', plan: 'If I want takeaway on a weeknight, then I cook the backup meal and move $15 to savings' },
  { who: 'New job', picture: 'the kind of workplace or team you want', words: 'I work in a team that respects me', obstacle: 'putting off applications', plan: 'If it is Sunday morning, then I send two applications before breakfast' },
  { who: 'Health', picture: 'a 5 km route near home', words: 'I run 5 km without stopping', obstacle: 'tired after work', plan: 'If I get home tired, then I put my shoes on and walk 10 minutes anyway' },
];

const PROMPTS = [
  'What does a normal Tuesday look like at the end of the year?',
  'What do I want to stop doing this year?',
  'Which one habit would change the most if I kept it?',
  'Who do I want to spend more time with?',
  'Where do I want to travel, and in which month?',
  'What number would make me feel safe with money?',
  'What do I want my body to be able to do?',
  'What skill do I want to be able to show someone?',
  'What does my room or home look like when it feels finished?',
  'What do I want to be known for at work or school?',
  'What would I do with one free day a week?',
  'Which goal from last year do I still care about?',
  'What do I want to learn just for fun?',
  'What would make next December feel proud?',
  'What do I want less of: noise, debt, stress, screen time?',
  'Who do I want to help this year?',
  'Which word do I want for the whole year?',
  'What small luxury do I want to make normal?',
  'What scares me a little but would be worth it?',
  'What would the calm version of me do differently?',
];

const FAQ = [
  {
    q: 'What should I put on a vision board?',
    a: 'One or two images per life area that you care about this year: health, money, love, work, home, travel and yourself. Add a few words or numbers next to them, like a savings amount or a date, so the picture points to something real.',
  },
  {
    q: 'How many pictures should a vision board have?',
    a: 'Seven to twelve is enough for most people. More than that and nothing stands out when you look at it for a few seconds.',
  },
  {
    q: 'Can I make a vision board on my phone?',
    a: 'Yes. Save photos into one album, use a template in a photo editor, or use a vision board app, then set the result as your lock screen so you see it every time you pick up the phone.',
  },
  {
    q: 'When is the best time to make a vision board?',
    a: 'Any time you want a reset. Many people make one in late December or January for the new year, and check it again at the middle of the year.',
  },
  {
    q: 'Does a vision board work?',
    a: 'A board does not do anything by itself. It helps you notice your goals more often, which makes it easier to make small choices that move you toward them. Pair it with one action per goal.',
  },
];


export default function Page() {
  const g = { path, title, description, published: '2026-12-02', modified: '2026-12-02', image: '/affirmella/guides/vision-board-7-steps.webp' };
  return (
    <GuideShell
      path={path}
      crumb="How to make a vision board"
      title="How to make a vision board (with free 2027 templates)"
      lede="A vision board is a page of pictures and words that shows the year you want. Here is how to make one in an hour, on paper or on your phone."
      updated={{ label: 'Updated', iso: g.modified, text: 'December 2, 2026' }}
      schema={[articleSchema(g), faqSchema(FAQ)]}
    >
      <div className="aff-answer">
        <p>
          <strong>Quick answer</strong>{' '}Pick 5 to 9 parts of your life, find one picture for each, add a few words or a number, put them on one board, and keep it
          where you look every day, like your lock screen.
        </p>
      </div>

      <section id="templates">
        <h2>Free 2027 vision board templates</h2>
        <p>Download one, then fill the boxes with your own photos in any photo editor, Canva, or by printing it and gluing pictures on top. Free to use, no sign-up.</p>
        <ul className="downloads">
          {TEMPLATES.map((t) => (
            <li key={t.file}>
              <a href={`/affirmella/templates/${t.file}.png`} download title={`Download the 2027 vision board template: ${t.name.toLowerCase()}`}>
                <strong>{t.name}</strong>{' '}({t.size} PNG)
              </a>
              : {t.note}
            </li>
          ))}
        </ul>
      </section>


      <section id="steps">
        <h2>How to make a vision board in 7 steps</h2>
        <Figure name="vision-board-7-steps" alt="Hand-drawn diagram of the 7 steps to make a vision board, from picking life areas to seeing it daily" title="How to make a vision board in 7 steps" />
        <ol>
          <li>
            <strong>Choose the life areas.</strong>{' '}Five to nine is plenty: health, money, love, career, home, travel, friends, learning, you. Skip the ones you do
            not care about this year.
          </li>
          <li>
            <strong>Write one sentence per area.</strong>{' '}&quot;I run 5 km without stopping.&quot; &quot;I have $3,000 saved.&quot; Present tense, as if it is
            already true. This makes picking pictures much faster.
          </li>
          <li>
            <strong>Find one picture for each sentence.</strong>{' '}Your own photos work best, then magazines or Pinterest. Look for the feeling, not a perfect stock
            photo.
          </li>
          <li>
            <strong>Pick a base.</strong>{' '}Poster board or cork board for paper, a template (above) for phone or computer.
          </li>
          <li>
            <strong>Put the most important goal in the biggest spot.</strong>{' '}On our templates that is the top-left box.
          </li>
          <li>
            <strong>Add words and numbers.</strong>{' '}A date, an amount, one word for the year. Short is better.
          </li>
          <li>
            <strong>Put it where you will see it daily.</strong>{' '}Next to the mirror, above the desk, or as your lock screen.
          </li>
        </ol>
        <p>Most people finish in an hour or two. It does not need to be pretty; it needs to be yours.</p>
      </section>

      <section id="phone">
        <h2>Make a vision board on your phone</h2>
        <p>A phone board is the one you will actually look at, because you unlock your phone many times a day. Three ways:</p>
        <ul>
          <li>
            <strong>Photo album:</strong>{' '}save your pictures into one album called &quot;2027&quot; and open it each morning. Free, but nothing to set as a
            wallpaper.
          </li>
          <li>
            <strong>Template + editor:</strong>{' '}open the phone wallpaper template above in any photo editor or Canva, drop a photo into each box, save, and set it
            as your lock screen.
          </li>
          <li>
            <strong>A vision board app:</strong>{' '}tap a box, pick a photo, done. More in our guide to a{' '}
            <Link href="/vision-board/digital-vision-board-app" title="digital vision board on your phone">digital vision board on your phone</Link>.
          </li>
        </ul>
      </section>

      <AppCta
        title="Make it in Affirmella"
        text="The board in the app has 7 boxes on a 2:3 page, the same layout as the phone template. Tap a box to add a photo or a few words, then save it as an image or share it. Free, offline, no account."
      />

      <section id="what">
        <h2>What to put on a vision board</h2>
        <Figure name="vision-board-what-to-put-on-it" alt="Hand-drawn 7-box vision board layout with health, money, love, career, home, travel and you, and an idea for each" title="What to put on a vision board" />
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Ideas</th>
            </tr>
          </thead>
          <tbody>
            {AREAS.map((a) => (
              <tr key={a.area}>
                <td>{a.area}</td>
                <td>{a.ideas}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Words help too. Write one line for each picture, like the affirmations in our{' '}
          <Link href="/methods/369-method" title="369 method guide">369 method guide</Link>.
        </p>
      </section>

      <section id="research">
        <h2>Does a vision board work? What the research says</h2>
        <p>
          There are no good studies on vision boards themselves. There is solid research on the habits a board can support, and it points one way: pictures of the
          goal help most when you also plan for what gets in the way.
        </p>
        <ul>
          <li>
            <strong>Dreaming alone can backfire.</strong>{' '}A 2020 paper by <a href={STUDIES.sevincer2020.url} target="_blank" rel="noopener noreferrer" title={STUDIES.sevincer2020.label}>Sevincer, Wagner and Oettingen</a> sums up earlier research: positive fantasies about an
            ideal future predicted less effort and less success, not more. A board that only shows the dream can work the same way.
          </li>
          <li>
            <strong>Wish, then obstacle, then plan.</strong>{' '}In a <a href={STUDIES.gollwitzer2018.url} target="_blank" rel="noopener noreferrer" title={STUDIES.gollwitzer2018.label}>2018 study</a>, nurses who practised a short exercise every day for 3 weeks (name the wish, picture the
            best outcome, picture the obstacle, make an if-then plan) reported less stress and more work engagement than two control groups.
          </li>
          <li>
            <strong>Tracking helps.</strong>{' '}A <a href={STUDIES.harkin2016.url} target="_blank" rel="noopener noreferrer" title={STUDIES.harkin2016.label}>2016 meta-analysis of 138 studies</a> with almost 20,000 people found that monitoring progress helped people reach their
            goals, and the effect was larger when progress was written down or shared.
          </li>
        </ul>
        <p>
          So the useful version of a vision board has three things for each picture: the goal, the obstacle, and one if-then plan. Then you check it every week.
        </p>
      </section>

      <section id="examples">
        <h2>Vision board examples (with the obstacle and the plan)</h2>
        <table>
          <thead>
            <tr>
              <th>Goal</th>
              <th>Picture + words</th>
              <th>If-then plan for the obstacle</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLES.map((e) => (
              <tr key={e.who}>
                <td>{e.who}</td>
                <td>
                  {e.picture}; &quot;{e.words}&quot;
                </td>
                <td>
                  Obstacle: {e.obstacle}. {e.plan}.
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>Write the plan small on the back of the paper board or in the notes of your phone, next to the board image.</p>
      </section>

      <section id="prompts">
        <h2>20 questions to fill your vision board</h2>
        <p>Stuck on what to put on it? Answer a few of these in one line each, then find a picture for the answers that made you feel something.</p>
        <ol>
          {PROMPTS.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ol>
      </section>

      <section id="paper-or-phone">
        <h2>Paper or digital vision board?</h2>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Paper</th>
              <th>Phone or computer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Time to make</td>
              <td>1 to 2 hours, plus finding magazines</td>
              <td>20 to 40 minutes with your own photos</td>
            </tr>
            <tr>
              <td>How often you see it</td>
              <td>When you walk past it</td>
              <td>Every time you unlock the phone</td>
            </tr>
            <tr>
              <td>Changing a picture</td>
              <td>Cut and glue again</td>
              <td>A few taps</td>
            </tr>
            <tr>
              <td>Privacy</td>
              <td>Visitors can see it</td>
              <td>Only you, unless you share it</td>
            </tr>
            <tr>
              <td>Best for</td>
              <td>A calm evening activity, a vision board party</td>
              <td>Keeping it in front of you all year</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="mistakes">
        <h2>Vision board mistakes to avoid</h2>
        <ul>
          <li>
            <strong>Too many goals.</strong>{' '}Twenty pictures means nothing stands out. Keep it to the 5 to 9 that matter this year.
          </li>
          <li>
            <strong>Only things, no habits.</strong>{' '}A car photo is fine, but add the habit that gets you there, like a savings number.
          </li>
          <li>
            <strong>Someone else&apos;s dream.</strong>{' '}If a picture is there because it looks good on Pinterest, take it off.
          </li>
          <li>
            <strong>No obstacle and no plan.</strong>{' '}See the research above: plan for the obstacle, not only the dream.
          </li>
          <li>
            <strong>Making it once and forgetting it.</strong>{' '}Put a monthly check in your calendar.
          </li>
        </ul>
      </section>

      <section id="use">
        <h2>How to use your vision board after day one</h2>
        <ul>
          <li>
            <strong>Look at it for one minute a day.</strong>{' '}Same time each day, like with your morning coffee.
          </li>
          <li>
            <strong>Pick one small action per picture.</strong>{' '}A board of goals with no next step turns into wallpaper.
          </li>
          <li>
            <strong>Swap pictures when they stop fitting.</strong>{' '}A goal you reached or no longer want should come off.
          </li>
          <li>
            <strong>Check it in June.</strong>{' '}Half a year is a good time to see what moved and redo the board if needed.
          </li>
        </ul>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote sources={[STUDIES.sevincer2020, STUDIES.gollwitzer2018, STUDIES.harkin2016]} how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Facts about the app come from the app itself. The images are drawn for this article." />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
