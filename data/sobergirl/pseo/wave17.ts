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
  /* ------------------------------------------------------------------ Nomo vs Sober Time */
  {
    slug: 'nomo-vs-sober-time',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Nomo vs Sober Time (2026): Free Sobriety Counters Compared',
    metaDescription:
      'Nomo vs Sober Time: Nomo is free with no in-app purchases on iPhone, Sober Time shows ads and sells Premium. Ratings, reviews, price and who each fits.',
    h1: 'Nomo vs Sober Time: which free sobriety counter?',
    dek: 'Both count your days for free, and both are loved by their users. They differ on ads, price, extras and what reviewers complain about.',
    quickAnswer:
      'Nomo is a free sobriety clock with no in-app purchases on the US App Store, rated 4.79 from 16,959 ratings [[asNomoNov9]]. Sober Time is rated 4.85 from 43,359 ratings, but it shows ads and sells Premium at $4.99 a month or $29.99 to $49.99 a year [[asSoberTimeNov9]]. Of each app’s 500 latest written reviews, 5 of Nomo’s are 1 or 2 stars, against 66 of Sober Time’s, and 45 of those 66 mention ads [[asReviewsNov9b]]. Choose Nomo for a quiet, free counter on iPhone. Choose Sober Time for daily motivational messages and a forum, if you accept ads or pay for Premium.',
    keywords: ['nomo vs sober time', 'sober time vs nomo', 'nomo or sober time', 'nomo vs sober time app', 'best free sobriety counter', 'sobriety counter app comparison'],
    heroAlt: 'Nomo and Sober Time compared: Nomo is free with no in-app purchases, Sober Time shows ads and sells Premium from 4.99 dollars a month',
    heroImage: 'nomo-vs-sober-time-comparison',
    heroTitle: 'Nomo vs Sober Time',
    sections: [
      disclosure('Nomo', 'Sober Time'),
      {
        id: 'head',
        h2: 'Head to head',
        blocks: [
          {
            t: 'table',
            caption: 'From the US App Store [[asNomoNov9]] [[asSoberTimeNov9]] and Google Play [[playDataNov9]] listings and the 500 latest written reviews of each [[asReviewsNov9b]], read 9 November 2026.',
            head: ['', 'Nomo', 'Sober Time'],
            rows: [
              ['Price on iPhone', 'Free, no in-app purchases listed. Widgets are a separate $1.99 app', 'Free with ads. Premium $4.99 a month, or $29.99 to $49.99 a year'],
              ['Ads', 'None on the App Store listing. The Android version contains ads', 'Yes. Age rating lists Advertising; Android also contains ads'],
              ['App Store rating', '4.79 from 16,959', '4.85 from 43,359'],
              ['Low-rated reviews, of the latest 500', '5 (1 or 2 stars)', '66 (1 or 2 stars), 45 of them about ads'],
              ['What you get', 'Unlimited private clocks, optional accountability partners, encouragement wall, tokens, journaling, check-ins', 'Any number of habits to the second, goals, daily motivational messages, money saved, forum'],
              ['Made by', 'One developer in recovery', 'Sociosoftware LLC'],
              ['Google Play', '100K+ downloads, 4.8', '1M+ downloads, 4.8'],
            ],
          },
        ],
      },
      {
        id: 'ads',
        h2: 'The big difference is ads',
        blocks: [
          {
            t: 'p',
            x: 'Nomo’s reviewers rarely complain about anything. Sober Time’s complaints cluster: of its 66 low-rated reviews, 45 mention ads or pop-ups, and 13 say the ads were for gambling [[asReviewsNov9b]]. We cannot verify which ads any person saw. If you are using a counter to quit more than one thing, or gambling is a trigger, that matters more than a 0.06 gap in star rating.',
          },
          {
            t: 'p',
            x: 'The trade is real in both directions. Sober Time’s Premium removes ads and gives you more, and many of its 4 and 5 star reviews love the daily messages: 77 of 409 mention them [[asReviewsNov9b]]. Nomo’s fans, by contrast, praise it for being simple (109 of 493) and free (61 of 493) [[asReviewsNov9b]].',
          },
        ],
      },
      {
        id: 'pick',
        h2: 'Who each one fits',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Pick Nomo if** you want a free counter on iPhone with no paywall, a partner who can see your progress, or as little clutter as possible. On Android, expect ads [[playDataNov9]].',
              '**Pick Sober Time if** you like a daily nudge, want several habits in one place, or will pay for Premium to remove ads and keep the widget.',
              '**Pick neither if** you want a counter with no ads, no account and no social features at all. That is what we built Sober Girl to be: a private day counter, money saved and a Craving SOS, free to start.',
            ],
          },
          {
            t: 'p',
            x: 'See our full reviews of [Nomo](/sobergirl/nomo-app-review) and [Sober Time](/sobergirl/sober-time-app-review), and [Sober Time alternatives](/sobergirl/sober-time-alternative).',
          },
        ],
      },
      safety,
      {
        id: 'cta',
        h2: 'A third option with no ads',
        blocks: [{ t: 'cta', title: 'Try a counter with no ads', x: 'Day counter, money saved and a Craving SOS with a 10-minute timer. No ads, no account.' }],
      },
    ],
    faqs: [
      { q: 'Is Nomo better than Sober Time?', a: 'It depends on what you want. Nomo is free with no in-app purchases on iPhone and has far fewer complaints in recent reviews. Sober Time has a higher rating from more people and offers daily messages, but it shows ads and sells Premium.' },
      { q: 'Does Nomo have ads?', a: 'Not on its US App Store listing, which shows it free with no in-app purchases. The Android version on Google Play says it contains ads.' },
      { q: 'Does Sober Time have ads?', a: 'Yes. Its age rating lists Advertising and Google Play says it contains ads. Ads are the top complaint in its low-rated reviews.' },
      { q: 'Which has more downloads?', a: 'On Google Play, Sober Time has 1M+ downloads and Nomo 100K+. Sober Time also has about 2.5 times as many App Store ratings as Nomo.' },
      { q: 'Can I move my count from one to the other?', a: 'Yes. Your count is just your sober date. Write it down, set the same date in the new app, and cancel any Sober Time subscription in your Apple or Google account, not just by deleting the app.' },
    ],
    related: ['nomo-app-review', 'sober-time-app-review', 'sober-time-alternative', 'nomo-alternative', 'sober-girl-vs-i-am-sober', 'free-sobriety-tracker-app'],
    shots: [SHOT_HOME, SHOT_PRIVATE],
  },

  /* ------------------------------------------------------------------ Sober Girl vs Nomo */
  {
    slug: 'sober-girl-vs-nomo',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Sober Girl vs Nomo (2026): Which Sobriety Counter to Pick?',
    metaDescription:
      'Sober Girl vs Nomo: both are private day counters. Nomo has 17K ratings, clocks and partners; Sober Girl has a Craving SOS, a tree and no ads.',
    h1: 'Sober Girl vs Nomo: an honest comparison',
    dek: 'We make Sober Girl, so here is the case for Nomo as well. Both keep things private and simple. They differ on extras, devices and who they are for.',
    quickAnswer:
      'Nomo and Sober Girl are both simple, private day counters. Nomo is the established one: free on the App Store with no in-app purchases, rated 4.79 from 16,959 ratings, with unlimited clocks, accountability partners and an encouragement wall [[asNomoNov9]] [[asNomo]]. Sober Girl, which we make, is newer: a calm tracker made with women in mind, with a Craving SOS, a daily check-in, money saved and a growing tree, no community, and no ads [[playSoberGirl]]. Nomo’s Android version shows ads [[playDataNov9]].',
    keywords: ['sober girl vs nomo', 'nomo vs sober girl', 'nomo alternative', 'nomo app alternative', 'sobriety clock app'],
    heroAlt: 'Sober Girl and Nomo compared: both private day counters; Nomo has clocks and partners, Sober Girl has Craving SOS, a growing tree and money saved',
    heroImage: 'sober-girl-vs-nomo-comparison',
    heroTitle: 'Sober Girl vs Nomo',
    sections: [
      disclosure('Nomo', 'Sober Girl'),
      {
        id: 'head',
        h2: 'Head to head',
        blocks: [
          {
            t: 'table',
            caption: 'Nomo facts from its US App Store [[asNomoNov9]] [[asNomo]] and Google Play [[playDataNov9]] listings, read 9 November 2026. Sober Girl facts from our own app and listing [[playSoberGirl]].',
            head: ['', 'Sober Girl', 'Nomo'],
            rows: [
              ['Built for', 'Women who want a calm, private place to count', 'Anyone counting days, by a developer in recovery'],
              ['Core', 'Days, hours and weeks, money saved, and a one-tap daily check-in', 'As many sobriety clocks as you want, check-ins, refocus exercises'],
              ['Cravings', 'Craving SOS: guided 4-7-8 breathing, a 10-minute timer, your own reason on screen', 'Refocus exercises; a partner can get a nudge when you are tempted'],
              ['People', 'None: no feed, groups or chat', 'Optional accountability partners and an encouragement wall'],
              ['Motivation', 'Nine badges, plus a tree that grows through ten stages', 'Milestone tokens'],
              ['Cost', 'Core tools are free; the journal, mood insights and shareable cards are in Plus', 'Free, no in-app purchases on iPhone. Widgets are a separate $1.99 app'],
              ['Ads', 'None', 'No ads listed on iPhone; the Android version contains ads'],
              ['Your data', 'Stays on your phone, no account, free export to a file', 'Clocks are private by default'],
              ['Store rating', 'Too new to have ratings on the listing', '4.79 from 16,959 on the App Store; 4.8 on Google Play'],
            ],
          },
        ],
      },
      {
        id: 'pick-nomo',
        h2: 'Pick Nomo if',
        blocks: [
          {
            t: 'ul',
            items: [
              'You want an established app with a long record: 237 of 493 positive reviewers mention the clocks, and 43 say they have used it for years [[asReviewsNov9b]].',
              'You want accountability: 97 of 493 positive reviews mention community, partners or encouragement [[asReviewsNov9b]].',
              'You track more than one habit and want a separate clock for each.',
              'You are on iPhone and want a completely free app with no purchases.',
            ],
          },
        ],
      },
      {
        id: 'pick-sg',
        h2: 'Pick Sober Girl if',
        blocks: [
          {
            t: 'ul',
            items: [
              'You would rather have no people in the app: no feed, no partners, nothing that nudges anyone else.',
              'You want a craving tool you can open in one tap: a guided breath, a 10-minute timer and your own words.',
              'You are on Android and want a counter with no ads.',
              'You like seeing progress as something growing, a tree with ten stages, not only as a number.',
            ],
          },
          {
            t: 'p',
            x: 'Sober Girl is new and has no published trial, and neither does Nomo as far as we know. Neither replaces treatment. See the [Sober Girl fact sheet](/sobergirl/sober-girl-app) for what it does and does not do.',
          },
        ],
      },
      safety,
      {
        id: 'cta',
        h2: 'Try the quiet one',
        blocks: [{ t: 'cta', title: 'Start your count', x: 'Free on iPhone and Android. Your count and journal stay on your phone.' }],
      },
    ],
    faqs: [
      { q: 'Is Sober Girl better than Nomo?', a: 'Not overall. Nomo is more established, has accountability partners and unlimited clocks. Sober Girl is quieter, has a Craving SOS and a growing tree, and is made with women in mind.' },
      { q: 'Is Nomo free?', a: 'On iPhone, yes: the US App Store lists it as free with no in-app purchases. Home-screen widgets are a separate $1.99 app, and the Android version contains ads.' },
      { q: 'Is Sober Girl free?', a: 'The core is free: counter, money saved, check-in, Craving SOS, milestones and the tree. A paid Plus tier adds the journal, insights and share cards.' },
      { q: 'Does Sober Girl have ads?', a: 'No. It has no ads and needs no account. Your streak, reason and journal stay on your phone.' },
      { q: 'Can I move from Nomo to Sober Girl?', a: 'Yes. In Sober Girl, open Settings, choose "Sober since" and enter your old date. The count follows; Nomo’s notes and partners stay behind.' },
    ],
    related: ['nomo-app-review', 'nomo-alternative', 'nomo-vs-sober-time', 'sober-girl-vs-i-am-sober', 'sober-girl-app', 'private-sobriety-tracker'],
    shots: [SHOT_HOME, SHOT_SOS],
  },

  /* ------------------------------------------------------------------ Sober Girl vs Sober Time */
  {
    slug: 'sober-girl-vs-sober-time',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Sober Girl vs Sober Time (2026): Ads, Price, Features',
    metaDescription:
      'Sober Girl vs Sober Time: Sober Time has 43K ratings, ads and Premium from $29.99 a year; Sober Girl has no ads. Prices, reviews and which to pick.',
    h1: 'Sober Girl vs Sober Time: an honest comparison',
    dek: 'Sober Time is one of the most-rated sobriety counters. Sober Girl is a newer, quieter one. Here is where each wins, with the ad question answered from reviews.',
    quickAnswer:
      'Sober Time is the bigger app: 4.85 from 43,359 US App Store ratings, any number of habits tracked to the second, daily motivational messages and a forum [[asSoberTimeNov9]] [[asSoberTime]]. It shows ads, and Premium costs $4.99 a month or $29.99 to $49.99 a year [[asSoberTimeNov9]]. Of its 500 latest written reviews, 66 are 1 or 2 stars and 45 of those mention ads [[asReviewsNov9b]]. Sober Girl, which we make, is a day counter with a Craving SOS, money saved and a growing tree, no community, no account and no ads [[playSoberGirl]].',
    keywords: ['sober girl vs sober time', 'sober time vs sober girl', 'sober time alternative no ads', 'sober time app without ads', 'sober time premium cost'],
    heroAlt: 'Sober Girl and Sober Time compared: Sober Time shows ads and sells Premium from 29.99 dollars a year, Sober Girl has no ads and no account',
    heroImage: 'sober-girl-vs-sober-time-comparison',
    heroTitle: 'Sober Girl vs Sober Time',
    sections: [
      disclosure('Sober Time', 'Sober Girl'),
      {
        id: 'head',
        h2: 'Head to head',
        blocks: [
          {
            t: 'table',
            caption: 'Sober Time facts from its US App Store [[asSoberTimeNov9]] [[asSoberTime]] and Google Play [[playDataNov9]] listings, read 9 November 2026. Sober Girl facts from our own app and listing [[playSoberGirl]].',
            head: ['', 'Sober Girl', 'Sober Time'],
            rows: [
              ['Built for', 'Women who want a calm, private place to count', 'Anyone, including people tracking several habits'],
              ['Core', 'Days, hours and weeks, money saved, and a one-tap daily check-in', 'Counts any number of habits to the second, with goals, money saved and relapse notes'],
              ['Cravings', 'Craving SOS: guided 4-7-8 breathing, a 10-minute timer, your own reason on screen', 'Daily motivational messages'],
              ['People', 'None: no feed, groups or chat', 'A forum you can browse without an account'],
              ['Cost', 'Core tools are free; the journal, mood insights and shareable cards are in Plus', 'Free with ads. Premium $4.99 a month, or $29.99 to $49.99 a year'],
              ['Ads', 'None', 'Yes. Age rating lists Advertising; privacy label lists a device ID used for third-party advertising'],
              ['Your data', 'Stays on your phone, no account, free export to a file', 'Identifiers used to track you, per the App Store label'],
              ['Store rating', 'Too new to have ratings on the listing', '4.85 from 43,359 on the App Store; 4.8 on Google Play'],
            ],
          },
        ],
      },
      {
        id: 'ads',
        h2: 'What the reviews say about ads',
        blocks: [
          {
            t: 'p',
            x: 'Sober Time’s average is excellent, and 82% of its latest 500 written reviews are 4 or 5 stars [[asReviewsNov9b]]. The low-rated ones tell a consistent story: 45 of 66 mention ads, pop-ups or full-screen ads, and 13 say the ads were for gambling, some naming a prediction-market app [[asReviewsNov9b]]. In July 2026, four reviews said the home-screen widget they had used for free now needed Premium [[asReviewsNov9b]].',
          },
          {
            t: 'p',
            x: 'We cannot verify any individual claim, and Premium exists to remove ads. But if an app for people with addictions shows you betting ads, you will want to know before you install it. Sober Girl has no ads, so there is nothing to remove and nothing to pay for.',
          },
        ],
      },
      {
        id: 'pick-st',
        h2: 'Pick Sober Time if',
        blocks: [
          {
            t: 'ul',
            items: [
              'You track several habits at once and want a live count for each [[asSoberTime]].',
              'You like a daily nudge: 77 of 409 positive reviews mention the daily messages, quotes or questions [[asReviewsNov9b]].',
              'You want an app with a huge user base and a forum, and you accept ads or will pay for Premium.',
              'You use an Apple Watch or a Mac: Sober Time lists both [[asSoberTimeNov9]].',
            ],
          },
        ],
      },
      {
        id: 'pick-sg',
        h2: 'Pick Sober Girl if',
        blocks: [
          {
            t: 'ul',
            items: [
              'You want no ads at all, on iPhone and Android.',
              'You want your count and notes kept on your phone, without creating an account.',
              'You want a craving tool in one tap: a guided breath, a 10-minute timer and your own words.',
              'You like seeing progress as a tree that grows through ten stages.',
            ],
          },
          {
            t: 'p',
            x: 'Sober Girl is new, and no published trial covers it or, as far as we know, Sober Time. Neither replaces treatment. For other options see [Sober Time alternatives](/sobergirl/sober-time-alternative) and our [Sober Time review](/sobergirl/sober-time-app-review).',
          },
        ],
      },
      safety,
      {
        id: 'cta',
        h2: 'A counter with no ads',
        blocks: [{ t: 'cta', title: 'Try a counter with no ads', x: 'Free on iPhone and Android. Day counter, money saved and a Craving SOS. No ads, no account.' }],
      },
    ],
    faqs: [
      { q: 'Is Sober Girl better than Sober Time?', a: 'Not overall. Sober Time is bigger, tracks several habits and has daily messages and a forum. Sober Girl is quieter, has no ads and no account, and is made with women in mind.' },
      { q: 'Does Sober Time have ads?', a: 'Yes. Its age rating lists Advertising and Google Play says it contains ads. In its latest low-rated reviews, ads are the top complaint.' },
      { q: 'How much is Sober Time Premium?', a: 'The US App Store lists $4.99 a month, or $29.99, $39.99 or $49.99 a year, as of 9 November 2026. Check the listing for the price you will pay.' },
      { q: 'Is there a sobriety counter with no ads?', a: 'Yes. Sober Girl has no ads and needs no account. Nomo is free with no in-app purchases on iPhone, though its Android version contains ads.' },
      { q: 'Can I move from Sober Time to Sober Girl?', a: 'Yes. Enter your sober date in Sober Girl under Settings, "Sober since". Then cancel Premium in your Apple or Google account, because deleting the app leaves the subscription running.' },
    ],
    related: ['sober-time-app-review', 'sober-time-alternative', 'nomo-vs-sober-time', 'sober-girl-vs-nomo', 'sober-girl-app', 'free-sobriety-tracker-app'],
    shots: [SHOT_HOME, SHOT_PRIVATE],
  },
];
