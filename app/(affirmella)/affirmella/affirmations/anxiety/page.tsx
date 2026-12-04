// SEO (Google Ads Keyword Planner via ElixRank, US, 2026-12-03, research/kp-1203/aff-us.csv): "affirmations for anxiety" 1,900/mo US.
// Facts: only the studies in data/affirmella/research.ts. No claim that affirmations treat anxiety, sleep or relationships. Some lines come from the app's
// peace/love categories (manifest-app/content/affirmations.json).
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = "/affirmations/anxiety";
const title = "40 Affirmations for Anxiety That Feel Believable";
const description = "40 affirmations for anxiety, grouped by moment: racing thoughts, before something stressful, at night and after a bad day, plus a 2-minute routine.";
const image = '/affirmella/guides/affirmation-anxiety-routine.webp';

export const metadata: Metadata = guideMetadata({ path, title, description, image, keywords: ["affirmations for anxiety", "anxiety affirmations", "calming affirmations", "affirmations for overthinking", "positive affirmations for anxiety"] });

const LISTS: { h: string; note: string; lines: string[] }[] = [
  { h: "Racing thoughts", note: "when your mind will not stop", lines: ["I do not have to solve everything right now.", "I can notice a thought without believing it.", "This thought is not a fact.", "I can come back to this later.", "I am more than my worry.", "One thing at a time is enough.", "I can let this thought pass.", "I only need to handle the next step."] },
  { h: "Before something stressful", note: "a talk, exam or appointment", lines: ["I prepared, and I trust that.", "I can feel nervous and still do it.", "Nervous and ready can feel the same.", "I only need to start.", "I have done hard things before.", "I can ask for a moment if I need one.", "It does not have to be perfect.", "I can handle what comes, one step at a time."] },
  { h: "When you feel overwhelmed", note: "too much at once", lines: ["I am allowed to go slowly.", "I can ask for help.", "I do not have to do it all today.", "I choose one small thing and start.", "I release what I cannot control.", "I am doing the best I can right now.", "Rest is part of the plan.", "I can take a break and come back."] },
  { h: "At night", note: "when worry gets louder in bed", lines: ["Today is finished and I did enough.", "My thoughts will make more sense in the morning.", "I can set this down until tomorrow.", "My body is allowed to rest.", "I am safe right now, in this moment.", "I trust the timing of my life.", "I let the day go.", "Tomorrow I will take it one step at a time."] },
  { h: "After a bad day", note: "when you replay what went wrong", lines: ["A hard day is not a hard life.", "I can learn from it without punishing myself.", "I did not fail by being anxious.", "I speak to myself the way I would to a friend.", "I forgive myself for what I did not know yet.", "Tomorrow is a fresh start.", "I am still moving forward.", "I am proud I kept going."] }
];

const FAQ = [
  { q: 'Do anxiety affirmations work?', a: "Two kinds of affirmation are studied. In a 2009 study (Wood, Perunovic and Lee), people with low self-esteem who repeated a big positive line felt worse, so lines that deny how you feel can backfire. Values self-affirmation, where you reflect on what matters to you, showed small but reliable positive effects across 144 experimental tests (Epton and colleagues, 2015). Neither study tested anxiety disorders, so nothing here is a claim that affirmations treat anxiety." },
  { q: 'How many should I say?', a: 'Two or three lines, slowly, kept the same for a week. More is not better.' },
  { q: 'What if a line feels fake?', a: 'Rewrite it until it is true on a normal day. Add words like "can", "today" or "learning", and make it smaller.' },
  { q: 'When should I get professional help?', a: "If anxiety is frequent, strong, or gets in the way of daily life, please talk to a doctor or a mental health professional. If you are in crisis or thinking of harming yourself, contact your local emergency number or crisis line now." },
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-03', modified: '2026-12-03', image };
  return (
    <GuideShell path={path} crumb={"Affirmations for anxiety"} title={"40 affirmations for anxiety that feel believable"} lede={"When you are anxious, \"everything is fine\" sounds fake. These lines are written to be true while you are still anxious, grouped by the moment you need them."} updated={{ label: 'Updated', iso: g.modified, text: 'December 3, 2026' }} schema={[articleSchema(g), faqSchema(FAQ)]}>
      <div className="aff-answer">
        <p><strong>Quick answer</strong>{' '}Pick 2 or 3 lines that stay true even while you feel anxious, such as &quot;I can feel anxious and still do the next small thing&quot;. Say them slowly, and keep one value question next to them. Affirmations are not treatment: if anxiety is constant, talk to a doctor or therapist.</p>
      </div>

      <section id="routine">
        <h2>A 2-minute routine for anxious moments</h2>
        <Figure name="affirmation-anxiety-routine" alt="Hand-drawn 2-minute routine for anxious moments: notice, pick a line, say it slowly, one value question, one small step" title="A 2-minute routine for anxious moments" />
        <ol>
          <li><strong>Notice.</strong>{" "}Name it: I feel anxious.</li>
          <li><strong>Pick a line.</strong>{" "}One that stays true.</li>
          <li><strong>Say it slowly.</strong>{" "}Twice, out loud or in your head.</li>
          <li><strong>One value.</strong>{" "}What matters most today?.</li>
          <li><strong>One small step.</strong>{" "}The next thing only.</li>
        </ol>
      </section>

      <section id="list">
        <h2>40 affirmations for anxiety</h2>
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
          Two kinds of affirmation are studied. In a 2009 study (<a href={STUDIES.wood2009.url} target="_blank" rel="noopener noreferrer" title={STUDIES.wood2009.label}>Wood, Perunovic and Lee</a>), people with low self-esteem who repeated a big positive line felt worse, so lines that deny how you feel can backfire. Values self-affirmation, where you reflect on what matters to you, showed small but reliable positive effects across 144 experimental tests (<a href={STUDIES.epton2015.url} target="_blank" rel="noopener noreferrer" title={STUDIES.epton2015.label}>Epton and colleagues, 2015</a>). Neither study tested anxiety disorders, so nothing here is a claim that affirmations treat anxiety.
        </p>
        <p>
          More on wording that does not backfire: <Link href="/affirmations/self-love" title="self-love affirmations">self-love affirmations</Link> and{' '}
          <Link href="/affirmations/morning" title="morning affirmations">morning affirmations</Link>.
        </p>
        <p>If anxiety is frequent, strong, or gets in the way of daily life, please talk to a doctor or a mental health professional. If you are in crisis or thinking of harming yourself, contact your local emergency number or crisis line now.</p>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote sources={[STUDIES.wood2009, STUDIES.epton2015]} how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Some lines come from the app; the rest were written for this page. The images are drawn for this article." />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
