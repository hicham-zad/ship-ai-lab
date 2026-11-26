import type { Article, Shot } from '../articles';
import { SAFETY_WITHDRAWAL } from './shared';

// Wave 16 (2026-11-23): Dry January 2027 tracker, built from the 23 Nov plan ("double down" on tool and app intent).
// GSC (28 days to 21 Nov): /dry-february #18 with 34 impressions and /dry-january-app #11-16 are the only month-off
// pages with demand, and both sit below page 1. Dry January 2027 needs a tool page people open on 1 January:
// a 31-day grid with the real 2027 weekdays, a money counter, and a daily prompt. dry-january-guide keeps "dates, plan
// and benefits" and dry-january-app keeps "which app"; this page owns "tracker" and "calendar".
// Facts reused from sources already in sources.ts (acuk, acukAbout, bmj). No new numbers.

const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter, a daily check-in and money saved', title: 'Days and money saved', caption: 'Sober Girl counts days without a drink and the money you did not spend. Example data.' };
const SHOT_SOS: Shot = { file: 'sos', alt: 'Sober Girl Craving SOS screen with a breathing circle, a 10-minute timer and the user’s own reason', title: 'Craving SOS', caption: 'A breathing circle and a 10-minute timer for the hard hour. Example data.' };

export const WAVE16_ARTICLES: Article[] = [
  {
    slug: 'dry-january-tracker',
    kicker: 'Tracker',
    sources: [],
    metaTitle: 'Dry January 2027 Tracker: Free Calendar and Money Saved',
    metaDescription:
      'Free Dry January 2027 tracker: a 31-day calendar from Friday 1 January, a live day counter and a money-saved calculator. Plus what to log each week.',
    h1: 'Dry January 2027 tracker',
    dek: 'A 31-day calendar with the real 2027 weekdays, a counter that runs from the moment you start, and a money-saved calculator. Use them here, then keep the count on your phone.',
    quickAnswer:
      'Dry January 2027 runs 31 days, from Friday 1 to Sunday 31 January. To track it, tick one box per dry day on a calendar and note your start time for a live counter. Alcohol Change UK, which runs the campaign, reports that people who took part self-reported saving money (86%), sleeping better (70%) and having more energy (66%), so log money and sleep as well as days [[acuk]]. Six months later, seven in ten participants were still drinking less riskily than before [[acukAbout]].',
    keywords: [
      'dry january tracker',
      'dry january calendar',
      'dry january 2027 calendar',
      'dry january tracker app',
      'dry january money saved',
      'dry january challenge tracker',
      'dry january day counter',
      'alcohol free january tracker',
    ],
    heroAlt:
      'Dry January 2027 tracker: a calendar from Friday 1 January to Sunday 31 January with a circle to tick for each dry day, and day 1 on a Friday',
    heroImage: 'dry-january-2027-tracker',
    heroTitle: 'Dry January 2027 tracker',
    sections: [
      {
        id: 'calendar',
        h2: 'Your 31-day calendar',
        blocks: [
          { t: 'sobcal' },
          {
            t: 'p',
            x: 'Set the first day to 1 January 2027 and the length to 31 days to get your dates, then print it or save it as a PDF. Day 1 is a Friday in 2027, straight after New Year’s Eve, so your first test is a weekend. January 2027 has five Fridays, five Saturdays and five Sundays. Those 15 days are where most people slip, so put a plan next to each one before you start.',
          },
        ],
      },
      {
        id: 'counter',
        h2: 'A live counter from the minute you start',
        blocks: [
          { t: 'counter' },
          {
            t: 'p',
            x: 'Enter the date and time of your last drink. A counter in hours feels different from a calendar: at day 3 you have 72 hours behind you, at day 10 you have 240. It counts from a past date, so use it from 1 January onward, or today if you are starting before the month. Add your weekly spend and it shows the money too.',
          },
        ],
      },
      {
        id: 'money',
        h2: 'Money saved in Dry January',
        blocks: [
          { t: 'calc' },
          {
            t: 'p',
            x: 'Enter what you normally spend on alcohol in a week and read the 30-day total. The figure is yours, not an average. In Alcohol Change UK’s evaluation, 86% of participants said they saved money, so it is worth writing the number down [[acuk]].',
          },
          {
            t: 'callout',
            kind: 'note',
            title: 'Count the whole bill',
            x: 'Add the bar tab, the bottles in the weekly shop, the delivery order and the taxi home, not only the bottle.',
          },
        ],
      },
      {
        id: 'log',
        h2: 'What to log each day (it takes 20 seconds)',
        blocks: [
          {
            t: 'p',
            x: 'A tick shows you got through the day. Four extra notes show you what the month is doing for you. You do not need all four every day.',
          },
          {
            t: 'table',
            head: ['What', 'How', 'Why it helps'],
            rows: [
              ['Dry day', 'Tick the box', 'Builds the streak you can see'],
              ['Urge, 1 to 10', 'Write a number if you felt one', 'Shows which evenings are hard and which are easy'],
              ['Sleep', 'Good, so-so or bad', 'Sleep is one of the top benefits people report [[acuk]]'],
              ['Money', 'What you did not spend', 'Turns a vague saving into a number'],
            ],
            caption: 'Suggested log, not a research protocol. The sleep and money columns follow what participants reported in Alcohol Change UK’s evaluation [[acuk]].',
          },
        ],
      },
      {
        id: 'weeks',
        h2: 'Week by week: what to check in your tracker',
        blocks: [
          {
            t: 'table',
            head: ['Week', 'Dates (2027)', 'Look at'],
            rows: [
              ['1', 'Fri 1 to Thu 7 Jan', 'Did the first weekend go as planned? Which evening had the highest urge number?'],
              ['2', 'Fri 8 to Thu 14 Jan', 'Is the urge number lower on the same weekdays? Add the first money-saved total.'],
              ['3', 'Fri 15 to Thu 21 Jan', 'The middle stretch. Read back your week 1 and 2 notes if motivation dips.'],
              ['4', 'Fri 22 to Thu 28 Jan', 'Sleep: compare your “good” nights with week 1.'],
              ['5', 'Fri 29 to Sun 31 Jan', 'Three days left. Decide now what comes next, so 1 February is not a surprise.'],
            ],
            caption: 'Weeks run Friday to Thursday so that each one starts on the weekend.',
          },
          {
            t: 'p',
            x: 'The dates and the dry-day count are the trackable part. What a month off does to your body is studied separately. A BMJ Open study followed 94 healthy people who abstained for a month and 47 who kept drinking: the abstainers had falls in insulin resistance, blood pressure and weight [[bmj]]. It was observational and left out people with liver disease or alcohol dependence, so it does not predict your result.',
          },
        ],
      },
      {
        id: 'slip',
        h2: 'If you miss a day, keep the tracker',
        blocks: [
          {
            t: 'p',
            x: 'Mark the slip, write down what led to it, and tick the next day. Deleting the streak treats one drink as if it cancels everything. A record lets you look for a pattern, such as a Friday after work or a particular friend. That is the useful part of a tracker. There is more on this in [lapse vs relapse](/sobergirl/lapse-vs-relapse).',
          },
        ],
      },
      {
        id: 'safety',
        h2: 'Before you start',
        blocks: [{ t: 'callout', kind: 'safety', title: 'Heavy drinkers: speak to a doctor first', x: SAFETY_WITHDRAWAL }],
      },
      {
        id: 'phone',
        h2: 'Keep the count on your phone',
        blocks: [
          {
            t: 'p',
            x: 'A web page is fine on the first day, but a month is long. Sober Girl is a free sobriety tracker that keeps your count, your money saved and your notes on your phone, with no account and no ads. The Craving SOS screen has a breathing circle and a 10-minute timer for the hard hour. If you want to compare other choices first, see the [best apps for Dry January](/sobergirl/dry-january-app).',
          },
          { t: 'cta', title: 'Start your count on 1 January', x: 'Free on iPhone. Your data stays on your phone.' },
        ],
      },
    ],
    faqs: [
      {
        q: 'When does Dry January 2027 start and end?',
        a: 'It runs 31 days, from Friday 1 January to Sunday 31 January 2027. If you start late, count 31 days from your own start date. The dates are on the calendar above.',
      },
      {
        q: 'How do I track Dry January?',
        a: 'Tick one box for each dry day on a calendar and start a live counter from your first dry moment. For a fuller picture, also note a 1 to 10 urge score, how you slept and the money you did not spend. A phone tracker keeps all of this in one place.',
      },
      {
        q: 'How much money can I save in Dry January?',
        a: 'It depends only on what you normally spend, so use the calculator above with your own weekly figure. Alcohol Change UK reports that 86% of participants said they saved money, but those are self-reported answers, not a measured average.',
      },
      {
        q: 'Is there a free Dry January tracker?',
        a: 'Yes. The calendar, counter and money calculator on this page are free. Try Dry, from Alcohol Change UK, and Sober Girl are free apps that keep the count on your phone. See our guide to Dry January apps for a comparison.',
      },
      {
        q: 'What should I do if I drink during Dry January?',
        a: 'Log it, note what led to it and carry on the next day. Alcohol Change UK reports that six months after the campaign, seven in ten participants were still drinking less riskily than before, so an imperfect month can still count.',
      },
    ],
    related: ['dry-january-guide', 'dry-january-app', 'dry-february', 'sobriety-calendar', 'sobriety-calculator', 'lapse-vs-relapse', 'alcohol-free-days'],
    shots: [SHOT_HOME, SHOT_SOS],
  },
];
