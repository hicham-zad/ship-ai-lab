// SEO: "money affirmations" 2.9k/mo US (KP 2026-12-02).
// SERP read 2026-12-02: SoFi (says no guarantee affirmations improve finances), mindbodygreen, Empower, The Good Trade, Her Agenda ("need heavy
// lifting too"), Nasdaq "millionaire affirmations". Lists of 20 to 100 "money flows to me" lines. Gap: pair each line with a concrete money
// habit, use believable lines, and name the real risk (Dixon 2023: manifestation believers more drawn to risky investments, more bankruptcy).
// Progress tracking: Harkin 2016. Some abundance lines come from the app's money category (manifest-app/content/affirmations.json).
import type { Metadata } from 'next';
import Link from 'next/link';
import { STUDIES } from '@/data/affirmella/research';
import { AppCta, Figure, GuideShell, GuideFaq, MadeNote, RelatedGuides, articleSchema, faqSchema, guideMetadata } from '@/components/affirmella/Shell';

const path = '/affirmations/money';
const title = 'Money Affirmations: 40 Lines Paired With Real Money Habits';
const description =
  '40 money affirmations for saving, debt, earning and calm, each paired with a small money habit, plus what research says about manifesting money.';
const image = '/affirmella/guides/money-affirmation-action-pairs.webp';

export const metadata: Metadata = guideMetadata({
  path,
  title,
  description,
  image,
  keywords: ['money affirmations', 'affirmations for money', 'wealth affirmations', 'abundance affirmations', 'financial affirmations'],
});

const LISTS: { h: string; lines: string[] }[] = [
  { h: 'Money affirmations for calm', lines: ['I check my numbers without fear.', 'Knowing my numbers makes me calmer, not worse.', 'I can handle money conversations.', 'One bad month does not define my finances.', 'I am building a calm money habit.', 'I make money decisions slowly, not in a panic.', 'I am getting better with money every month.', 'I am learning to trust myself with money.'] },
  { h: 'Money affirmations for saving', lines: ['I pay myself first.', 'Every saved amount counts.', 'Small savings grow into real savings.', 'My future self thanks me for today.', 'I enjoy watching my savings grow.', 'I save on purpose, not with what is left over.', 'I keep a cushion for the unexpected.', 'I spend with joy and save with ease.'] },
  { h: 'Money affirmations for debt', lines: ['I pay down my debt one payment at a time.', 'I face my debt instead of hiding from it.', 'Every payment is progress.', 'I am not my debt.', 'I choose one debt and focus on it.', 'I can ask for a better rate or a payment plan.', 'I celebrate every balance that goes down.', 'I am becoming debt-free on purpose.'] },
  { h: 'Money affirmations for earning', lines: ['My skills have real value.', 'I can ask for what my work is worth.', 'I learn skills that grow my income.', 'I am open to good opportunities.', 'I say yes to work that fits my goals.', 'I can negotiate without apologising.', 'My income can grow as I grow.', 'New ideas for earning come to me when I look for them.'] },
  { h: 'Money affirmations for spending on what matters', lines: ['I spend on what I value.', 'I can enjoy money without guilt.', 'I wait a day before big purchases.', 'I know where my money goes.', 'A budget is a plan, not a punishment.', 'I say no to spending that does not make me happier.', 'I give generously within my means.', 'Money is a tool for the life I want.'] },
];

const PAIRS: [string, string][] = [
  ['I check my numbers without fear.', 'Sunday, 10 minutes: open every account and write the balances down.'],
  ['I pay myself first.', 'Set an automatic transfer to savings on payday, even a small one.'],
  ['Every payment is progress.', 'List debts smallest to largest; put extra on one of them.'],
  ['I can ask for what my work is worth.', 'Look up the pay range for your role this week.'],
  ['I wait a day before big purchases.', 'Add things to a list; buy tomorrow only if you still want them.'],
  ['I know where my money goes.', 'Sort last month\'s spending into 5 groups.'],
];

const FAQ = [
  {
    q: 'Do money affirmations work?',
    a: 'Not on their own. Saying a line does not move money. What research does support is tracking progress: a meta-analysis of 138 studies found that monitoring progress, especially in writing, helps people reach goals. Pair each affirmation with a money habit you actually do.',
  },
  {
    q: 'What is a good money affirmation?',
    a: 'One you can believe that points to an action, like "I check my numbers without fear" (then you check them) or "I pay myself first" (then you set up the transfer).',
  },
  {
    q: 'Can you manifest money?',
    a: 'There is no scientific evidence that thinking about money attracts it. A 2023 study found that people who believe in manifestation felt more successful but were also more drawn to risky investments and more likely to have been bankrupt, so be careful with any plan built only on belief.',
  },
  {
    q: 'When should I say money affirmations?',
    a: 'Right before a money habit works well: before you open your banking app, before a salary conversation, or on the day you pay bills.',
  },
];

