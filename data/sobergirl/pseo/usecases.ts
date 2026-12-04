import type { Article } from '../articles';
import { CHECKED_ON, SAFETY_WITHDRAWAL, figure, webpFigure } from './shared';

// "I want a tracker that does X" pages. Only claims the app source or store listings support.

const page = (a: Omit<Article, 'sources' | 'kicker'> & { kicker?: string }): Article => ({ kicker: 'Guide', sources: [], ...a });

export const USECASE_ARTICLES: Article[] = [

  /* ------------------------------------------------------------------ Free */
  page({
    slug: 'free-sobriety-tracker-app',
    kicker: 'Comparison',
    metaTitle: 'Free Sobriety Tracker Apps: What Is Actually Free (2026)',
    metaDescription:
      'Which sobriety tracker apps are free, and what each puts behind a paywall. Taken from store listings, with how to avoid being charged after a free trial.',
    h1: 'Free sobriety tracker apps: what is actually free',
    dek: '“Free” on an app store usually means free to download. Here is what each sober tracker lets you do without paying, from its own listing.',
    quickAnswer:
      'Two sober apps list no in-app purchases: Try Dry, with no ads, run by the charity Alcohol Change UK [[asTryDry]] [[playDataOct26]], and Nomo, which shows ads on Android [[asNomo]] [[playDataOct26]]. I Am Sober’s day tracker is free, with Sober Plus for groups, a Face ID lock and cloud backup [[asIAmSober]]. Sunflower needs a subscription for unlimited AI sponsor messages [[asSunflower]], and Reframe is a subscription after a 7-day trial [[asReframe]]. Reviewers back this up: on 26 October 2026, 12.4% of Reframe’s written reviews mention a paywall or unexpected charge, against 5.8% for I Am Sober and 0% for Try Dry [[asPaidMentionsOct26]]. Sober Girl’s counter, check-in, Craving SOS, milestones and tree are free; Plus adds the journal and insights.',
    keywords: ['free sobriety tracker app', 'free sober tracker app', 'free sobriety app', 'free sober counter app', 'sobriety app no subscription'],
    heroAlt: 'A free tag tied to a day counter, with a small padlock on a separate premium card',
    sections: [
      {
        id: 'compared',
        h2: 'What each app gives you for free',
        blocks: [
          {
            t: 'table',
            caption: `From US store listings, read ${CHECKED_ON}. Sober Girl from our own app.`,
            head: ['App', 'Free', 'Paid'],
            rows: [
              ['Try Dry', 'Everything: tracking units, calories and money, goals, badges, insights, reminders [[asTryDry]]', 'Nothing listed [[asTryDry]]'],
              ['I Am Sober', 'Day tracker, pledge, money and time saved, milestones, journaling [[asIAmSober]]', 'Sober Plus: groups, Face ID lock, cloud backup, more habits; from $9.99 a month [[asIAmSober]]'],
              ['Sunflower', 'Day counter, sunflowers, milestones, exercises, per the listing. 30 of 43 low-rated reviews say a trial or subscription screen blocked them [[asSunflower]] [[asSunflowerLowReviewsOct26]]', 'Subscriptions including $8.95 monthly; needed for unlimited AI sponsor messages [[asSunflower]]'],
              ['Reframe', 'A 7-day free trial [[asReframe]]', 'Reframe Access $13.99 a month or $79.99 a year, other plans up to $119.99 [[asReframe]]'],
              ['Nomo', 'Everything: sobriety clocks and chips, partners; no in-app purchases listed [[asNomo]]', 'Nothing listed. Contains ads on Google Play [[playDataOct26]]'],
              ['Sober Time', 'The sobriety counter, with the core features [[asSoberTime]]', 'Premium: $4.99 monthly or $29.99 annual [[asSoberTime]]. Contains ads on Google Play [[playSoberTime]]'],
              ['Sober Girl', 'Day counter, money saved, daily check-in, Craving SOS, milestone badges, the tree, reminders, data export', 'Plus: private journal, mood insights, shareable milestone cards. Price shown in the app'],
            ],
          },
          figure(
            'free-sobriety-tracker-app-card',
            'Diagram showing how much of each sober app is free, from fully free Try Dry to trial-only Reframe',
            'How much of each sober app is free',
            `What each app lets you do without paying, from the listings, ${CHECKED_ON}.`,
          ),
        ],
      },
      {
        id: 'complaints',
        h2: 'How often reviewers say it is not really free',
        blocks: [
          {
            t: 'p',
            x: 'Store listings say what an app charges. Written reviews show whether people feel misled. We searched the latest written US App Store reviews of six sober apps on 26 October 2026 for payment-complaint words [[asPaidMentionsOct26]].',
          },
          webpFigure('sober-apps-paywall-complaints-in-reviews-2026', 'Bar chart of the share of written App Store reviews that mention a paywall or unexpected charge: Try Dry 0.0%, Nomo 0.4%, Sober Time 1.6%, I Am Sober 5.8%, Sunflower 6.0% and Reframe 12.4%', 'Reviews that say it is not really free', 'Share of written US App Store reviews that mention a paywall or an unexpected charge, read 26 October 2026 [[asPaidMentionsOct26]].'),
          {
            t: 'table',
            caption: 'Reviews containing any of: paywall, not free, isn’t free, no free, used to be free, have to pay, need to pay, must pay, gotta pay, charged [[asPaidMentionsOct26]]. A match is not proof of what happened.',
            head: ['App', 'Written reviews read', 'Mention a payment complaint', 'Share'],
            rows: [
              ['Try Dry', '151', '0', '0.0%'],
              ['Nomo', '500', '2', '0.4%'],
              ['Sober Time', '500', '8', '1.6%'],
              ['I Am Sober', '500', '29', '5.8%'],
              ['Sunflower', '268', '16', '6.0%'],
              ['Reframe', '500', '62', '12.4%'],
            ],
          },
          {
            t: 'p',
            x: 'The order matches the listings. The two apps with no paid tier, Try Dry and Nomo, almost never draw the complaint. Sober Time has a modest premium tier and few complaints. I Am Sober and Sunflower, both free to start with features behind a subscription, sit near 6%. Reframe, which asks for a subscription after a 7-day trial, is at 12.4%, about twice as high as the next app [[asPaidMentionsOct26]]. These are reviewers’ own claims and we have not verified them. The point is not that any app acts unfairly. It is that, for a person who wants something free, the apps differ a lot in how often that expectation is met.',
          },
        ],
      },
      {
        id: 'enough',
        h2: 'Is the free version enough?',
        blocks: [
          {
            t: 'p',
            x: 'For most people starting out, yes. What makes a tracker useful is a clear count, money saved and something to do when a craving hits. All of the trackers above give you a counter for free, and Try Dry gives you everything [[asTryDry]]. Paid tiers add things that are nice but not essential: community features, backups, journals, AI chat or lessons.',
          },
          {
            t: 'p',
            x: 'One useful test: use the free version for a week before you look at an upgrade. If you have not missed the paid feature by then, you probably do not need it.',
          },
        ],
      },
      {
        id: 'trial',
        h2: 'How not to be charged after a free trial',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Read the plan before you tap Start.** Look for the price after the trial, and whether it is monthly or yearly.',
              '**Put a reminder in your calendar** a day before the trial ends.',
              '**Cancel in the store, not in the app.** On Android, open your subscriptions in Google Play and tap Cancel subscription [[playCancel]]. On iPhone, cancel in Settings under your Apple Account [[appleCancel]].',
              '**Do not rely on deleting the app.** Google Play says uninstalling does not cancel a subscription [[playCancel]].',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'Which sober app is the most free?', a: 'Try Dry and Nomo list no in-app purchases. Try Dry has no ads. Nomo shows ads on Google Play. Reviewers also rarely say either is not free: 0 of 151 and 2 of 500 written reviews mention a paywall or unexpected charge, as of 26 October 2026.' },
      { q: 'Is there a sober app with no ads and no subscription?', a: 'Try Dry, which lists no in-app purchases and shows no ads on Google Play. It is run by the charity Alcohol Change UK. Sober Girl also has no ads, but its Plus tier is paid.' },
      { q: 'Which free sober apps show ads?', a: 'On Google Play, Nomo and Sober Time show “Contains ads”. I Am Sober, Sunflower, Reframe and Try Dry do not, as of 26 October 2026.' },
      { q: 'Which sober app do reviewers say is not really free?', a: 'Reframe most often. In its 500 latest written App Store reviews, 62 (12.4%) mention a paywall or unexpected charge, against 29 of 500 (5.8%) for I Am Sober and 16 of 268 (6.0%) for Sunflower. These are reviewers’ claims, counted by keyword.' },
      { q: 'What is the best free sobriety app?', a: 'Try Dry has no in-app purchases and no ads. For a free day counter with optional extras, I Am Sober and Sober Girl both offer their core tracker free.' },
      { q: 'Is I Am Sober free?', a: 'The tracker is free. Sober Plus, which adds groups, a Face ID lock and cloud backup, is listed from $9.99 a month on the US App Store.' },
      { q: 'Is Sober Girl free?', a: 'Yes. The day counter, money saved, check-in, Craving SOS, milestones and tree are free. Plus adds the journal, insights and milestone cards.' },
      { q: 'Does deleting an app cancel the subscription?', a: 'No. Google Play says uninstalling does not cancel a subscription. Cancel in the store.' },
    ],
    related: [ 'reframe-app-cost', 'best-sober-tracker-apps', 'best-app-to-quit-drinking'],
    shots: [
      { file: 'home', alt: 'Sober Girl free home screen with sober days, money saved and a daily check-in', title: 'Free in Sober Girl', caption: 'The counter, money saved and check-in are free. Example data.' },
      { file: 'benefits', alt: 'Sober Girl screen listing free features and what Plus adds', title: 'Free and Plus', caption: 'What is free and what Plus adds. Example data.' },
    ],
  }),

  /* ------------------------------------------------------------------ Private */
  page({
    slug: 'private-sobriety-tracker',
    kicker: 'Guide',
    metaTitle: 'Private Sobriety Tracker: Apps and Their Privacy Labels',
    metaDescription:
      'What “private” means for a sobriety app, how to read App Store privacy labels and Google Play Data safety, and what five sober apps declare. Sourced.',
    h1: 'Private sobriety tracker apps: what the privacy labels say',
    dek: 'Sobriety is personal. Here is how to read an app’s privacy labels, and what five sober trackers declare about your data, in their own words.',
    quickAnswer:
      'A private sobriety tracker is one that collects as little as possible and keeps your streak and notes on your phone. Store labels are the quickest check. Sunflower’s Google Play label says it collects no data and shares none [[playSunflower]]. I Am Sober’s App Store label lists contact info, user content, identifiers, usage data and diagnostics linked to you [[asIAmSober]]. Reframe’s lists identifiers used to track you [[asReframe]]. Sober Girl keeps your streak, reason and journal on your phone with no account; its Google Play label lists financial info and device IDs collected, and nothing shared [[playSoberGirl]].',
    keywords: ['private sobriety tracker', 'private sobriety app', 'sobriety app privacy', 'anonymous sober tracker', 'sobriety app without account', 'sober app no sign up'],
    heroAlt: 'A phone with a small padlock and a sprout growing inside it',
    sections: [
      {
        id: 'labels',
        h2: 'What five sober apps declare',
        blocks: [
          {
            t: 'table',
            caption: `Developers’ own declarations on the US App Store and Google Play, read ${CHECKED_ON}. Not verified by Apple or Google.`,
            head: ['App', 'App Store privacy label', 'Google Play Data safety'],
            rows: [
              ['I Am Sober', 'Data linked to you: contact info, user content, identifiers, usage data, diagnostics [[asIAmSober]]', 'May share some data types with third parties; collects personal info, photos and videos and others; deletion can be requested [[playIAmSober]]'],
              ['Reframe', 'Data used to track you: identifiers [[asReframe]]', 'No data shared; collects personal info, photos and videos and others; deletion can be requested [[playReframe]]'],
              ['Sunflower', 'Data used to track you: usage data [[asSunflower]]', 'No data shared and no data collected [[playSunflower]]'],
              ['Try Dry', 'Data linked to you: contact info (physical address) [[asTryDry]]', 'No data shared; collects personal info, financial info and others; deletion can be requested [[playTryDry]]'],
              ['Sober Girl', 'Not on the App Store yet', 'No data shared; collects financial info and device or other IDs; data cannot be deleted on request [[playSoberGirl]]'],
            ],
          },
          figure(
            'private-sobriety-tracker-card',
            'Grid of five sober apps showing whether each Google Play label declares data shared and data collected',
            'Sober app privacy declarations',
            `Google Play Data safety declarations, ${CHECKED_ON}.`,
          ),
        ],
      },
      {
        id: 'read',
        h2: 'How to read the labels',
        blocks: [
          {
            t: 'ul',
            items: [
              '**"Used to track you"** (App Store) means data is linked with other companies’ data for advertising or shared with data brokers. It is the strongest flag.',
              '**"Linked to you"** means the data is tied to your identity, such as an account or email.',
              '**"Shared"** (Google Play) means passed to a third party. **"Collected"** means sent off your device to the developer.',
              '**Labels are declarations.** Apple and Google say the developer provides them. They are a starting point, not an audit.',
            ],
          },
        ],
      },
      {
        id: 'sobergirl',
        h2: 'What Sober Girl keeps, and where',
        blocks: [
          {
            t: 'p',
            x: 'Sober Girl has no account and no sign-up. Your start date, weekly spend, reason, check-ins and journal are stored on your phone. Subscriptions for Plus go through Google Play and RevenueCat, which is why our Data safety label lists financial info and device or other IDs [[playSoberGirl]], as our [privacy policy](/sobergirl/privacy-policy) explains.',
          },
          {
            t: 'p',
            x: 'The label also says that data cannot be deleted on request [[playSoberGirl]]. Your own records are on your phone, so deleting the app removes them; there is no copy on our side to delete. The trade-off is that there is no cloud backup either. Settings has a free "Export my data" option that saves your journey and journal as a file you can keep wherever you like.',
          },
        ],
      },
      {
        id: 'habits',
        h2: 'Privacy habits that matter more than the app',
        blocks: [
          {
            t: 'ul',
            items: [
              'Use a screen lock. An app on an unlocked phone is not private, whatever its label says.',
              'Turn off notification previews on the lock screen if you share a space.',
              'Think before you post a milestone card publicly. You can always save it just for yourself.',
              'If you use a family-shared Google or Apple account, check what purchases show up for others.',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'What is the most private sobriety app?', a: 'By the labels: Sunflower’s Google Play label says no data collected or shared. Sober Girl stores your streak and journal on your phone with no account. Read each app’s current label, since they can change.' },
      { q: 'Do I need an account to use Sober Girl?', a: 'No. There is no sign-up. Your data stays on your phone.' },
      { q: 'Can a sobriety app share my data with advertisers?', a: 'Some declare data "used to track you" on the App Store, which covers advertising use. Check the label before you install.' },
      { q: 'How do I back up a private sober app?', a: 'In Sober Girl, use "Export my data" in Settings to save a file. Without an account, there is no automatic cloud backup.' },
    ],
    related: ['best-sober-tracker-apps', 'free-sobriety-tracker-app', 'best-app-to-quit-drinking'],
    shots: [
      { file: 'private', alt: 'Sober Girl privacy screen saying your journal and streak stay on your phone and are never shared', title: 'Private by design', caption: 'Your streak and journal stay on your phone. Example data.' },
      { file: 'journal', alt: 'Sober Girl private journal with short entries and mood faces', title: 'Private journal (Plus)', caption: 'Journal entries stay on the device. Example data.' },
    ],
  }),

  /* ------------------------------------------------------------------ Money calculator */
  page({
    slug: 'money-saved-not-drinking-calculator',
    kicker: 'Tool',
    metaTitle: 'Money Saved Not Drinking Calculator: Free, No Sign-Up',
    metaDescription:
      'Free calculator: how much money you save by not drinking, by week, month and year. Enter your weekly spend. Runs in your browser and stores nothing.',
    h1: 'Money saved not drinking calculator',
    dek: 'Enter what you used to spend on alcohol in a typical week to see what you save after a week, a month, three months, six months and a year.',
    quickAnswer:
      'Money saved by not drinking is your old weekly spend divided by 7, times the days you have not drunk. At $50 a week that is about $214 after 30 days, $643 after 90 days and $2,607 after a year. Saving money is the most common benefit people report: in a 2019 evaluation of Dry January, 86% of participants said they saved money [[acuk]]. The calculator below does the sum for you and stores nothing.',
    keywords: ['money saved not drinking calculator', 'how much money will i save if i stop drinking', 'alcohol money saved calculator', 'quit drinking savings calculator', 'sober savings calculator', 'money saved quitting alcohol'],
    heroAlt: 'A jar filling with coins as a day counter rises beside it',
    metaNote: 'Arithmetic tool',
    sections: [
      {
        id: 'calculator',
        h2: 'Work out your savings',
        blocks: [
          { t: 'p', x: 'Use an honest weekly average, including drinks out, takeaway with wine, and rounds you bought. Use your own currency.' },
          { t: 'calc' },
        ],
      },
      {
        id: 'table',
        h2: 'Savings at common weekly spends',
        blocks: [
          {
            t: 'table',
            caption: 'Weekly spend ÷ 7 × days, rounded to the nearest dollar. Works the same in any currency.',
            head: ['Weekly spend', '30 days', '90 days', '6 months (182 days)', '1 year'],
            rows: [
              ['$20', '$86', '$257', '$520', '$1,043'],
              ['$40', '$171', '$514', '$1,040', '$2,086'],
              ['$60', '$257', '$771', '$1,560', '$3,129'],
              ['$80', '$343', '$1,029', '$2,080', '$4,171'],
              ['$100', '$429', '$1,286', '$2,600', '$5,214'],
              ['$150', '$643', '$1,929', '$3,900', '$7,821'],
            ],
          },
          figure(
            'money-saved-not-drinking-calculator-card',
            'Line chart of money saved over a year without alcohol at $20, $60 and $100 a week',
            'Money saved over a year without alcohol',
            'Savings grow in a straight line: the same amount every week.',
            1200,
            600,
          ),
        ],
      },
      {
        id: 'estimate',
        h2: 'How to estimate your old weekly spend',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Look at two ordinary weeks of bank statements.** Shops, bars, delivery apps. Ordinary weeks, not birthdays.',
              '**Add the drinks you bought for others,** if buying rounds was part of it.',
              '**Add the knock-on spending if you like:** taxis home, late-night food, the next-day coffee and breakfast. Leave it out if you want a cautious figure.',
              '**Pick the lower number if unsure.** It is more satisfying to beat an estimate than to fall short of one.',
            ],
          },
          {
            t: 'p',
            x: 'Money is only one of the numbers. Our [sobriety calculator](/sobergirl/sobriety-calculator) shows days, weeks and your next milestone from your start date.',
          },
        ],
      },
      {
        id: 'app',
        h2: 'How Sober Girl counts it',
        blocks: [
          {
            t: 'p',
            x: 'In Sober Girl you enter your weekly drink spend once, in one of 17 currencies, and the home screen keeps a running total that grows continuously, not just once a day. You can change the amount any time in Settings under "Weekly drink spend", and the total recalculates from your start date.',
          },
        ],
      },
      {
        id: 'spend',
        h2: 'What to do with the money',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Move it.** Transfer the weekly amount to a separate savings pot each week, so the number on screen becomes real.',
              '**Name a goal.** A trip, a course, a piece of furniture. Goals with a name are easier to protect.',
              '**Spend some at milestones.** A small treat at a week, something bigger at 30 and 90 days.',
              '**Give some away,** if that matters to you. Several month-off challenges raise money for cancer charities; see Dry July and [Dry February](/sobergirl/dry-february).',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'How much money will I save if I stop drinking?', a: 'Your weekly spend divided by 7, times the days you do not drink. At $50 a week, about $214 a month and $2,607 a year.' },
      { q: 'Does the calculator store what I enter?', a: 'No. It runs in your browser and nothing is saved or sent.' },
      { q: 'How much does the average person spend on alcohol?', a: 'We have not found a recent source we trust for a single average, and it varies widely. Use your own bank statements for the most useful number.' },
      { q: 'Can Sober Girl track money saved in my currency?', a: 'Yes. It supports 17 currencies, including US, Canadian and Australian dollars, pounds, euros and rupees.' },
      { q: 'Do people really save money when they stop drinking?', a: 'It is the most commonly reported benefit. In a 2019 Dry January evaluation, 86% of participants said they saved money.' },
    ],
    related: ['sobriety-calculator', '30-days-sober', 'alcohol-free-days'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen showing money saved alongside days sober', title: 'Money saved in Sober Girl', caption: 'Money saved grows on the home screen as the hours pass. Example data.' },
    ],
  }),
];
