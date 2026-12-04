import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, drinksTable, figure, moneyTable } from './shared';

// Pages built from the 2026-10-10 keyword research (sobergirl-traffic-plan.md). Each one targets a
// verified query cluster and sends the reader to a tool or to the app. Every claim cites a source.

const page = (a: Omit<Article, 'sources' | 'kicker'> & { kicker?: string }): Article => ({ kicker: 'Guide', sources: [], ...a });

export const GOLDEN_ARTICLES: Article[] = [

  /* ================================================================ 100 days */
  page({
    slug: '100-days-sober',
    kicker: 'Milestone',
    metaTitle: '100 Days Sober: What Changes and How to Mark It',
    metaDescription:
      '100 days without alcohol: where day 100 sits between the 90-day and 6-month marks, what research says, the drinks and money skipped, and how to mark it.',
    h1: '100 days sober: the milestone nobody marks for you',
    dek: 'Day 100 is a round number with no official meaning. It is 14 weeks and 2 days, and it falls in the quiet stretch between three months and six.',
    quickAnswer:
      '100 days is 14 weeks and 2 days, about three and a half months. It falls between the two milestones that research and apps mark, 90 days and 6 months, and NIAAA’s research definitions put 3 months to 1 year in an "early" stage [[niaaaRecovery]]. At 14 US standard drinks a week, 100 days is 200 drinks skipped, about 2,800 g of alcohol and 19,600 kcal from the alcohol alone [[niaaaStandard]] [[traversy]]. Sober Girl’s badges go from 90 days to 180, so day 100 is one you mark yourself.',
    keywords: ['100 days sober', '100 days no alcohol', 'day 100 sober', '100 day sobriety', '100 days without alcohol', 'sober 100 days'],
    heroAlt: 'A flowering tree between a 90-day badge and a 180-day badge, with day 100 marked on the path',
    sections: [
      {
        id: 'where',
        h2: 'Where day 100 sits',
        blocks: [
          {
            t: 'p',
            x: 'NIAAA’s recovery research definitions use four bands: initial (up to 3 months), early (3 months to 1 year), sustained (1 to 5 years) and stable (more than 5 years) [[niaaaRecovery]]. Day 100 is about ten days into "early". Nothing about your body or your situation changes between day 99 and day 101, and any page that tells you otherwise is guessing.',
          },
          {
            t: 'p',
            x: 'The habit research is a better lens. In a study of 96 people repeating a new daily behaviour, the average time to reach peak automaticity was 66 days, with individual times ranging from 18 days to a predicted 254 days [[bpsHabit]]. By day 100 you are past the average and well inside the range. If a routine still takes effort at 100 days, that is within normal, not a verdict [[lally]].',
          },
        ],
      },
      {
        id: 'quiet',
        h2: 'The quiet stretch between 90 and 180',
        blocks: [
          {
            t: 'p',
            x: 'After the 90-day mark there is no milestone for ninety days. This is where some people find motivation drifts: the early pride has faded and the next marker feels far away. Giving the stretch some structure of its own helps.',
          },
          {
            t: 'ul',
            items: [
              '**Mark day 100 yourself.** Pick something small and specific: a meal, a book, a walk somewhere you have never been.',
              '**Set a midpoint.** Day 135 is halfway between the 90-day and 180-day badges. Put it in the calendar now.',
              '**Review your reason.** Read the one you wrote at the start. If it no longer fits, rewrite it.',
              '**Notice what has become routine.** Name two things you do automatically now that you used to have to think about.',
            ],
          },
        ],
      },
      {
        id: 'numbers',
        h2: 'Your 100 days in numbers',
        blocks: [
          moneyTable(100, '100 days'),
          drinksTable(100, '100 days'),
          figure(
            '100-days-sober-savings',
            'Bar chart of money saved after 100 days without alcohol at $25, $50 and $100 a week',
            'Money saved after 100 days sober',
            'Money saved by 100 days at three weekly spends. Illustrative arithmetic.',
            1200,
            600,
          ),
        ],
      },
      {
        id: 'app',
        h2: 'What day 100 looks like in Sober Girl',
        blocks: [
          figure(
            '100-days-sober-card',
            'Sober Girl tree at the Flowering stage with a day 100 label and a note that the next badge is day 180',
            'Day 100 in Sober Girl',
            'Day 100 sits between the 90-day Flowering tree and the 180-day Grand tree.',
          ),
          {
            t: 'p',
            x: 'The app has no 100-day badge: its milestone list is nine badges, at 1, 3, 7, 14, 30, 60, 90, 180 and 365 days. At the calendar’s pace your tree stays a Flowering tree from day 90 until day 180, and the home screen shows days, hours and money saved as they grow. A 100-day moment is yours to name.',
          },
        ],
      },
      {
        id: 'journal',
        h2: 'Three questions for day 100',
        blocks: [
          {
            t: 'ol',
            items: [
              'What was I certain I could not do without alcohol, and have I done it?',
              'What do my evenings look like now compared with day one?',
              'What do I want the next 80 days to hold?',
            ],
          },
          { t: 'p', x: 'The next stops are 6 months sober and [1 year sober](/sobergirl/1-year-sober). The one before is [90 days sober](/sobergirl/90-days-sober).' },
        ],
      },
    ],
    faqs: [
      { q: 'What happens after 100 days without alcohol?', a: 'We found no study measuring a change at exactly 100 days. NIAAA places 3 months to 1 year in an early stage of recovery, and habit research found new behaviours took 66 days on average to feel automatic, with a wide range.' },
      { q: 'How many weeks is 100 days sober?', a: '100 days is 14 weeks and 2 days, a little over three months.' },
      { q: 'Is 100 days sober a milestone?', a: 'It is a round number that many people mark, though research and most apps mark 90 days and 6 months. Sober Girl has badges at 90 and 180 days.' },
      { q: 'How much money do you save in 100 days of not drinking?', a: 'Weekly spend divided by 7, times 100. At $50 a week, about $714.' },
    ],
    related: ['90-days-sober', '1-week-sober', '30-days-sober'],
    shots: [
      { file: 'tree', alt: 'Sober Girl tree screen with a flowering tree full of pink blossoms', title: 'Flowering tree stage', caption: 'The tree stays a Flowering tree from day 90 to day 180. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with days sober and money saved', title: 'Day 100 on the home screen', caption: 'Days, hours and money saved. Example data.' },
    ],
  }),

  /* ================================================================ years hub */
  page({
    slug: 'years-sober',
    kicker: 'Milestone',
    metaTitle: 'Years Sober: 4, 7 and 10 Years Without Alcohol',
    metaDescription:
      'Years sober from 4 to 10: what NIAAA’s stable stage means, how common long-term recovery is, how groups mark each year, and how to mark yours.',
    h1: 'Years sober: 4, 7 and 10 years and beyond',
    dek: 'Past five years there are no official milestones. Here is what the research frames at this scale, how groups mark the years, and what to do with them.',
    quickAnswer:
      'Beyond five years, NIAAA’s research definitions place you in the "stable" stage (more than 5 years) [[niaaaRecovery]]. There are no further research bands. The best sense of scale is a US survey in which 9.1% of adults said they used to have a problem with alcohol or drugs but no longer did, and 46% of them called themselves "in recovery" [[kelly]]. Twelve-step groups often give a coin each year [[coinWiki]]. Beyond that, years sober are marked by what you decide they mean.',
    keywords: ['4 years sober', '7 years sober', '10 years sober', 'years sober', '8 years sober', '9 years sober', '6 years sober', 'long term sobriety'],
    heroAlt: 'A long path of years with a few tree rings, ending at a wide horizon',
    sections: [
      {
        id: 'stable',
        h2: 'The stable stage',
        blocks: [
          {
            t: 'p',
            x: 'NIAAA’s recovery research definitions end at "stable (more than 5 years)" [[niaaaRecovery]]. After that there is no band, so a ten-year anniversary and a six-year one are, as far as the research is concerned, the same stage. The definitions describe someone as "recovered" when both remission from alcohol use disorder and an end to heavy drinking are achieved and maintained over time [[niaaaRecovery]], and "maintained" is still the working word at year ten.',
          },
        ],
      },
      {
        id: 'common',
        h2: 'How common long-term recovery is',
        blocks: [
          {
            t: 'p',
            x: 'In a probability-based survey of US adults, 9.1% responded "yes" to "Did you use to have a problem with alcohol or drugs but no longer do?", and 46% of those people identified as "in recovery" [[kelly]]. The question covers alcohol and drugs together and does not give years, so it is a scale marker: tens of millions of Americans have resolved a problem [[kelly]]. If you are four, seven or ten years in, you are one of them.',
          },
        ],
      },
      {
        id: 'each',
        h2: 'The years people search for',
        blocks: [
          { t: 'h3', x: '4 years sober' },
          { t: 'p', x: 'Four years is inside the "sustained" stage, one year before the stable boundary [[niaaaRecovery]]. A useful exercise is to list what you would have to rebuild if you stopped, and to notice how much of it is simply part of your life now.' },
          { t: 'h3', x: '7 years sober' },
          { t: 'p', x: 'Seven years is well inside the stable stage [[niaaaRecovery]]. If you mark it, marking it with someone newer to sobriety can be a gift to them.' },
          { t: 'h3', x: '10 years sober' },
          { t: 'p', x: 'Ten years is a decade. If you are asked to speak or share, two honest sentences about what you do now that you could not have done at the start are more useful than a recap of what went wrong.' },
          { t: 'h3', x: '6, 8 and 9 years' },
          { t: 'p', x: 'These years get little attention and plenty of searches. They are good ones to mark quietly. A note to yourself, and the date in the calendar, is enough.' },
        ],
      },
      {
        id: 'marking',
        h2: 'How groups mark the years',
        blocks: [
          {
            t: 'p',
            x: 'In Alcoholics Anonymous and other twelve-step groups, a coin or chip marks each year, after the 24-hour, 30, 60 and 90 day coins. There is no official AA coin, the system is optional, and colours and intervals vary by group [[coinWiki]]. Outside groups, people mark years with cake, a letter, a trip or a donation. For words to say, see our [soberversary messages](/sobergirl/sobriety-anniversary-messages).',
          },
        ],
      },
      {
        id: 'counter',
        h2: 'Your own count',
        blocks: [
          {
            t: 'p',
            x: 'The [sobriety counter](/sobergirl/sobriety-calculator) shows your exact days and hours, whatever the number of years. In Sober Girl, the milestone badges end at 365 days and the counter, hours and money saved keep going. See also 5 years sober and 3 years sober.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'What happens after 5 years sober?', a: 'By NIAAA’s research definitions you enter the stable stage, more than 5 years. There are no further bands. The definitions describe recovery as maintained over time.' },
      { q: 'How common is 10 years of sobriety?', a: 'We could not find a reliable figure by years. A US survey found 9.1% of adults had resolved a problem with alcohol or drugs, and 46% of them called themselves in recovery.' },
      { q: 'How many days is 7 years sober?', a: 'About 2,555 days, plus leap days.' },
      { q: 'Do you still get sobriety coins after many years?', a: 'In many twelve-step groups, yes. A coin is often given each year. Practices vary by group and are optional.' },
      { q: 'How do I celebrate 10 years sober?', a: 'However suits you: a trip, a meal, a letter, a donation, or time with someone newer in sobriety. See our soberversary messages for words.' },
    ],
    related: ['sobriety-anniversary-messages', '1-week-sober', '30-days-sober'],
    shots: [
      { file: 'private', alt: 'Sober Girl privacy screen explaining that your streak stays on your phone', title: 'Private over the long run', caption: 'Your streak and journal stay on your phone. Example data.' },
      { file: 'tree', alt: 'Sober Girl tree at its largest stage with golden blossoms', title: 'The final tree', caption: 'The tree reaches its final stage at 365 days. Example data.' },
    ],
  }),
];
