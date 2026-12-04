// SEO (Google Ads Keyword Planner via ElixRank, US, 2026-12-02, research/kp-1203/aff-us.csv): "subliminals" 60,500/mo, "subliminal messages" 14,800,
// "subliminal programming" 14,800. Searchers want subliminals; the honest answer is what controlled studies found.
// Sources (abstracts read 2026-12-03 via Crossref / Europe PMC): Greenwald 1991 (N=237), Merikle and Skanes 1992 (weight loss), Froufe and Schwartz 2001
// (self-esteem), Wikipedia (Subliminal stimuli: Vicary admitted inflating results; subliminals only trigger actions already planned).
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = '/manifestation/subliminals';
const title = 'Do Subliminal Messages Work? What the Studies Found';
const description =
  'Do subliminal messages work? Three controlled studies of subliminal self-help audio, what they found, why it can feel real, and what to do instead.';
const image = '/affirmella/guides/subliminal-studies-results.webp';

export const metadata: Metadata = guideMetadata({ path, title, description, image, keywords: ['subliminals', 'subliminal messages', 'do subliminal messages work', 'subliminal programming', 'subliminal affirmations'] });

const FAQ = [
  {
    "q": "What are subliminals?",
    "a": "Messages meant to be below conscious perception: audio played too quietly or masked by music or noise, or visual messages flashed too fast to notice. Self-help subliminal tapes and videos claim to change your habits, confidence or life using such hidden messages."
  },
  {
    "q": "Do subliminal messages work?",
    "a": "For self-help audio, the controlled studies we found say no. A double-blind test with 237 people found neither memory nor self-esteem tapes produced their claimed effects. Other trials found the same improvement with placebo tapes or with no real subliminal content at all."
  },
  {
    "q": "Why do people feel subliminals work?",
    "a": "Expectation. In the 1991 study, everyone improved a little regardless of the tape's real content, and more than a third had the illusion of improvement in the area named on the label."
  },
  {
    "q": "Can subliminal messages make you do something?",
    "a": "Research summarised on Wikipedia says subliminal stimuli can only trigger actions a person already plans to perform. That is a very different claim from changing your beliefs or attracting things."
  },
  {
    "q": "What can I use instead of subliminals?",
    "a": "Audible affirmations you can hear and understand, said or recorded in your own voice, combined with a plan and a tracker. These at least involve your attention, which is what the studies suggest drives the effect people notice."
  }
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-03', modified: '2026-12-03', image };
  return (
    <GuideShell path={path} crumb="Subliminals" title="Do subliminal messages work? What the studies found" lede="Subliminal audio and videos promise to change your life while you do nothing. Here is what controlled studies of subliminal self-help tapes actually found, and what is worth doing instead." updated={{ label: 'Updated', iso: g.modified, text: 'December 3, 2026' }} schema={[articleSchema(g), faqSchema(FAQ)]}>
      <div className="aff-answer">
        <p><strong>Quick answer</strong>{' '}In controlled studies of subliminal self-help tapes, the hidden messages did not produce their claimed effects. People often improved anyway, which the researchers attributed to expectation (a placebo effect). Audible affirmations you understand, tied to action, are the better bet.</p>
      </div>

      <section id="what">
        <h2>What subliminals are</h2>
        <p>
          Subliminal stimuli are sensory signals below the threshold of conscious perception. Audio can be played below audible volume or masked by other sounds, and
          images can be flashed too quickly to notice (
          <a href={STUDIES.subliminalWiki.url} target="_blank" rel="noopener noreferrer" title={STUDIES.subliminalWiki.label}>Wikipedia</a>
          ). Subliminal research is a real field. The question here is narrower: do hidden messages in self-help audio change your confidence, memory, weight or life?
        </p>
        <p>
          The idea became famous in 1957 when James Vicary claimed hidden &quot;Drink Coca-Cola&quot; frames raised sales. Five years later he admitted he had inflated his
          results (same source).
        </p>
      </section>

      <section id="studies">
        <h2>What the controlled studies found</h2>
        <Figure name="subliminal-studies-results" alt="Hand-drawn summary of three studies of subliminal self-help tapes: memory and self-esteem tapes did not work, weight loss tapes did no better than placebo, self-esteem tapes showed only a placebo effect" title="What studies of subliminal self-help tapes found" />
        <table>
          <thead><tr><th>Study</th><th>What was tested</th><th>What it found</th></tr></thead>
          <tbody>
            <tr>
              <td><a href={STUDIES.greenwald1991.url} target="_blank" rel="noopener noreferrer" title={STUDIES.greenwald1991.label}>Greenwald and colleagues, 1991</a></td>
              <td>Memory and self-esteem tapes, double-blind, 237 people, one month</td>
              <td>Neither tape produced its claimed effect. Everyone improved a little (placebo), and over a third felt an improvement in the area on the label.</td>
            </tr>
            <tr>
              <td><a href={STUDIES.merikle1992.url} target="_blank" rel="noopener noreferrer" title={STUDIES.merikle1992.label}>Merikle and Skanes, 1992</a></td>
              <td>Weight-loss tapes vs placebo tapes vs no tapes, 5 weeks</td>
              <td>All three groups lost about the same weight. No evidence the tapes helped; the authors suggest listening may simply make people more aware of their weight.</td>
            </tr>
            <tr>
              <td><a href={STUDIES.froufe2001.url} target="_blank" rel="noopener noreferrer" title={STUDIES.froufe2001.label}>Froufe and Schwartz, 2001</a></td>
              <td>Self-esteem tapes with subliminal messages, music-only tapes labelled as subliminal, and a waiting group</td>
              <td>The three listening groups improved about the same; the waiting group did not. The authors conclude only a placebo effect took place.</td>
            </tr>
          </tbody>
        </table>
        <p>These are older studies of audio tapes, and we did not find a controlled study of the newer YouTube subliminal videos, so nothing here proves or disproves those specifically.</p>
      </section>

      <section id="feel">
        <h2>Why subliminals can still feel like they work</h2>
        <ul>
          <li><strong>Expectation.</strong>{' '}In the 1991 study, everyone improved a little whatever the tape actually contained.</li>
          <li><strong>Attention.</strong>{' '}Setting aside time for a goal makes you notice it more, as in the weight-loss study.</li>
          <li><strong>The illusion of a specific result.</strong>{' '}More than a third of people in that study believed they improved in exactly the area on the label.</li>
          <li><strong>Only what you already plan to do.</strong>{' '}Research on action priming summarised on Wikipedia says subliminal stimuli can only trigger actions a person already prepared to perform.</li>
        </ul>
      </section>

      <section id="instead">
        <h2>What to do instead</h2>
        <ol>
          <li><strong>Use audible lines.</strong>{' '}Record 3 believable affirmations in your own voice and listen on purpose. See <Link href="/affirmations/morning" title="morning affirmations">morning affirmations</Link>.</li>
          <li><strong>Make a plan.</strong>{' '}Add an if-then plan for the obstacle. See <Link href="/manifestation/how-to-manifest" title="how to manifest">how to manifest</Link>.</li>
          <li><strong>Track one action daily.</strong>{' '}A tick on paper beats hidden audio.</li>
          <li><strong>Be wary of promises.</strong>{' '}If a seller promises results without effort, or charges for secret audio, remember the controlled studies above.</li>
        </ol>
      </section>

      <AppCta title="Affirmations you can actually hear" text="Affirmella records each line in your own voice and loops it, with soft sounds under it. Free, offline, no account." />

      <GuideFaq items={FAQ} />
      <MadeNote sources={[STUDIES.greenwald1991, STUDIES.merikle1992, STUDIES.froufe2001, STUDIES.subliminalWiki]} how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Study findings are taken from the published abstracts. The images are drawn for this article." />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
