import type { Article, Section, Shot } from '../articles';
import { SAFETY_WITHDRAWAL } from './shared';

// Wave 17 (2026-11-23): three head-to-head pages between the free sobriety counters, from data already read and
// cited in wave 11 (Sober Time and Nomo listings and 500 written US reviews each, 9 Nov 2026) plus Sober Girl's own
// facts as stated in compare.ts. GSC (28 days to 21 Nov): comparison and "alternative" pages are the only Sober Girl pages
// in the top 10 (i-am-sober-vs-sunflower #2.6, sober-girl-vs-i-am-sober #4.8). Nomo and Sober Time are the two biggest
// free counters we have not paired yet. No new third-party numbers: every figure below is the same one cited on
// nomo-app-review and sober-time-app-review.

const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter, a daily check-in and money saved', title: 'Days and money saved', caption: 'Sober Girl counts days without a drink and the money you did not spend. Example data.' };
const SHOT_PRIVATE: Shot = { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' };
const SHOT_SOS: Shot = { file: 'sos', alt: 'Sober Girl Craving SOS screen with a breathing circle, a 10-minute timer and the user’s own reason', title: 'Craving SOS', caption: 'A breathing circle and a 10-minute timer for the hard hour. Example data.' };

const disclosure = (a: string, b: string): Section => ({
  id: 'disclosure',
  h2: 'Before you read: who we are',
  blocks: [
    {
      t: 'callout',
      kind: 'disclosure',
      title: 'We make Sober Girl',
      x: `Sober Girl is our app, so we are not neutral. Facts about ${a} and ${b} come from their App Store and Google Play listings and from their latest 500 written US App Store reviews, read on 9 November 2026. Reviews are claims by individuals that we could not check. Prices and ratings change, so look at the listing before you pay.`,
    },
  ],
});

const safety: Section = {
  id: 'safety',
  h2: 'Before you start',
  blocks: [{ t: 'callout', kind: 'safety', title: 'Heavy drinkers: speak to a doctor first', x: SAFETY_WITHDRAWAL }],
};

export const WAVE17_ARTICLES: Article[] = [
];
