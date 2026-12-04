import type { Article, Shot } from '../articles';
import { SAFETY_WITHDRAWAL, webpFigure } from './shared';

// Wave 14 (2026-11-13). Golden pages from docs/sobergirl-golden-pages-2026-11-12.md (DataForSEO keyword suggestions +
// live mobile SERPs, 12 Nov 2026). Sobriety tattoo ideas skipped on purpose (user call).
//   emotional-sobriety      ~10.7k cluster, KD 0. SERP: YouTube, small rehab blogs, AA Cleveland. Gaps: nobody gives a
//                           short daily practice, ties it to relapse research, or says plainly what Bill W.'s letter is.
//   recovery-quotes         5.4k head + variants, KD 0. SERP: rehab-centre lists, Pinterest, Goodreads. Gaps: almost
//                           no attributions are sourced; nothing groups lines by the moment you need them.
//   sobriety-symbols        3.4k, KD 0. SERP: rehab blogs, a clinic, Pinterest. Gaps: the AA circle/triangle history is
//                           told from memory; none separates sourced meanings from popular readings.
//   alcohol-alternatives    4.4k head + ~6k substitutes, KD 1. SERP: Hello Sunday Morning (#16), Monument, brand blogs.
//                           Gaps: no swap-by-moment table, no label rules, no caution on kava/THC/look-alike drinks.
//   reasons-to-stay-sober   "stay sober" 5.4k, KD 17. SERP: Loosid 20-reason list, rehab blogs. Gaps: reasons are not
//                           matched to the moment, no decision matrix, no "write your own" method.
//   sober-buddy             1.6k, KD 5. SERP: Sober Sidekick #1, Reddit, Facebook. Gaps: buddy vs sponsor vs companion,
//                           what to agree, online safety, a neutral app table.
// App facts checked against the app source (src/i18n/strings/en.ts) on 13 Nov 2026: reason shown on the SOS screen,
// craving triggers, slip keeps half the tree, journal/mood insights/cards/weekly recap are Plus.

const SHOT_SOS: Shot = { file: 'sos', alt: 'Sober Girl Craving SOS screen with a breathing circle, a 10-minute timer and the user’s own reason', title: 'Craving SOS', caption: 'A breathing circle, a 10-minute timer and your own reason. Example data.' };
const SHOT_JOURNAL: Shot = { file: 'journal', alt: 'Sober Girl journal screen with a one-line daily note and a mood', title: 'A line a day', caption: 'One line and a mood a day. Part of Sober Girl Plus. Example data.' };
const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter, a daily check-in and money saved', title: 'Days and money saved', caption: 'Your count, today’s check-in and the money you have kept. Example data.' };
const SHOT_SHARE: Shot = { file: 'share', alt: 'Sober Girl shareable milestone card for 30 days', title: 'A card for each milestone', caption: 'A milestone card you can keep or send. Part of Sober Girl Plus. Example data.' };
const SHOT_TREE: Shot = { file: 'tree', alt: 'Sober Girl tree screen showing the tree growing with the day count', title: 'A tree that grows', caption: 'The tree grows through named stages as your days add up. Example data.' };

export const WAVE14_ARTICLES: Article[] = [
];
