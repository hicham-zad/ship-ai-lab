// SEO (Google Ads Keyword Planner via ElixRank, US, 2026-12-03, research/kp-1203/aff-us.csv): "affirmations for love" 1,900/mo US.
// Facts: only the studies in data/affirmella/research.ts. No claim that affirmations treat anxiety, sleep or relationships. Some lines come from the app's
// peace/love categories (manifest-app/content/affirmations.json).
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = "/affirmations/love";
const title = "40 Affirmations for Love: Self, Dating and Relationships";
const description = "40 affirmations for love for self-worth, dating, relationships and healing after a breakup, with believable wording and a weekly action for each.";
const image = '/affirmella/guides/affirmation-love-weekly-actions.webp';

export const metadata: Metadata = guideMetadata({ path, title, description, image, keywords: ["affirmations for love", "love affirmations", "affirmations for relationships", "affirmations for attracting love", "dating affirmations"] });

const LISTS: { h: string; note: string; lines: string[] }[] = [
  { h: "Self-worth first", note: "before looking for love", lines: ["I am easy to love.", "I am cherished just for being me.", "I feel safe being fully seen.", "I do not have to earn care.", "I like who I am becoming.", "I can be alone and whole.", "My needs are as real as anyone else's.", "I receive love without doubting it."] },
  { h: "Dating", note: "meeting new people", lines: ["I can be open and still protect myself.", "I choose people who treat me kindly.", "I do not have to rush to know what I want.", "I can say no to what does not feel right.", "I show up as myself on a first date.", "Rejection is information, not a verdict.", "I am willing to meet new people.", "The right people stay."] },
  { h: "In a relationship", note: "keeping it kind", lines: ["My relationships are kind, honest and fun.", "I say what I need with care.", "I can listen without defending myself.", "I can disagree and stay connected.", "I make time for the people I love.", "I keep my promises.", "I say thank you out loud.", "I choose repair over blame."] },
  { h: "After a breakup", note: "healing", lines: ["I can miss them and still move forward.", "This is a hard chapter, not the whole story.", "I let myself feel this without rushing.", "I am allowed to take my time.", "I do not need to check their page today.", "I keep the promises I make to myself.", "Love for me did not leave with them.", "Healing is not a straight line."] },
  { h: "Friends and family", note: "all kinds of love", lines: ["I have people who care about me.", "I reach out first sometimes.", "I can ask for help and be loved anyway.", "My heart is open and protected.", "I protect my energy with ease.", "I give love without keeping score.", "I choose who gets my time.", "Love is something I practise every day."] }
];

const FAQ = [
  { q: 'Do love affirmations work?', a: "Large claims often backfire. In a 2009 study (Wood, Perunovic and Lee), people with low self-esteem who repeated \"I'm a lovable person\" felt worse than people who did not. That is why the first group starts with lines your mind can accept, and why lines about specific outcomes are kept few. Reflecting on your values, a different kind of self-affirmation, showed small but reliable positive effects in a meta-analysis of 144 experimental tests (Epton and colleagues, 2015). No study here tested whether affirmations bring a partner." },
  { q: 'How many should I say?', a: 'Two or three lines, slowly, kept the same for a week. More is not better.' },
  { q: 'What if a line feels fake?', a: 'Rewrite it until it is true on a normal day. Add words like "can", "today" or "learning", and make it smaller.' },
  { q: 'When should I get professional help?', a: "If a relationship makes you feel afraid or controlled, please reach out to a trusted person or a local support service. Affirmations are a small daily habit, not a replacement for support." },
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-03', modified: '2026-12-03', image };
  return (
    <GuideShell path={path} crumb={"Affirmations for love"} title={"40 affirmations for love: self, dating and relationships"} lede={"Love affirmations work best when they describe how you will act, not a person you will \"attract\". These are grouped by where you are: on your own, dating, in a relationship, or healing."} updated={{ label: 'Updated', iso: g.modified, text: 'December 3, 2026' }} schema={[articleSchema(g), faqSchema(FAQ)]}>
      <div className="aff-answer">
        <p><strong>Quick answer</strong>{' '}Start with how you want to treat yourself and others (&quot;I receive kindness without doubting it&quot;), then add one action per week, like reaching out or setting a boundary. Lines that promise a specific person are the ones most likely to feel fake.</p>
      </div>

      <section id="routine">
        <h2>Love affirmations paired with a weekly action</h2>
        <Figure name="affirmation-love-weekly-actions" alt="Hand-drawn love affirmations paired with one weekly action: I am easy to love with thank you to one person, I say what I need with asking for one thing this week" title="Love affirmations paired with a weekly action" />
        <ol>
          <li><strong>I am easy to love.</strong>{" "}Tell one person thank you.</li>
          <li><strong>I choose kind people.</strong>{" "}Message one friend.</li>
          <li><strong>I say what I need.</strong>{" "}Ask for one thing this week.</li>
          <li><strong>I can move forward.</strong>{" "}Go outside for 20 min.</li>
          <li><strong>My heart is open.</strong>{" "}Say hello to someone new.</li>
        </ol>
      </section>

      <section id="list">
        <h2>40 affirmations for love</h2>
        {LISTS.map((l) => (
          <div key={l.h}>
            <h3>{l.h} <span style={{ fontWeight: 400 }}>({l.note})</span></h3>
            <ul>{l.lines.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </section>

      <AppCta title="Hear them in your own voice" text="Write your lines in Affirmella, record them in your own voice and play them as a playlist. Free, offline, no account." />

      <section id="research">
        <h2>What research says</h2>
        <p>
          Large claims often backfire. In a 2009 study (<a href={STUDIES.wood2009.url} target="_blank" rel="noopener noreferrer" title={STUDIES.wood2009.label}>Wood, Perunovic and Lee</a>), people with low self-esteem who repeated &quot;I&apos;m a lovable person&quot; felt worse than people who did not. That is why the first group starts with lines your mind can accept, and why lines about specific outcomes are kept few. Reflecting on your values, a different kind of self-affirmation, showed small but reliable positive effects in a meta-analysis of 144 experimental tests (<a href={STUDIES.epton2015.url} target="_blank" rel="noopener noreferrer" title={STUDIES.epton2015.label}>Epton and colleagues, 2015</a>). No study here tested whether affirmations bring a partner.
        </p>
        <p>
          More on wording that does not backfire: <Link href="/affirmations/self-love" title="self-love affirmations">self-love affirmations</Link> and{' '}
          <Link href="/affirmations/morning" title="morning affirmations">morning affirmations</Link>.
        </p>
        <p>If a relationship makes you feel afraid or controlled, please reach out to a trusted person or a local support service. Affirmations are a small daily habit, not a replacement for support.</p>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote sources={[STUDIES.wood2009, STUDIES.epton2015]} how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Some lines come from the app; the rest were written for this page. The images are drawn for this article." />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