export default function Page() {
  const g = { path, title, description, published: '2026-12-02', modified: '2026-12-02', image };
  return (
    <GuideShell
      path={path}
      crumb="Money affirmations"
      title="Money affirmations: 40 lines paired with real money habits"
      lede="A money affirmation will not pay a bill. But a believable line said right before a money habit can make the habit easier to start. Here are 40 lines, each group with the habit that goes with it."
      updated={{ label: 'Updated', iso: g.modified, text: 'December 2, 2026' }}
      schema={[articleSchema(g), faqSchema(FAQ)]}
    >
      <div className="aff-answer">
        <p>
          <strong>Quick answer</strong>{' '}Choose 3 money affirmations you can believe, say them right before a money habit (checking your balance, moving money to
          savings, a pay talk), and track the numbers weekly. The line gets you started; the habit and the tracking move the money.
        </p>
      </div>

      <section id="pairs">
        <h2>Pair every money affirmation with a money habit</h2>
        <Figure
          name="money-affirmation-action-pairs"
          alt="Hand-drawn pairs of money affirmations and money habits: I check my numbers without fear with a Sunday 10-minute balance check, I pay myself first with an automatic transfer on payday"
          title="Money affirmations paired with money habits"
        />
        <table>
          <thead>
            <tr>
              <th>Affirmation</th>
              <th>The habit that goes with it</th>
            </tr>
          </thead>
          <tbody>
            {PAIRS.map(([a, h]) => (
              <tr key={a}>
                <td>{a}</td>
                <td>{h}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="list">
        <h2>40 money affirmations</h2>
        {LISTS.map((l) => (
          <div key={l.h}>
            <h3>{l.h}</h3>
            <ul>
              {l.lines.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <AppCta
        title="A money list you hear every morning"
        text="Affirmella has a money category to start from. Rewrite each line until you believe it, record it in your voice, and set a reminder for the day you check your numbers."
      />

      <section id="research">
        <h2>What research says about money affirmations and manifesting money</h2>
        <ul>
          <li>
            <strong>Tracking works.</strong>{' '}A meta-analysis of 138 studies (
            <a href={STUDIES.harkin2016.url} target="_blank" rel="noopener noreferrer" title={STUDIES.harkin2016.label}>
              Harkin and colleagues, 2016
            </a>
            ) found that monitoring progress helps people reach goals, more so when progress is physically recorded. A weekly balance note is exactly that.
          </li>
          <li>
            <strong>Believable lines are safer.</strong>{' '}In a 2009 study (
            <a href={STUDIES.wood2009.url} target="_blank" rel="noopener noreferrer" title={STUDIES.wood2009.label}>
              Wood, Perunovic and Lee
            </a>
            ), people with low self-esteem felt worse after repeating a big positive line. &quot;I am a millionaire&quot; while overdrawn can work the same way.
          </li>
          <li>
            <strong>Manifestation beliefs come with risk.</strong>{' '}In 3 studies with 1,023 people (
            <a href={STUDIES.dixon2023.url} target="_blank" rel="noopener noreferrer" title={STUDIES.dixon2023.label}>
              Dixon, Hornsey and Hartley, 2023
            </a>
            ), people who scored high on manifestation beliefs saw themselves as more successful, but were also more drawn to risky investments and more likely to
            have experienced bankruptcy.
          </li>
        </ul>
        <p>
          Take that last one seriously: if a course, coach or &quot;signal&quot; tells you to put money into something risky because you have &quot;manifested&quot;
          it, that is the moment to slow down. This page is not financial advice.
        </p>
      </section>

      <section id="rewrite">
        <h2>Turn scarcity thoughts into believable money affirmations</h2>
        <Figure
          name="money-affirmation-rewrite"
          alt="Hand-drawn rewrites of money thoughts: I am bad with money becomes I am getting better with money every month, I will never get out of debt becomes Every payment is progress"
          title="From money worry to a believable money affirmation"
        />
        <table>
          <thead>
            <tr>
              <th>The thought</th>
              <th>A line you can believe</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>I am bad with money.</td><td>I am getting better with money every month.</td></tr>
            <tr><td>I will never get out of debt.</td><td>Every payment is progress.</td></tr>
            <tr><td>Rich people are not like me.</td><td>I can learn the money skills I need.</td></tr>
            <tr><td>I cannot afford to save.</td><td>Every saved amount counts, even a small one.</td></tr>
            <tr><td>Asking for a raise is greedy.</td><td>I can ask for what my work is worth.</td></tr>
          </tbody>
        </table>
        <p>
          The same idea works for every area: present tense, believable, pointing to an action. See the{' '}
          <Link href="/affirmations/morning" title="morning affirmations">morning affirmations</Link> and{' '}
          <Link href="/affirmations/self-love" title="self-love affirmations">self-love affirmations</Link> for more.
        </p>
      </section>

      <section id="week">
        <h2>A 7-day money affirmation plan</h2>
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Affirmation</th>
              <th>Do this</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>I check my numbers without fear.</td><td>Write down every balance.</td></tr>
            <tr><td>2</td><td>I know where my money goes.</td><td>Sort last month&apos;s spending into 5 groups.</td></tr>
            <tr><td>3</td><td>I spend on what I value.</td><td>Cancel one subscription you forgot about.</td></tr>
            <tr><td>4</td><td>I pay myself first.</td><td>Set up an automatic savings transfer.</td></tr>
            <tr><td>5</td><td>Every payment is progress.</td><td>Pick one debt to focus on.</td></tr>
            <tr><td>6</td><td>My skills have real value.</td><td>Look up the pay range for your role.</td></tr>
            <tr><td>7</td><td>I am building a calm money habit.</td><td>Repeat day 1 and compare.</td></tr>
          </tbody>
        </table>
      </section>

      <GuideFaq items={FAQ} />
      <MadeNote
        sources={[STUDIES.harkin2016, STUDIES.wood2009, STUDIES.dixon2023]}
        how="Hicham Zaidi publishes the Affirmella guides at Ship AI Solutions. This guide was drafted with AI assistance, then checked by hand against the sources below. Some lines come from the money category in the app; the rest were written for this page. This page is not financial advice. The images are drawn for this article."
      />
      <RelatedGuides current={path} />
    </GuideShell>
  );
}
