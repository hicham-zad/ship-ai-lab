// SEO (Google Ads Keyword Planner via ElixRank, US, 2026-12-02, research/kp-1203/aff-us.csv): "vision board ideas" 40,500/mo, "dream board ideas"
// 40,500, "vision board examples" 12,100. ("vision board ideas" moved off /vision-board/how-to-make-a-vision-board so the two pages do not compete.)
// SERP read 2026-12-02: Adobe Express, Venngage, Essence, Kittl, Creately (40 ideas), BetterUp, Develop Good Habits (41), Camille Styles, imagine.art (60),
// Chewy (pet board). Long idea lists by theme and audience, mostly tool promos. Gap: ideas you can turn into one picture + one action, grouped by
// life area and by board type, with 3 drawn example boards, the research caveat (Sevincer 2020, Gollwitzer 2018), and the app's real board (7 tiles).
// App facts from manifest-app: components/VisionBoardCanvas.tsx (2:3 board, 7 tiles), app/(tabs)/board.tsx (photo or words per tile, tint, save, share).
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = '/vision-board/ideas';
const title = '48 Vision Board Ideas by Life Area, With Examples';
const description =
  '48 vision board ideas for career, money, health, love, home, travel, study and self-care, plus 8 board styles and 3 example boards, each tied to an action.';
const image = '/affirmella/guides/vision-board-ideas-life-areas.webp';

export const metadata: Metadata = guideMetadata({
  path,
  title,
  description,
  image,
  keywords: ['vision board ideas', 'dream board ideas', 'vision board examples', 'vision board ideas 2027', 'what to put on a vision board'],
});

const AREAS: { h: string; ideas: [string, string][] }[] = [
  { h: 'Career', ideas: [['The job title you want, written out', 'apply to one role a week'], ['A photo of the kind of desk or workplace you want', 'tidy your current one'], ['A skill badge or course logo', 'book the first lesson'], ['Your name on a business card', 'update your profile'], ['A handshake or interview photo', 'practise one answer out loud'], ['The salary number you are aiming for', 'look up the real pay range']] },
  { h: 'Money', ideas: [['A savings jar at the level you want', 'set an automatic transfer'], ['"Debt free by" and a date', 'pick one debt to pay first'], ['The thing you are saving for', 'name the savings account after it'], ['An emergency fund number', 'move a small amount this week'], ['Your goal balance, written by hand', 'check your balance every Sunday'], ['A first investment idea', 'read one plain guide before buying']] },
  { h: 'Health and body', ideas: [['Running shoes or a race bib', 'walk or run 3 times this week'], ['A full water bottle', 'drink one before coffee'], ['A bed at 10 pm', 'set a bedtime alarm'], ['A strong-arms or yoga photo you like', 'one short session'], ['A plate of food that gives you energy', 'cook it once this week'], ['"Feel good in my body"', 'write how you want to feel, not a weight']] },
  { h: 'Love and friends', ideas: [['Two coffee cups', 'invite someone this week'], ['A handwritten note', 'write one'], ['A group photo with friends', 'plan the next meetup'], ['A couple doing something you enjoy', 'plan one date'], ['"I keep the people who are good for me"', 'reply to one friend today'], ['A family dinner table', 'set a date for it']] },
  { h: 'Home', ideas: [['A clean, calm bedroom', 'clear one surface'], ['A plant on a windowsill', 'buy or repot one'], ['The keys to your own place', 'start a deposit fund'], ['A reading corner', 'put a lamp and chair together'], ['A colour you want on the walls', 'collect paint samples'], ['A kitchen shelf you would like to cook from', 'keep 5 basics stocked']] },
  { h: 'Travel', ideas: [['A photo of one city you want to see', 'price the trip'], ['A passport with stamps', 'renew your passport if needed'], ['A train window view', 'plan a weekend trip nearby'], ['A packed weekend bag', 'list what you need'], ['A beach at sunrise', 'save toward it monthly'], ['A map with 3 pins', 'pick the first one and a month']] },
  { h: 'Study and growth', ideas: [['A graduation cap', 'list the next 3 deadlines'], ['A stack of books you want to read', 'read 10 pages tonight'], ['A language you want to speak', '10 minutes a day'], ['A grade or exam you are aiming for', 'make a weekly study plan'], ['A notebook full of notes', 'review today\'s notes once'], ['A certificate on a wall', 'sign up for it']] },
  { h: 'Self-care and peace', ideas: [['A bath, a book, a candle', 'schedule one quiet evening'], ['A phone in a drawer', 'one hour without it'], ['A journal page', 'write 3 lines tonight'], ['A walk in nature', 'go once this weekend'], ['"Rest is part of the plan"', 'block one free afternoon'], ['A morning with sunlight', 'open the curtains first thing']] },
];

