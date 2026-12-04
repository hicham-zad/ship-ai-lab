import type { Article, Shot } from '../articles';

// Wave 12 (2026-11-10). Three app review pages. Keyword Planner (free, US, 10 Nov 2026):
//   sober-sidekick-app-review  "sober sidekick" 480, "sober sidekick app" 140
//   newform-app-review         "newform app" 480
//   drinkcontrol-app-review    "drinkcontrol" 210 (HIGH competition), "drink less app" 140
// SERP read 10 Nov 2026: all three are app directories (AppFollow, AppGoblin, MWM, JustUseApp), AI summaries (marlvel.ai)
// and, for DrinkControl, one ChoosingTherapy write-up. The Phoenix's own FAQ explains the NewForm rename. None gives a
// dated star split, a trend, counted themes, or the current prices and privacy labels. Gap we fill: the latest written US
// App Store reviews read on 10 Nov 2026, counted by stars, period and theme, with listing facts and who each app fits.
// Skipped: "smart recovery app" (170/mo) because its listing has 28 ratings and 7 written reviews, too little to review.

const SHOT_PRIVATE: Shot = { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' };
const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' };
const SHOT_SOS: Shot = { file: 'sos', alt: 'Sober Girl Craving SOS screen with a breathing exercise and a 10-minute timer', title: 'Craving SOS', caption: 'A breathing exercise and a 10-minute timer for the hard hour. Example data.' };

export const WAVE12_ARTICLES: Article[] = [
];
