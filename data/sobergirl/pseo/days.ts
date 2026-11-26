import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, drinksTable, figure, moneyTable } from './shared';

// "N days without alcohol" pages (plan docs/sobergirl-seo-plan-2026-10.md, section B), written to
// docs/skills/04-seo-blog-writer.skill.md. Each page has one window of its own to cover, a counter,
// and a "today's focus" tied to an app feature. Days with no facts of their own link to a neighbour
// instead (day 9 is covered by 10-days-sober).

const page = (a: Omit<Article, 'sources' | 'kicker'>): Article => ({ kicker: 'Day by day', sources: [], ...a });

export const DAY_ARTICLES: Article[] = [
  /* ================================================================ 2 days */
  page({
    slug: '2-days-without-alcohol',
    metaTitle: '2 Days Without Alcohol: What Day 2 Feels Like and What Helps',
    metaDescription:
      '48 hours without alcohol: why day 2 sits inside the withdrawal peak, why the second night is rough, which signs need a doctor, and one thing to do today.',
    h1: '2 days without alcohol: what day 2 feels like',
    dek: 'Forty-eight hours in. This is the middle of the window where symptoms tend to be strongest, so it is worth knowing what is normal and what is not.',
    quickAnswer:
      'Two days without alcohol is 48 hours, which sits in the middle of the 24 to 72 hour window where MedlinePlus says withdrawal symptoms tend to peak [[medline]]. The NHS says symptoms start within 6 to 12 hours of the last drink and usually last 3 to 7 days [[nhsTreatment]]. For lighter drinkers, day 2 is often just tired, edgy and short on sleep. If you drink heavily or every day, or you are shaking, confused or seeing things that are not there, get medical help rather than waiting it out. At 14 drinks a week, two days is 4 drinks skipped.',
    keywords: ['2 days without alcohol', '2 days no alcohol', 'two days without alcohol', '48 hours without alcohol', 'day 2 no alcohol', '2 days sober', 'what happens after 2 days of not drinking'],
    heroAlt: 'A small sprout in soil beside a calendar with two days ticked and a third day waiting',
    sections: [
      {
        id: 'where',
        h2: 'Where 48 hours puts you',
        blocks: [
          {
            t: 'table',
            caption: 'Timing from the NHS [[nhsTreatment]] and MedlinePlus [[medline]]. These are ranges for people who were drinking heavily. Many lighter drinkers feel little or nothing.',
            head: ['Time since last drink', 'What the sources say'],
            rows: [
              ['6 to 12 hours', 'Withdrawal symptoms, if any, begin [[nhsTreatment]]'],
              ['24 to 72 hours', 'Symptoms tend to peak [[medline]]'],
              ['48 hours (day 2)', 'You are in the middle of that peak window'],
              ['3 to 7 days', 'How long symptoms usually last [[nhsTreatment]]'],
            ],
          },
          {
            t: 'p',
            x: 'The usual picture on day 2 for someone who drank most days: anxiety or nervousness, irritability, low mood, headache, sweating and poor sleep [[medline]]. These are unpleasant and, in most cases, they ease within the week. The NHS adds that some symptoms can last a few months, especially after heavy drinking [[nhsTreatment]].',
          },
          {
            t: 'p',
            x: 'If you drank a few evenings a week, day 2 may feel like nothing more than a flat, restless Tuesday. That is a perfectly normal result and it still counts as two days.',
          },
        ],
      },
      {
        id: 'night',
        h2: 'Why the second night is often the hardest',
        blocks: [
          {
            t: 'p',
            x: 'The first night you are running on resolve. The second night, resolve is lower and the body has had a full day to notice what is missing. Sleep is where this shows. A review of sleep research found that 36% to 91% of patients report insomnia either while drinking or within several weeks of stopping [[sleep]]. It also describes one study in which the body’s melatonin rhythm was absent in the first few days after stopping and had returned by two weeks [[sleep]]. Lying awake on night two is part of how this goes for many people, not a sign you are doing it wrong.',
          },
          {
            t: 'ol',
            items: [
              '**Plan the bedtime, not just the evening.** Decide tonight what time the lights go off and what you do if you are still awake at midnight.',
              '**Leave the phone out of reach.** Scrolling at 2 am is where the thought "just one" usually shows up.',
              '**Eat something with real food in it** before bed. An empty stomach and a racing heart are an unhelpful pair.',
              '**Keep water by the bed.** Dry mouth and headaches are common.',
              '**Do not judge the day by the night.** A bad night two says nothing about night six.',
            ],
          },
        ],
      },
      {
        id: 'doctor',
        h2: 'When day 2 needs a doctor',
        blocks: [
          {
            t: 'callout',
            kind: 'safety',
            title: 'Do not push through these alone',
            x: 'The NHS says to call 999 or go to A&E for severe withdrawal such as visible shaking, confusion, hallucinations or a seizure, and not to drive yourself [[nhsTreatment]]. In the US, MedlinePlus lists seizures, fever, severe confusion, hallucinations or an irregular heartbeat as reasons to call 911 [[medline]]. The same page warns that it can be very dangerous to stop drinking suddenly if you are dependent on alcohol [[nhsTreatment]].',
          },
          { t: 'callout', kind: 'safety', title: 'If you drank heavily before day one', x: SAFETY_WITHDRAWAL },
        ],
      },
      {
        id: 'focus',
        h2: 'Today’s focus: make the count visible',
        blocks: [
          {
            t: 'p',
            x: 'The one thing worth doing on day 2 is to put your start date somewhere you will see it. Type it into the counter below. It runs in your browser and stores nothing.',
          },
          { t: 'counter' },
          {
            t: 'p',
            x: 'In Sober Girl, the counter is the home screen, with money saved underneath and a daily check-in. Tonight’s check-in can be one word about how you feel. Day 3 and day 7 will want something to compare against. Your tree is still a Sprout, and the 3-day badge turns it into a Seedling.',
          },
          { t: 'cta', title: 'Let the app count it for you', x: 'Day counter, money saved and a Craving SOS with a breathing exercise and a 10-minute timer. Free to start.' },
          figure(
            '2-days-without-alcohol-card',
            'Day 2 card showing the Sprout tree and a path from the 1-day badge to the 3-day badge with day 2 marked',
            'Day 2: between the 1-day and 3-day badges',
            'In Sober Girl the tree is a Sprout until the 3-day badge. Example illustration.',
          ),
        ],
      },
      {
        id: 'numbers',
        h2: 'What two days adds up to',
        blocks: [
          moneyTable(2, '2 days'),
          drinksTable(2, '2 days'),
          {
            t: 'p',
            x: 'The numbers are small on purpose. The point of day 2 is to reach day 3, which is the [3 days badge](/sobergirl/3-days-sober) and the end of the usual peak window. The [sobriety calculator](/sobergirl/sobriety-calculator) turns any start date into days, hours and money.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'What happens after 2 days of not drinking alcohol?', a: 'For people who drank heavily, 48 hours is inside the 24 to 72 hour window where MedlinePlus says withdrawal symptoms tend to peak. Common signs are anxiety, irritability, headache, sweating and poor sleep. Lighter drinkers often notice little more than tiredness and a restless evening.' },
      { q: 'Is 2 days without alcohol enough to detox?', a: 'No fixed length applies to everyone. The NHS says withdrawal symptoms usually last 3 to 7 days after they begin, so two days is the middle of that stretch, not the end. If you drank heavily, a doctor should guide it.' },
      { q: 'Why can I not sleep after 2 days without alcohol?', a: 'Insomnia is one of the most common complaints. A sleep research review found that 36% to 91% of patients report insomnia while drinking or within several weeks of stopping, and it usually improves with time. Tell a doctor if it does not.' },
      { q: 'Do I count day 1 as the day I stopped or the next day?', a: 'Count from your last drink. Your first full 24 hours without alcohol is day 1, and 48 hours is day 2. Sober Girl counts from the date and time you set, so it never counts hours you have not had yet.' },
      { q: 'When should I call a doctor on day 2?', a: 'If you drink heavily or every day and want to stop, speak to a doctor before you do. Go to emergency care for seizures, fever, severe confusion, hallucinations or an irregular heartbeat. The SAMHSA helpline on 1-800-662-4357 is free and open 24/7.' },
    ],
    related: ['24-hours-sober', '3-days-sober', 'sleep-after-quitting-alcohol', 'how-to-stop-alcohol-cravings', 'sobriety-calculator'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a two-day counter, money saved and a daily check-in', title: 'Day 2 on the counter', caption: 'Days, hours and money saved. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS with a breathing circle and a 10-minute timer', title: 'The second-night urge', caption: 'A guided breath and a 10-minute timer. Example data.' },
    ],
  }),

  /* ================================================================ 4 days */
  page({
    slug: '4-days-without-alcohol',
    metaTitle: '4 Days Without Alcohol: Past 72 Hours, What Changes on Day 4',
    metaDescription:
      'Day 4 without alcohol: past 72 hours but still inside the window for late withdrawal. What eases, what lingers, and how to get through the first weekend.',
    h1: '4 days without alcohol: past 72 hours',
    dek: 'Four days is the first time you have gone past the three-day mark. Most people feel a little clearer. A few things have not finished yet.',
    quickAnswer:
      'At 4 days without alcohol you are 96 hours in, past the 24 to 72 hour window where MedlinePlus says withdrawal symptoms tend to peak [[medline]]. Two cautions remain. Delirium tremens, the severe form of withdrawal, most often starts 48 to 96 hours after the last drink, so day 4 is the end of that window [[medlineDT]]. And sleep is usually still patchy. For many people the real test of day 4 is the habit, not the body: it is when the first weekend or the first stressful evening arrives.',
    keywords: ['4 days without alcohol', '4 days no alcohol', 'four days without alcohol', '96 hours without alcohol', 'day 4 no alcohol', '4 days sober', 'what happens after 4 days of not drinking'],
    heroAlt: 'A seedling beside a calendar with four days ticked and the one-week mark ahead',
    sections: [
      {
        id: 'where',
        h2: 'What changes once you pass 72 hours',
        blocks: [
          {
            t: 'p',
            x: 'The 72-hour mark matters because it is the end of the window MedlinePlus gives for the usual symptom peak, 24 to 72 hours [[medline]]. Passing it does not mean everything is over, but for most people it means the sharpest part is behind them. The NHS puts the usual length of withdrawal at 3 to 7 days from the point symptoms begin [[nhsTreatment]], so day 4 is the stretch where symptoms usually ease off.',
          },
          {
            t: 'table',
            caption: 'Windows from MedlinePlus [[medline]] [[medlineDT]] and the NHS [[nhsTreatment]]. Not everyone has withdrawal symptoms.',
            head: ['Window', 'Where day 4 sits'],
            rows: [
              ['Symptom peak, 24 to 72 hours', 'You have just passed it'],
              ['Delirium tremens, most often 48 to 96 hours', 'Day 4 is the end of that window'],
              ['Usual duration, 3 to 7 days', 'Past the middle, heading for the end'],
              ['Late delirium tremens, 7 to 10 days', 'Rare, and still ahead'],
            ],
          },
          {
            t: 'p',
            x: 'The late warning matters most for people who drank heavily or have had withdrawal before. If you feel worse on day 4 than on day 2, that is the signal to call a doctor today, not tomorrow [[medlineDT]].',
          },
        ],
      },
      {
        id: 'sleep',
        h2: 'Sleep on day 4',
        blocks: [
          {
            t: 'p',
            x: 'Sleep usually does not catch up at the same pace as everything else. The sleep review we cite found that sleep efficiency is generally lower in people who are recently detoxified, with the studies covering periods of sobriety of 16 to 46 days [[sleep]]. So a thin, broken night on day 4 fits the pattern. What helps is boring and works: the same wake-up time every day, caffeine only in the morning, and a bedtime that does not depend on a drink.',
          },
          {
            t: 'ul',
            items: [
              'If you wake at 3 am, get up and sit somewhere dim for twenty minutes rather than lying there counting.',
              'Vivid dreams about drinking are common. Write one line about them in the morning and let it go.',
              'A short walk in daylight before noon helps more than it sounds like it should.',
            ],
          },
        ],
      },
      {
        id: 'habit',
        h2: 'The first weekend is probably this one',
        blocks: [
          {
            t: 'p',
            x: 'Day 4 is often a Friday or a Saturday for people who started on a Tuesday, and the habit does not care what the body is doing. NIAAA suggests reminding yourself of your reasons, distracting yourself with a healthy activity, or riding the urge out as normal and temporary [[niaaaUrges]]. Our guide to [urge surfing](/sobergirl/urge-surfing) shows how, and the Craving SOS in the app puts a breathing exercise and a 10-minute timer one tap away.',
          },
          {
            t: 'ol',
            items: [
              '**Decide where you will be at 6 pm** before 6 pm arrives.',
              '**Keep the first drink off the table.** Order the non-alcoholic one before anyone asks.',
              '**Tell one person it is day four.** Naming the number out loud makes day five more likely.',
            ],
          },
        ],
      },
      {
        id: 'focus',
        h2: 'Today’s focus: rehearse your Craving SOS once, while you are calm',
        blocks: [
          {
            t: 'p',
            x: 'Open the Craving SOS now, before you need it, and run the breathing circle once. It takes about a minute, and when an urge hits at 9 pm you will not be learning the tool at the same time as using it. Your start date goes in the counter below if you want to keep it here.',
          },
          { t: 'counter' },
          { t: 'cta', title: 'Keep your count in your pocket', x: 'Day counter, money saved, daily check-in and a 10-minute Craving SOS timer. Free to start.' },
          figure(
            '4-days-without-alcohol-card',
            'Day 4 card showing a Seedling tree and a path from the 3-day badge to the 7-day badge with day 4 marked',
            'Day 4: between the 3-day and 1-week badges',
            'In Sober Girl the tree stays a Seedling until the 7-day badge. Example illustration.',
          ),
        ],
      },
      {
        id: 'numbers',
        h2: 'Four days in numbers',
        blocks: [
          moneyTable(4, '4 days'),
          drinksTable(4, '4 days'),
          {
            t: 'p',
            x: 'Three days from now you reach the [first week](/sobergirl/1-week-sober). Day five and six are covered in [5 days sober](/sobergirl/5-days-sober).',
          },
        ],
      },
      {
        id: 'safety',
        h2: 'When to get help',
        blocks: [{ t: 'callout', kind: 'safety', title: 'If you drank heavily before day one', x: SAFETY_WITHDRAWAL }],
      },
    ],
    faqs: [
      { q: 'What happens after 4 days of not drinking?', a: 'For most people the 24 to 72 hour peak of withdrawal symptoms has passed by day 4. Sleep is often still broken and cravings tend to tie to routines and weekends. Delirium tremens most often starts 48 to 96 hours after the last drink, so a worsening day 4 needs a doctor.' },
      { q: 'Is 4 days without alcohol enough to detox?', a: 'The NHS says withdrawal symptoms usually last 3 to 7 days, so day 4 is partway through for many people. Some symptoms can last a few months after heavy drinking. There is no single detox length that fits everyone.' },
      { q: 'Why do I feel worse on day 4 than day 2?', a: 'Feeling worse over time, not better, is a warning sign, especially with confusion, fever, shaking or seeing things. Call a doctor or emergency services. If it is mood and sleep rather than physical symptoms, that is common and usually eases over the following weeks.' },
      { q: 'Does Sober Girl have a 4-day badge?', a: 'No. The badges are at 1, 3, 7, 14, 30, 60, 90, 180 and 365 days. Day 4 sits between the 3-day and 7-day badges, and the counter shows every day.' },
    ],
    related: ['3-days-sober', '5-days-sober', '1-week-sober', 'urge-surfing', 'sleep-after-quitting-alcohol'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a four-day counter, money saved and a check-in', title: 'Day 4 on the counter', caption: 'Days, hours and money saved. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS with a breathing circle and a 10-minute timer', title: 'The Friday 6 pm urge', caption: 'A guided breath and a 10-minute timer. Example data.' },
    ],
  }),

  /* ================================================================ 6 days */
  page({
    slug: '6-days-without-alcohol',
    metaTitle: '6 Days Without Alcohol: One Day From Your First Week',
    metaDescription:
      'Day 6 without alcohol: why the day before a week can feel loaded, what is still unsettled (sleep, late withdrawal), and a simple plan for reaching day 7.',
    h1: '6 days without alcohol: one day from a week',
    dek: 'You are almost at the first full week. The body has mostly settled. The mind is doing the bargaining.',
    quickAnswer:
      'At 6 days without alcohol you are 144 hours in, inside the 3 to 7 day range the NHS gives for how long withdrawal symptoms usually last [[nhsTreatment]], and well past the 24 to 72 hour peak [[medline]]. Late, severe withdrawal is rare but possible: delirium tremens can, less often, start 7 to 10 days after the last drink [[medlineDT]]. Sleep is often still the weakest part [[sleep]]. For most people day 6 is less about the body and more about not treating one good week as a reason to have a drink.',
    keywords: ['6 days without alcohol', '6 days no alcohol', 'six days without alcohol', 'day 6 no alcohol', '6 days sober', '144 hours without alcohol', 'what happens after 6 days of not drinking'],
    heroAlt: 'A seedling beside a calendar with six days ticked and the seventh day circled',
    sections: [
      {
        id: 'where',
        h2: 'Where day 6 sits',
        blocks: [
          {
            t: 'p',
            x: 'The NHS says withdrawal symptoms usually last 3 to 7 days from when they begin [[nhsTreatment]]. Day 6 is near the end of that range, which is why many people notice they feel more like themselves. The NHS adds that some symptoms can last a few months after heavy drinking [[nhsTreatment]], and MedlinePlus says a late, severe form can, less often, start 7 to 10 days after the last drink [[medlineDT]]. If you feel suddenly worse in the coming days, treat it as a medical question.',
          },
          {
            t: 'p',
            x: 'One small study gives a sense of how fast things can move in the first ten days. In 25 men in inpatient alcohol detox, a liver enzyme called AST fell from about 110 U/L on day 1 to about 74 U/L on day 10, while two other liver tests did not change significantly over the same period [[kethawath]]. That was a small, men-only study of people who were alcohol dependent, with no control for medication or other factors, so it describes that group, not you. We cite it only to show that the first ten days are a period of change, and that blood tests are the way to find out for yourself.',
          },
        ],
      },
      {
        id: 'bargain',
        h2: 'The day-6 bargain',
        blocks: [
          {
            t: 'p',
            x: 'The thought on day 6 sounds reasonable: I have proved I can do it, so one glass on the weekend is fine. It is worth hearing the thought before you act on it. A week is a short test, and the habit that took years to build has only been interrupted, not replaced. NIAAA lists reminding yourself of your reasons and riding out the urge as normal and temporary as two ways to cope [[niaaaUrges]]. Write the bargain down as it appears and look at it again tomorrow. It often reads differently in daylight.',
          },
          {
            t: 'ul',
            items: [
              'Plan what you will do on day 7 now, so the evening is not blank.',
              'Pick one thing you want to buy with the money you have not spent and put a number on it.',
              'If you slip, the count restarts and the days you had still happened. Our guide to a [lapse versus a relapse](/sobergirl/lapse-vs-relapse) covers what to do next.',
            ],
          },
        ],
      },
      {
        id: 'sleep',
        h2: 'Sleep, still',
        blocks: [
          {
            t: 'p',
            x: 'If sleep is still rough on day 6, that is within the range described in research. Between 36% and 91% of patients report insomnia while drinking or within several weeks of stopping [[sleep]], and a rough night six does not predict night twelve. Keep the wake-up time fixed and let the bedtime follow it.',
          },
        ],
      },
      {
        id: 'focus',
        h2: 'Today’s focus: screenshot the money, set up day 7',
        blocks: [
          {
            t: 'p',
            x: 'Take a screenshot of your money saved and your counter today. It is a cheap piece of evidence for the day-6 bargain: you can look at what six days produced. Then plan tomorrow. In Sober Girl the 7-day badge turns the tree into a Sapling, and the badge is also a good reason to share the number with one person.',
          },
          { t: 'counter' },
          { t: 'cta', title: 'Reach the 7-day badge', x: 'Day counter, money saved, daily check-in and a Craving SOS with a 10-minute timer. Free to start.' },
          figure(
            '6-days-without-alcohol-card',
            'Day 6 card showing a Seedling tree and a path from the 3-day badge to the 7-day badge with day 6 marked',
            'Day 6: one day before the 1-week badge',
            'In Sober Girl the tree stays a Seedling until the 7-day badge. Example illustration.',
          ),
        ],
      },
      {
        id: 'numbers',
        h2: 'Six days in numbers',
        blocks: [
          moneyTable(6, '6 days'),
          drinksTable(6, '6 days'),
          {
            t: 'p',
            x: 'Tomorrow is the [first week](/sobergirl/1-week-sober). If you want to see where the days after that go, read [5 days sober](/sobergirl/5-days-sober) and [10 days sober](/sobergirl/10-days-sober).',
          },
        ],
      },
      {
        id: 'safety',
        h2: 'When to get help',
        blocks: [{ t: 'callout', kind: 'safety', title: 'If you drank heavily before day one', x: SAFETY_WITHDRAWAL }],
      },
    ],
    faqs: [
      { q: 'What happens after 6 days of not drinking?', a: 'For most people withdrawal symptoms have eased by day 6. The NHS says they usually last 3 to 7 days, and MedlinePlus puts the peak at 24 to 72 hours. Sleep is often still disrupted, and the urge to have one drink to mark the week can be strong.' },
      { q: 'Is it normal to want a drink on day 6?', a: 'Yes. The habit outlasts the physical symptoms. NIAAA suggests reminding yourself of your reasons and riding the urge out, since it is normal and temporary. Write the thought down and look again tomorrow.' },
      { q: 'Can withdrawal still start after 6 days?', a: 'Rarely. MedlinePlus says delirium tremens most often starts 48 to 96 hours after the last drink but can start 7 to 10 days later. If you feel suddenly confused, feverish or shaky, seek medical help immediately.' },
      { q: 'Does Sober Girl have a 6-day badge?', a: 'No. The badges are at 1, 3, 7, 14, 30, 60, 90, 180 and 365 days. The 7-day badge is the next one, and the counter shows every day in between.' },
    ],
    related: ['4-days-without-alcohol', '5-days-sober', '1-week-sober', 'lapse-vs-relapse', 'urge-surfing'],
    shots: [
      { file: 'milestones', alt: 'Sober Girl milestones screen showing the badges from 1 day up to 365 days', title: 'The 7-day badge is next', caption: 'Badges at 1, 3, 7, 14, 30, 60, 90, 180 and 365 days. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a six-day counter, money saved and a check-in', title: 'Day 6 on the counter', caption: 'Days, hours and money saved. Example data.' },
    ],
  }),

  /* =============================================================== 21 days */
  page({
    slug: '21-days-without-alcohol',
    metaTitle: '21 Days Without Alcohol: What 3 Weeks Changes',
    metaDescription:
      'Three weeks without alcohol: what is behind you, what liver studies say about the 2 to 3 week window, why sleep can still be rough, one thing to do today.',
    h1: '21 days without alcohol: what three weeks does and does not change',
    dek: 'Day 21 is past the withdrawal window and just short of the best-measured month. Here is what the research says about this exact stretch, and what to do with it.',
    quickAnswer:
      'Twenty-one days without alcohol is three weeks. The withdrawal window is behind you: MedlinePlus puts the symptom peak at 24 to 72 hours [[medline]] and the NHS says symptoms usually last 3 to 7 days [[nhsTreatment]]. For the liver, a study of men in alcohol detox cites earlier work finding that the liver enzyme GGT normalises within 2 to 3 weeks of abstinence [[kethawath]], so day 21 is the end of that window. The best-measured benefits, such as lower blood pressure and insulin resistance, were recorded after a full month [[bmj]].',
    keywords: ['21 days without alcohol', '21 days no alcohol', '21 days sober', '3 weeks without alcohol', 'three weeks no alcohol', '3 weeks sober', '21 day alcohol free'],
    heroAlt: 'A young tree with leaves beside a calendar with three weeks ticked and the 30-day badge ahead',
    sections: [
      {
        id: 'behind',
        h2: 'What is behind you, and what is still ahead',
        blocks: [
          {
            t: 'table',
            caption: 'Windows from MedlinePlus [[medline]], the NHS [[nhsTreatment]] and the studies named in the text. Many of these are small studies, and people who drank less may notice less.',
            head: ['What the sources describe', 'Where day 21 sits'],
            rows: [
              ['Withdrawal symptom peak, 24 to 72 hours [[medline]]', 'Long behind you'],
              ['Usual withdrawal length, 3 to 7 days [[nhsTreatment]]', 'Long behind you'],
              ['GGT normalising, 2 to 3 weeks in earlier studies [[kethawath]]', 'The end of that window'],
              ['GGT lower after one month in moderate drinkers [[munsterman]]', 'About nine days away'],
              ['Blood pressure, insulin resistance and weight, measured after a month [[bmj]]', 'About nine days away'],
              ['Lower sleep efficiency in recently detoxified people, studies covering 16 to 46 days of sobriety [[sleep]]', 'Still inside the range'],
            ],
          },
          {
            t: 'p',
            x: 'The honest summary is that three weeks is a good place to be and a hard place to measure. Most of the strongest data stops at one month, so day 21 is a stretch where the body is doing the work and the evidence has not yet caught up.',
          },
        ],
      },
      {
        id: 'liver',
        h2: 'What three weeks means for the liver',
        blocks: [
          {
            t: 'p',
            x: 'GGT is a liver enzyme that doctors use as a marker of recent drinking. In a small study of 25 men in inpatient detox, liver tests were taken on days 1, 5 and 10, and the authors point to earlier work in which GGT normalised within 2 to 3 weeks of abstinence [[kethawath]]. In healthy moderate drinkers, GGT fell after one month without alcohol and rose again when they started drinking [[munsterman]].',
          },
          {
            t: 'p',
            x: 'Put together, that makes three weeks a sensible point to ask your doctor about a repeat test, with the month mark as the cleaner comparison. These are studies of specific groups, not a promise about your own numbers. If you have a baseline result from before you stopped, ask for the same panel again so the comparison is fair.',
          },
        ],
      },
      {
        id: 'sleep',
        h2: 'Why sleep may still be uneven at day 21',
        blocks: [
          {
            t: 'p',
            x: 'The sleep review we cite found that sleep efficiency is generally lower in recently detoxified people, in studies covering 16 to 46 days of sobriety [[sleep]]. Day 21 falls inside that range, so a restless night this week does not mean the break is failing. It is the same normal range that day 6 sits in, just later.',
          },
          {
            t: 'ul',
            items: [
              'Keep the wake-up time fixed, even after a bad night, and let bedtime follow it.',
              'Move the evening wind-down earlier. The hour when you used to pour a drink is a good hour for a shower or a walk.',
              'Rate your sleep from 1 to 5 each morning for a week. A trend is easier to trust than one night.',
            ],
          },
        ],
      },
      {
        id: 'habit',
        h2: 'Is 21 days the number that makes it stick?',
        blocks: [
          {
            t: 'p',
            x: 'The idea that a habit takes 21 days is popular, but it is not what the research found. The study most people point to for habit timing found a very wide spread between people, and it is covered on our [60 days sober](/sobergirl/60-days-sober) page. For now, treat day 21 as a checkpoint and not a finish line, and use the next nine days to reach the month.',
          },
          {
            t: 'p',
            x: 'If your count has reset at some point, the days before it still happened. Our guide to [counting sober days](/sobergirl/how-to-count-sober-days) explains where day 1 starts, and a [lapse is not the same as a relapse](/sobergirl/lapse-vs-relapse).',
          },
        ],
      },
      {
        id: 'focus',
        h2: 'Today’s focus: book the month, not the next drink',
        blocks: [
          {
            t: 'p',
            x: 'Pick a date nine days from now and give it a reward that is not alcohol, and put it next to your money saved. In Sober Girl the 30-day badge turns the tree into a Budding tree, so the month mark is easy to see from where you are. If you have not already, set a calendar reminder to read [30 days no alcohol: before and after](/sobergirl/30-days-no-alcohol-before-and-after) on that day.',
          },
          { t: 'counter' },
          { t: 'cta', title: 'Count to 30 without doing the maths', x: 'Day counter, money saved, daily check-in and a Craving SOS with a 10-minute timer. Free to start.' },
          figure(
            '21-days-without-alcohol-card',
            'Day 21 card showing a Young tree and a path from the 14-day badge to the 30-day badge with day 21 marked',
            'Day 21: between the 14-day and 30-day badges',
            'In Sober Girl the tree stays a Young tree until the 30-day badge. Example illustration.',
          ),
        ],
      },
      {
        id: 'numbers',
        h2: 'Three weeks in numbers',
        blocks: [
          moneyTable(21, '3 weeks'),
          drinksTable(21, '3 weeks'),
          {
            t: 'p',
            x: 'You can enter your own start date in the [sobriety calculator](/sobergirl/sobriety-calculator) for exact days and next milestone. If you want to see where the days before this one go, read [2 weeks sober](/sobergirl/2-weeks-sober), and for the next big milestone, [30 days sober](/sobergirl/30-days-sober).',
          },
        ],
      },
      {
        id: 'safety',
        h2: 'When to get help',
        blocks: [{ t: 'callout', kind: 'safety', title: 'If you drank heavily before day one', x: SAFETY_WITHDRAWAL }],
      },
    ],
    faqs: [
      { q: 'What happens after 21 days without alcohol?', a: 'Withdrawal symptoms are well behind you for most people. A small study cites earlier work finding that the liver enzyme GGT normalises within 2 to 3 weeks of abstinence, and sleep can still be uneven. The best-measured benefits, such as lower blood pressure, come from studies of a full month.' },
      { q: 'Is 21 days enough to reset your liver?', a: 'It is within the window earlier studies give for GGT to normalise, 2 to 3 weeks, but those studies involved specific groups and a single number is not a full picture of liver health. A repeat blood test at one month, compared with a starting result, is a fairer check. Ask your doctor.' },
      { q: 'Does it take 21 days to break a habit?', a: 'Not as a rule. The research on habit timing found a very wide range between people, so 21 days is a checkpoint and not a finish line. Our 60 days sober page covers the study.' },
      { q: 'Is it normal to sleep badly at three weeks?', a: 'Yes. A sleep review found lower sleep efficiency in recently detoxified people, in studies covering 16 to 46 days of sobriety. A rough night at day 21 is inside that range.' },
      { q: 'Does Sober Girl have a 21-day badge?', a: 'No. The badges are at 1, 3, 7, 14, 30, 60, 90, 180 and 365 days. The 30-day badge is next after day 14, and the counter shows every day in between.' },
    ],
    related: ['2-weeks-sober', '30-days-sober', '30-days-no-alcohol-before-and-after', 'how-to-count-sober-days', 'sobriety-calculator'],
    shots: [
      { file: 'milestones', alt: 'Sober Girl milestones screen showing the badges from 1 day up to 365 days', title: 'The 30-day badge is next', caption: 'Badges at 1, 3, 7, 14, 30, 60, 90, 180 and 365 days. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a 21-day counter, money saved and a check-in', title: 'Day 21 on the counter', caption: 'Days, hours and money saved. Example data.' },
    ],
  }),
];
