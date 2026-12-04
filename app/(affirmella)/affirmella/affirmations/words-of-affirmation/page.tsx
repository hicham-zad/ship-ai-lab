// SEO (Google Ads Keyword Planner via ElixRank, US, 2026-12-02, research/kp-1203/aff-us.csv): "words of affirmation" 49,500/mo, "words of affirmation examples" 6,600,
// "words of affirmation love language" 5,400. Different intent from self-affirmations: things you say to someone else.
// Sources: Wikipedia (The Five Love Languages: evidence not strongly supportive), Flicker and Sancier-Barbosa 2024 abstract (n=696; primary-love-language
// hypothesis not supported; words of affirmation and quality time predicted perceived love and satisfaction best). Examples are written for this page.
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = '/affirmations/words-of-affirmation';
const title = 'Words of Affirmation: 40 Examples and What Research Says';
const description =
  'Words of affirmation meaning, 40 examples for a partner, child, friend, coworker and yourself, how to say them, and what research says on love languages.';
const image = '/affirmella/guides/words-of-affirmation-specific.webp';

export const metadata: Metadata = guideMetadata({ path, title, description, image, keywords: ['words of affirmation', 'words of affirmation examples', 'words of affirmation love language', 'love language words of affirmation', 'examples of words of affirmation'] });

const LISTS: { h: string; note: string; lines: string[] }[] = [
  { h: "For a partner", note: "say it in the moment", lines: ["I noticed how much effort you put in today, thank you.", "I love how you make me laugh.", "You handled that so well, and I am proud of you.", "I am glad it is you I get to come home to.", "Thank you for listening to me earlier. It helped.", "I admire how patient you are.", "I believe in you, even on the hard days.", "You are good at this, and I mean it."] },
  { h: "For your child", note: "specific beats general", lines: ["I saw how hard you tried on that, and I am proud of the effort.", "Thank you for helping without being asked.", "You were kind to your friend today. That matters.", "I love spending time with you.", "You can do hard things, and I will help when you need it.", "I like how you thought of that.", "Mistakes are how we learn. You are still learning, and you are doing well.", "I am glad you are my child."] },
  { h: "For a friend", note: "keep it real", lines: ["You always know how to make me feel better.", "I am so glad we are friends.", "I admire how you handled that.", "Thank you for showing up for me.", "You are a great listener.", "You make hard weeks easier.", "I am proud of you for going for that.", "I trust your opinion."] },
  { h: "At work", note: "for colleagues and teams", lines: ["Thank you for jumping in on that. It saved us time.", "The way you explained that made it clear to everyone.", "I appreciate how you stayed calm under pressure.", "Your work on this was careful, and it shows.", "Thanks for sharing credit with the team.", "That was a smart catch.", "I learn a lot from the way you ask questions.", "Good job getting that over the line."] },
  { h: "For yourself", note: "the same words, aimed inward", lines: ["I did my best today.", "I am proud of how I handled that.", "I can be kind to myself and still grow.", "I kept a promise to myself today.", "I am learning, and that counts.", "I showed up even when it was hard.", "I am allowed to be proud of small steps.", "I am enough while I keep growing."] }
];

