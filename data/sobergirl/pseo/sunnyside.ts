import type { Article } from '../articles';
import { figure } from './shared';

// Sunnyside review (plan: competitor analysis section 5, item 7). Facts were read from the App Store listing,
// the company's homepage and one dated third-party review on 20 October 2026. No paid keyword data was used.

export const SUNNYSIDE_ARTICLES: Article[] = [
  {
    slug: 'sunnyside-app-review',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Sunnyside App Review: Price, Pros, Cons, Who It Fits',
    metaDescription:
      'Sunnyside review from its App Store listing, site and a dated third-party review: cost, claims, drawbacks, and whether a sobriety tracker suits you better.',
    h1: 'Sunnyside app review: price, pros, cons and who it fits',
    dek: 'Sunnyside is a paid coaching app built mainly for drinking less. Here is what it costs, what it claims, where the evidence stops, and who should pick something else.',
    quickAnswer:
      'Sunnyside is an app for changing drinking habits, with drink tracking, a personalized plan, reminders and coaching, and its site says you can pick moderation or sobriety [[sunnysideSite]]. It is free to download, with in-app purchases listed at $99.99 for a membership and $299.00 for a premium one, and a 15-day free trial [[asSunnyside]] [[healthlineSunnyside]]. The App Store rates it 4.8 from 2.3K ratings [[asSunnyside]], but its results figures are the company’s own and its listed study is not named [[sunnysideSite]]. It fits people who want coaching to cut back. If you are choosing sobriety and want a private counter, a cheaper tracker may fit better.',
    keywords: ['sunnyside app review', 'sunnyside review', 'sunnyside app', 'sunnyside drink less alcohol', 'sunnyside app cost', 'is sunnyside app worth it', 'sunnyside alcohol app', 'sunnyside vs sober tracker'],
    heroAlt: 'Two app cards side by side, one labeled Sunnyside with a coach icon and one labeled Sober Girl with a day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a competing app, so weigh our view accordingly. Everything about Sunnyside below comes from its own App Store listing, its own homepage and one third-party review, all read on 20 October 2026 and dated where they carry a date. We did not trial Sunnyside ourselves. Prices change, so check the listing before you buy.',
          },
        ],
      },
      {
        id: 'what',
        h2: 'What Sunnyside is',
        blocks: [
          {
            t: 'p',
            x: 'Sunnyside, made by Cutback Coach, Inc., describes itself as an online program for changing drinking habits. The habits app offers a personalized plan, daily routines, reminders, drink tracking, progress analytics, community support and coaching from real people, and the company says you can choose moderation or sobriety [[sunnysideSite]]. The App Store listing is subtitled "Cut Back or Quit Drinking", is rated 18+ and sits in Health & Fitness [[asSunnyside]].',
          },
          {
            t: 'p',
            x: 'The company also sells Sunnyside Med, a separate service in which a clinician can prescribe compounded naltrexone for people who qualify, starting at $99 a month on its homepage [[sunnysideSite]]. That is a medical service and not the app, and we are not comparing it here.',
          },
        ],
      },
      {
        id: 'cost',
        h2: 'What Sunnyside costs',
        blocks: [
          {
            t: 'table',
            caption: 'From the US App Store listing [[asSunnyside]], the company’s homepage [[sunnysideSite]] and a 2024 Healthline review [[healthlineSunnyside]]. Read 20 October 2026. Prices differ by source, so treat the listing as the one to check.',
            head: ['Source', 'What it lists'],
            rows: [
              ['App Store in-app purchases', 'Sunnyside Membership $99.99; Sunnyside Premium Membership $299.00 [[asSunnyside]]'],
              ['Sunnyside homepage', 'Habits app "starts at $8.25/mo", with a free trial [[sunnysideSite]]'],
              ['Healthline review (April 2024)', '$99.99 a year; $12 monthly; $29 for 3 months; a 15-day free trial [[healthlineSunnyside]]'],
            ],
          },
          {
            t: 'p',
            x: 'The three sources agree on the shape: a trial of about two weeks, then a subscription that is cheapest on an annual plan. $8.25 a month is consistent with an annual price near $99. The $299.00 premium tier on the listing is not described in the sources we read, so we cannot say what it adds.',
          },
        ],
      },
      {
        id: 'claims',
        h2: 'What it claims, and where the evidence stops',
        blocks: [
          {
            t: 'p',
            x: 'Sunnyside’s homepage states that 96.7% of members report drinking less, a 33% reduction in weekly consumption on average for app members, and that its program was validated in a 2024 third-party peer-reviewed study [[sunnysideSite]]. The page does not explain the asterisks on its percentages or name the study. The App Store listing gives a different first-30-days figure, a 29% reduction in weekly drinking [[asSunnyside]]. Both are the company’s own self-reported averages.',
          },
          {
            t: 'p',
            x: 'The Healthline review is more cautious. It cites no clinical studies showing the app reduces drinking, and bases its view on user ratings and its two testers’ experience, which was mixed [[healthlineSunnyside]]. It does not recommend the app for people with alcohol use disorder or those who need professional support [[healthlineSunnyside]]. We could not find the study the company mentions, so we do not repeat its results as fact.',
          },
        ],
      },
      {
        id: 'pros-cons',
        h2: 'Pros and cons, from the sources',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Pro: a high App Store rating.** 4.8 from 2.3K ratings [[asSunnyside]].',
              '**Pro: planning and tracking tools, reminders and an active community**, according to the Healthline review [[healthlineSunnyside]].',
              '**Pro: it supports cutting back as well as quitting**, which most day counters do not [[sunnysideSite]].',
              '**Con: cost.** Healthline lists "Expensive" as a con, and full access after the trial is the full price [[healthlineSunnyside]].',
              '**Con: you must share your phone number and App Store profile**, per the same review [[healthlineSunnyside]].',
              '**Con: messaging may not feel helpful to everyone**, and one tester found it robotic [[healthlineSunnyside]].',
              '**Con: the results figures cannot be checked**, because the study is unnamed [[sunnysideSite]].',
            ],
          },
        ],
      },
      {
        id: 'vs',
        h2: 'Sunnyside versus a sobriety tracker',
        blocks: [
          {
            t: 'table',
            caption: 'Sunnyside from the sources above. Sober Girl is our own app, described from its own screens.',
            head: ['', 'Sunnyside', 'Sober Girl'],
            rows: [
              ['Built for', 'Cutting back or quitting, with coaching [[sunnysideSite]]', 'Counting alcohol-free days and staying sober, for women'],
              ['Cost', 'Free to download, then a paid membership [[asSunnyside]]', 'Free to start; Plus is optional (check the store listing for the price)'],
              ['Account', 'Phone number and App Store profile shared, per Healthline [[healthlineSunnyside]]', 'No account or sign-up, and your journal and check-ins stay on your phone'],
              ['Coaching', 'Coaching from real people [[sunnysideSite]]', 'None. Day counter, money saved, daily check-in, Craving SOS with a 10-minute timer'],
              ['Evidence', 'Company figures; study not named [[sunnysideSite]]', 'Not tested in a trial'],
            ],
          },
          figure(
            'sunnyside-app-review-compare',
            'Comparison card of Sunnyside and Sober Girl by purpose, cost, account and coaching',
            'Sunnyside and Sober Girl side by side',
            'Sunnyside from its listing and site, 20 October 2026. Sober Girl is our own app.',
          ),
        ],
      },
      {
        id: 'who',
        h2: 'Who should pick which',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Choose Sunnyside if** you want to drink less rather than stop, you like coaching and a plan, and the subscription is worth it to you.',
              '**Choose a sobriety tracker if** you have decided to stop, want a free daily count, and prefer an app that needs no account.',
              '**Choose a doctor first if** you drink heavily or every day. Stopping suddenly can be dangerous, and neither app is treatment. NIAAA’s treatment navigator can help you find options.',
            ],
          },
          {
            t: 'p',
            x: 'For a wider look, see our [best sober tracker apps](/sobergirl/best-sober-tracker-apps), the [Reframe alternatives](/sobergirl/reframe-alternative) and [free sobriety tracker apps](/sobergirl/free-sobriety-tracker-app). To see your own count, use the [sobriety calculator](/sobergirl/sobriety-calculator).',
          },
          { t: 'cta', title: 'Try a free, private day counter', x: 'Day counter, money saved, daily check-in and a Craving SOS with a 10-minute timer. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is the Sunnyside app free?', a: 'It is free to download and has a free trial of about 15 days, then a paid membership. The US App Store lists in-app purchases of $99.99 and $299.00.' },
      { q: 'How much does Sunnyside cost?', a: 'The App Store lists $99.99 for a membership and $299.00 for a premium membership. Sunnyside’s own site says the habits app starts at $8.25 a month, and a 2024 Healthline review listed $12 monthly and $29 for three months. Check the listing before you buy.' },
      { q: 'Does Sunnyside work?', a: 'The company reports a 33% average drop in weekly drinking and that its program was validated in a 2024 study, but it does not name the study. A 2024 Healthline review cited no clinical studies showing the app reduces drinking.' },
      { q: 'Is Sunnyside for sobriety or moderation?', a: 'Both, according to the company, but its main framing is cutting back. The App Store listing is subtitled "Cut Back or Quit Drinking". If you want a day counter for staying sober, a dedicated tracker may be simpler.' },
      { q: 'What is a free alternative to Sunnyside?', a: 'Sober Girl, Try Dry, I Am Sober and Sunflower are free to download with optional paid features. None offers Sunnyside’s human coaching. Sober Girl is our own app.' },
    ],
    related: ['best-sober-tracker-apps', 'reframe-alternative', 'free-sobriety-tracker-app', 'i-am-sober-alternative', 'sobriety-calculator', 'reframe-vs-sunnyside'],
    shots: [
      { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' },
    ],
  },
];
