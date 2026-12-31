// SEO: "digital vision board" 2.9k/mo US (KD 15), "vision board app" 1.3k (KD 23), "free vision board app" 390 (KD 20) (KP + DFS 2026-12-02).
// SERP read 2026-12-02: almost only App Store listings (Visbo, Self Imagined, Vision Board: Dream & Manifest, Vision Board ++, Vision Board and
// Affirmations). Reviews there complain about paywalls on core features. Gap: no plain guide that compares the free ways (album, template,
// app) and says what to check before paying. We do not name or rate other apps; we list questions to ask any app.
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';
import { PRICE_ANNUAL, PRICE_LIFETIME } from '@/data/affirmella/config';

const path = '/vision-board/digital-vision-board-app';
const title = 'Digital Vision Board on Your Phone: 3 Free Ways';
const description =
  'How to make a digital vision board on your phone: photo album, free template or a vision board app. What to check before you pay, and how to use it daily.';

export const metadata: Metadata = guideMetadata({
  path,
  title,
  description,
  keywords: ['digital vision board', 'vision board app', 'free vision board app', 'vision board maker', 'vision board on phone'],
});

const FAQ = [
  {
    q: 'What is a digital vision board?',
    a: 'A vision board made on a phone or computer instead of poster board: photos and a few words on one page, usually saved as an image you can set as your wallpaper.',
  },
  {
    q: 'Is there a free vision board app?',
    a: 'Yes, several apps let you make a board for free, but many lock saving, extra boards or affirmations behind a subscription. Check what the free version saves and exports before you spend time on it.',
  },
  {
    q: 'Can I make a digital vision board without an app?',
    a: 'Yes. Put photos into one album, or fill a free template in a photo editor or Canva, and set the result as your lock screen.',
  },
  {
    q: 'Is a digital vision board as good as a paper one?',
    a: 'It works the same way: you see your goals more often. A phone board has one advantage: you look at your lock screen many times a day, and you can change a picture in seconds.',
  },
];


