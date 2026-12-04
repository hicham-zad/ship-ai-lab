import type { Article, Shot } from '../articles';

// Wave 11 (2026-11-10). Five app-intent pages, picked from free Keyword Planner volumes (US, 9 Nov 2026) and checked
// against existing slugs so none targets the same query as another page:
//   aa-apps              "aa app" 2.9k, "aa meetings app" 1.3k, "meeting guide app" 880, "aa daily reflections app" 390, "aa sober counter" 390
//   sober-dating-apps    "sober dating app" 1k, "loosid" 590, "loosid dating app" 480, "sober dating sites" 260, "sober grid" 210
//   sobriety-gifts       "sobriety gifts" 880, "1 year sober gift" 480, "sobriety anniversary gifts" 390, "for men" 320, "for women" 260
//   sober-time-app-review "sober time app" 590
//   nomo-app-review      "nomo app" 390, "nomo sobriety clock" 40
// SERP read 9 Nov 2026 for each query. Gaps found:
//   AA apps: results are App Store pages only; no page compares the official AA apps with the unofficial ones, who makes
//     each, what each costs, or what their reviewers say.
//   Sober dating: listicles still recommend Sober Grid, which Wikipedia says stopped operating and left the App Store in
//     November 2023; none reports Loosid's written-review split (76% are 1 or 2 stars) or its current prices.
//   Gifts: results are thin, sales-led or spam pages; none says what AA itself says about medallions, or gives gifts by
//     milestone and budget with what to avoid.
//   Sober Time and Nomo: app directories and AI summaries; none counts the recent reviews or dates the pricing and ads.
// Facts come from the App Store listings and lookup API, Google Play pages and the reviews feed, all read 9 Nov 2026.

const SHOT_PRIVATE: Shot = { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' };
const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' };
const SHOT_SHARE: Shot = { file: 'share', alt: 'Sober Girl milestone card reading Day 90 sober, ready to share', title: 'Shareable milestone card', caption: 'A milestone card you can save or share (Plus). Example data.' };
const SHOT_MILESTONES: Shot = { file: 'milestones', alt: 'Sober Girl milestones screen with badges from 1 day to 365 days, seven of nine unlocked', title: 'Milestone badges', caption: 'Nine badges from day 1 to day 365. Example data.' };

export const WAVE11_ARTICLES: Article[] = [
];
