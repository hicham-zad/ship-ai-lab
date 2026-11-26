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
  /* ------------------------------------------------------------------ Sunflower vs Reframe */
  {
    slug: 'sunflower-vs-reframe',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Sunflower vs Reframe (2026): Price, Reviews and Which Fits',
    metaDescription:
      'Sunflower vs Reframe: Sunflower is a day counter with an AI sponsor from $2.95; Reframe is a $79.99-a-year program. Reviews, price and who each fits.',
    h1: 'Sunflower vs Reframe: which sober app?',
    dek: 'They are not the same kind of app. Sunflower counts days and adds an AI sponsor. Reframe is a structured program with daily readings. Both draw most complaints about money.',
    quickAnswer:
      'Sunflower is a sobriety tracker with one sunflower per sober day, a community feed and an AI sponsor named Sam, free to download with in-app purchases from $2.95 to $44.95 [[asSunflower]]. Reframe is a structured program of daily readings, a course and a community: free to download with a 7-day trial, then Reframe Access at $13.99 a month or $79.99 a year [[asReframe]]. Money is the main complaint for both. In Sunflower’s latest written reviews, 32 of 43 low-rated ones mention money or a paywall [[asSunflowerReviewsNov9]]; in Reframe’s, about two in three do [[asReframeReviews]].',
    keywords: ['sunflower vs reframe', 'reframe vs sunflower', 'sunflower or reframe', 'sunflower app vs reframe app', 'sunflower sober app vs reframe'],
    heroAlt: 'Sunflower and Reframe compared: Sunflower is a day counter with an AI sponsor from 2.95 dollars, Reframe is a 79.99-dollar-a-year program',
    heroImage: 'sunflower-vs-reframe-comparison',
    heroTitle: 'Sunflower vs Reframe',
    sections: [
      disclosure('Sunflower', 'Reframe', 'on 9 November and 22 October 2026'),
      {
        id: 'head',
        h2: 'Head to head',
        blocks: [
          {
            t: 'table',
            caption: 'From the US App Store and Google Play listings [[asSunflower]] [[asReframe]] [[playSunflower]] [[playReframe]] and written US reviews [[asSunflowerReviewsNov9]] [[asReframeReviews]].',
            head: ['', 'Sunflower', 'Reframe'],
            rows: [
              ['What it is', 'A sobriety tracker with an AI sponsor and a community feed', 'A daily program: readings, a course and a community'],
              ['Cost', 'Free to download. In-app purchases from $2.95 to $44.95; unlimited AI sponsor messages need a subscription', 'Free to download with a 7-day trial. $13.99 a month or $79.99 a year; other plans up to $119.99 a year'],
              ['App Store rating', '4.8 from 6,550 ratings', '4.7 from about 45,000 ratings'],
              ['Latest written reviews', '272: 81% are 5 stars, 16% are 1 or 2 stars', '500: 57% are 5 stars, 36% are 1 or 2 stars'],
              ['Low-rated reviews about money', '32 of 43', 'About two in three'],
              ['Privacy label (App Store)', 'Usage data used to track you', 'Identifiers used to track you'],
              ['Google Play data', 'Declares no data collected and none shared', 'Declares no data shared with third parties'],
            ],
          },
        ],
      },
      {
        id: 'money',
        h2: 'Money is the thing to read first',
        blocks: [
          {
            t: 'p',
            x: 'In both apps, the unhappy reviews are rarely about the idea. Sunflower’s are mostly about hitting a paywall, often at the end of sign-up [[asSunflowerReviewsNov9]]. Reframe’s are about charges, trials, cancelling and refunds [[asReframeReviews]]. We cannot verify any single account. The practical lesson is the same for both: read the price screen before you enter a card, note the day your trial ends, and cancel in your Apple or Google account, because deleting the app does not cancel a subscription.',
          },
          {
            t: 'p',
            x: 'Sunflower is the cheaper way in if you only want the count: its smallest purchase is $2.95, and its sponsor is the paid extra [[asSunflower]]. Reframe is a bigger commitment at $79.99 a year, and you are paying for a course rather than a counter [[asReframe]].',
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
              '**Pick Sunflower if** you want a visual streak, a friendly AI to talk to at any hour, and a community feed, and you track more than alcohol.',
              '**Pick Reframe if** you want a structured plan to change how you drink, with a daily reading and a course, and you are happy to pay for it.',
              '**Pick neither if** you only want to count days and see money saved, with nothing to buy and nothing shown. That is the job Sober Girl does: a private counter with a Craving SOS, free to start.',
            ],
          },
          {
            t: 'p',
            x: 'More detail in our [Sunflower review](/sobergirl/sunflower-app-review), [Reframe reviews](/sobergirl/reframe-app-reviews), and the alternatives pages for [Sunflower](/sobergirl/sunflower-alternative) and [Reframe](/sobergirl/reframe-alternative).',
          },
        ],
      },
      safety,
      {
        id: 'cta',
        h2: 'If you only need the count',
        blocks: [{ t: 'cta', title: 'Try a counter with nothing to buy first', x: 'Day counter, money saved and a Craving SOS. No ads, no account.' }],
      },
    ],
    faqs: [
      { q: 'Is Sunflower better than Reframe?', a: 'They do different jobs. Sunflower is a day counter with an AI sponsor and a community feed; Reframe is a paid program with daily readings and a course. Pick the one that matches what you want from an app.' },
      { q: 'Is Sunflower free?', a: 'It is free to download, but some features need a subscription, such as unlimited messages with the AI sponsor. Listed in-app purchases run from $2.95 to $44.95.' },
      { q: 'How much is Reframe?', a: 'After a 7-day trial, Reframe Access is listed at $13.99 a month or $79.99 a year on the US App Store, with other plans up to $119.99 a year. Check the listing for the price you will pay.' },
      { q: 'Which has fewer complaints?', a: 'In the latest written reviews, Sunflower has a smaller share of 1 or 2 star reviews (16%) than Reframe (36%). Both are mostly about money.' },
      { q: 'Is there a sober app with nothing to buy?', a: 'Sober Girl’s core tools are free, with no ads and no account. Try Dry and Nomo list no in-app purchases on iPhone.' },
    ],
    related: ['sunflower-app-review', 'reframe-app-reviews', 'sunflower-alternative', 'reframe-alternative', 'i-am-sober-vs-sunflower', 'free-sobriety-tracker-app'],
    shots: [SHOT_HOME, SHOT_PRIVATE],
  },

  /* ------------------------------------------------------------------ Sober Girl vs Sunflower */
  {
    slug: 'sober-girl-vs-sunflower',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Sober Girl vs Sunflower (2026): Which Sober App to Pick?',
    metaDescription:
      'Sober Girl vs Sunflower: Sunflower has an AI sponsor, a feed and paid extras; Sober Girl is a private counter with a Craving SOS and no ads. Who fits.',
    h1: 'Sober Girl vs Sunflower: an honest comparison',
    dek: 'We make Sober Girl, so we say plainly where Sunflower is the better pick. The big differences are an AI sponsor, a social feed and what you pay for.',
    quickAnswer:
      'Sunflower gives you one sunflower per sober day, an AI sponsor named Sam, a community feed and milestones, for alcohol and other substances [[asSunflower]]. It is rated 4.8 from 6,550 US App Store ratings, free to download, with purchases from $2.95 to $44.95 [[asSunflower]] [[asSunflowerReviewsNov9]]. Sober Girl, which we make, is quieter and narrower: a counter for alcohol with a Craving SOS, a daily check-in, money saved and a growing tree, with no community, no AI chat, no ads and no account [[playSoberGirl]]. Pick Sunflower for company; pick Sober Girl for privacy.',
    keywords: ['sober girl vs sunflower', 'sunflower vs sober girl', 'sunflower app alternative', 'sunflower sober app alternative without subscription'],
    heroAlt: 'Sober Girl and Sunflower compared: Sunflower has an AI sponsor, a feed and paid extras; Sober Girl is a private counter with Craving SOS and no ads',
    heroImage: 'sober-girl-vs-sunflower-comparison',
    heroTitle: 'Sober Girl vs Sunflower',
    sections: [
      disclosure('Sunflower', 'Sober Girl', 'on 9 November 2026'),
      {
        id: 'head',
        h2: 'Head to head',
        blocks: [
          {
            t: 'table',
            caption: 'Sunflower facts from its US App Store [[asSunflower]] [[asSunflowerReviewsNov9]] and Google Play [[playSunflower]] listings. Sober Girl facts from our own app and listing [[playSoberGirl]].',
            head: ['', 'Sober Girl', 'Sunflower'],
            rows: [
              ['Focus', 'Alcohol: counting days and cutting back', 'Alcohol, nicotine, weed and other substances'],
              ['Support', 'Craving SOS: a breathing guide, a 10-minute timer and your own reason', 'Sam, an AI sponsor, plus guided exercises'],
              ['People', 'None: no feed, groups or chat', 'A community feed to share wins and challenges'],
              ['Progress', 'A tree that grows through ten stages; nine milestone badges', 'One sunflower per day; milestones from one second to ten years'],
              ['Cost', 'Core is free; journal, insights and share cards sit in Plus', 'Free to download; purchases $2.95 to $44.95; unlimited sponsor messages are paid'],
              ['Ads and account', 'No ads, no account', 'Some features need a subscription'],
              ['Privacy', 'Count and journal stay on your phone', 'App Store label: usage data used to track you. Google Play: none collected'],
              ['Rating', 'Too new to have ratings on the listing', '4.8 from 6,550 on the App Store'],
            ],
          },
        ],
      },
      {
        id: 'reviews',
        h2: 'What Sunflower’s reviewers say',
        blocks: [
          {
            t: 'p',
            x: 'Of Sunflower’s 272 latest written reviews, 81% are 5 stars. The praise is about Sam, the day count and not feeling alone. The 43 low-rated reviews are mostly about paying: 32 mention money, a trial or a paywall, often at the end of sign-up [[asSunflowerReviewsNov9]]. If you want the company and are fine with paying for the AI, that is a fair trade. If a paywall at the end of onboarding would put you off, it is worth knowing before you start.',
          },
        ],
      },
      {
        id: 'pick-sf',
        h2: 'Pick Sunflower if',
        blocks: [
          {
            t: 'ul',
            items: [
              'You want someone to talk to at 2 a.m., even if that someone is an AI sponsor [[asSunflower]].',
              'You want a feed of other people on the same path.',
              'You are quitting more than alcohol.',
              'You use a Mac, iPad or Vision device: Sunflower lists all three [[asSunflower]].',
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
              'You want nothing social: no feed, no chat, no one else’s progress on screen.',
              'You want a craving tool that opens in a single tap and uses your own words.',
              'You prefer not to meet a paywall: the counter, money saved, check-in and Craving SOS are free.',
              'You like the tree: progress that grows rather than only a number.',
            ],
          },
          {
            t: 'p',
            x: 'Sober Girl is new and has no published trial. Neither does Sunflower, as far as we know. Neither replaces treatment. See the [Sober Girl fact sheet](/sobergirl/sober-girl-app).',
          },
        ],
      },
      safety,
      {
        id: 'cta',
        h2: 'The quiet option',
        blocks: [{ t: 'cta', title: 'Start your count', x: 'Free on iPhone and Android. Your count and journal stay on your phone.' }],
      },
    ],
    faqs: [
      { q: 'Is Sober Girl better than Sunflower?', a: 'Not overall. Sunflower has an AI sponsor, a community feed and support for other substances. Sober Girl is quieter and private, with no ads, no account and a Craving SOS, and is built for alcohol.' },
      { q: 'Does Sunflower cost money?', a: 'It is free to download, but unlimited AI sponsor messages need a subscription, and listed purchases run from $2.95 to $44.95. Of its low-rated reviews, 32 of 43 mention money or a paywall.' },
      { q: 'Does Sober Girl have an AI sponsor?', a: 'No. It has no AI chat and no community. It has a Craving SOS with a breathing guide, a timer and your own reason.' },
      { q: 'Is Sober Girl free?', a: 'The counter, money saved, check-in, Craving SOS, milestones and the tree are free. Plus adds the journal, insights and share cards.' },
      { q: 'Can I switch from Sunflower to Sober Girl?', a: 'Yes. Enter your sober date in Sober Girl under Settings, "Sober since". If you subscribed in Sunflower, cancel it in your Apple or Google account, since deleting the app does not cancel it.' },
    ],
    related: ['sunflower-app-review', 'sunflower-alternative', 'sunflower-vs-reframe', 'i-am-sober-vs-sunflower', 'sober-girl-app', 'private-sobriety-tracker'],
    shots: [SHOT_HOME, SHOT_SOS],
  },

  /* ------------------------------------------------------------------ Sober Girl vs Reframe */
  {
    slug: 'sober-girl-vs-reframe',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Sober Girl vs Reframe (2026): Tracker or Program?',
    metaDescription:
      'Sober Girl vs Reframe: Reframe is a $79.99-a-year program with a course; Sober Girl is a free private day counter. Price, reviews and which to pick.',
    h1: 'Sober Girl vs Reframe: tracker or program?',
    dek: 'These two solve different problems. Reframe teaches you a way to drink less. Sober Girl counts the days and keeps them private. Here is how to choose.',
    quickAnswer:
      'Reframe is a structured program: daily readings, a course and a community. It is free to download with a 7-day trial, then $13.99 a month or $79.99 a year, and rated 4.7 from about 45,000 US App Store ratings [[asReframe]]. In its 500 latest written reviews, 36% are 1 or 2 stars and about two in three of those mention charges, trials or cancelling [[asReframeReviews]]. Sober Girl, which we make, is a tracker, not a program: a day counter with money saved, a daily check-in, a Craving SOS and a tree, free to start, with no ads and no account [[playSoberGirl]].',
    keywords: ['sober girl vs reframe', 'reframe vs sober girl', 'reframe app alternative', 'reframe alternative free', 'reframe app cost alternative'],
    heroAlt: 'Sober Girl and Reframe compared: Reframe is a 79.99-dollar-a-year program with a course, Sober Girl is a free private day counter',
    heroImage: 'sober-girl-vs-reframe-comparison',
    heroTitle: 'Sober Girl vs Reframe',
    sections: [
      disclosure('Reframe', 'Sober Girl', 'on 22 October 2026'),
      {
        id: 'head',
        h2: 'Head to head',
        blocks: [
          {
            t: 'table',
            caption: 'Reframe facts from its US App Store [[asReframe]] [[asReframeReviews]] and Google Play [[playReframe]] listings. Sober Girl facts from our own app and listing [[playSoberGirl]].',
            head: ['', 'Sober Girl', 'Reframe'],
            rows: [
              ['What it is', 'A private day counter with tools for hard moments', 'A daily program: readings, a course, a community'],
              ['Goal', 'Count days without a drink and keep going', 'Change how you drink, with a structured plan'],
              ['Cost', 'Core is free; journal, insights and share cards sit in Plus', 'Free to download with a 7-day trial; $13.99 a month or $79.99 a year'],
              ['Cravings', 'Craving SOS: a breathing guide, a 10-minute timer and your own reason', 'Course content and daily readings'],
              ['People', 'None', 'A community'],
              ['Ads and account', 'No ads, no account', 'Subscription app; privacy label lists identifiers used to track you'],
              ['Rating', 'Too new to have ratings on the listing', '4.7 from about 45,000 on the App Store'],
              ['Latest written reviews', 'None yet to count', '500: 57% 5 stars, 36% 1 or 2 stars'],
            ],
          },
        ],
      },
      {
        id: 'cost',
        h2: 'The cost question',
        blocks: [
          {
            t: 'p',
            x: 'About two in three of Reframe’s low-rated reviews are about money: charges, trials, cancelling and refunds [[asReframeReviews]]. That does not mean the program is bad. Its praise centres on the daily readings, the course and the community [[asReframeReviews]]. It means you should read the price, set a reminder for the day the trial ends, and cancel in your Apple or Google account if you stop. Our page on [what Reframe costs](/sobergirl/reframe-app-cost) goes through the plans.',
          },
          {
            t: 'p',
            x: 'If your question is simply "how many days, and how much have I saved", a program is more than you need. A free counter answers it.',
          },
        ],
      },
      {
        id: 'pick-rf',
        h2: 'Pick Reframe if',
        blocks: [
          {
            t: 'ul',
            items: [
              'You want to learn why you drink and practise new habits, in a plan with a daily reading.',
              'You like a course format and a community around it.',
              'You are happy to pay about $80 a year, or $13.99 a month, for that structure [[asReframe]].',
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
              'You already know your goal and want a place to count the days and the money.',
              'You want a calm app with no subscription to manage, no ads and no account.',
              'You want a craving tool you can open in one tap.',
              'You want to keep your count and notes on your phone only.',
            ],
          },
          {
            t: 'p',
            x: 'The two can sit side by side: some people use a program for learning and a counter for the streak. Sober Girl does not replace treatment or a program, and has no published trial. See the [Sober Girl fact sheet](/sobergirl/sober-girl-app).',
          },
        ],
      },
      safety,
      {
        id: 'cta',
        h2: 'Just the count',
        blocks: [{ t: 'cta', title: 'Start your count', x: 'Free on iPhone and Android. No subscription, no ads, no account.' }],
      },
    ],
    faqs: [
      { q: 'Is Sober Girl an alternative to Reframe?', a: 'For the counting part, yes. For the course and daily readings, no. Reframe is a program; Sober Girl is a private tracker with a Craving SOS.' },
      { q: 'How much does Reframe cost?', a: 'After a 7-day trial, Reframe Access is listed at $13.99 a month or $79.99 a year on the US App Store, with other plans up to $119.99 a year. Check the listing before you pay.' },
      { q: 'Is there a free alternative to Reframe?', a: 'For tracking, Sober Girl’s core tools are free. Try Dry, from Alcohol Change UK, is free with no ads and no in-app purchases listed. Neither is a course.' },
      { q: 'Why do some Reframe reviews complain?', a: 'About two in three low-rated reviews mention charges, trials, cancelling or refunds. These are reviewers’ own accounts, and we could not verify them.' },
      { q: 'Can I use Sober Girl and Reframe together?', a: 'Yes. Many people use a program for learning and a counter for the streak. Set the same sober date in both.' },
    ],
    related: ['reframe-app-cost', 'reframe-app-reviews', 'reframe-alternative', 'sunflower-vs-reframe', 'sober-girl-app', 'free-sobriety-tracker-app'],
    shots: [SHOT_HOME, SHOT_SOS],
  },
];
