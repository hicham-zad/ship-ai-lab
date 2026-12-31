// How guides are grouped on the hub page. Every article slug should appear exactly once.
export const GUIDE_GROUPS: { title: string; blurb: string; slugs: string[] }[] = [
  {
    title: 'Free tools',
    blurb: 'Work out your days, your savings, or print a calendar. Nothing you enter is stored.',
    slugs: [ 'sobriety-calculator', 'sobriety-calendar', 'sobriety-chips', 'drinking-problem-quiz', 'money-saved-not-drinking-calculator', 'alcohol-weight-loss-calculator'],
  },
  {
    title: 'Choosing an app',
    blurb: 'Compared from store listings, dated and linked.',
    slugs: ['best-sober-tracker-apps', 'best-app-to-quit-drinking', 'free-sobriety-tracker-app', 'private-sobriety-tracker', 'reframe-app-cost',],
  },
  {
    title: 'Compare apps',
    blurb: 'Alternatives and head-to-heads, from each app’s own store listings, dated.',
    slugs: ['i-am-sober-alternative', 'reframe-alternative', 'sunflower-alternative', 'i-am-sober-vs-reframe', 'i-am-sober-vs-sunflower', 'reframe-vs-try-dry', 'sober-girl-vs-i-am-sober', 'reframe-app-reviews',],
  },
  {
    title: 'Getting started and cravings',
    blurb: 'Practical help, grounded in NIAAA and MedlinePlus guidance.',
    slugs: [ 'urge-surfing', 'easy-mocktails', 'non-alcoholic-wine', 'non-alcoholic-beer', 'sober-journal-prompts', 'is-a-bottle-of-wine-a-day-too-much', 'sobriety-quotes',],
  },
  {
    title: 'Understanding your drinking',
    blurb: 'Definitions, numbers and the research behind them.',
    slugs: [ 'sober-curious', 'white-knuckling-sobriety', 'gray-area-drinking', 'alcohol-flush-reaction', 'hangxiety', 'how-much-alcohol-is-too-much-for-women', 'standard-drink-calculator', 'alcohol-free-days', 'alcohol-and-weight', 'alcohol-and-antidepressants',],
  },
  {
    title: 'Milestones, day by day',
    blurb: 'What is documented at each badge in the app, from 24 hours to a year.',
    slugs: [ '1-week-sober', '30-days-sober', '90-days-sober', '100-days-sober', '1-year-sober', 'years-sober', 'sobriety-anniversary-messages'],
  },
  {
    title: 'Challenges',
    blurb: 'A month off, any time of year, and what the evidence says about it.',
    slugs: ['30-day-no-alcohol-challenge', 'dry-february', 'sober-september',],
  },
  {
    title: 'Resources',
    blurb: 'A facts-only directory.',
    slugs: [],
  },
];

export const FEATURED_SLUGS = [
  'sobriety-calculator',
  'best-sober-tracker-apps',
  'urge-surfing',
  'sober-curious',
];

// "Keep reading" links added on top of each guide's own `related`, so guides that few pages linked to are reachable.
export const EXTRA_RELATED: Record<string, string[]> = {
  'i-am-sober-alternative': ['sober-girl-vs-i-am-sober', 'i-am-sober-vs-sunflower'],
  'sunflower-alternative': ['i-am-sober-vs-sunflower', 'private-sobriety-tracker'],
  'reframe-alternative': ['reframe-app-reviews'],
  'i-am-sober-vs-reframe': ['reframe-app-reviews', 'sober-girl-vs-i-am-sober'],
  'best-sober-tracker-apps': ['private-sobriety-tracker', 'sober-girl-vs-i-am-sober'],
  'how-much-alcohol-is-too-much-for-women': ['drinking-problem-quiz', 'alcohol-and-weight', 'alcohol-and-antidepressants'],
  'alcohol-weight-loss-calculator': ['alcohol-and-weight'],
  'is-a-bottle-of-wine-a-day-too-much': ['alcohol-and-antidepressants', 'drinking-problem-quiz'],
  'dry-february': ['dry-january-tracker', '30-day-no-alcohol-challenge'],
  '30-day-no-alcohol-challenge': ['dry-january-tracker', 'dry-february'],
  'non-alcoholic-wine': ['non-alcoholic-beer'],
  'non-alcoholic-beer': ['non-alcoholic-wine'],
};