const FAQ = [
  {
    "q": "What does words of affirmation mean?",
    "a": "In Gary Chapman's 1992 book The Five Love Languages, words of affirmation is one of five ways people express and experience love: verbal appreciation, compliments and encouragement. The other four are quality time, gifts, acts of service and physical touch."
  },
  {
    "q": "Is words of affirmation a real love language?",
    "a": "It is a popular framework, but the evidence for the theory is weak. A 2024 study of 696 people found that having your partner speak your top-ranked love language did not predict satisfaction better than the others. The same study found words of affirmation and quality time were among the best predictors of feeling loved and satisfied, so kind words are worth using either way."
  },
  {
    "q": "What are examples of words of affirmation?",
    "a": "Specific appreciation such as \"Thank you for listening earlier, it helped\", encouragement such as \"I believe in you\", and compliments about effort or character. Specific words land better than general ones."
  },
  {
    "q": "How do I tell if my love language is words of affirmation?",
    "a": "Chapman suggests asking what you complain about most, what you request most and how you express love yourself. Treat the answer as a conversation starter, not a diagnosis."
  },
  {
    "q": "Are words of affirmation the same as affirmations?",
    "a": "No. Words of affirmation are things you say to another person. Affirmations are lines you say to yourself. They share the idea that kind, specific words matter."
  }
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-03', modified: '2026-12-03', image };
  return (
    <GuideShell path={path} crumb="Words of affirmation" title="Words of affirmation: 40 examples and what research says" lede="Words of affirmation means kind, specific words said to another person. Here is what the term means, 40 examples for the people in your life, and an honest look at the research." updated={{ label: 'Updated', iso: g.modified, text: 'December 3, 2026' }} schema={[articleSchema(g), faqSchema(FAQ)]}>
      <div className="aff-answer">
        <p><strong>Quick answer</strong>{' '}Words of affirmation is one of the five love languages in Gary Chapman&apos;s 1992 book: showing love through verbal appreciation, compliments and encouragement. Research does not support the idea that you have one &quot;primary&quot; love language, but kind, specific words still predict feeling loved.</p>
      </div>

      <section id="meaning">
        <h2>What words of affirmation means</h2>
        <p>
          The term comes from <em>The Five Love Languages</em>, a 1992 book by Baptist pastor Gary Chapman (
          <a href={STUDIES.loveLangWiki.url} target="_blank" rel="noopener noreferrer" title={STUDIES.loveLangWiki.label}>summary</a>
          ). The five languages are words of affirmation, quality time, gifts, acts of service and physical touch. Words of affirmation covers verbal appreciation,
          compliments and encouragement.
        </p>
        <Figure name="words-of-affirmation-specific" alt="Hand-drawn words of affirmation examples from vague to specific: you are great becomes thank you for listening earlier, it helped" title="Words of affirmation: from vague to specific" />
        <table>
          <thead><tr><th>Vague</th><th>Specific (lands better)</th></tr></thead>
          <tbody>
            <tr><td>You are great.</td><td>Thank you for listening earlier. It helped.</td></tr>
            <tr><td>Good job.</td><td>I saw how carefully you checked every detail.</td></tr>
            <tr><td>I love you.</td><td>I love how you make me laugh when I am stressed.</td></tr>
            <tr><td>You are smart.</td><td>The way you explained that made it clear.</td></tr>
          </tbody>
        </table>
      </section>

      <section id="list">
        <h2>40 words of affirmation examples</h2>
        {LISTS.map((l) => (
          <div key={l.h}>
            <h3>Words of affirmation {l.h.toLowerCase()} <span style={{ fontWeight: 400 }}>({l.note})</span></h3>
            <ul>{l.lines.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </section>

      <AppCta title="Turn kind words into a daily habit" text="Affirmella is for the words you say to yourself: record them in your own voice and play them every day. Free, offline, no account." />

      <section id="research">
        <h2>Is it a real love language? What research says</h2>
        <ul>
          <li>
            <strong>The theory is weakly supported.</strong>{' '}Encyclopedia summaries note that empirical evidence does not strongly support its core claims (
            <a href={STUDIES.loveLangWiki.url} target="_blank" rel="noopener noreferrer" title={STUDIES.loveLangWiki.label}>Wikipedia</a>).
          </li>
          <li>
            <strong>Matching your &quot;primary&quot; language did not predict more.</strong>{' '}In a 2024 study of 696 people (
            <a href={STUDIES.flicker2024.url} target="_blank" rel="noopener noreferrer" title={STUDIES.flicker2024.label}>Flicker and Sancier-Barbosa</a>
            ), satisfaction with a partner&apos;s primary love language behavior predicted relationship satisfaction and perceived love no better than the lower-ranked ones.
          </li>
          <li>
            <strong>Kind words still matter.</strong>{' '}The same study found that words of affirmation and quality time predicted perceived love and relationship
            satisfaction better than participants&apos; own primary love language did.
          </li>
        </ul>
        <p>Practical reading: do not wait to learn someone&apos;s &quot;language&quot;. Say specific, honest appreciation to everyone, and ask people what feels good to them.</p>
      </section>

      <section id="how">
        <h2>How to give words of affirmation well</h2>
        <ol>
          <li><strong>Be specific.</strong>{' '}Name what they did and what it meant to you.</li>
          <li><strong>Be true.</strong>{' '}Praise you do not mean sounds hollow, and people notice.</li>
          <li><strong>Praise effort and character,</strong>{' '}not only results.</li>
          <li><strong>Say it soon.</strong>{' '}In the moment, or in a short message the same day.</li>
          <li><strong>Pair it with action.</strong>{' '}Words work best next to the things you do. See <Link href="/affirmations/love" title="affirmations for love">affirmations for love</Link>.</li>
        </ol>
        <p>Looking for lines to say to yourself instead? Try <Link href="/affirmations/self-love" title="self-love affirmations">self-love affirmations</Link>.</p>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote sources={[STUDIES.loveLangWiki, STUDIES.flicker2024]} how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. The examples were written for this page. The images are drawn for this article." />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
