import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, figure } from './shared';

// Second batch of app-intent pages (plan: docs/sobergirl-competitor-analysis-2026-10.md section 5, items 4, 5, 8 and 9),
// written to docs/skills/04-seo-blog-writer.skill.md. Sources were read on 20 October 2026. No paid keyword data was used.
// Targets were checked against the existing slugs so none of them competes with a page we already have.

const page = (a: Omit<Article, 'sources' | 'kicker'> & { kicker: string }): Article => ({ sources: [], ...a });

export const WAVE2_ARTICLES: Article[] = [
  /* ================================================================ pink cloud */
  page({
    slug: 'pink-cloud-sobriety',
    kicker: 'Explainer',
    metaTitle: 'Pink Cloud Sobriety: What It Is and What Comes After It',
    metaDescription:
      'The pink cloud is the upbeat high some feel early in sobriety. What the one study naming it found, the risks, and how to log mood so a dip is no surprise.',
    h1: 'Pink cloud sobriety: what it is and what comes after it',
    dek: 'Some people feel unusually light and certain in their first weeks without alcohol. Here is what the term means, what research says about it, and how to plan for the day it fades.',
    quickAnswer:
      'The pink cloud is informal recovery slang for an early stretch of high energy and optimism. It is not a diagnosis, and we found no study that measures how common it is or how long it lasts. In a 2023 interview study of 30 people in recovery from illicit drugs in the Netherlands, some described early recovery as "sitting on a pink cloud", linked it to regaining control over parts of life that had felt out of reach, and said it came with risks. Several said that once it faded they had to find other sources of enthusiasm [[martinelli]]. The practical use is simple: write down your mood daily, so a quieter week reads as a stage and not as failure.',
    keywords: ['pink cloud sobriety', 'pink cloud', 'pink cloud syndrome', 'pink cloud meaning', 'pink cloud recovery', 'pink cloud alcohol', 'what is the pink cloud in recovery', 'pink cloud early sobriety'],
    heroAlt: 'A soft pink cloud over a small Sober Girl tree with a mood line dipping below it',
    sections: [
      {
        id: 'what',
        h2: 'What the pink cloud means',
        blocks: [
          {
            t: 'p',
            x: 'The pink cloud is a phrase from recovery communities, not from medicine. It describes the weeks when stopping drinking feels like relief, energy and certainty: you sleep, you plan, you tell everyone, and you cannot imagine wanting a drink again. For many people it is a lovely part of early sobriety. The risk is not the feeling. The risk is building a plan that depends on it.',
          },
          {
            t: 'p',
            x: 'Evidence is thin, and it is worth saying so plainly. The best source we found is one qualitative study that interviewed 30 people in recovery from illicit drugs, not alcohol, with 10 each in early (under a year), sustained (1 to 5 years) and stable (over 5 years) recovery [[martinelli]]. It describes what people said, and it cannot tell us how many people have a pink cloud, when it starts or how long it lasts. Treat everything below as a pattern some people report, not a rule.',
          },
        ],
      },
      {
        id: 'study',
        h2: 'What the interview study found',
        blocks: [
          {
            t: 'ul',
            items: [
              'Some participants described early recovery as "sitting on a pink cloud", with strong positive energy and feeling good, which the authors tie to gaining control over things that had seemed uncontrollable [[martinelli]].',
              'The pink cloud "also came with risks". One participant tried to repair relationships so fast, reconciling with four or five people in a week and going to someone almost every day to do penance, that it exhausted them and the people around them [[martinelli]].',
              'After it, several participants said they had to find other sources of enthusiasm and energy to keep their recovery moving, and one felt they were not progressing as fast as before [[martinelli]].',
            ],
          },
          {
            t: 'p',
            x: 'The authors conclude that support needs change over time and that long-term goals matter [[martinelli]]. In practice that means the first weeks are about getting through days, and the months after are about building a life you want to stay sober in.',
          },
        ],
      },
      {
        id: 'dip',
        h2: 'Why a dip can feel like failure',
        blocks: [
          {
            t: 'p',
            x: 'When the high ends, the same days can feel flat. Part of that may be ordinary: sleep problems commonly continue for weeks after stopping, with 36% to 91% of patients reporting insomnia while drinking or within several weeks of stopping [[sleep]]. A tired brain makes a grey Tuesday feel worse than it is.',
          },
          {
            t: 'p',
            x: 'The bigger danger is what you decide the dip means. Research on relapse describes an "abstinence violation effect": the emotional reaction to a first lapse, and what the person blames it on [[larimer]]. If you decide the pink cloud was the real you and the dip proves you are failing, a bad week becomes a reason to drink. If you decide the dip is a stage, it is one more thing to get through.',
          },
          {
            t: 'callout',
            kind: 'note',
            title: 'When low mood needs more than a plan',
            x: 'NIAAA advises seeing a doctor or mental health professional if symptoms of anxiety or depression persist or get worse [[niaaaSupport]]. If you are having thoughts of harming yourself, call or text 988 in the US [[lifeline988]].',
          },
        ],
      },
      {
        id: 'plan',
        h2: 'How to plan for the dip while you are still up',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Keep the promises small.** Do not commit to ten new habits or five difficult conversations in your best week. Pick two.',
              '**Write today’s mood in one word, every day.** In the dip, the log is the proof that you have had hard days before and got through them.',
              '**Find the second source of energy now.** A class, a walk with a friend, a project. Something that is yours, not something that depends on feeling light.',
              '**Tell one person the plan for a flat day.** "If I go quiet, here is what helps" is easier to say now than later.',
              '**Treat a craving in the dip like any other.** The tools are the same: a ten-minute wait, a breathing exercise, a call. See [urge surfing](/sobergirl/urge-surfing).',
            ],
          },
        ],
      },
      {
        id: 'focus',
        h2: 'Today’s focus: start the mood log',
        blocks: [
          {
            t: 'p',
            x: 'In Sober Girl, the daily check-in takes seconds, and Plus adds a journal, mood and insights, with your data kept on your device. Start it on a good day. In three weeks, you will be glad to have a line of data to read when the cloud thins. If you are still working out your count, the [sobriety calculator](/sobergirl/sobriety-calculator) turns a start date into days.',
          },
          figure(
            'pink-cloud-sobriety-mood',
            'An example mood log: a line that rises early, dips in the middle weeks and settles, with the note that your own log is the only curve that matters',
            'An example mood log',
            'Illustrative only, not data. Everyone’s line looks different.',
          ),
          { t: 'cta', title: 'Log how you feel, every day', x: 'Day counter, money saved, daily check-in and a Craving SOS with a 10-minute timer. Free to start.' },
        ],
      },
      {
        id: 'safety',
        h2: 'If you stopped after heavy drinking',
        blocks: [{ t: 'callout', kind: 'safety', title: 'Speak to a doctor first', x: SAFETY_WITHDRAWAL }],
      },
    ],
    faqs: [
      { q: 'What is the pink cloud in sobriety?', a: 'It is informal recovery slang for an early stretch of high energy and optimism after stopping. It is not a diagnosis. In a 2023 Dutch interview study of 30 people in recovery from illicit drugs, some described early recovery as sitting on a pink cloud.' },
      { q: 'How long does the pink cloud last?', a: 'We found no study that measures it, so any number you see online is a guess. The Dutch interview study reports that for some people it faded and they then needed other sources of energy, without giving a length of time.' },
      { q: 'Is the pink cloud dangerous?', a: 'The feeling is not. The risks the study describes are overdoing things, such as trying to repair too many relationships at once, and being caught off guard when it fades. Logging your mood daily and keeping commitments small are practical guards.' },
      { q: 'What do I do when the pink cloud ends?', a: 'Treat it as a stage. Keep the daily check-in going, use the tools you already have for cravings, and find a second source of energy that does not depend on mood. See a doctor if low mood or anxiety persists or gets worse.' },
      { q: 'Can Sober Girl track my mood?', a: 'Yes. The daily check-in is free, and Plus adds a journal, mood and insights. Your data stays on your device. It is a tracker, not treatment.' },
    ],
    related: ['sleep-after-quitting-alcohol', 'alcohol-and-depression', 'urge-surfing', 'sober-journal-prompts', '30-days-sober'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a day counter, money saved and a daily check-in', title: 'The daily check-in', caption: 'One tap a day builds the log. Example data.' },
      { file: 'benefits', alt: 'Sober Girl feature list showing free features and Plus, which adds a journal, mood and insights', title: 'What is free and what is Plus', caption: 'Plus adds the journal, mood and insights. Example data.' },
    ],
  }),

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
            x: 'If you drink heavily, you should not white-knuckle the stop itself. NIAAA’s Alcohol Treatment Navigator [[navigator]] helps you find professionals and programs, and mutual-help groups are another route (see our [AA alternatives](/sobergirl/aa-alternatives)).',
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
    related: ['urge-surfing', 'how-to-stop-alcohol-cravings', 'how-to-quit-drinking-on-your-own', 'lapse-vs-relapse', 'aa-alternatives', 'acamprosate-for-alcohol'],
    shots: [
      { file: 'sos', alt: 'Sober Girl craving SOS with a breathing circle and a 10-minute timer', title: 'The 10-minute rule', caption: 'A guided breath and a 10-minute timer. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with days counted and money saved', title: 'The reason to wait', caption: 'Days and money saved sit under the SOS button. Example data.' },
    ],
  }),

  /* ================================================================ AA alternatives */
  page({
    slug: 'aa-alternatives',
    kicker: 'Alternatives',
    metaTitle: 'AA Alternatives: Secular, Women-Only and Self-Guided Options',
    metaDescription:
      'Other than AA: SMART Recovery, Women for Sobriety, LifeRing, doctors and tracker apps compared on approach, format and cost, and what research says.',
    h1: 'AA alternatives: secular, women-only and self-guided options',
    dek: 'AA is not the only way to get support. Here are the main alternatives, what each one offers, what they cost and what the evidence says, including where it is thin.',
    quickAnswer:
      'The main alternatives to AA are SMART Recovery (free, online and in person, no religious content) [[smartRecovery]], Women for Sobriety (free, for women over 18, 95+ weekly meetings) [[wfs]], LifeRing (secular, online and in person) [[lifering]], and professional care through a doctor or NIAAA’s treatment navigator [[navigator]]. A 2020 Cochrane review of 27 studies and 10,565 people found clinically delivered twelve-step programs produced higher continuous abstinence than other active treatments, with 42% versus 35% abstinent after one year [[cochraneAA]]. We found no equivalent review of the alternatives, so choose by what you will actually attend.',
    keywords: ['aa alternatives', 'alternatives to aa', 'alternative to alcoholics anonymous', 'aa alternative', 'secular aa alternatives', 'aa alternatives for women', 'smart recovery vs aa', 'non 12 step alcohol support'],
    heroAlt: 'Four overlapping circles in different colors, each a different support option, around a small Sober Girl bloom',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are and what this is',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a tracker app, one of the options below. It is not treatment and we have no affiliation with any group named here. Details on each group come from its own website, read on 20 October 2026, so check the current meeting times and costs with them.',
          },
        ],
      },
      {
        id: 'evidence',
        h2: 'What the evidence says, and does not say',
        blocks: [
          {
            t: 'p',
            x: 'Start with the honest part. The 2020 Cochrane review on AA and twelve-step facilitation covered 27 studies and 10,565 people. It found high-certainty evidence that manualized, clinically delivered twelve-step programs lead to higher rates of continuous abstinence than other active treatments such as CBT: 42% remained completely abstinent a year later versus 35% [[cochraneAA]]. For drinking intensity and alcohol-related consequences, they may perform just as well as other treatments [[cochraneAA]]. We read this from the Cochrane news item, not the full review.',
          },
          {
            t: 'p',
            x: 'That is a reason to try AA before ruling it out, if the main thing in the way is the religious wording or the idea of a label. It is not a reason to stay if the format keeps you away. We did not find a comparable Cochrane review for SMART Recovery, Women for Sobriety or LifeRing, so this page does not rank them on effectiveness. The best option is the one you will go to.',
          },
        ],
      },
      {
        id: 'compare',
        h2: 'The main alternatives at a glance',
        blocks: [
          {
            t: 'table',
            caption: 'From each organization’s own site, read 20 October 2026 [[smartRecovery]] [[wfs]] [[lifering]] [[navigator]]. Not an endorsement, and details change.',
            head: ['Option', 'Approach', 'Format', 'Cost'],
            rows: [
              ['SMART Recovery', 'Evidence-informed, skills and strengths based, no religious content [[smartRecovery]]', 'Online and in person across the US [[smartRecovery]]', 'Free groups, led by trained facilitators [[smartRecovery]]'],
              ['Women for Sobriety', 'The New Life Program, for women over 18, founded in 1975 by Jean Kirkpatrick [[wfs]]', 'Trained peer facilitators, in person and online, 95+ weekly meetings [[wfs]]', 'Free [[wfs]]'],
              ['LifeRing', 'Sobriety, secularity and self-empowerment: abstinence-focused, no prayer or religion [[lifering]]', 'Online and in-person meetings, email groups and a forum [[lifering]]', 'No fee stated on its homepage; a nonprofit that mentions donations [[lifering]]'],
              ['Doctor or treatment program', 'Medical assessment, withdrawal support, and the three FDA-approved medications [[niaaaSupport]]', 'Find options with the NIAAA treatment navigator [[navigator]]', 'Varies'],
            ],
          },
        ],
      },
      {
        id: 'choose',
        h2: 'How to choose',
        blocks: [
          {
            t: 'ul',
            items: [
              '**You want no religious language:** SMART Recovery or LifeRing.',
              '**You want a women-only room:** Women for Sobriety. See also our [sober app for women](/sobergirl/sober-app-for-women) page.',
              '**You drink heavily or every day:** start with a doctor, because stopping suddenly can be dangerous.',
              '**You want something private you can use at 11 pm:** a tracker covers the daily count, but it is not a group. Many people use one alongside a meeting.',
              '**You are not sure:** go to one meeting of two different groups before deciding. Most are free and you can leave.',
            ],
          },
          figure(
            'aa-alternatives-options',
            'Four option cards: SMART Recovery, Women for Sobriety, LifeRing and a doctor, each with cost and format in one line',
            'Four ways to get support besides AA',
            'From each organization’s own website, 20 October 2026. Example illustration.',
          ),
        ],
      },
      {
        id: 'app',
        h2: 'Where a tracker fits',
        blocks: [
          {
            t: 'p',
            x: 'A group gives you people. A tracker gives you the daily count, the money you are keeping and a Craving SOS with a breathing exercise and a 10-minute timer, on your phone, privately. They do different jobs, and many people use both. If you want to compare trackers, start with our [best sober tracker apps](/sobergirl/best-sober-tracker-apps) or the [best app to quit drinking](/sobergirl/best-app-to-quit-drinking) guide, and use the [sobriety calculator](/sobergirl/sobriety-calculator) to see your count.',
          },
          { t: 'cta', title: 'Add a private daily count', x: 'Day counter, money saved, daily check-in and Craving SOS. Journal stays on your device. Free to start.' },
          { t: 'callout', kind: 'safety', title: 'If you drink heavily or every day', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      { q: 'What is the best alternative to AA?', a: 'There is no single best one. SMART Recovery and LifeRing are secular, Women for Sobriety is for women over 18, and a doctor is the right first step if you drink heavily. We found no head-to-head evidence, so pick the one you will actually attend.' },
      { q: 'Is SMART Recovery free?', a: 'According to its homepage, its recovery and family and friends support groups are free and led by trained facilitators, in person and online.' },
      { q: 'Is there an AA alternative just for women?', a: 'Women for Sobriety is for women over 18, with free, peer-led meetings in person and online. It was founded in 1975 by Jean Kirkpatrick and runs the New Life Program.' },
      { q: 'Does AA work?', a: 'A 2020 Cochrane review of 27 studies found clinically delivered twelve-step programs gave higher continuous abstinence than other active treatments, with 42% versus 35% abstinent at one year. Results depend on attending, and the review does not test every group format.' },
      { q: 'Can an app replace a support group?', a: 'No. A tracker such as Sober Girl helps with a daily count, money saved and a craving tool, but it is not a group or treatment. Many people use one alongside meetings or a doctor.' },
    ],
    related: ['best-sober-tracker-apps', 'sober-app-for-women', 'how-to-quit-drinking-on-your-own', 'white-knuckling-sobriety', 'free-sobriety-tracker-app', 'aa-apps', 'newform-app-review', 'sober-companion'],
    shots: [
      { file: 'private', alt: 'Sober Girl privacy screen showing the journal stays on the device', title: 'Private by default', caption: 'The journal stays on your device. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with days counted, money saved and a daily check-in', title: 'A daily count', caption: 'Days, hours and money saved. Example data.' },
    ],
  }),

  /* ================================================================ 30 days before and after */
  page({
    slug: '30-days-no-alcohol-before-and-after',
    kicker: 'How-to',
    metaTitle: '30 Days No Alcohol: Before and After Results',
    metaDescription:
      'No study photographs a 30-day change, so track your own: what to record on day 1 and day 30 (photo, sleep, mood, money), and what a month off measured.',
    h1: '30 days no alcohol: before and after, and what you can measure',
    dek: 'Before-and-after photos are everywhere and none of them is a study. Here is how to build your own, with the few things research has measured at one month.',
    quickAnswer:
      'There is no study that photographs faces at day 1 and day 30, so online before-and-after pictures are anecdotes. What research has measured after a month off is mostly blood and clinic numbers: in a BMJ Open study of 94 people who abstained for a month, insulin resistance fell 25.9%, systolic blood pressure 6.6% and weight 1.5%, with no matching change in 47 people who kept drinking [[bmj]]. The honest version of a before and after is your own: record seven things on day 1 (a photo, sleep, mood, weight, blood pressure if you have a cuff, spend and a one-line reason) and compare on day 30.',
    keywords: ['30 days no alcohol before and after', '30 days no alcohol before and after pictures', '30 day no alcohol before and after', '30 days without alcohol before and after', 'one month without alcohol before and after', 'before and after quitting alcohol', '30 days sober before and after'],
    heroAlt: 'Two empty photo frames labeled Day 1 and Day 30 beside a checklist of sleep, mood, weight and money',
    sections: [
      {
        id: 'honest',
        h2: 'The honest answer about before-and-after pictures',
        blocks: [
          {
            t: 'p',
            x: 'We looked for a study that measured how the face, skin or hair changes at a set day after stopping and did not find one we could cite. The nearest thing is dermatology research on flushing and rosacea, covered in our [alcohol face](/sobergirl/alcohol-face) guide. A photo set on the internet with a "30 days later" caption is one person, with unknown lighting, sleep, diet and editing. It can be real and still say nothing about you.',
          },
          {
            t: 'p',
            x: 'So make your own. It takes five minutes on day 1, and it is more useful than anyone else’s. What follows is a short list of what to record, with the research that exists beside each item.',
          },
        ],
      },
      {
        id: 'record',
        h2: 'What to record on day 1 and day 30',
        blocks: [
          {
            t: 'table',
            caption: 'Research notes from the BMJ Open one-month study [[bmj]], the sleep review [[sleep]] and a liver-test study [[munsterman]]. These are averages in specific groups, not promises.',
            head: ['Record', 'How', 'What research found'],
            rows: [
              ['A photo', 'Same room, same light, no filter, morning, face and shoulders', 'No study measured faces at one month. This is for you.'],
              ['Sleep', 'Hours and how many times you woke, for 3 nights', 'Insomnia is common in the first weeks: 36% to 91% of patients report it while drinking or within several weeks of stopping [[sleep]]'],
              ['Mood', 'One word, every day', 'Not measured in the one-month study. Your log is the data.'],
              ['Weight', 'Only if you already weigh yourself', 'Average fell 1.5% in the one-month study [[bmj]]'],
              ['Blood pressure', 'Only with a home cuff, same time of day', 'Average systolic fell 6.6% in the one-month study [[bmj]]'],
              ['Liver tests', 'Ask your doctor if a test is worth doing', 'A liver enzyme (GGT) fell after a month in healthy moderate drinkers and returned to baseline when they drank again [[munsterman]]'],
              ['Money', 'What you spend in a typical week', 'Self-reported: 86% of Dry January participants said they saved money [[acuk]]'],
            ],
          },
          { t: 'chart', id: 'bmj' },
          {
            t: 'p',
            x: '**Read the study with care.** It was observational, people chose their own group, the sample was small, and it excluded people with alcohol dependence [[bmj]]. If you drink heavily, the safe start is a conversation with a doctor, not a photo.',
          },
        ],
      },
      {
        id: 'day30',
        h2: 'How to read your day 30',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Compare the same measures, not the mirror.** A photo in better light will beat one in a dim bathroom, so use the same spot both times.',
              '**Look for sleep and mood before skin.** If sleep is still patchy, that is within the range described in research [[sleep]].',
              '**Count the money, not the vanity numbers.** A sum is a sum, and it is the one change nobody argues about.',
              '**Write one paragraph.** What is different about your mornings? [Journal prompts](/sobergirl/sober-journal-prompts) can help.',
              '**Decide what day 31 is.** Keep going, set a plan or pick a date. [30 days sober](/sobergirl/30-days-sober) and [60 days sober](/sobergirl/60-days-sober) cover the next steps.',
            ],
          },
        ],
      },
      {
        id: 'focus',
        h2: 'Today’s focus: take the day-1 photo',
        blocks: [
          {
            t: 'p',
            x: 'If you are on day 1, take it now. If you are on day 12, take one today and call it day 12. The count matters more than the label. In Sober Girl the home screen shows your days and the money you have kept, the daily check-in is your mood log, and the 30-day badge turns your tree into a Budding tree. Screenshot the counter on day 30 beside your photo.',
          },
          figure(
            '30-days-no-alcohol-before-and-after-checklist',
            'A two-column checklist for day 1 and day 30 with rows for photo, sleep, mood, weight, blood pressure, liver test and money',
            'Your own before and after',
            'A template, not data. Fill in the day 1 column today.',
          ),
          { t: 'cta', title: 'Let the app do the counting', x: 'Day counter, money saved and a daily check-in. Free to start.' },
        ],
      },
    ],
    faqs: [
      { q: 'What happens after 30 days with no alcohol?', a: 'In a BMJ Open study of 94 people who abstained for a month, average insulin resistance fell 25.9%, systolic blood pressure 6.6% and weight 1.5%. It was observational and excluded people with alcohol dependence.' },
      { q: 'Are 30-day no alcohol before and after pictures real?', a: 'Some are, but they are single examples with unknown lighting, sleep and editing, and we found no study measuring face changes at day 30. Take your own photos under the same conditions.' },
      { q: 'Will my skin look better after a month without alcohol?', a: 'Research supports links between alcohol and flushing and rosacea, but we found no controlled study of how skin changes at one month. See the alcohol face guide for what is documented.' },
      { q: 'Does the liver improve after 30 days?', a: 'In healthy moderate drinkers, one study found a liver enzyme (GGT) fell after a month off and returned to baseline once they drank again. It does not describe what happens in people with liver disease. A doctor can check your liver.' },
      { q: 'What should I track for 30 days?', a: 'A day-1 photo, sleep, a one-word mood log, weight and blood pressure if you already measure them, weekly spend, and your count. The Sober Girl check-in and money saved cover the last three.' },
    ],
    related: ['30-days-sober', 'alcohol-face', '60-days-sober', 'sleep-after-quitting-alcohol', 'sober-journal-prompts'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with 30 days counted and money saved', title: 'Day 30 on the counter', caption: 'Days and money saved. Example data.' },
      { file: 'milestones', alt: 'Sober Girl milestones screen with the 30-day badge', title: 'The 30-day badge', caption: 'The month badge. Example data.' },
    ],
  }),
];
