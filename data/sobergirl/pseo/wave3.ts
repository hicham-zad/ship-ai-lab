import type { Article, Section, Shot } from '../articles';
import { figure } from './shared';

// Wave 3 (2026-10-23): competitor app-intent pages picked from Search Console. Our competitor pages
// (reframe-app-cost, i-am-sober-alternative, reframe-alternative) rank best on the site, so this wave
// adds the next names people search with: I Am Sober price, Sober Time, Nomo, and Reframe vs Sunnyside.
// Volumes from the free Keyword Planner (US, 2026-10-23). Every competitor fact comes from its own
// store listing, read on 23 October 2026 and cited. We do not rate other apps.

const READ_ON = '23 October 2026';

const disclosure = (apps: string): Section => ({
  id: 'disclosure',
  h2: 'Read this first: we make Sober Girl',
  blocks: [
    {
      t: 'callout',
      kind: 'disclosure',
      title: 'Disclosure',
      x: `We build Sober Girl, a competing app, so we are not neutral. Everything about ${apps} on this page comes from their own App Store and Google Play listings, read on ${READ_ON} and linked in the sources. We have not scored any app or repeated its marketing claims. Prices and features change, so check the listing before you pay.`,
    },
  ],
});

const SHOTS: Shot[] = [
  { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Sober Girl home screen', caption: 'Sober Girl: days, money saved and a daily check-in. Example data.' },
  { file: 'private', alt: 'Sober Girl privacy screen explaining that your journal and streak stay on your phone', title: 'Sober Girl privacy', caption: 'Your journal and streak stay on your phone. Example data.' },
];

export const WAVE3_ARTICLES: Article[] = [
];
