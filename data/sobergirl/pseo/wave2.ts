import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, figure } from './shared';

// Second batch of app-intent pages (plan: docs/sobergirl-competitor-analysis-2026-10.md section 5, items 4, 5, 8 and 9),
// written to docs/skills/04-seo-blog-writer.skill.md. Sources were read on 20 October 2026. No paid keyword data was used.
// Targets were checked against the existing slugs so none of them competes with a page we already have.

const page = (a: Omit<Article, 'sources' | 'kicker'> & { kicker: string }): Article => ({ sources: [], ...a });

export const WAVE2_ARTICLES: Article[] = [

  /* ================================================================ white knuckling */
  page({
    slug: 'white-knuckling-sobriety',
    kicker: 'Explainer',
    metaTitle: 'White Knuckling Sobriety: What It Means, What to Do',
    metaDescription:
      'White knuckling is gritting through cravings on willpower alone. What relapse research says triggers a drink, and a toolkit that does not run on willpower.',
    h1: 'White knuckling sobriety: what it means and what to do instead',
    dek: 'Staying sober by gritting your teeth works for a while. Here is why people burn out on it, what research says about the moments that matter, and what to put around your willpower.',
    quickAnswer:
      'White knuckling is an informal term for staying sober by sheer willpower, with no plan or support behind it, like gripping a rail so hard your knuckles go pale. It tends to fail at the moments that count. A NIAAA-published overview of relapse research says negative emotional states and interpersonal conflict triggered more than half of relapse episodes, and social pressure more than 20% [[larimer]]. The same overview says people with an effective coping response gain confidence they can cope, which lowers the chance of relapse [[larimer]]. So the fix is not more willpower. It is a specific plan for the hard moment.',
    keywords: ['white knuckling', 'white knuckling sobriety', 'white knuckle sobriety', 'white knuckling meaning', 'white knuckling alcohol', 'white knuckling it sober', 'white knuckle meaning', 'what does white knuckling mean'],
    heroAlt: 'A single thin willpower bar nearly empty beside a toolkit of four tiles: breathe, wait ten minutes, call someone, walk',
    sections: [
      {
        id: 'what',
        h2: 'What white knuckling means',
        blocks: [
          {
            t: 'p',
            x: 'To white-knuckle something is to get through it by sheer grip, the way a nervous passenger grips an armrest. In sobriety it describes quitting on willpower alone: no plan for the hard evening, no one told, no tools, just clenched resolve and a countdown. It is not a medical term. We use it here as the description people use for the way they felt.',
          },
          {
            t: 'p',
            x: 'It is not weak to have done it. Many people start this way, and some of it is unavoidable on day one. The problem is relying on it past the first few weeks, because willpower is a poor match for the situations that cause most slips.',
          },
        ],
      },
      {
        id: 'research',
        h2: 'What research says about the moments that matter',
        blocks: [
          {
            t: 'table',
            caption: 'From Marlatt’s relapse analysis, summarised in an NIAAA journal overview [[larimer]]. The categories are Marlatt’s, and they describe relapse episodes in the people studied.',
            head: ['Situation', 'Share of relapse episodes'],
            rows: [
              ['Negative emotional states (anger, anxiety, depression, frustration, boredom) and interpersonal conflict together', 'More than half [[larimer]]'],
              ['Social pressure', 'More than 20% [[larimer]]'],
            ],
          },
          figure(
            'white-knuckling-sobriety-triggers',
            'Two bars showing that negative emotions and conflict were behind more than half of relapse episodes and social pressure behind more than 20%',
            'What most slips have in common',
            'Bars show the minimum shares reported: more than 50% and more than 20%. Marlatt, 1996, via NIAAA.',
          ),
          {
            t: 'p',
            x: 'Look at the list. Anger, boredom, a row with a partner, a friend pushing a drink. These are not problems that more grit solves. They are problems that a plan solves. The same overview says that a person with an effective coping response gains confidence they can cope with the situation, which lowers the probability of relapse [[larimer]].',
          },
          {
            t: 'p',
            x: 'One long study points the same way, though it measured something narrower. In 461 people followed for 16 years, those in remission at three years who relied more on avoidance coping were more likely to have relapsed by year 16 [[moos]]. That is not the same as white knuckling, and it is a cohort of people who sought help, not a trial. It does suggest that how you cope matters over years.',
          },
        ],
      },
      {
        id: 'instead',
        h2: 'What to do instead of gritting your teeth',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Name your top three moments.** For most people it is a time (6 pm), a feeling (stress) and a place (a particular friend’s house). Write them down.',
              '**Give each moment one move that is not "resist".** NIAAA suggests reminding yourself of your reasons, distracting yourself with a healthy activity, and riding the urge out as normal and temporary [[niaaaUrges]].',
              '**Use ten minutes.** Set a timer and do something with your hands. Most urges crest and fall in that window. [Urge surfing](/sobergirl/urge-surfing) walks through it.',
              '**Rehearse before you need it.** Run your breathing exercise once on a calm day.',
              '**Make one other person part of the plan.** Not a confession, a line: "If I text you at 9 pm, ask me what I had for dinner."',
              '**Know when it is more than willpower.** If cravings are strong or frequent, a doctor can discuss the three FDA-approved medications for alcohol use disorder: naltrexone, acamprosate and disulfiram [[niaaaSupport]].',
            ],
          },
          {
            t: 'p',
            x: 'The evidence for urge surfing in particular comes from a small study of student smokers, which the authors call preliminary [[urgeSurf]]. We include it because the technique is cheap and it costs nothing to try, not because it is proven for alcohol.',
          },
        ],
      },
      {
        id: 'focus',
        h2: 'Today’s focus: put a tool at each of your three moments',
        blocks: [
          {
            t: 'p',
            x: 'Pick the 6 pm moment, the stress moment and the social moment. For each, decide the first ten minutes before the day arrives. In Sober Girl the Craving SOS puts a breathing exercise and a 10-minute timer one tap away, and your counter and money saved sit under it as a reason to wait. The [sobriety calculator](/sobergirl/sobriety-calculator) shows your own numbers.',
          },
          { t: 'cta', title: 'Keep a tool one tap away', x: 'Craving SOS with a breathing exercise and a 10-minute timer, plus a day counter and money saved. Free to start.' },
        ],
      },
      {
        id: 'support',
        h2: 'When the tools are not enough',
        blocks: [
          {
            t: 'p',
            x: 'If you drink heavily, you should not white-knuckle the stop itself. NIAAA’s Alcohol Treatment Navigator [[navigator]] helps you find professionals and programs, and mutual-help groups are another route (see our AA alternatives).',
          },
          { t: 'callout', kind: 'safety', title: 'If you drink heavily or every day', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      { q: 'What does white knuckling mean in sobriety?', a: 'It means staying sober on willpower alone, without a plan, tools or support, the way you might grip an armrest on a bumpy flight. It is an informal term, not a medical one.' },
      { q: 'Is white knuckling sobriety bad?', a: 'It is not a moral failing, and many people start this way. It is a poor long-term plan because the situations behind most slips are emotions, conflict and social pressure, which a plan handles better than grit does.' },
      { q: 'What triggers most relapses?', a: 'In Marlatt’s analysis, summarised by NIAAA, negative emotional states and interpersonal conflict were behind more than half of relapse episodes, and social pressure more than 20%.' },
      { q: 'How do I stop white knuckling it?', a: 'Name your three hardest moments, give each one a specific move, use a ten-minute timer for urges, tell one person, and see a doctor if cravings are strong or frequent. A tracker with a craving tool can keep the first steps in your pocket.' },
      { q: 'Does Sober Girl help with cravings?', a: 'Sober Girl has a Craving SOS with a breathing exercise and a 10-minute timer, a day counter and money saved. It is a self-help tool, not treatment, and it has not been tested in a trial.' },
    ],
    related: ['urge-surfing', 'sober-curious', 'gray-area-drinking'],
    shots: [
      { file: 'sos', alt: 'Sober Girl craving SOS with a breathing circle and a 10-minute timer', title: 'The 10-minute rule', caption: 'A guided breath and a 10-minute timer. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with days counted and money saved', title: 'The reason to wait', caption: 'Days and money saved sit under the SOS button. Example data.' },
    ],
  }),
];
