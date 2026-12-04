import type { Article, Block, Section, Shot } from '../articles';
import { APP_MILESTONES, SAFETY_WITHDRAWAL, drinksTable, figure, moneyTable } from './shared';

// One page per milestone badge in the app: 1, 3, 7, 14, 30, 60, 90, 180 and 365 days.
// Each page is written by hand. The template only adds the app card, the numbers and the series links.

interface MilestoneRow {
  days: number;
  slug: string;
  /** "24 hours", "3 days", "1 week" ... used in headings. */
  label: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  dek: string;
  quickAnswer: string;
  keywords: string[];
  heroAlt: string;
  safety: boolean;
  documented: { h2: string; blocks: Block[] };
  hard: { h2: string; blocks: Block[] };
  /** One paragraph about what this stage looks like in the app. */
  inApp: string;
  /** One paragraph after the tables. */
  numbersNote: string;
  mark: string[];
  prompts: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  shots: Shot[];
}

export const MILESTONE_SERIES = [
  { days: 7, slug: '1-week-sober', label: '1 week' },
  { days: 30, slug: '30-days-sober', label: '30 days' },
  { days: 90, slug: '90-days-sober', label: '90 days' },
  { days: 365, slug: '1-year-sober', label: '1 year' },
];

const ROWS: MilestoneRow[] = [

  /* ------------------------------------------------------------------ 1 week */
  {
    days: 7,
    slug: '1-week-sober',
    label: '1 week',
    metaTitle: '1 Week Sober: What Changes After 7 Days Without Alcohol',
    metaDescription:
      'One week without alcohol: what research says about sleep, what people report, what is still hard, and how to mark your first seven days. Sourced.',
    h1: '1 week sober: what changes after 7 days without alcohol',
    dek: 'Seven days is the first milestone that feels like a run rather than a day. Here is what the evidence says about week one, and what tends to come next.',
    quickAnswer:
      'After one week without alcohol, the documented changes are mostly about sleep and withdrawal ending, not dramatic health shifts. For people who had withdrawal symptoms, the peak (24 to 72 hours) has passed, though MedlinePlus says sleep changes, mood swings and tiredness can last for months [[medline]]. Alcohol fragments the second half of the night and reduces REM sleep [[sleep]], so sleep is often the first thing to shift, sometimes worse before it is better. We found no trial measuring a specific benefit at exactly seven days.',
    keywords: ['1 week sober', '7 days sober', 'one week no alcohol', '7 days no alcohol', 'what happens after a week of not drinking', '1 week without alcohol'],
    heroAlt: 'A young sapling standing on its own beside a row of seven ticked days',
    safety: true,
    documented: {
      h2: 'What the evidence says about week one',
      blocks: [
        {
          t: 'p',
          x: 'Most of what is written about "one week sober" online is a list of benefits with no source. The honest version is shorter. For people who went through withdrawal, symptoms tend to peak by 24 to 72 hours, so by day seven the worst has usually passed [[medline]]. MedlinePlus also says some effects, such as sleep changes, rapid mood changes and tiredness, may last for months [[medline]].',
        },
        {
          t: 'p',
          x: 'Sleep is the area with the most research. A review in PubMed Central describes alcohol as sedating at first, then disrupting sleep in the second half of the night, and reducing REM sleep [[sleep]]. So the nights after you stop are a period of adjustment: some people sleep better within days, others sleep worse for a while before it settles.',
        },
        {
          t: 'p',
          x: 'What we could not find is a well-designed study that measured a specific change at exactly seven days. The best-studied short break is one month, which our [30 days sober](/sobergirl/30-days-sober) page covers. So treat week one as the point where the body stops reacting to the absence of alcohol, and the routines that will carry you to a month start forming.',
        },
      ],
    },
    hard: {
      h2: 'Why week two can feel harder than week one',
      blocks: [
        {
          t: 'p',
          x: 'Week one runs on adrenaline and novelty. The first weekend is often the first social test, and by day eight or nine some people notice the motivation dip. Knowing that in advance makes it easier to plan around.',
        },
        {
          t: 'ul',
          items: [
            '**Plan your first sober weekend now.** Decide where you will be on Friday and Saturday evening, and what you will drink there. Our list of what to do instead of drinking has ideas.',
            '**Have a line ready.** "I am not drinking this week" is enough. Most people do not ask a second question.',
            '**Watch for the "I have proved I can stop" thought.** It tends to arrive around day seven. Proving you can stop for a week is not the same as deciding whether to start again.',
            '**Keep checking in.** A daily check-in takes a tap. With Plus, a short journal note with a mood shows you a pattern that memory will not.',
          ],
        },
      ],
    },
    inApp:
      'At one week Sober Girl unlocks the 7-day badge, the last of the green sprout-tier badges, and your tree becomes a Sapling, standing on its own. This is also where most people first look at the money saved figure and notice it is no longer pocket change.',
    numbersNote:
      'A week is the first milestone where both columns become concrete: the money is one week of your old spending, exactly, and the drinks column is your old weekly total. Both double by day fourteen.',
    mark: [
      'Spend part of the week’s savings on something you can see, like flowers or a new mug for the drink that replaced alcohol.',
      'Compare your day-one note with today. Write down one thing that changed.',
      'Choose a reward for day 14 now, so the next target has a name.',
    ],
    prompts: [
      'What surprised me most about the first week?',
      'Which moment was closest to a drink, and what got me past it?',
      'What do I want the next seven days to look like?',
    ],
    faqs: [
      {
        q: 'What happens after 1 week of no alcohol?',
        a: 'For people who had withdrawal symptoms, the peak has usually passed by day seven. Sleep is often the first thing to change, though MedlinePlus notes sleep and mood changes can last for months for some people. We found no study measuring a specific benefit at exactly one week.',
      },
      {
        q: 'Will I sleep better after a week without alcohol?',
        a: 'Possibly, but not always straight away. Alcohol disrupts the second half of the night and reduces REM sleep, so stopping removes that. Some people sleep worse for a while as the body adjusts.',
      },
      {
        q: 'Do you lose weight after one week of not drinking?',
        a: 'It depends on what you drank and what replaced it. Each US standard drink holds about 98 kcal from the alcohol alone, so the calories add up, but one week is too short for a reliable answer. See our alcohol and weight guide for the research.',
      },
      {
        q: 'Is one week sober a big deal?',
        a: 'Yes. It is the first run long enough to notice patterns in sleep, mood and evenings. In Sober Girl it is the third badge, and the point where your tree becomes a Sapling.',
      },
    ],
    related: ['30-days-sober', '90-days-sober', '100-days-sober'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen showing days sober, money saved and a daily check-in', title: 'One week in Sober Girl', caption: 'Days, money saved and a daily check-in on one screen. Example data.' },
      { file: 'tree', alt: 'Sober Girl tree screen with a sapling-stage tree and a watering check-in', title: 'Sapling stage', caption: 'At seven days your tree is a Sapling. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ 30 days */
  {
    days: 30,
    slug: '30-days-sober',
    label: '30 days',
    metaTitle: '30 Days Sober: What a Month Without Alcohol Actually Changes',
    metaDescription:
      '30 days without alcohol: what a BMJ Open study measured after a month off, what people self-report, what it does not show, and how to mark day 30.',
    h1: '30 days sober: what a month without alcohol actually changes',
    dek: 'One month is the best-studied milestone in sobriety research. Here is what was measured, what people report, and the limits of both.',
    quickAnswer:
      'Thirty days is the milestone with the best evidence. In a BMJ Open study, 94 healthy people who stopped drinking for a month saw insulin resistance fall by 25.9%, systolic blood pressure by 6.6% and weight by 1.5%, with no matching changes in 47 people who kept drinking [[bmj]]. It was observational and excluded people with alcohol dependence. Separately, Dry January participants self-reported saving money (86%), sleeping better (70%) and having more energy (66%) [[acuk]].',
    keywords: ['30 days sober', '30 days no alcohol', 'one month sober', 'what happens after 30 days of not drinking', '1 month without alcohol'],
    heroAlt: 'A budding tree with its first pink buds beside a full month calendar',
    safety: false,
    documented: {
      h2: 'What was measured after one month off',
      blocks: [
        {
          t: 'p',
          x: 'The study most often cited for a month without alcohol was published in BMJ Open in 2018. It followed 94 healthy people who chose to abstain for a month and 47 who carried on drinking. The abstainers had been drinking about 258 g of alcohol a week, roughly 18 US standard drinks [[bmj]] [[niaaaStandard]]. After the month, several measures fell from baseline:',
        },
        { t: 'chart', id: 'bmj' },
        {
          t: 'p',
          x: '**Read it with care.** People chose which group to join, the sample was small, and the study excluded people with liver disease or alcohol dependence [[bmj]]. These are blood and clinic measures, not things you feel. What the study does show is that a month off is not nothing, even in people who were not alcohol dependent.',
        },
        {
          t: 'h3',
          x: 'What people report',
        },
        {
          t: 'p',
          x: 'Alcohol Change UK summarises a 2019 evaluation of Dry January participants: 86% said they saved money, 70% slept better, 66% had more energy and 54% lost weight [[acuk]]. These are self-reports from people who chose to take part and answered a survey, not a trial. Treat them as what is common, not what is guaranteed.',
        },
      ],
    },
    hard: {
      h2: 'After day 30: the "I have done it, so I can drink" moment',
      blocks: [
        {
          t: 'p',
          x: 'The end of a month brings a decision people do not always notice they are making. If your goal was a 30-day break, decide in advance what day 31 looks like: carrying on, a set number of drinks, or a fixed plan for one occasion. If your goal is to stop, expect a voice that says a month proves you do not have a problem. That may be true, and it is still a separate question from whether you want to drink.',
        },
        {
          t: 'p',
          x: 'Alcohol Change UK reports that six months after Dry January, seven out of ten participants were still drinking less riskily than before [[acukAbout]]. A month can change the baseline even if you do drink again. If you want to keep going, the next milestones are 60 days and [90 days](/sobergirl/90-days-sober).',
        },
      ],
    },
    inApp:
      'At 30 days Sober Girl unlocks the month badge and your tree becomes a Budding tree, the first stage with blossoms. Plus members can turn the milestone into a shareable card; anyone can screenshot the badge.',
    numbersNote:
      'A month is when the money becomes a real sum. At $50 a week, it is enough for something you would not normally buy. Use the [money saved calculator](/sobergirl/money-saved-not-drinking-calculator) to see yours.',
    mark: [
      'Spend part of the month’s savings on purpose, and write down what you bought.',
      'If you have a blood test due, ask your doctor whether it is worth doing now. Some people like seeing their own numbers.',
      'Write a short letter to yourself on day one, from today.',
    ],
    prompts: [
      'What is different about my mornings compared with a month ago?',
      'What do I want day 31 to look like, and why?',
      'Which situation am I still avoiding, and do I want to face it yet?',
    ],
    faqs: [
      {
        q: 'What happens to your body after 30 days without alcohol?',
        a: 'In a BMJ Open study of 94 people who abstained for a month, insulin resistance fell 25.9%, systolic blood pressure 6.6% and weight 1.5%, along with two cancer-related growth factors. It was observational and excluded people with alcohol dependence.',
      },
      {
        q: 'Does your liver heal after 30 days without alcohol?',
        a: 'There is no reliable date. A review in Alcohol Research: Current Reviews says fatty liver can be reversed when drinking stops, and more advanced disease can stabilise. A doctor can check your liver function.',
      },
      {
        q: 'Do you lose weight after a month without alcohol?',
        a: 'In the BMJ Open study, weight fell by 1.5% on average after a month. In a Dry January survey, 54% of participants said they lost weight. Results vary with what replaced the drinks.',
      },
      {
        q: 'Is there a 30-day sobriety chip?',
        a: 'In many twelve-step groups, yes: chips often mark 30, 60 and 90 days. Colours and intervals vary by group. Sober Girl marks it with a badge and the Budding tree stage.',
      },
    ],
    related: ['30-day-no-alcohol-challenge', '1-week-sober', '90-days-sober'],
    shots: [
      { file: 'milestones', alt: 'Sober Girl milestones screen with the 30-day badge unlocked', title: '30-day badge', caption: 'The month badge, in the bloom tier. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter and money saved after a month', title: 'A month on the counter', caption: 'Days and money saved, side by side. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ 90 days */
  {
    days: 90,
    slug: '90-days-sober',
    label: '90 days',
    metaTitle: '90 Days Sober (3 Months): Why It Is Such a Big Milestone',
    metaDescription:
      '90 days without alcohol: why three months is a recognised milestone, what NIAAA’s recovery stages say, what is known about the liver, and how to mark it.',
    h1: '90 days sober: why three months is such a big milestone',
    dek: 'Ninety days shows up everywhere: in recovery research, in twelve-step chips, in apps. Here is where the number comes from and what it does and does not mean.',
    quickAnswer:
      'Ninety days sober is a recognised turning point because of how recovery is defined. NIAAA’s research definitions put the first 3 months in an "initial" stage and 3 months to 1 year in an "early" stage, for both remission from alcohol use disorder and stopping heavy drinking [[niaaaRecovery]]. Many twelve-step groups give a 90-day chip [[coinWiki]]. What 90 days does to your body is less clear: the liver research is stage-based rather than date-based, and fatty liver can reverse when drinking stops [[liver]].',
    keywords: ['90 days sober', '3 months sober', 'three months sober', '90 days no alcohol', '90 day sobriety', 'what happens after 90 days without alcohol'],
    heroAlt: 'A flowering tree with petals drifting and a plum 90-day rosette badge',
    safety: false,
    documented: {
      h2: 'Where the 90-day mark comes from',
      blocks: [
        {
          t: 'p',
          x: 'The clearest reason 90 days matters is in how researchers define recovery. NIAAA’s recovery research definitions describe remission from alcohol use disorder as no longer meeting any of its criteria, not counting craving, and split time into bands: initial (up to 3 months), early (3 months to 1 year), sustained (1 to 5 years) and stable (more than 5 years) [[niaaaRecovery]]. The same bands apply to stopping heavy drinking. Day 90 is where "initial" becomes "early".',
        },
        {
          t: 'p',
          x: 'Twelve-step culture marks the same point. In many AA groups, coins or chips are given at 30, 60 and 90 days, then at a year [[coinWiki]]. There is no official AA coin and the practice varies by group [[coinWiki]], but the 90-day chip is one of the most familiar.',
        },
        {
          t: 'h3',
          x: 'What about your liver?',
        },
        {
          t: 'p',
          x: 'Many timelines say the liver "heals" by 90 days. The research we trust does not put a date on it. A review in NIAAA’s journal Alcohol Research says alcohol-related fatty liver can be reversed when drinking stops, while more advanced disease can stabilise with abstinence [[liver]]. If your liver is a worry, ask a doctor for liver function tests. A calendar cannot tell you.',
        },
      ],
    },
    hard: {
      h2: 'After 90 days: keeping going when it feels normal',
      blocks: [
        {
          t: 'p',
          x: 'Three months is long enough for sobriety to start feeling ordinary, which is good and also a risk. The things that got you here, a plan for evenings, a reason you can see, a daily check-in, are easy to drop once the urgency fades.',
        },
        {
          t: 'ul',
          items: [
            '**Keep one daily anchor.** A check-in, a journal line, a walk. One is enough.',
            '**Notice what you have started avoiding.** If you still turn down every invitation, try one with a clear exit plan.',
            '**Look at the next band.** The next research band ends at one year. Our 6 months sober page is the next stop.',
          ],
        },
        {
          t: 'p',
          x: 'If you are still having strong cravings at 90 days, that is worth raising with a doctor. NIAAA lists three FDA-approved medications for alcohol use disorder that a health professional can discuss [[niaaaSupport]].',
        },
      ],
    },
    inApp:
      'At 90 days Sober Girl unlocks the first plum deep-tier badge and your tree becomes a Flowering tree, with petals on the breeze. It is the milestone the app’s share card was designed around: "You reached 90 days."',
    numbersNote:
      'Ninety days of savings is about three months of your old spending. For many people it is the first time the total is large enough to plan something with.',
    mark: [
      'Make or share your 90-day card, or write the number somewhere permanent.',
      'Spend some of the savings on an experience rather than an object.',
      'Write down three things that are easier now than on day one.',
    ],
    prompts: [
      'Who am I at 90 days that I was not at day one?',
      'What still pulls at me, and when?',
      'What do I want to protect over the next three months?',
    ],
    faqs: [
      {
        q: 'Why is 90 days sober important?',
        a: 'NIAAA’s research definitions treat the first 3 months as the initial stage of remission, and 3 months to 1 year as early remission. Many twelve-step groups also give a 90-day chip. It is the point where sobriety moves from a start to a pattern.',
      },
      {
        q: 'Does your liver heal after 90 days without alcohol?',
        a: 'There is no reliable date. Alcohol-related fatty liver can be reversed when drinking stops, and more advanced disease can stabilise. A doctor can check your liver function.',
      },
      {
        q: 'What is a 90-day chip?',
        a: 'A coin or chip some twelve-step groups give for 90 days without a drink. It is optional and colours vary by group.',
      },
      {
        q: 'Does Sober Girl have a 90-day milestone card?',
        a: 'Yes. The 90-day badge unlocks for everyone, and Plus members can create a shareable milestone card for it.',
      },
    ],
    related: ['sobriety-anniversary-messages', '1-week-sober', '30-days-sober'],
    shots: [
      { file: 'share', alt: 'Sober Girl milestone card reading Day 90 sober with a plum rosette badge and a share button', title: '90-day milestone card', caption: 'The 90-day card you can save or share (Plus). Example data.' },
      { file: 'milestones', alt: 'Sober Girl milestones screen with the 90-day badge unlocked', title: '90-day badge', caption: 'Ninety days starts the plum tier of badges. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ 1 year */
  {
    days: 365,
    slug: '1-year-sober',
    label: '1 year',
    metaTitle: '1 Year Sober: What Changes, What You Saved, How to Celebrate',
    metaDescription:
      'One year sober: about 730 drinks and 71,500 kcal skipped at 14 drinks a week, what NIAAA’s sustained remission means, and how to mark your soberversary.',
    h1: '1 year sober: what a year without alcohol means',
    dek: 'A year is the milestone people name when they talk about sobriety. Here is what research says about it, what you can work out yourself, and how to mark the day.',
    quickAnswer:
      'One year sober moves you into what NIAAA calls the sustained stage of remission or cessation, which runs from 1 to 5 years [[niaaaRecovery]]. In many twelve-step groups, a year earns the first annual coin [[coinWiki]]. The numbers are concrete: at 14 US standard drinks a week, a year without alcohol is 730 drinks, about 10 kg of alcohol and roughly 71,500 kcal from the alcohol alone [[niaaaStandard]] [[traversy]]. There is no study of what a year of sobriety feels like, and no need for one to mark it.',
    keywords: ['1 year sober', 'one year sober', 'sober for 1 year', '365 days sober', 'one year without alcohol', 'first sober birthday'],
    heroAlt: 'An ancient tree with golden blossoms and a golden 365-day rosette badge',
    safety: false,
    documented: {
      h2: 'What a year means, by the research definitions',
      blocks: [
        {
          t: 'p',
          x: 'NIAAA’s recovery research definitions use four time bands: initial (up to 3 months), early (3 months to 1 year), sustained (1 to 5 years) and stable (more than 5 years) [[niaaaRecovery]]. A year without alcohol moves you from early to sustained, both for remission from alcohol use disorder and for stopping heavy drinking. NIAAA describes recovery as a process of pursuing both remission and an end to heavy drinking, often marked by improvements in physical and mental health and quality of life [[niaaaRecovery]].',
        },
        {
          t: 'p',
          x: 'In twelve-step groups, a year is often the first annual coin, after the 24-hour, 30, 60 and 90-day chips [[coinWiki]]. Practices vary by group and there is no official AA coin [[coinWiki]].',
        },
        {
          t: 'p',
          x: 'We could not find a study describing how a year of sobriety changes the body that applies to everyone, so we will not invent one. The research we have covers a month off in detail, the long-term risks that drinking adds, and the liver in stages rather than dates. Our benefits of quitting alcohol guide brings that together.',
        },
      ],
    },
    hard: {
      h2: 'After the anniversary',
      blocks: [
        {
          t: 'p',
          x: 'Some people find the weeks after a one-year anniversary oddly flat. The target they worked toward has gone. Setting a new kind of goal helps: not another number, but something the year made possible.',
        },
        {
          t: 'ul',
          items: [
            '**Keep the reason current.** The reason you stopped may not be the reason you stay stopped. Write the new one down.',
            '**Give some of it back.** If someone helped you, find a way to help someone on day one. Our page of [sobriety anniversary messages](/sobergirl/sobriety-anniversary-messages) has words for friends at every stage.',
            '**Keep an eye on the old triggers.** They are quieter, not gone. A plan for hard days still matters.',
          ],
        },
      ],
    },
    inApp:
      'At 365 days Sober Girl unlocks the golden one-year badge and your tree becomes the Ancient tree, with golden blossoms. It is the only stage the app reserves for the real anniversary: no amount of checking in can unlock it early.',
    numbersNote:
      'A year is where the arithmetic gets dramatic. At $50 a week, it is $2,607. At 14 drinks a week, the alcohol alone would have weighed about 10 kilograms. Those are your numbers to keep.',
    mark: [
      'Plan the day itself: who you want to see, what you want to do, and what you will drink.',
      'Write a letter to the person you were on day one.',
      'Spend some of the year’s savings on something that lasts.',
      'Share your day count with someone who knew you then, if you want to.',
    ],
    prompts: [
      'What did this year give me that I could not have planned?',
      'What am I proud of that nobody else saw?',
      'What do I want the next year to be about?',
    ],
    faqs: [
      {
        q: 'What happens after 1 year without alcohol?',
        a: 'By NIAAA’s research definitions, a year moves you from the early to the sustained stage of remission. There is no study describing a single set of changes for everyone at one year. You can be sure of what you skipped: at 14 drinks a week, 730 drinks.',
      },
      {
        q: 'What do you call one year sober?',
        a: 'A sober anniversary, sobriety birthday or "soberversary". In many twelve-step groups it is marked with a one-year coin.',
      },
      {
        q: 'How do you celebrate one year sober?',
        a: 'In whatever way feels right: a meal with people who supported you, a trip paid for with the savings, a letter to your day-one self, or a quiet day. Plan it a few weeks ahead so the day has a shape.',
      },
      {
        q: 'Does Sober Girl have a one-year badge?',
        a: 'Yes. The golden 365-day badge and the Ancient tree stage unlock on your real one-year anniversary.',
      },
      {
        q: 'What should I write in a card for someone 1 year sober?',
        a: 'Keep it about them, not about alcohol: "A year of choosing yourself. I am so proud of you." Our page of sobriety anniversary messages has more.',
      },
    ],
    related: ['sobriety-anniversary-messages', '1-week-sober', '30-days-sober'],
    shots: [
      { file: 'milestones', alt: 'Sober Girl milestones screen with all nine badges up to the golden 365-day badge', title: 'All nine badges', caption: 'Nine milestones, ending with the golden one-year badge. Example data.' },
      { file: 'share', alt: 'Sober Girl shareable milestone card with a rosette badge and a share button', title: 'Milestone cards', caption: 'Plus members can save or share a card for each milestone. Example data.' },
    ],
  },
];

function seriesNav(days: number): Block {
  const i = MILESTONE_SERIES.findIndex((m) => m.days === days);
  const prev = MILESTONE_SERIES[i - 1];
  const next = MILESTONE_SERIES[i + 1];
  const parts: string[] = [];
  if (prev) parts.push(`Previous milestone: [${prev.label} sober](/sobergirl/${prev.slug}).`);
  if (next) parts.push(`Next milestone: [${next.label} sober](/sobergirl/${next.slug}).`);
  parts.push('All nine on one page: sobriety milestones.');
  return { t: 'p', x: parts.join(' ') };
}

function build(r: MilestoneRow): Article {
  const app = APP_MILESTONES[r.days];
  const sections: Section[] = [];
  if (r.safety) {
    sections.push({ id: 'safety', h2: 'Safety first', blocks: [{ t: 'callout', kind: 'safety', title: 'If you drink heavily, speak to a doctor before you stop', x: SAFETY_WITHDRAWAL }] });
  }
  sections.push(
    { id: 'documented', h2: r.documented.h2, blocks: r.documented.blocks },
    { id: 'hard', h2: r.hard.h2, blocks: r.hard.blocks },
    {
      id: 'in-the-app',
      h2: `What ${r.label} looks like in Sober Girl`,
      blocks: [
        figure(
          `${r.slug}-card`,
          `Illustration of the Sober Girl ${r.days}-day badge and the ${app.stage} stage of the app’s tree, drawn from the app’s own artwork`,
          `Day ${r.days} in Sober Girl: ${app.stage}`,
          `Day ${r.days}: the ${r.label} badge and the ${app.stage} stage. “${app.stageLine}”`,
        ),
        { t: 'p', x: r.inApp },
      ],
    },
    {
      id: 'numbers',
      h2: `Your ${r.label} in numbers`,
      blocks: [
        moneyTable(r.days, r.label),
        drinksTable(r.days, r.label),
        figure(
          `${r.slug}-savings`,
          `Bar chart of money saved after ${r.label} without alcohol at $25, $50 and $100 a week`,
          `Money saved after ${r.label} sober`,
          `Money saved by ${r.label} at three weekly spends. Illustrative arithmetic.`,
          1200,
          600,
        ),
        { t: 'p', x: r.numbersNote },
      ],
    },
    { id: 'mark', h2: `How to mark ${r.label}`, blocks: [{ t: 'ul', items: r.mark }] },
    {
      id: 'journal',
      h2: `Journal prompts for ${r.label}`,
      blocks: [
        { t: 'ol', items: r.prompts },
        { t: 'p', x: 'For more, see our [sober journal prompts](/sobergirl/sober-journal-prompts), grouped by moment.' },
      ],
    },
    { id: 'next', h2: 'The other milestones', blocks: [seriesNav(r.days)] },
  );
  return {
    slug: r.slug,
    metaTitle: r.metaTitle,
    metaDescription: r.metaDescription,
    h1: r.h1,
    dek: r.dek,
    quickAnswer: r.quickAnswer,
    kicker: 'Milestone',
    keywords: r.keywords,
    heroAlt: r.heroAlt,
    sources: [],
    sections,
    faqs: r.faqs,
    related: r.related,
    shots: r.shots,
  };
}

export const MILESTONE_ARTICLES: Article[] = ROWS.map(build);
