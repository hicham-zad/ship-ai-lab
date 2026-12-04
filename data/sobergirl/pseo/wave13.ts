import type { Article, Shot } from '../articles';

// Wave 13 (2026-11-10). Three pages picked from Semrush Keyword Magic "sober", KD very easy (US, UK, AU; Spain was all
// noise: the town of Sober in Galicia and soba noodles). Already covered and left alone: what does sober mean
// (sober-meaning, GSC #3), sober october, 100 days sober, sober chips.
//   california-sober            "what is california sober" 5,400 US KD7, "california sober mean" 170 AU
//   sober-companion             "sober companion" 1,300 US KD6, 210 UK
//   drunk-words-sober-thoughts  "are drunk words sober thoughts" 1,000 US, 210 UK, 110+110 AU
// SERP read 10 Nov 2026:
//   california sober: Cleveland Clinic, ChoosingTherapy, PureWow, rehab blogs, Dictionary.com, FOX. Gaps: Cleveland
//     Clinic has no history or numbers; nobody lays California sober next to sober curious, moderation and full
//     sobriety in one table, or says what to count if you stop drinking but not everything.
//   sober companion: Wikipedia, then treatment centres selling the service. Gaps: only Fortune gives a price; nobody
//     neutral compares companion vs sponsor vs peer app, or gives questions to ask an unregulated hire.
//   drunk words: scraped Q&A pages, Big Think (403 for us), a folklore entry, Barry Popik's dated citations. Gaps: no
//     page joins the history (Plutarch) with the 2017 study, and none says what to do the morning after.

const SHOT_PRIVATE: Shot = { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' };
const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' };
const SHOT_SOS: Shot = { file: 'sos', alt: 'Sober Girl Craving SOS screen with a breathing exercise and a 10-minute timer', title: 'Craving SOS', caption: 'A breathing exercise and a 10-minute timer for the hard hour. Example data.' };
const SHOT_JOURNAL: Shot = { file: 'journal', alt: 'Sober Girl journal screen with a short daily note and a mood', title: 'A note a day', caption: 'A one-line note and a mood each day show patterns memory misses. Example data.' };

export const WAVE13_ARTICLES: Article[] = [
];
