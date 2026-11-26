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
  /* ------------------------------------------------------------------ I Am Sober price */
  {
    slug: 'i-am-sober-app-cost',
    kicker: 'Pricing',
    sources: [],
    metaTitle: 'Is I Am Sober Free? I Am Sober Plus Cost (2026)',
    metaDescription:
      'I Am Sober is free. Sober Plus is $9.99 a month, $27.49 for 6 months, or $29.99 to $39.99 a year (US App Store, 23 Oct 2026). Plus features, how to cancel.',
    h1: 'Is I Am Sober free? What Sober Plus costs and what it adds',
    dek: 'The counter, pledge and community are free. Sober Plus is a paid subscription for groups, a lock, backups and more trackers. Here are the listed prices, dated, and how to decide.',
    quickAnswer:
      'Yes. I Am Sober is free to download and its listing says it is free to use [[asIAmSoberOct]]. The optional Sober Plus subscription adds group creation, a Face ID or Touch ID lock, cloud backups and more trackers. The US App Store lists it at $9.99 for 1 month, $27.49 for 6 months, and $29.99 or $39.99 for 12 months, plus motivation packs at $0.99 each [[asIAmSoberOct]]. Prices were read on 23 October 2026 and differ by country.',
    keywords: ['is i am sober free', 'is i am sober app free', 'i am sober app free', 'i am sober app cost', 'i am sober plus price', 'i am sober premium', 'is the i am sober app free'],
    heroAlt: 'A price tag reading free beside a smaller tag marked Plus, next to a day counter',
    sections: [
      disclosure('I Am Sober'),
      {
        id: 'short',
        h2: 'The short answer',
        blocks: [
          {
            t: 'p',
            x: 'You can use I Am Sober without paying. The listing describes the free app as a sober day tracker with a daily pledge, a calculator for money and time saved, trigger notes, journaling with photos, milestones and a withdrawal timeline [[asIAmSoberOct]]. It says plainly that the app is free to use and that Sober Plus is a way to support development and get premium features [[asIAmSoberOct]].',
          },
          {
            t: 'p',
            x: 'So the real question is not whether it is free, but whether the Plus features are worth a subscription to you. That depends on whether you need a group, a lock on the app, or a backup.',
          },
        ],
      },
      {
        id: 'prices',
        h2: 'What I Am Sober lists, and what each price buys',
        blocks: [
          {
            t: 'table',
            caption: `US App Store in-app purchase list, read ${READ_ON}. The listing shows two 12-month prices; Apple does not say which one a new user sees.`,
            head: ['Item on the listing', 'Price', 'What it is'],
            rows: [
              ['1 Month', '$9.99 [[asIAmSoberOct]]', 'Sober Plus, billed monthly'],
              ['6 Months', '$27.49 [[asIAmSoberOct]]', 'Sober Plus, billed every six months'],
              ['12 Months', '$29.99 or $39.99 [[asIAmSoberOct]]', 'Sober Plus, billed yearly'],
              ['I Am Worthy, I Am Letting Go, I Am Killing It', '$0.99 each [[asIAmSoberOct]]', 'Motivation packs, one-off purchases'],
            ],
          },
          figure('i-am-sober-app-cost-plans', 'Bar chart of the yearly cost of I Am Sober Plus on monthly, six-month and yearly billing', 'What Sober Plus costs over a year', 'Yearly cost from the listed prices: monthly billing comes to about four times the cheapest yearly plan.'),
          {
            t: 'p',
            x: 'Multiplied out over a year, monthly billing comes to $119.88, two six-month periods come to $54.98, and the yearly plan is $29.99 or $39.99. If you already know you want Plus, the yearly plan costs a third or less of paying month by month.',
          },
        ],
      },
      {
        id: 'plus',
        h2: 'What Sober Plus adds',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Create a group.** Track sobriety privately with people you choose, which the listing suggests for an AA, NA, SMART Recovery or rehab group [[asIAmSoberOct]].',
              '**Locked access.** Keep your trackers behind Touch ID or Face ID [[asIAmSoberOct]].',
              '**Data backups.** Save progress in the cloud and restore it on a new phone [[asIAmSoberOct]].',
              '**More tracking.** Track more habits and join more communities [[asIAmSoberOct]].',
            ],
          },
          {
            t: 'p',
            x: 'If you track one thing, do not need a group, and are happy without a lock, the free version already covers the day count, the pledge and the money saved. The motivation packs are not part of Plus: the listing shows them as separate $0.99 purchases [[asIAmSoberOct]], so you can buy one pack without subscribing.',
          },
        ],
      },
      {
        id: 'privacy',
        h2: 'What the free version asks of you',
        blocks: [
          {
            t: 'p',
            x: 'Free is not the only cost worth checking. I Am Sober’s App Store privacy label lists contact info, user content such as photos, identifiers, usage data and diagnostics as data linked to you, and lists email and product interaction under the developer’s own advertising or marketing [[asIAmSoberOct]]. Its withdrawal timeline needs an account [[asIAmSoberOct]]. None of this is unusual for an app with a community. It is simply worth knowing if you want your count to stay off a server.',
          },
        ],
      },
      {
        id: 'cancel',
        h2: 'How to cancel Sober Plus',
        blocks: [
          {
            t: 'ol',
            items: [
              'On iPhone, open Settings, tap your name, then Subscriptions [[appleCancel]].',
              'Pick I Am Sober and tap Cancel Subscription. Deleting the app does not cancel it.',
              'On Android, cancel in the Google Play app under Payments and subscriptions. Google says uninstalling an app does not cancel its subscription [[playCancel]].',
              'Write down your sober date before you change anything. Your count is only that date, so any tracker can pick it up again.',
            ],
          },
        ],
      },
      {
        id: 'free',
        h2: 'If you want a free tracker that stays on your phone',
        blocks: [
          {
            t: 'p',
            x: 'Sober Girl, which we make, keeps the core free: the day counter, money saved, a daily check-in, Craving SOS with a breathing exercise and a 10-minute timer, milestone badges and a growing tree. Plus adds a private journal, mood insights and shareable milestone cards. There is no account, and your streak and journal stay on your phone. It is alcohol-only and has no community, so if a group is why you use I Am Sober, stay there. For the full field, see [the best sober tracker apps](/sobergirl/best-sober-tracker-apps). If you are worried about your drinking, the SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Is the I Am Sober app free?', a: 'Yes. It is free to download and use. Sober Plus is an optional paid subscription for groups, a lock, backups and more trackers.' },
      { q: 'How much is I Am Sober Plus?', a: 'The US App Store listed $9.99 for 1 month, $27.49 for 6 months, and $29.99 or $39.99 for 12 months on 23 October 2026. Check the listing for your country.' },
      { q: 'What do you get with I Am Sober Plus?', a: 'Group creation, a Touch ID or Face ID lock, cloud backups and tracking for more habits, according to the listing.' },
      { q: 'Are the motivation packs part of Plus?', a: 'No. The listing shows them as separate $0.99 purchases, such as I Am Worthy and I Am Letting Go.' },
      { q: 'How do I cancel I Am Sober Plus?', a: 'On iPhone, go to Settings, your name, Subscriptions, then I Am Sober and Cancel Subscription. On Android, cancel in Google Play under Payments and subscriptions. Deleting the app does not cancel it.' },
      { q: 'Is there a free alternative to I Am Sober?', a: 'Try Dry is free with no in-app purchases, Nomo lists no in-app purchases on the App Store, and Sober Girl has a free core tracker. Each is built for something different.' },
    ],
    related: ['i-am-sober-app-reviews', 'i-am-sober-alternative', 'reframe-app-cost', 'free-sobriety-tracker-app'],
    shots: SHOTS,
  },

  /* ------------------------------------------------------------------ Sober Time alternative */
  {
    slug: 'sober-time-alternative',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Sober Time App Alternatives: Without Ads, Compared (2026)',
    metaDescription:
      'Sober Time is a free sobriety counter with ads and a $4.99 or $29.99 Premium. Alternatives from store listings: I Am Sober, Nomo, Try Dry and Sober Girl.',
    h1: 'Sober Time app alternatives: four sobriety counters compared',
    dek: 'Sober Time is a precise, customisable counter with a forum. If you want no ads, fewer features, or your data on your phone, here is how the alternatives differ.',
    quickAnswer:
      'Sober Time is a free sobriety counter rated 4.9 from 43K App Store ratings, with Premium at $4.99 a month or $29.99 a year [[asSoberTime]]. Its Google Play listing shows ads [[playSoberTime]], and its App Store label lists identifiers used to track you [[asSoberTime]]. Alternatives: I Am Sober adds a daily pledge and groups [[asIAmSoberOct]], Nomo is a free set of clocks from one developer in recovery [[asNomo]], Try Dry is free with no ads [[asTryDry]], and Sober Girl is a private, alcohol-only tracker for women.',
    keywords: ['sober time app', 'sober time alternative', 'apps like sober time', 'sober time app alternative', 'sober time sobriety counter', 'sober time vs i am sober', 'sobriety counter without ads'],
    heroAlt: 'A stopwatch showing seconds ticking beside three simpler day-counter cards',
    sections: [
      disclosure('Sober Time and the other apps'),
      {
        id: 'about',
        h2: 'What Sober Time does',
        blocks: [
          {
            t: 'p',
            x: 'Sober Time, from Sociosoftware LLC, counts clean time down to the second, with more than 10 display modes from total days to heartbeats and breaths [[asSoberTime]]. You can track as many addictions as you like, set built-in or custom goals, log relapses with notes, see money saved, share progress, and pick from 15 or more colour themes [[asSoberTime]]. It also has a community forum you can browse without an account [[asSoberTime]].',
          },
          {
            t: 'p',
            x: 'It is very widely used: 4.9 from 43K App Store ratings, and 4.8 from 66.1K Google Play reviews with more than a million downloads [[asSoberTime]] [[playSoberTime]]. People look elsewhere for three common reasons: the ads, wanting fewer options on screen, or wanting a different privacy setup.',
          },
        ],
      },
      {
        id: 'compared',
        h2: 'Sober Time and four alternatives at a glance',
        blocks: [
          {
            t: 'table',
            caption: `From each app’s store listings, read ${READ_ON}. Try Dry figures were read 10 October 2026.`,
            head: ['App', 'Built around', 'Cost', 'Ads', 'Store rating'],
            rows: [
              ['Sober Time', 'A to-the-second counter, goals and a forum', 'Free. Premium $4.99 a month or $29.99 a year [[asSoberTime]]', 'Yes, on Google Play [[playSoberTime]]', '4.9 from 43K (App Store) [[asSoberTime]]'],
              ['I Am Sober', 'A day tracker with a daily pledge and community', 'Free. Sober Plus from $9.99 a month [[asIAmSoberOct]]', 'No ads label on Google Play [[playIAmSober]]', '4.9 from 190K (App Store) [[asIAmSoberOct]]'],
              ['Nomo', 'Multiple clocks, chips and accountability partners', 'Free, no in-app purchases listed on the App Store [[asNomo]]', 'Yes, on Google Play [[playNomo]]', '4.8 from 17K (App Store) [[asNomo]]'],
              ['Try Dry', 'Dry days, units and money, for cutting down or stopping', 'Free, no in-app purchases [[asTryDry]]', 'No ads [[asTryDry]]', '4.8 from 2.9K (App Store) [[asTryDry]]'],
              ['Sober Girl', 'A calm, private alcohol tracker for women', 'Core free. Plus optional', 'No ads label on Google Play [[playSoberGirl]]', 'Too new to show a rating'],
            ],
          },
          figure('sober-time-alternative-card', 'Comparison card of Sober Time, I Am Sober, Nomo, Try Dry and Sober Girl by cost, ads and focus', 'Sober Time and four alternatives', `Summary of the listings, ${READ_ON}. Full details and sources in the table above.`),
        ],
      },
      {
        id: 'which',
        h2: 'Picking an alternative',
        blocks: [
          { t: 'h3', x: 'If the ads are the problem' },
          {
            t: 'p',
            x: 'Try Dry lists no ads and no in-app purchases [[asTryDry]]. Sober Girl has no ads either. Nomo is free on the App Store with no purchases listed [[asNomo]], but its Google Play listing does show ads [[playNomo]]. Paying for Sober Time Premium is the other route, though the listing does not spell out what Premium removes, so check inside the app first.',
          },
          { t: 'h3', x: 'If you track several habits' },
          {
            t: 'p',
            x: 'Sober Time already does this well. Nomo is the closest free match, with as many clocks as you need for any habit [[asNomo]]. I Am Sober tracks more habits on its Plus tier [[asIAmSoberOct]]. Sober Girl and Try Dry are alcohol-only.',
          },
          { t: 'h3', x: 'If you want less on screen' },
          {
            t: 'p',
            x: 'Sober Time’s strength is choice: themes, backgrounds, display modes and goals. If that feels like a lot on a hard day, Sober Girl shows one count, your money saved and one check-in, with a Craving SOS button for the bad minutes: a breathing exercise, a 10-minute timer and your own reason for stopping.',
          },
          { t: 'h3', x: 'If privacy matters most' },
          {
            t: 'p',
            x: 'Sober Time’s App Store label lists identifiers used to track you across other companies’ apps and websites, with identifiers, usage data and diagnostics collected but not linked to you [[asSoberTime]]. On Google Play it says no data is shared with third parties [[playSoberTime]]. Sober Girl needs no account and keeps your streak and journal on your phone.',
          },
        ],
      },
      {
        id: 'stay',
        h2: 'When to stay with Sober Time',
        blocks: [
          {
            t: 'ul',
            items: [
              'You love watching the seconds tick, or a display mode like heartbeats keeps you going [[asSoberTime]].',
              'You track more than one habit and want them all in one place.',
              'You use the forum and want to stay anonymous while you read [[asSoberTime]].',
              'Premium at $29.99 a year is a price you are happy with [[asSoberTime]].',
            ],
          },
        ],
      },
      {
        id: 'switch',
        h2: 'How to switch without losing your count',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Write down your start date** from Sober Time. Your count is that date, so it carries to any app.',
              '**Note your daily or weekly spend** so the money-saved number carries over too.',
              '**Copy any relapse notes or goals** you want to keep. They do not move between apps.',
              '**Cancel Premium in the store**, not by deleting the app [[playCancel]] [[appleCancel]].',
              '**Set the same date in the new app.** In Sober Girl, that is Settings, then "Sober since".',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'Is Sober Time free?', a: 'Yes, it is free to download. The App Store lists Premium Monthly at $4.99 and Premium Annual at $29.99 as of 23 October 2026.' },
      { q: 'Does Sober Time have ads?', a: 'Its Google Play listing shows "Contains ads". Its App Store privacy label lists data used for third-party advertising.' },
      { q: 'Is Sober Time on Android?', a: 'Yes, as "Sober Time - Sober Day Counter" on Google Play, rated 4.8 from 66.1K reviews with 1M+ downloads when we checked.' },
      { q: 'What is the best Sober Time alternative without ads?', a: 'Try Dry lists no ads and no in-app purchases. Sober Girl also has no ads. Nomo has no purchases on the App Store but shows ads on Google Play.' },
      { q: 'Sober Time or I Am Sober?', a: 'Sober Time is about the counter: display modes, goals and themes. I Am Sober is built around a daily pledge, an end-of-day review and its community.' },
    ],
    related: ['nomo-alternative', 'i-am-sober-alternative', 'sobriety-counter', 'best-sober-tracker-apps', 'sober-time-app-review'],
    shots: SHOTS,
  },

  /* ------------------------------------------------------------------ Nomo alternative */
  {
    slug: 'nomo-alternative',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Nomo Sobriety App Alternatives: 4 Options Compared (2026)',
    metaDescription:
      'Nomo is a free sobriety clock app made by one person in recovery. How it compares with Sober Time, I Am Sober, Try Dry and Sober Girl, from store listings.',
    h1: 'Nomo sobriety clock alternatives: four options compared',
    dek: 'Nomo is a free, simple set of sobriety clocks with chips and accountability partners. If you want a different look, no ads, or a single quiet counter, here is how the alternatives compare.',
    quickAnswer:
      'Nomo, short for "No More", is a free sobriety clock app made by Parker Stech, who describes himself as a guy in recovery rather than a company [[asNomo]]. It is rated 4.8 from 17K App Store ratings and lists no in-app purchases there [[asNomo]], but its Google Play listing shows ads [[playNomo]]. Alternatives: Sober Time for a to-the-second counter with themes [[asSoberTime]], I Am Sober for a daily pledge and community [[asIAmSoberOct]], Try Dry for a free, ad-free cut-down diary [[asTryDry]], and Sober Girl for a private, alcohol-only tracker for women.',
    keywords: ['nomo app', 'nomo sobriety app', 'nomo alternative', 'nomo sobriety clock', 'apps like nomo', 'nomo sobriety clocks', 'no more sobriety app'],
    heroAlt: 'Three round sobriety clocks side by side, with a chip coin and a single calm counter card',
    sections: [
      disclosure('Nomo and the other apps'),
      {
        id: 'about',
        h2: 'What Nomo does',
        blocks: [
          {
            t: 'p',
            x: 'Nomo lets you create as many sobriety clocks as you need, for alcohol or any other habit, and keeps them private by default [[asNomo]]. Under the hood it adds an encouragement wall, accountability partner search, clock sharing, private messages with partners, alerts when a shared clock is reset, milestone tokens, journaling, morning and evening inventory check-ins, short distraction exercises, and a PIN or Face ID lock [[asNomo]].',
          },
          {
            t: 'p',
            x: 'The App Store lists Nomo as free with no in-app purchases [[asNomo]]. Google Play shows 4.9 from 2.07K reviews, 100K+ downloads and the label "Contains ads", and its data safety section says no data is collected or shared [[playNomo]]. On the App Store, the label lists email, user ID and photos as linked to you, and some user content used for third-party advertising but not linked to you [[asNomo]].',
          },
        ],
      },
      {
        id: 'compared',
        h2: 'Nomo and four alternatives at a glance',
        blocks: [
          {
            t: 'table',
            caption: `From each app’s store listings, read ${READ_ON}. Try Dry figures were read 10 October 2026.`,
            head: ['App', 'Built around', 'Cost', 'People features', 'Store rating'],
            rows: [
              ['Nomo', 'Unlimited clocks, chips, partners', 'Free, no in-app purchases on the App Store [[asNomo]]. Ads on Google Play [[playNomo]]', 'Accountability partners, encouragement wall [[asNomo]]', '4.8 from 17K (App Store) [[asNomo]]'],
              ['Sober Time', 'A to-the-second counter, goals, themes', 'Free. Premium $4.99 a month or $29.99 a year [[asSoberTime]]', 'Community forum [[asSoberTime]]', '4.9 from 43K (App Store) [[asSoberTime]]'],
              ['I Am Sober', 'Daily pledge, review and milestones', 'Free. Sober Plus from $9.99 a month [[asIAmSoberOct]]', 'Community, groups on Plus [[asIAmSoberOct]]', '4.9 from 190K (App Store) [[asIAmSoberOct]]'],
              ['Try Dry', 'Dry days, units and money', 'Free, no in-app purchases [[asTryDry]]', 'None central', '4.8 from 2.9K (App Store) [[asTryDry]]'],
              ['Sober Girl', 'One calm alcohol counter for women', 'Core free. Plus optional', 'None. Private by design', 'Too new to show a rating'],
            ],
          },
          figure('nomo-alternative-card', 'Comparison card of Nomo, Sober Time, I Am Sober, Try Dry and Sober Girl by cost, people features and focus', 'Nomo and four alternatives', `Summary of the listings, ${READ_ON}. Full details and sources in the table above.`),
        ],
      },
      {
        id: 'which',
        h2: 'Picking an alternative',
        blocks: [
          { t: 'h3', x: 'If you like Nomo’s chips' },
          {
            t: 'p',
            x: 'Nomo earns you tokens at milestones [[asNomo]]. Sober Girl has milestone badges from day 1 to one year, a tree that grows through ten stages, and shareable milestone cards on Plus. If you want a chip to print or post today, our free [sobriety chip maker](/sobergirl/sobriety-chips) makes one for any day count without an app.',
          },
          { t: 'h3', x: 'If you rely on an accountability partner' },
          {
            t: 'p',
            x: 'Few apps match Nomo here: shared clocks, check-ins and a tempted button that notifies your partner [[asNomo]]. I Am Sober’s groups on Plus are the nearest alternative [[asIAmSoberOct]]. Sober Girl has no partner features, so stay with Nomo if that is what keeps you going.',
          },
          { t: 'h3', x: 'If you want more polish or display options' },
          {
            t: 'p',
            x: 'Sober Time offers more than 10 display modes, 15 or more themes and custom goals [[asSoberTime]], at the cost of ads on Android [[playSoberTime]] or a Premium subscription.',
          },
          { t: 'h3', x: 'If you only care about alcohol' },
          {
            t: 'p',
            x: 'Nomo’s list of habits runs from alcohol to video games [[asNomo]]. If alcohol is the only one you are counting, an alcohol-only app keeps the screen focused. Try Dry tracks units and dry days for cutting down [[asTryDry]], and Sober Girl tracks sober days, money saved and a daily check-in, with a Craving SOS button when an urge hits.',
          },
        ],
      },
      {
        id: 'stay',
        h2: 'When to stay with Nomo',
        blocks: [
          {
            t: 'ul',
            items: [
              'You count more than one habit and want a clock for each [[asNomo]].',
              'An accountability partner sees your clock and checks in with you.',
              'You like supporting a one-person app made by someone in recovery [[asNomo]].',
              'You are on iPhone, where the listing shows no in-app purchases [[asNomo]].',
            ],
          },
        ],
      },
      {
        id: 'switch',
        h2: 'How to move your count',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Open each Nomo clock and write down its start date.** That date is your count.',
              '**Note your spend per day or week** so money saved carries over.',
              '**Tell your accountability partner** if you are leaving shared clocks, so a quiet clock does not worry them.',
              '**Set the same date in the new app.** In Sober Girl, that is Settings, then "Sober since".',
            ],
          },
          {
            t: 'p',
            x: 'If you are worried about your drinking, an app is a tool, not care. The SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Is the Nomo sobriety app free?', a: 'Yes. The App Store lists Nomo as free with no in-app purchases. The Google Play version shows ads.' },
      { q: 'Who makes Nomo?', a: 'Parker Stech. The listing says he is not a company but a person in recovery who built Nomo to stay on track. The seller name on the App Store is Anthony Stech.' },
      { q: 'What does Nomo stand for?', a: '"No More", according to the app’s own listing.' },
      { q: 'Is Nomo on Android?', a: 'Yes, as "nomo - Sobriety Clocks" on Google Play, rated 4.9 from 2.07K reviews with 100K+ downloads when we checked.' },
      { q: 'What is a good Nomo alternative for alcohol only?', a: 'Try Dry suits cutting down or a dry month. Sober Girl is a private, alcohol-only sober counter for women with a free core.' },
    ],
    related: ['sober-time-alternative', 'sobriety-chips', 'sobriety-counter', 'i-am-sober-alternative', 'nomo-app-review'],
    shots: SHOTS,
  },

  /* ------------------------------------------------------------------ Reframe vs Sunnyside */
  {
    slug: 'reframe-vs-sunnyside',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Reframe vs Sunnyside: Price, Approach, Who Each Fits',
    metaDescription:
      'Reframe (160-day course, from $13.99 a month) vs Sunnyside ($99.99 moderation membership with text coaching): privacy, devices and who each one fits.',
    h1: 'Reframe vs Sunnyside: which drink-less app fits you?',
    dek: 'Both help you drink less, but in different ways. Reframe is a long daily course; Sunnyside is a weekly drink plan with text coaching. Here are the facts from each listing.',
    quickAnswer:
      'Reframe is built around a 160-day education program with progress tracking, a private community and optional 1:1 coaching, and costs $13.99 a month or $79.99 a year after a 7-day trial [[asReframeOct]]. Sunnyside is built around moderation, with a weekly drink plan, tracking by app or text message and anonymous texting with human coaches, and lists a $99.99 membership and a $299.00 premium one [[asSunnyside]]. Reframe runs on iPhone and Android [[asReframeOct]] [[playReframe]]; Sunnyside’s App Store listing says it is only for iPhone [[asSunnyside]].',
    keywords: ['reframe vs sunnyside', 'sunnyside vs reframe', 'reframe or sunnyside', 'sunnyside or reframe app', 'reframe sunnyside comparison', 'best drink less app'],
    heroAlt: 'Two app cards side by side, one with a long course path and one with a weekly plan and a text bubble',
    sections: [
      disclosure('Reframe and Sunnyside'),
      {
        id: 'difference',
        h2: 'The main difference',
        blocks: [
          {
            t: 'p',
            x: 'Reframe is a course. Its listing describes a core 160-day program it calls evidence-based, plus meditations, games, progress tracking and a private community, with Thrive Coaching as a premium add-on that includes a certified recovery coach and live calls [[asReframeOct]]. You can use it to cut back or to quit.',
          },
          {
            t: 'p',
            x: 'Sunnyside is a plan. It says it focuses on mindful drinking and moderation, not sobriety, and that it never pressures you to quit [[asSunnyside]]. Each week it suggests a drink plan, you log drinks in the app or by text, and you can text human coaches anonymously [[asSunnyside]].',
          },
        ],
      },
      {
        id: 'table',
        h2: 'Side by side',
        blocks: [
          {
            t: 'table',
            caption: `From the US App Store listings. Reframe read ${READ_ON}; Sunnyside read 20 October 2026 and re-checked ${READ_ON}.`,
            head: ['', 'Reframe', 'Sunnyside'],
            rows: [
              ['Built around', '160-day daily program, community, tools [[asReframeOct]]', 'Weekly drink plan, tracking, text coaching [[asSunnyside]]'],
              ['Goal', 'Cut back or quit [[asReframeOct]]', 'Moderation, not sobriety [[asSunnyside]]'],
              ['Trial', '7 days free [[asReframeOct]]', 'Check the listing'],
              ['Main price', 'Reframe Access $13.99 a month or $79.99 a year [[asReframeOct]]', 'Sunnyside Membership $99.99 [[asSunnyside]]'],
              ['Top tier', 'Plans up to $119.99 a year, coaching add-on [[asReframeOct]]', 'Premium Membership $299.00 [[asSunnyside]]'],
              ['Devices', 'iPhone and Apple Watch [[asReframeOct]]. Android [[playReframe]]', 'Only for iPhone on the App Store [[asSunnyside]]'],
              ['App Store rating', '4.7 from 45K [[asReframeOct]]', '4.8 from 2.3K [[asSunnyside]]'],
              ['Privacy label', 'Identifiers used to track you [[asReframeOct]]', 'Contact info, identifiers, usage and sensitive info linked to you [[asSunnyside]]'],
            ],
          },
          figure('reframe-vs-sunnyside-card', 'Comparison card of Reframe and Sunnyside by approach, goal, main price and devices', 'Reframe vs Sunnyside', 'Summary of the two listings. Full details and sources in the table above.'),
        ],
      },
      {
        id: 'cost',
        h2: 'What each costs over a year',
        blocks: [
          {
            t: 'p',
            x: 'On yearly billing, Reframe Access is $79.99 [[asReframeOct]]. Sunnyside’s listing names a $99.99 membership and does not say the billing period on the purchase line [[asSunnyside]], so open the paywall and check the period before you agree. Paying Reframe month by month adds up to $167.88 a year. Either way, write down the day a free trial ends, and cancel in your Apple account settings, not only by deleting the app [[appleCancel]].',
          },
        ],
      },
      {
        id: 'who',
        h2: 'Who each one fits',
        blocks: [
          { t: 'h3', x: 'Reframe fits you if' },
          {
            t: 'ul',
            items: [
              'You like a daily lesson and a long, structured course.',
              'You have not decided between cutting back and quitting.',
              'You are on Android, or you want an Apple Watch app [[asReframeOct]] [[playReframe]].',
            ],
          },
          { t: 'h3', x: 'Sunnyside fits you if' },
          {
            t: 'ul',
            items: [
              'You want to keep drinking, but less, and you want a weekly number to aim for.',
              'Texting a real person sounds more useful than reading a lesson [[asSunnyside]].',
              'You use an iPhone [[asSunnyside]].',
            ],
          },
          { t: 'h3', x: 'Neither fits if you have already decided to stop' },
          {
            t: 'p',
            x: 'Both apps are built mainly for changing how you drink. If you have chosen not to drink at all, a sober counter is a better fit and usually costs less. Sober Girl, which we make, has a free day counter, money saved, a daily check-in and a Craving SOS button, with no account. See also [Reframe app reviews](/sobergirl/reframe-app-reviews) and our [Sunnyside review](/sobergirl/sunnyside-app-review). If you drink heavily every day, talk to a doctor before you stop, or call the SAMHSA National Helpline on 1-800-662-4357 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Is Reframe or Sunnyside cheaper?', a: 'On yearly billing, Reframe Access is listed at $79.99 and Sunnyside Membership at $99.99. Sunnyside does not state the billing period on its purchase line, so check the paywall.' },
      { q: 'Is Sunnyside for quitting or cutting back?', a: 'Cutting back. Its listing says it focuses on mindful drinking and moderation, not sobriety.' },
      { q: 'Is Sunnyside on Android?', a: 'Its App Store listing says it is only for iPhone. Reframe is on both iPhone and Android.' },
      { q: 'Does Reframe have coaching?', a: 'Yes, as a premium add-on called Thrive Coaching, with a certified recovery coach and live calls, according to its listing.' },
      { q: 'Which app has more ratings?', a: 'Reframe has about 45K App Store ratings at 4.7. Sunnyside has about 2.3K at 4.8.' },
    ],
    related: ['reframe-app-cost', 'sunnyside-app-review', 'reframe-vs-try-dry', 'mindful-drinking'],
    shots: SHOTS,
  },
];