export default function Page() {
  const g = { path, title, description, published: '2026-12-02', modified: '2026-12-02' };
  return (
    <GuideShell
      path={path}
      crumb="Digital vision board"
      title="Digital vision board on your phone: 3 free ways"
      lede="You do not need poster board and glue. A vision board on your phone is faster to make, easy to change, and you see it every time you unlock the screen."
      updated={{ label: 'Updated', iso: g.modified, text: 'December 2, 2026' }}
      schema={[articleSchema(g), faqSchema(FAQ)]}
    >
      <div className="aff-answer">
        <p>
          <strong>Quick answer</strong>{' '}Pick 5 to 9 photos for your goals, put them on one page with a free template or a vision board app, save it as an image,
          and set it as your lock screen.
        </p>
      </div>

      <section id="ways">
        <h2>3 free ways to make a digital vision board</h2>
        <Figure name="digital-vision-board-3-ways" alt="Hand-drawn comparison of three free ways to make a digital vision board: photo album, template and editor, vision board app" title="3 free ways to make a digital vision board" />
        <table>
          <thead>
            <tr>
              <th>Way</th>
              <th>Good for</th>
              <th>Downside</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Photo album</td>
              <td>Zero setup: save pictures into one album named after the year</td>
              <td>No single image to set as wallpaper; easy to forget</td>
            </tr>
            <tr>
              <td>Template + photo editor or Canva</td>
              <td>A designed board you can print too</td>
              <td>Slow on a phone; changing one photo means editing again</td>
            </tr>
            <tr>
              <td>Vision board app</td>
              <td>Tap a box, pick a photo, save; changes take seconds</td>
              <td>Many apps lock saving or extra boards behind a subscription</td>
            </tr>
          </tbody>
        </table>
        <p>
          Want a template? Grab our free 2027 phone, printable and desktop templates in the{' '}
          <Link href="/vision-board/how-to-make-a-vision-board#templates" title="vision board guide">vision board guide</Link>.
        </p>
      </section>

      <section id="check">
        <h2>What to check before you pick a vision board app</h2>
        <p>App store pages for vision board apps get a lot of the same complaints: the board is free to build, but saving it is not. Before you spend an evening on a board, check:</p>
        <Figure name="vision-board-app-checklist" alt="Hand-drawn checklist of 5 questions to ask before paying for a vision board app" title="Checklist before you pay for a vision board app" />
        <ol>
          <li>
            <strong>Can I save the board as an image for free?</strong>{' '}If not, you cannot set it as your wallpaper.
          </li>
          <li>
            <strong>Do I need an account?</strong>{' '}Your board holds personal goals. There is no account, and your board never leaves your phone.
          </li>
          <li>
            <strong>Does it work offline?</strong>{' '}Handy on a plane, and a sign your photos are not uploaded.
          </li>
          <li>
            <strong>What does Pro cost, and is there a one-time price?</strong>{' '}Weekly plans add up fast.
          </li>
          <li>
            <strong>Can I move it to a new phone?</strong>{' '}Look for backup and restore.
          </li>
        </ol>
      </section>

      <section id="affirmella">
        <h2>How a digital vision board works in Affirmella</h2>
        <ol>
          <li>Open the Board tab. It is a 2:3 page with 7 boxes of different sizes.</li>
          <li>Tap a box and choose Photo (from your gallery) or Words (a goal or a date).</li>
          <li>Tap Save image to keep it in your photos, or Share to send it.</li>
          <li>Tap Visualize to look through your board full screen for a quiet minute.</li>
        </ol>
        <p>
          The board, saving and sharing are free. The app works offline, has no account and no ads, and has backup and restore for a new phone. Pro ({PRICE_ANNUAL}{' '}
          a year or {PRICE_LIFETIME} once) adds more manifestation methods and sounds; it is not needed for the board.
        </p>
      </section>

      <AppCta
        title="Build your board in 5 minutes"
        text="Seven boxes, your own photos, saved as an image. No sign-up, works in airplane mode."
      />

      <section id="steps">
        <h2>Step by step: a digital vision board in 20 minutes</h2>
        <ol>
          <li>
            <strong>Make an album.</strong>{' '}Create a photo album called &quot;2027&quot; and save 7 to 12 pictures into it: your own photos first, then
            screenshots of things that inspire you.
          </li>
          <li>
            <strong>Pick a layout.</strong>{' '}A 9:16 template for a lock screen, 16:9 for a laptop, or a board app with ready boxes.
          </li>
          <li>
            <strong>Put the biggest goal in the biggest box.</strong>{' '}It is the first thing your eye lands on.
          </li>
          <li>
            <strong>Add a few words.</strong>{' '}One line per picture, in the present tense: &quot;I run 5 km&quot;, &quot;$3,000 saved&quot;.
          </li>
          <li>
            <strong>Save it as an image.</strong>{' '}PNG or JPG, at the size in the table below.
          </li>
          <li>
            <strong>Set it as your lock screen.</strong>{' '}On iPhone: Settings, Wallpaper, Add New Wallpaper, Photos (see <a href={STUDIES.appleWallpaper.url} target="_blank" rel="noopener noreferrer" title={STUDIES.appleWallpaper.label}>Apple&apos;s steps</a>). On most Android phones: long-press the home
            screen, then Wallpaper (the menu names differ by brand).
          </li>
          <li>
            <strong>Write the plan.</strong>{' '}In your notes app, add one if-then plan per picture for the obstacle that usually stops you.
          </li>
        </ol>
      </section>

      <section id="sizes">
        <h2>Digital vision board sizes</h2>
        <table>
          <thead>
            <tr>
              <th>Where</th>
              <th>Shape</th>
              <th>Pixel size that works well</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Phone lock screen</td>
              <td>9:16 (tall)</td>
              <td>1080 × 1920</td>
            </tr>
            <tr>
              <td>Laptop or desktop wallpaper</td>
              <td>16:9 (wide)</td>
              <td>1920 × 1080</td>
            </tr>
            <tr>
              <td>Printed board</td>
              <td>2:3 (portrait)</td>
              <td>2400 × 3600 for a sharp print</td>
            </tr>
            <tr>
              <td>Affirmella board</td>
              <td>2:3, 7 boxes</td>
              <td>Saved at your screen size</td>
            </tr>
          </tbody>
        </table>
        <p>
          Keep important pictures away from the top of a lock screen, where the clock sits. Free templates in all three sizes are in the{' '}
          <Link href="/vision-board/how-to-make-a-vision-board#templates" title="vision board guide">vision board guide</Link>.
        </p>
      </section>

      <section id="pictures">
        <h2>Where to get pictures for a digital vision board</h2>
        <ul>
          <li>
            <strong>Your own camera roll.</strong>{' '}The strongest pictures: a place you have been, a person you love, your own handwriting.
          </li>
          <li>
            <strong>Photos you take on purpose.</strong>{' '}Walk past the gym, the office, the house you like, and take the photo yourself.
          </li>
          <li>
            <strong>Free photo sites.</strong>{' '}Sites like Unsplash or Pexels let you use their photos for free; check the <a href={STUDIES.unsplashLicense.url} target="_blank" rel="noopener noreferrer" title={STUDIES.unsplashLicense.label}>Unsplash license</a> and the <a href={STUDIES.pexelsLicense.url} target="_blank" rel="noopener noreferrer" title={STUDIES.pexelsLicense.label}>Pexels license</a>.
          </li>
          <li>
            <strong>Pinterest for ideas.</strong>{' '}Good for finding what you like. Pins belong to their owners, so keep those boards private and for yourself.
          </li>
        </ul>
      </section>

      <section id="make-it-work">
        <h2>Make a digital vision board actually work</h2>
        <p>
          Research on goals says the picture is not enough. People who only imagine the perfect future tend to put in less effort (<a href={STUDIES.sevincer2020.url} target="_blank" rel="noopener noreferrer" title={STUDIES.sevincer2020.label}>Sevincer, Wagner and Oettingen</a>,
          2020, summing up earlier studies). What helps: naming the obstacle and making an if-then plan for it, as in a <a href={STUDIES.gollwitzer2018.url} target="_blank" rel="noopener noreferrer" title={STUDIES.gollwitzer2018.label}>2018 study</a> where nurses who did that daily
          for 3 weeks reported less stress, and tracking progress in writing, which a <a href={STUDIES.harkin2016.url} target="_blank" rel="noopener noreferrer" title={STUDIES.harkin2016.label}>2016 meta-analysis of 138 studies</a> linked to reaching goals.
        </p>
        <table>
          <thead>
            <tr>
              <th>Picture on the board</th>
              <th>Obstacle</th>
              <th>If-then plan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Beach in Portugal, &quot;June 2027&quot;</td>
              <td>Spending the trip money</td>
              <td>If payday comes, then $100 goes to the trip account first</td>
            </tr>
            <tr>
              <td>Running shoes, &quot;5 km&quot;</td>
              <td>Too tired after work</td>
              <td>If I get home tired, then I walk 10 minutes anyway</td>
            </tr>
            <tr>
              <td>Desk with books, &quot;I pass in June&quot;</td>
              <td>Scrolling at night</td>
              <td>If it is 8 pm, then the phone goes in another room</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="daily">
        <h2>Use your digital vision board every day</h2>
        <ul>
          <li>Set the saved image as your lock screen, so you see it without trying.</li>
          <li>Look at it for one full minute in the morning. Read the words out loud.</li>
          <li>
            Pair each picture with one line you repeat, like in the <Link href="/methods/369-method" title="369 method">369 method</Link>.
          </li>
          <li>Change a photo the day it stops fitting. Easy on a phone, which is the whole point.</li>
        </ul>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote sources={[STUDIES.sevincer2020, STUDIES.gollwitzer2018, STUDIES.harkin2016, STUDIES.appleWallpaper, STUDIES.unsplashLicense, STUDIES.pexelsLicense]} how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Facts about the app come from the app itself. The images are drawn for this article." />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
