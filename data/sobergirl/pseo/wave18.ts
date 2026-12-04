import type { Article, Section, Shot } from '../articles';
import { SAFETY_WITHDRAWAL } from './shared';

// Wave 18 (2026-11-23): Sunflower and Reframe head-to-heads, completing the pairings started in wave 17. Facts reuse
// the listings and review counts already cited on sunflower-app-review (9 Nov 2026), reframe-app-reviews (22 Oct 2026)
// and the store facts in compare.ts (asSunflower, asReframe, playSunflower, playReframe). No new third-party numbers.

const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter, a daily check-in and money saved', title: 'Days and money saved', caption: 'Sober Girl counts days without a drink and the money you did not spend. Example data.' };
const SHOT_PRIVATE: Shot = { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' };
const SHOT_SOS: Shot = { file: 'sos', alt: 'Sober Girl Craving SOS screen with a breathing circle, a 10-minute timer and the user’s own reason', title: 'Craving SOS', caption: 'A breathing circle and a 10-minute timer for the hard hour. Example data.' };

const disclosure = (a: string, b: string, when: string): Section => ({
  id: 'disclosure',
  h2: 'Before you read: who we are',
  blocks: [
    {
      t: 'callout',
      kind: 'disclosure',
      title: 'We make Sober Girl',
      x: `Sober Girl is our app, so we are not neutral. Facts about ${a} and ${b} come from their App Store and Google Play listings and from their written US App Store reviews, read ${when}. Reviews are claims by individuals that we could not check. Prices change, so look at the listing before you pay.`,
    },
  ],
});

const safety: Section = {
  id: 'safety',
  h2: 'Before you start',
  blocks: [{ t: 'callout', kind: 'safety', title: 'Heavy drinkers: speak to a doctor first', x: SAFETY_WITHDRAWAL }],
};

export const WAVE18_ARTICLES: Article[] = [
];