const STYLES: [string, string][] = [
  ['Classic collage', 'Photos and words for every life area on one board. Good for a new year.'],
  ['One-goal board', 'Every tile about one goal (a move, an exam, a race). Easier to keep focused.'],
  ['Words-only board', 'Short lines in big type, no photos. Good if you like affirmations more than pictures.'],
  ['Phone wallpaper board', 'A small board saved as your lock screen, so you see it every time you pick up your phone.'],
  ['Year theme board', 'One word for the year in the middle (calm, build, brave) and 6 tiles around it.'],
  ['Couple or family board', 'Made together: one shared trip, one home goal, one habit for the family.'],
  ['Study board', 'Exam dates, the grade you want, a photo of your study spot, a reward after.'],
  ['Kids board', 'Drawings and stickers about what they want to learn, try or make this year.'],
];

const FAQ = [
  {
    q: 'What should I put on my vision board?',
    a: 'Pictures and short words for the few goals you care about most this year, across areas like career, money, health, love, home, travel and study. For each one, know the first small action it stands for.',
  },
  {
    q: 'How many things should be on a vision board?',
    a: 'Fewer than you think. Five to eight clear tiles you can name an action for beat a crowded collage. The Affirmella board uses 7 tiles for that reason.',
  },
  {
    q: 'What is the difference between a vision board and a dream board?',
    a: 'Nothing in practice. People use both names for a board of pictures and words about goals.',
  },
  {
    q: 'Do vision boards work?',
    a: 'Only looking at a perfect future is not enough. Research on positive fantasies found that imagining only the ideal outcome goes with less effort, while studies that add the obstacle and an if-then plan show better results. Use the board as a reminder of what to do next.',
  },
  {
    q: 'Can I make a vision board on my phone?',
    a: 'Yes. Pick photos from your camera roll and short words, arrange them on a board, and save it as an image or your wallpaper.',
  },
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-03', modified: '2026-12-03', image };
  return (
    <GuideShell
      path={path}
      crumb="Vision board ideas"
      title="48 vision board ideas by life area, with examples"
      lede="Most idea lists give you pictures to paste. These ideas come in pairs: the picture or words for the board, and the small action it stands for. Pick the few that fit your year."
      updated={{ label: 'Updated', iso: g.modified, text: 'December 3, 2026' }}
      schema={[articleSchema(g), faqSchema(FAQ)]}
    >
      <div className="aff-answer">
        <p>
          <strong>Quick answer</strong>{' '}Choose one or two ideas from each life area you care about this year, five to eight in total. For every tile, know the first
          action it stands for. A board you can act on beats a pretty board you only look at.
        </p>
      </div>

      <section id="areas">
        <h2>Vision board ideas by life area</h2>
        <Figure
          name="vision-board-ideas-life-areas"
          alt="Hand-drawn vision board ideas by life area: career, money, health, love and friends, home, travel, study and self-care, each with one picture idea"
          title="Vision board ideas by life area"
        />
        <p>Each idea is written as what goes on the board, then the action it reminds you of.</p>
        {AREAS.map((a) => (
          <div key={a.h}>
            <h3>{a.h} vision board ideas</h3>
            <ul>
              {a.ideas.map(([idea, act]) => (
                <li key={idea}>
                  {idea}. <em>Action: {act}.</em>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <AppCta
        title="Build your board in a few minutes"
        text="The Affirmella board has 7 tiles. Tap a tile to add a photo from your phone or a few words in a colour you choose, then save the board as an image or share it."
      />

      <section id="styles">
        <h2>8 vision board styles</h2>
        <table>
          <thead>
            <tr>
              <th>Style</th>
              <th>When it works</th>
            </tr>
          </thead>
          <tbody>
            {STYLES.map(([s, w]) => (
              <tr key={s}>
                <td>{s}</td>
                <td>{w}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="examples">
        <h2>3 vision board examples</h2>
        <Figure
          name="vision-board-examples-three"
          alt="Hand-drawn vision board examples: a new job board, a healthy year board and a move abroad board, each with 7 tiles of pictures and words"
          title="Three vision board examples"
        />
        <ul>
          <li>
            <strong>New job board:</strong>{' '}the job title in big words, a photo of the workplace you want, a course logo, the pay range, an interview handshake,
            &quot;I can ask for what my work is worth&quot;, and a date for the first application.
          </li>
          <li>
            <strong>Healthy year board:</strong>{' '}running shoes, a full water bottle, a bed at 10 pm, a plate of food you like, a walk outside, &quot;Feel good in my
            body&quot;, and the first race or class date.
          </li>
          <li>
            <strong>Move abroad board:</strong>{' '}the city skyline, a passport, a language book, the savings number, keys, a photo of the street you want to live on,
            and the month you plan to go.
          </li>
        </ul>
        <p>
          Notice each board has a date or a number. That one tile turns a nice picture into a plan. For the full step-by-step, see{' '}
          <Link href="/vision-board/how-to-make-a-vision-board" title="how to make a vision board">how to make a vision board</Link>.
        </p>
      </section>

      <section id="research">
        <h2>What research says about vision boards</h2>
        <p>There are no strong studies on vision boards themselves, but there is research on the thinking behind them:</p>
        <ul>
          <li>
            <strong>Only imagining the ideal can backfire.</strong>{' '}Work on positive fantasies (
            <a href={STUDIES.sevincer2020.url} target="_blank" rel="noopener noreferrer" title={STUDIES.sevincer2020.label}>
              Sevincer, Wagner and Oettingen, 2020
            </a>
            ) found that people who only imagine the perfect future tend to put in less effort.
          </li>
          <li>
            <strong>Adding the obstacle and a plan helps.</strong>{' '}In a{' '}
            <a href={STUDIES.gollwitzer2018.url} target="_blank" rel="noopener noreferrer" title={STUDIES.gollwitzer2018.label}>
              2018 study
            </a>
            , nurses who named a wish, its obstacle and an if-then plan for 3 weeks reported less stress than two control groups.
          </li>
        </ul>
        <p>That is why every idea on this page comes with an action. Look at the board, then do the action, not the other way round.</p>
      </section>

      <section id="mistakes">
        <h2>Vision board idea mistakes</h2>
        <table>
          <thead>
            <tr>
              <th>Mistake</th>
              <th>Better</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>30 pictures from every corner of life</td><td>5 to 8 tiles you can name an action for</td></tr>
            <tr><td>Only things to buy</td><td>Mix in how you want to feel and what you want to learn</td></tr>
            <tr><td>Someone else&apos;s dream from Pinterest</td><td>Ask: would I still want this if nobody saw it?</td></tr>
            <tr><td>No numbers or dates</td><td>One tile with a date, amount or deadline</td></tr>
            <tr><td>Hidden in a drawer</td><td>Where you look daily: wall, wallpaper, mirror</td></tr>
          </tbody>
        </table>
        <p>
          Want words to go with your pictures? Try the{' '}
          <Link href="/affirmations/morning" title="morning affirmations">morning affirmations</Link> or{' '}
          <Link href="/affirmations/money" title="money affirmations">money affirmations</Link> lists.
        </p>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote
        sources={[STUDIES.sevincer2020, STUDIES.gollwitzer2018]}
        how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. The ideas were written for this page. Facts about the app come from the app itself. The images are drawn for this article."
      />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
