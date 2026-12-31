import { PSEO_ARTICLES } from './pseo';
import { SAFETY_WITHDRAWAL, webpFigure } from './pseo/shared';

export type Block =
  | { t: 'p'; x: string }
  | { t: 'h3'; x: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[] }
  | { t: 'callout'; kind: 'safety' | 'note' | 'disclosure'; title: string; x: string }
  | { t: 'chart'; id: 'gallup' | 'bmj' | 'dryjan' }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { t: 'calc' }
  | { t: 'sobcalc' }
  | { t: 'sobcal' }
  | { t: 'fit' }
  /** The free digital chip maker (client component). */
  | { t: 'chipmaker' }
  /** The AUDIT-C self-check quiz (client component). */
  | { t: 'quiz' }
  /** The quit-drinking weight loss calculator (client component). */
  | { t: 'weightcalc' }
  /** The standard drink calculator, US / UK / AU / CA (client component). */
  | { t: 'drinkcalc' }
  /** A live, second-by-second sober counter (client component). */
  | { t: 'counter' }
  | { t: 'cta'; title: string; x: string }
  /** A generated illustration from /public/sobergirl. Captions carry no citations. */
  | { t: 'figure'; src: string; alt: string; title: string; caption: string; w: number; h: number };

export interface Section {
  id: string;
  h2: string;
  blocks: Block[];
}

export interface Shot {
  file: 'home' | 'tree' | 'private' | 'sos' | 'milestones' | 'journal' | 'benefits' | 'share';
  /** Describes what the screenshot shows, for screen readers and image search. */
  alt: string;
  /** Short tooltip title. */
  title: string;
  caption: string;
}

export interface Article {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  dek: string;
  /** A direct, self-contained, cited answer shown at the top. Written so it can be quoted on its own. */
  quickAnswer: string;
  kicker: string;
  keywords: string[];
  heroAlt: string;
  /** Info hero: basename of a 1200x630 webp in /sobergirl/pseo/ that replaces the decorative SVG hero (and the OG card). */
  heroImage?: string;
  /** Title of the info hero, used in ImageObject schema. */
  heroTitle?: string;
  /** Shown in the meta line when an article cites no external sources. */
  metaNote?: string;
  /** Source ids from SOURCES, in the order they are first cited. Numbering follows this order. */
  sources: string[];
  sections: Section[];
  faqs: { q: string; a: string }[];
  related: string[];
  /** App screenshots shown after the section that holds the inline app prompt. They show sample data. */
  shots?: Shot[];
  /** ISO date the page was last changed. Falls back to SG_UPDATED. Feeds the sitemap lastmod and the Article dates. */
  updated?: string;
  /** Page language. Unset means English; 'de' pages live at /de/sobergirl/<slug> (data/sobergirl/de.ts). */
  lang?: 'de';
  /** The English page on the same topic. The two are linked as hreflang alternates. */
  enSlug?: string;
}

// Inline citation syntax: [[sourceId]] renders as a numbered link to the source list.
// **bold** is supported. Never state a number here without a citation or a clear "illustrative" label.


export const ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'best-sober-tracker-apps',
    updated: '2026-10-26',
    metaTitle: 'Best Sobriety Apps 2026: 6 Sober Trackers Compared by Use',
    metaDescription:
      'Best sobriety apps 2026 compared: I Am Sober, Reframe, Try Dry, Sunflower and Sober Girl on cost, ratings and privacy, with a quick pick for each goal.',
    h1: 'Best sober tracker apps in 2026: which one for which person',
    dek: 'Six apps compared on what each is best for, what it costs and where it runs. Facts come from store listings, dated and linked, with a plain summary of what the research says about apps.',
    quickAnswer:
      'No single sober tracker app is best for everyone, but the choice is simple once you know your goal. As of 26 October 2026, I Am Sober is the most used, with 189,706 US App Store ratings at 4.88 and 10M+ Google Play downloads [[asLookupOct26]] [[playDataOct26]]. Try Dry is the only app of the six with no paid tier and no ads, and it suits cutting down [[asTryDry]] [[playDataOct26]]. Reframe is a paid 160-day program at $13.99 a month or $79.99 a year, and 31% of its latest 500 written reviews are one-star, the highest share of the apps we checked [[asReframe]] [[asReviewStarsOct26]]. Sunflower adds an AI sponsor [[asSunflower]]. Sober: Sobriety Tracker handles several substances [[asSober]]. Sober Girl, which we make, is a private tracker for women. Prices come from US store listings read between 6 and 26 October 2026.',
    kicker: 'Comparison',
    keywords: ['best sober tracker app', 'best sobriety app', 'best sober app', 'sobriety tracker apps'],
    heroAlt:
      'Best sober tracker apps in 2026 by goal: I Am Sober for the biggest community (4.88 from 189,706 ratings), Try Dry to cut down, Reframe for a course, Sunflower for an AI companion, Sober Girl for a private tracker for women',
    heroImage: 'best-sober-tracker-apps-2026',
    heroTitle: 'Best sober tracker apps in 2026',
    sources: ['asIAmSober', 'playIAmSober', 'asTryDry', 'asSober', 'asReframe', 'asSunflower', 'playSunflower', 'asLookupOct26', 'asReviewStarsOct26', 'playDataOct26', 'asSoberTime', 'asIAmSoberOct', 'oldham', 'khairuddin', 'nsduh', 'navigator', 'samhsa'],
    sections: [
      {
        id: 'disclosure',
        h2: 'Read this first: we make one of these apps',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'Disclosure',
            x: 'We build Sober Girl, so we are not a neutral party. Every fact about the other five apps comes from that app’s own store listing (US App Store, retrieved 6 October 2026) and links to it. We do not repeat the marketing claims on their websites, and we have not scored the apps. The labels below say what each is best for, not which is better. Prices and ratings change, so check the listing before you pay.',
          },
        ],
      },
      {
        id: 'picks',
        h2: 'Quick picks by goal',
        blocks: [
          {
            t: 'table',
            caption: 'One pick per goal, with the listing fact behind it. “Best for” means best fit for that goal, not a score. Data read 6 to 26 October 2026.',
            head: ['If you want…', 'Pick', 'The fact behind it'],
            rows: [
              ['The biggest community and track record', 'I Am Sober', '189,706 US App Store ratings at 4.88, and 10M+ Google Play downloads [[asLookupOct26]] [[playDataOct26]]'],
              ['A free app with no ads and no purchases', 'Try Dry', 'No paid tier on the App Store, and no ads or in-app purchases on Google Play [[asTryDry]] [[playDataOct26]]'],
              ['To cut down rather than quit', 'Try Dry', 'Tracks units, calories and money as well as dry days [[asTryDry]]'],
              ['A structured course', 'Reframe', 'A 160-day program, $13.99 a month or $79.99 a year after a 7-day trial [[asReframe]]'],
              ['An AI companion at any hour', 'Sunflower', 'An AI sponsor, guided exercises and community, with subscriptions from $8.95 monthly [[asSunflower]]'],
              ['Several substances in one app', 'Sober: Sobriety Tracker', 'Separate counters for multiple substances, with a forum and meeting finder [[asSober]]'],
              ['A quiet, private tracker for women', 'Sober Girl (ours)', 'The journal stays on your device and there is no community feed. It is a newer app with no track record'],
            ],
          },
        ],
      },
      {
        id: 'compared',
        h2: 'The six apps at a glance',
        blocks: [
          {
            t: 'table',
            caption: 'US App Store listings retrieved 6 October 2026. Android availability is from Google Play listings where we could confirm one.',
            head: ['App', 'Best for', 'Cost', 'Devices', 'Rating'],
            rows: [
              [
                'I Am Sober',
                'A long-running streak tracker with a daily pledge, money and time saved, milestones and private groups [[asIAmSober]]',
                'Free. Sober Plus is listed at $9.99 a month, $27.49 for 6 months or $39.99 a year [[asIAmSober]]',
                'iPhone, iPad, Mac, Apple Watch and Apple Vision [[asIAmSober]]. Also on Android [[playIAmSober]]',
                '4.9 from 189K ratings [[asIAmSober]]',
              ],
              [
                'Try Dry',
                'Cutting down or taking a month off: tracks units, calories, money, mood and sleep, with planned versus unplanned drinks [[asTryDry]]',
                'Free, no ads [[asTryDry]]',
                'iPhone, iPad, Mac and Apple Vision [[asTryDry]]',
                '4.8 from 2.9K ratings [[asTryDry]]',
              ],
              [
                'Sober: Sobriety Tracker',
                'Tracking several substances, with urge tools, mood and sleep check-ins, a forum and a meeting finder [[asSober]]',
                'Free. Sober Premium has $39.99 a year listed [[asSober]]',
                'iPhone listing [[asSober]]',
                '4.8 from 7.8K ratings [[asSober]]',
              ],
              [
                'Reframe',
                'A structured 160-day education program with tracking, community and optional coaching [[asReframe]]',
                'Free to download with a 7-day trial. Reframe Access is $13.99 a month or $79.99 a year, with higher coaching tiers [[asReframe]]',
                'iPhone listing [[asReframe]]. Check the store for Android',
                '4.7 from 45K ratings [[asReframe]]',
              ],
              [
                'Sunflower',
                'Guided exercises, a sunflower for each sober day and an AI sponsor available at any hour [[asSunflower]]',
                'Free to download with subscriptions, including $8.95 monthly [[asSunflower]]',
                'iPhone listing [[asSunflower]]. Also on Android [[playSunflower]]',
                '4.8 from 6.2K ratings [[asSunflower]]',
              ],
              [
                'Sober Girl',
                'A calm, private tracker for women: day counter, money saved, daily check-in, Craving SOS and a growing tree',
                'Core tools free. Plus adds the journal, mood insights and shareable milestone cards. Price shown in the app',
                'iPhone (App Store) and Android (Google Play)',
                'Not shown here. We do not rate ourselves',
              ],
            ],
          },
        ],
      },
      {
        id: 'data',
        h2: 'Rating and listing data for six of these apps',
        blocks: [
          {
            t: 'p',
            x: 'Prices and “best for” labels only go so far, so here is the public store data for Try Dry, I Am Sober, Reframe and Sunflower, plus Sober Time and Nomo, read on 26 October 2026 [[asLookupOct26]]. Sober: Sobriety Tracker is not in the table because we did not pull it on that date.',
          },
          {
            t: 'table',
            caption: 'US App Store data for six sober apps, read 26 October 2026 [[asLookupOct26]]. File sizes are Apple’s download size in MB (our conversion).',
            head: ['App', 'Ratings', 'Average', 'Last updated', 'Languages listed', 'Download size', 'Age rating'],
            rows: [
              ['I Am Sober', '189,706', '4.88', '22 Oct 2026', '24', '87 MB', '17+'],
              ['Reframe', '45,307', '4.73', '24 Oct 2026', '3', '376 MB', '17+'],
              ['Sober Time', '43,012', '4.85', '15 Oct 2026', '8', '110 MB', '12+'],
              ['Nomo', '16,803', '4.79', '23 Oct 2026', '9', '11 MB', '17+'],
              ['Sunflower', '6,365', '4.84', '24 Oct 2026', '1', '161 MB', '17+'],
              ['Try Dry', '2,959', '4.82', '7 Oct 2026', '1', '41 MB', '17+'],
            ],
          },
          webpFigure('sober-apps-app-store-rating-counts-2026', 'Bar chart of US App Store rating counts: I Am Sober 189,706, Reframe 45,307, Sober Time 43,012, Nomo 16,803, Sunflower 6,365 and Try Dry 2,959, with averages between 4.73 and 4.88', 'How many people rated each app', 'US App Store rating counts and averages, read 26 October 2026 [[asLookupOct26]].'),
          webpFigure('sober-apps-review-star-split-2026', 'Stacked bars of the star split in the latest written US App Store reviews: Nomo 97% five-star, I Am Sober 74%, Sober Time 76%, Sunflower 80%, Reframe 58% and Try Dry 52%, with one-star shares of 0%, 8%, 9%, 14%, 31% and 11%', 'Star split of the latest written reviews', 'Latest written US App Store reviews by stars, read 26 October 2026. Written reviews only, not all ratings [[asReviewStarsOct26]].'),
          {
            t: 'p',
            x: 'Two things stand out. First, scale: I Am Sober has 189,706 ratings, more than Reframe, Sober Time, Nomo and Sunflower combined (111,487) [[asLookupOct26]]. Second, the written-review split differs a lot even when averages are close. All six average between 4.73 and 4.88 stars, yet 31% of Reframe’s latest written reviews are one-star against 0% to 14% for the others [[asReviewStarsOct26]]. That is a reason to read the recent reviews, not just the average. Written reviews are a self-selected sample, so treat the percentages as a signal, not a verdict.',
          },
        ],
      },
      {
        id: 'play',
        h2: 'On Google Play',
        blocks: [
          {
            t: 'p',
            x: 'Android is where the apps differ most. I Am Sober is in a class of its own at 10M+ downloads, while Reframe and Sunflower sit at 500K+ and Try Dry and Nomo at 100K+ [[playDataOct26]]. Reframe has the lowest Play rating of the six, 4.5 against 4.7 to 4.9 for the rest. Sober Time and Nomo are the two that show ads [[playDataOct26]].',
          },
          {
            t: 'table',
            caption: 'Google Play (US) listings, read 26 October 2026 [[playDataOct26]]. Review counts are rounded by Google.',
            head: ['App', 'Downloads', 'Rating', 'Reviews', 'Contains ads', 'In-app purchases'],
            rows: [
              ['I Am Sober', '10M+', '4.7', 'about 143K', 'No', 'Yes'],
              ['Sober Time', '1M+', '4.8', 'about 66.1K', 'Yes', 'Yes'],
              ['Sunflower', '500K+', '4.7', 'about 6.5K', 'No', 'Yes'],
              ['Reframe', '500K+', '4.5', 'about 6K', 'No', 'Yes'],
              ['Try Dry', '100K+', '4.7', 'about 4.3K', 'No', 'No'],
              ['Nomo', '100K+', '4.9', 'about 2.07K', 'Yes', 'No'],
            ],
          },
          webpFigure('sober-apps-google-play-downloads-2026', 'Bar chart of Google Play download bands on a log scale: I Am Sober 10M+, Sober Time 1M+, Sunflower 500K+, Reframe 500K+, Try Dry 100K+ and Nomo 100K+, with ratings from 4.5 to 4.9', 'Google Play downloads by app', 'Download bands on the US Google Play listings, read 26 October 2026 [[playDataOct26]].'),
        ],
      },
      {
        id: 'price',
        h2: 'What a year costs',
        blocks: [
          {
            t: 'table',
            caption: 'Yearly plans as listed on US App Store pages read in October 2026. Prices change, so check the live listing.',
            head: ['App', 'Yearly plan listed', 'Other plans listed'],
            rows: [
              ['Try Dry', 'None. No paid tier', 'None [[asTryDry]]'],
              ['Sober Time', '$29.99 (Premium Annual) [[asSoberTime]]', 'Premium Monthly $4.99 [[asSoberTime]]'],
              ['I Am Sober', '$29.99 and $39.99 (two 12-month options) [[asIAmSoberOct]]', '$9.99 a month, $27.49 for 6 months [[asIAmSoberOct]]'],
              ['Sober: Sobriety Tracker', '$39.99 (Sober Premium) [[asSober]]', 'Not compared here'],
              ['Reframe', '$79.99 (Reframe Access) [[asReframe]]', '$13.99 a month, plans up to $119.99 a year [[asReframe]]'],
              ['Sunflower', 'Not compared here', '$8.95 monthly [[asSunflower]]'],
            ],
          },
          {
            t: 'p',
            x: 'The spread is wide. Among the apps with a listed yearly plan, the cheapest is $29.99 and the dearest is $79.99, about 2.7 times as much. Price does not track ratings: the six apps in the data table above all average between 4.73 and 4.88 stars on the App Store [[asLookupOct26]]. For a worked comparison of monthly against yearly billing, see [Reframe app cost](/sobergirl/reframe-app-cost).',
          },
        ],
      },
      {
        id: 'which',
        h2: 'Best for: how to pick one',
        blocks: [
          { t: 'h3', x: 'Best for the widest reach: I Am Sober' },
          {
            t: 'p',
            x: 'It is the most widely rated of the six and runs on the most devices [[asIAmSober]]. It centres on a day tracker, a daily pledge, a sobriety calculator for money and time saved, milestones, and private groups for accountability. The App Store privacy label lists several kinds of data linked to you, including contact info and identifiers [[asIAmSober]], so read it if privacy matters.',
          },
          { t: 'h3', x: 'Best for cutting down or a month off: Try Dry' },
          {
            t: 'p',
            x: 'It is free with no ads, and unusual in tracking units and calories as well as dry days, with a drinking goal, a drinking risk quiz and a free coaching email program [[asTryDry]]. If your aim is to drink less rather than stop, this is built for it.',
          },
          { t: 'h3', x: 'Best for several substances: Sober: Sobriety Tracker' },
          {
            t: 'p',
            x: 'The listing describes separate counters for multiple substances, urge-management tools, mood and sleep check-ins, an anonymous forum and a meeting finder [[asSober]].',
          },
          { t: 'h3', x: 'Best for a structured program: Reframe' },
          {
            t: 'p',
            x: 'A 160-day education program with tracking, community and optional coaching [[asReframe]]. It costs more than the others and lists a wide range of plans, so compare plans before the free trial ends.',
          },
          { t: 'h3', x: 'Best for round-the-clock prompts: Sunflower' },
          {
            t: 'p',
            x: 'It pairs a sober-day tracker with guided exercises, community features and an AI sponsor available at any hour [[asSunflower]]. An AI sponsor is not a person or a clinician, so decide whether that appeals.',
          },
          { t: 'h3', x: 'Best for a quiet, private tracker for women: Sober Girl' },
          {
            t: 'p',
            x: 'Sober Girl is designed for women who want a quiet daily companion: a day counter, money saved, Craving SOS with a breathing exercise and a 10-minute timer, and a tree that grows as you stay sober. The journal stays on your device. It is on iPhone and Android, it has no coaching and no community feed, and as a newer app it lacks the track record of the others.',
          },
          {
            t: 'p',
            x: 'Going deeper on one app? See [I Am Sober alternatives](/sobergirl/i-am-sober-alternative), [Reframe alternatives](/sobergirl/reframe-alternative), [Sunflower alternatives](/sobergirl/sunflower-alternative), Try Dry alternatives, or the head-to-heads [I Am Sober vs Reframe](/sobergirl/i-am-sober-vs-reframe) and [Reframe vs Try Dry](/sobergirl/reframe-vs-try-dry). On Android, start with [sobriety apps for Android](/sobergirl/best-sober-tracker-apps).',
          },
        ],
      },
      {
        id: 'method',
        h2: 'How we compiled this',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Sources.** US App Store listings (read 6 October 2026, re-checked later), Apple’s public lookup API and customer-reviews feed (26 October 2026), and Google Play store pages (26 October 2026). Every figure links to its source below.',
              '**No scores and no ranking.** We do not give the apps a points score. The “best for” labels say which goal an app fits, not which is better overall.',
              '**What we did not do.** We did not install and test the other apps, and we do not repeat claims from their own websites. Everything about them comes from public store data.',
              '**Written reviews are a sample.** The star split covers the latest written reviews only (500 for most apps, 268 for Sunflower, and 151 for Try Dry, which reaches back to 2018), not all ratings. Billing-complaint shares are our keyword counts of reviewers’ own claims, which we could not verify.',
              '**We have a conflict of interest.** We make Sober Girl. It has no row in the rating tables because we do not rate ourselves.',
              '**Dates matter.** Prices, ratings and download bands change, and the date of each reading is shown beside it. If a number looks stale, check the live listing.',
            ],
          },
        ],
      },
      {
        id: 'work',
        h2: 'Do sober tracker apps work?',
        blocks: [
          {
            t: 'p',
            x: 'It depends on the app, and the honest answer is “sometimes, modestly, for people who are motivated”. The largest trial we found tested the UCL Drink Less app, which is a different product from every app above. It randomised 5,602 UK drinkers who wanted to cut down. The strict pre-registered analysis found a non-significant 0.98-unit greater weekly reduction at six months than the NHS alcohol advice webpage. A pre-registered analysis that imputed missing data found a 2.00-unit greater reduction (95% CI −3.76 to −0.24). The authors concluded the app “may be effective” for motivated drinkers [[oldham]].',
          },
          {
            t: 'p',
            x: 'A 2025 systematic review of 10 randomised trials with 11,269 participants found people using mobile apps tended to drink less than control groups, but said the trials varied too much in theory and measures to say which features work, and that more evidence is needed [[khairuddin]]. We did not find a published trial of any app in the table above, including ours. A tracker shows your streak and money saved reliably. Whether it helps you drink less is something to test on yourself.',
          },
        ],
      },
      {
        id: 'choose',
        h2: 'How to choose in five minutes',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Decide your goal.** Stopping completely, cutting down and taking a month off need different tools. Try Dry is built for the last two, and day counters for the first.',
              '**Read the price after the trial.** Open the in-app purchases list and look at the yearly cost, not the trial.',
              '**Read the privacy label.** The App Store shows which data is collected and whether it is linked to you.',
              '**Test the craving tool.** Open it before you need it. If it does not help when you are calm, it will not help when you are not.',
              '**Check your devices.** Some of these apps are iPhone only, some are on Android too.',
            ],
          },
        ],
      },
      {
        id: 'limits',
        h2: 'What an app can and cannot do',
        blocks: [
          {
            t: 'p',
            x: 'A tracking app can make progress visible and give you a tool for a hard moment. It is not treatment. In the 2024 National Survey on Drug Use and Health, 8.0% of women aged 18 and over (10.7 million) had alcohol use disorder in the past year [[nsduh]]. If you think that could include you, the NIAAA Alcohol Treatment Navigator helps adults find evidence-based care and has no commercial sponsors [[navigator]]. The SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the best sober tracker app?',
        a: 'It depends on your goal. As of 26 October 2026, I Am Sober is the most used (189,706 US App Store ratings, 10M+ Google Play downloads), Try Dry is free with no ads and suits cutting down, Reframe is a paid 160-day program, Sunflower adds an AI sponsor, and Sober Girl is a private tracker for women. We do not score the apps.',
      },
      {
        q: 'Which sober app has the most users?',
        a: 'I Am Sober. It has 189,706 US App Store ratings and 10M+ Google Play downloads, against 45,307 ratings and 500K+ downloads for Reframe and 43,012 ratings and 1M+ downloads for Sober Time, as of 26 October 2026.',
      },
      {
        q: 'Which sober tracker apps show ads?',
        a: 'On Google Play, Sober Time and Nomo show “Contains ads”. I Am Sober, Sunflower, Reframe and Try Dry do not, as of 26 October 2026. Check the listing for your store, because ad labels can differ between iPhone and Android.',
      },
      {
        q: 'How much do sober tracker apps cost?',
        a: 'From nothing to about $80 a year. Try Dry has no paid tier. I Am Sober’s Sober Plus is listed at $9.99 a month or $39.99 a year, Sunflower from $8.95 monthly, and Reframe Access at $13.99 a month or $79.99 a year, all US App Store prices read in October 2026.',
      },
      {
        q: 'What is the cheapest paid sober app?',
        a: 'Among the apps we checked, Sober Time Premium Annual is listed at $29.99 a year, and I Am Sober lists a 12-month option at $29.99 as well as one at $39.99. Reframe Access is $79.99 a year. Prices are US App Store listings read in October 2026 and change.',
      },
      {
        q: 'Which sober app is best on Android?',
        a: 'I Am Sober has the widest reach on Google Play at 10M+ downloads and 4.7 stars. Sober Time (1M+, 4.8) and Nomo (100K+, 4.9) rate slightly higher but show ads. Reframe has the lowest Play rating of the six at 4.5. All as of 26 October 2026.',
      },
      {
        q: 'Is there a free sober tracker app?',
        a: 'Yes. Try Dry is free with no ads. I Am Sober, Sober: Sobriety Tracker, Reframe, Sunflower and Sober Girl are free to download but put some features behind a paid plan.',
      },
      {
        q: 'Do sobriety apps work?',
        a: 'Evidence is mixed but encouraging. A 5,602-person trial of the Drink Less app found a non-significant reduction in its strictest analysis and a significant one in another, and a 2025 review of 10 trials found app users tended to drink less. We found no trial of the other apps compared here.',
      },
      {
        q: 'Which sober app is best for women?',
        a: 'Most are built for everyone. Sober Girl is designed for women, but compare it against the others using the table above. See our guide to sober apps for women for more.',
      },
      {
        q: 'Is a sobriety app a substitute for treatment?',
        a: 'No. If you drink heavily or have withdrawal symptoms, speak to a doctor first. The NIAAA Alcohol Treatment Navigator and the SAMHSA National Helpline can help you find care.',
      },
    ],
    related: ['best-app-to-quit-drinking', 'sober-girl-vs-i-am-sober', 'free-sobriety-tracker-app'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen showing a sober days counter at 92 days, a check-in button, a craving help button and money saved', title: 'Sober Girl days counter and money saved', caption: 'Your days, your savings and a daily check-in on one calm screen. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'sober-curious',
    metaTitle: 'Sober Curious: Meaning, Origins and How to Start',
    metaDescription:
      'What sober curious means, where the term comes from, why more Americans are drinking less, and how to run a low-pressure experiment. With sources.',
    h1: 'What does “sober curious” mean?',
    dek: 'It means questioning your drinking without committing to never drinking again. Here is where the idea comes from, what the data shows and how to try it.',
    quickAnswer:
      'Sober curious means questioning your drinking and trying time without alcohol, without committing to quit for good. The phrase was popularised by Ruby Warrington’s 2018 book Sober Curious [[warrington]]. Gallup found 54% of US adults drank in 2025, down from 67% in 2022, and 51% of women, down from 62% in 2023 [[gallup]].',
    kicker: 'Explainer',
    keywords: ['sober curious', 'sober curious meaning', 'what is sober curious', 'what does sober curious mean', 'sober curious app'],
    heroAlt: 'A spectrum line from autopilot drinking to alcohol-free with a marker and a question mark bloom',
    sources: ['warrington', 'gallup', 'niaaaBasics', 'surgeon', 'bmj', 'nsduh', 'medline', 'navigator', 'samhsa'],
    sections: [
      {
        id: 'meaning',
        h2: 'The short answer',
        blocks: [
          {
            t: 'p',
            x: '“Sober curious” describes someone who is questioning their relationship with alcohol, and trying time without it, without necessarily committing to quitting for good. The phrase was popularised by Ruby Warrington’s 2018 book *Sober Curious*, published by HarperOne [[warrington]]. It sits between drinking on autopilot and permanent sobriety, and it is a personal choice rather than a diagnosis.',
          },
        ],
      },
      {
        id: 'why-now',
        h2: 'Why so many people are asking the question',
        blocks: [
          {
            t: 'p',
            x: 'Gallup’s 2025 poll found 54% of US adults say they drink alcohol, down from 67% in 2022. Among women the figure fell from 62% in 2023 to 51% in 2025. For the first time a majority, 53%, said moderate drinking is bad for health, up from 28% in 2018 [[gallup]].',
          },
          { t: 'chart', id: 'gallup' },
          {
            t: 'p',
            x: 'This is a telephone poll of 1,002 adults with a margin of error of about 4 points, so small year-to-year changes should be read loosely. The direction across four years is clear, though [[gallup]].',
          },
        ],
      },
      {
        id: 'compare',
        h2: 'Sober curious, sober and moderating',
        blocks: [
          {
            t: 'table',
            caption: 'Editorial definitions for orientation. These are not clinical categories.',
            head: ['', 'Sober curious', 'Sober', 'Moderating'],
            rows: [
              ['The idea', 'Testing time without alcohol and noticing what changes', 'Not drinking, often long term', 'Drinking less, with limits you set'],
              ['Commitment', 'Open-ended, can be a 30-day experiment', 'A firm line', 'Rules like a weekly cap or drinking days'],
              ['A tracker helps by', 'Showing days, money saved and mood changes', 'Counting the streak and marking milestones', 'Logging each drink against your limit'],
            ],
          },
          {
            t: 'p',
            x: 'It helps to know how the numbers are defined. In the US a standard drink contains 14 grams of pure alcohol. NIAAA defines binge drinking for women as 4 or more drinks within about 2 hours, and heavy drinking as 4 or more on any day or 8 or more in a week. It also says the less alcohol, the better [[niaaaBasics]].',
          },
        ],
      },
      {
        id: 'health',
        h2: 'The health context, honestly',
        blocks: [
          {
            t: 'p',
            x: 'On 3 January 2025 the US Surgeon General issued an advisory identifying alcohol as the third leading preventable cause of cancer in the US, after smoking and obesity [[surgeon]]. And a BMJ Open study of 94 people who abstained for a month found significant falls in insulin resistance, blood pressure, weight and two cancer-related growth factors, against 47 who kept drinking. It was observational and excluded people with liver disease or alcohol dependence, so it is suggestive and not proof [[bmj]].',
          },
        ],
      },
      {
        id: 'start',
        h2: 'How to run a low-pressure experiment',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Choose a window.** Thirty days is long enough to notice things and short enough to feel doable.',
              '**Write your question.** “How do I sleep without alcohol?” is easier to answer than “Should I quit?”',
              '**Track it.** Count the days, check in daily, note your mood in the journal (Plus) and record what you spend. Memory edits the story.',
              '**Plan the social parts.** Decide in advance what you will order and when you will leave.',
              '**Review at the end.** What changed? What did not? Then decide what comes next, whether that is more time off, drinking less or carrying on.',
            ],
          },
        ],
      },
      {
        id: 'enough',
        h2: 'When curiosity is not enough',
        blocks: [
          {
            t: 'p',
            x: 'Alcohol use disorder is common. In 2024, 8.0% of US women aged 18 and over had it in the past year [[nsduh]]. If you have tried to cut down and could not, or you feel unwell when you stop, speak to a doctor, and do not stop suddenly if you drink heavily [[medline]]. The NIAAA Alcohol Treatment Navigator helps adults find evidence-based care [[navigator]], and the SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'What does sober curious mean?',
        a: 'It means questioning your drinking and trying time without alcohol, without committing to quit permanently. The term was popularised by Ruby Warrington’s 2018 book Sober Curious.',
      },
      {
        q: 'Is sober curious the same as being sober?',
        a: 'No. Sober means not drinking. Sober curious is the experimental stage: you are exploring what life is like with less or no alcohol.',
      },
      {
        q: 'Are fewer Americans really drinking?',
        a: 'Gallup’s 2025 poll found 54% of US adults drink, down from 67% in 2022, and 51% of women, down from 62% in 2023. It is a poll with a margin of error of about 4 points.',
      },
      {
        q: 'Do I need an app to be sober curious?',
        a: 'No, but a tracker makes the experiment concrete by showing the days and money saved. Sober Girl is a free option built around that, on iPhone and Android.',
      },
    ],
    related: ['best-sober-tracker-apps', 'gray-area-drinking', 'urge-surfing'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'reframe-app-cost',
    updated: '2026-11-27',
    metaTitle: 'Is Reframe Free? 7-Day Trial, Then $13.99/mo or $79.99/yr',
    metaDescription:
      'Is Reframe free? Free to download, 7-day trial, then $13.99 a month or $79.99 a year (US App Store, 27 Nov 2026). Versus I Am Sober, how to cancel.',
    h1: 'Is the Reframe app free? Reframe and I Am Sober costs, compared',
    dek: 'Both apps are free to download, but both charge for the full experience. Here are the prices from each App Store listing, dated, and how to avoid paying for something you did not mean to.',
    quickAnswer:
      'Reframe is free to download with a 7-day free trial. The US App Store listing shows Reframe Access at $13.99 a month or $79.99 a year, with higher coaching tiers [[asReframe]]. I Am Sober is free, with its Sober Plus tier listed at $9.99 a month or $39.99 a year [[asIAmSober]]. Prices are from listings retrieved 6 October 2026 and re-checked on 27 November 2026, and they change.',
    kicker: 'Pricing',
    keywords: ['reframe app cost', 'is reframe app free', 'how much is reframe app', 'reframe app subscription', 'i am sober app free', 'is i am sober app free'],
    heroAlt:
      'Is the Reframe app free: no, it is free to download with a 7-day trial, then Reframe Access costs $13.99 a month or $79.99 a year. I Am Sober is free, with Sober Plus at $9.99 a month or $39.99 a year',
    heroImage: 'is-reframe-app-free-price',
    heroTitle: 'Is the Reframe app free?',
    sources: ['asReframe', 'asReframeReviews', 'asIAmSober', 'asSunflower', 'asSober', 'appleCancel', 'oldham', 'khairuddin', 'samhsa'],
    sections: [
      {
        id: 'short',
        h2: 'Is the Reframe app free? The short answer',
        blocks: [
          {
            t: 'p',
            x: 'Reframe is free to download, with in-app purchases and a 7-day free trial. After the trial you need a paid plan: the listing shows Reframe Access at $13.99 a month or $79.99 a year, with higher tiers that add coaching [[asReframe]]. I Am Sober is also free to download, and its paid tier, Sober Plus, is listed at $9.99 a month, $27.49 for 6 months or $39.99 a year [[asIAmSober]].',
          },
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'Disclosure and date',
            x: 'We make Sober Girl, a competitor. Prices below are copied from US App Store listings retrieved on 6 October 2026 and re-checked on 27 November 2026. They change, and prices outside the US differ, so check the listing before you buy.',
          },
        ],
      },
      {
        id: 'table',
        h2: 'What each app lists',
        blocks: [
          {
            t: 'table',
            caption: 'US App Store in-app purchase lists, retrieved 6 October 2026 and re-checked 27 November 2026.',
            head: ['', 'Reframe', 'I Am Sober', 'Sunflower', 'Sober: Sobriety Tracker'],
            rows: [
              [
                'Download',
                'Free [[asReframe]]',
                'Free [[asIAmSober]]',
                'Free [[asSunflower]]',
                'Free [[asSober]]',
              ],
              [
                'Paid plans listed',
                'Reframe Access $13.99 a month or $79.99 a year. Higher coaching tiers: Reframe Silver $24.99 a month or $119.99 a year, and Reframe Premium $99.99 [[asReframe]]',
                'Sober Plus $9.99 a month, $27.49 for 6 months, $39.99 a year. Motivation packs $0.99 each [[asIAmSober]]',
                'Several, including $8.95 monthly [[asSunflower]]',
                'Sober Premium, with $39.99 a year listed [[asSober]]',
              ],
              [
                'Free trial',
                '7-day free trial [[asReframe]]',
                'Check the listing',
                'Check the listing',
                'Check the listing',
              ],
            ],
          },
        ],
      },
      {
        id: 'yearly',
        h2: 'What a year costs, monthly versus yearly',
        blocks: [
          {
            t: 'table',
            caption: 'Yearly cost worked out from the US App Store prices above (retrieved 6 October 2026). Our arithmetic: monthly price × 12, and yearly price ÷ 12.',
            head: ['Plan', 'Paying monthly for a year', 'Paying yearly', 'Yearly plan per month', 'You save by choosing yearly'],
            rows: [
              ['Reframe Access [[asReframe]]', '$167.88', '$79.99', 'about $6.67', 'about $87.89, roughly 52%'],
              ['I Am Sober, Sober Plus [[asIAmSober]]', '$119.88', '$39.99', 'about $3.33', 'about $79.89, roughly 67%'],
            ],
          },
          {
            t: 'p',
            x: 'Two things follow. Paying monthly for a full year costs about double the yearly plan, so if you know you will keep an app, the yearly plan is cheaper; if you are not sure, the monthly plan limits what you can lose. And at the listed prices, a year of I Am Sober Plus costs about half a year of Reframe Access. That compares price only, not what each app offers: Reframe is a structured course, and the cheaper plan is not necessarily the better fit.',
          },
          {
            t: 'p',
            x: 'The trap with yearly plans is the renewal. A yearly plan charges again after twelve months unless you cancel, so set a reminder a week before the date. Cancel in your Apple account settings, as described below, because deleting the app does not cancel the subscription [[appleCancel]].',
          },
        ],
      },
      {
        id: 'read',
        h2: 'How to read an in-app purchase list',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Look at the yearly price, not the monthly one.** A monthly price looks small. Multiply it by twelve to compare.',
              '**Find the trial and the date it ends.** A free trial usually converts to a paid plan automatically unless you cancel first.',
              '**Check which tier you are on.** Some apps list several tiers, and the higher ones add coaching, which is a separate service from the tracker.',
              '**Decide what you actually need.** If you only want a day counter and money saved, a free tier may be enough.',
            ],
          },
          {
            t: 'p',
            x: 'To cancel on an iPhone, open Settings, tap your name, choose Subscriptions, pick the subscription and tap Cancel Subscription [[appleCancel]].',
          },
        ],
      },
      {
        id: 'reviews',
        h2: 'What reviewers say about the cost',
        blocks: [
          {
            t: 'p',
            x: 'Written reviews are a useful check on a price page. Of Reframe’s 500 most recent US App Store reviews, read on 22 October 2026, 36% are 1 or 2 stars, and about two in three of those mention charges, trials, cancelling or refunds [[asReframeReviews]]. These are reviewers’ own claims and we could not verify them, but they point to two habits worth having: note the day the 7-day trial ends, and cancel in your Apple account settings, not only inside the app [[appleCancel]]. The full star split and the themes on both sides are in [Reframe app reviews](/sobergirl/reframe-app-reviews).',
          },
        ],
      },
      {
        id: 'work',
        h2: 'Does Reframe work?',
        blocks: [
          {
            t: 'p',
            x: 'This is a common search, and we do not want to guess. We did not find a published trial of Reframe, and the claims on an app\u2019s own website are not independent evidence, so we have not repeated them. What the listing shows is a 4.7 average from about 45,000 ratings [[asReframe]]. That tells you users broadly like it, not whether it changes how much anyone drinks. For context, the largest trial of any alcohol-reduction app we found tested a different app, UCL\u2019s Drink Less, in 5,602 UK drinkers: one pre-registered analysis found a 2.00-unit greater weekly reduction than the NHS webpage, while the strictest found a non-significant 0.98 units [[oldham]]. A 2025 review of 10 trials found app users tended to drink less than controls but called for more evidence [[khairuddin]].',
          },
        ],
      },
      {
        id: 'free',
        h2: 'If you want something free',
        blocks: [
          {
            t: 'p',
            x: 'Sober Girl’s day counter, money saved, daily check-in, Craving SOS and tree are free, with Plus adding the journal, mood insights and shareable milestone cards. It is on iPhone and Android. For a longer comparison, read our guide to the best sober tracker apps, or the [best app to quit drinking](/sobergirl/best-app-to-quit-drinking) guide if you are choosing by goal. If you are worried about your drinking, an app is not treatment: the SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Reframe app free?',
        a: 'It is free to download and comes with a 7-day free trial, but the full program needs a paid plan afterwards. The US App Store listing shows Reframe Access at $13.99 a month or $79.99 a year, as of 6 October 2026.',
      },
      {
        q: 'How much does Reframe cost?',
        a: 'The listing shows $13.99 a month or $79.99 a year for Reframe Access, with higher coaching tiers priced above that. Check the live listing for current prices.',
      },
      {
        q: 'Is the I Am Sober app free?',
        a: 'Yes, you can download and use it free. Sober Plus is the paid tier, listed at $9.99 a month, $27.49 for 6 months or $39.99 a year.',
      },
      {
        q: 'Is there a free version of Reframe?',
        a: 'The US listing describes a 7-day free trial followed by paid plans, and we did not see a permanent free tier on it. Some recent reviewers say they hit a paywall when they wanted to use it for free. If you only want a free day counter, several apps offer one.',
      },
      {
        q: 'Does the Reframe app cost money?',
        a: 'Yes, after the free trial. Downloading is free and the listing offers a 7-day free trial, then a paid plan: Reframe Access at $13.99 a month or $79.99 a year. Coaching tiers cost more, with Reframe Silver listed at $24.99 a month or $119.99 a year and Reframe Premium at $99.99 (US App Store, checked 30 October 2026).',
      },
      {
        q: 'How much is the Reframe app a month?',
        a: 'Reframe Access is listed at $13.99 a month. Paying yearly works out at about $6.67 a month ($79.99 a year), so the yearly plan is the cheaper way to use it if you will stay for twelve months.',
      },
      {
        q: 'I Am Sober vs Reframe: which costs less?',
        a: 'I Am Sober. Its Sober Plus tier is listed at $9.99 a month or $39.99 a year, against $13.99 a month or $79.99 a year for Reframe Access, and the free version of I Am Sober needs no purchase. Reframe is a structured course and I Am Sober is mainly a tracker, so price is only part of the choice.',
      },
      {
        q: 'Is Reframe worth the money?',
        a: 'It depends on what you want. Reviewers who rate it highly describe a structured daily course and a community. Many low reviews are about charges and cancelling. Our Reframe app reviews page has the star split and the themes.',
      },
      {
        q: 'How do I cancel a subscription on iPhone?',
        a: 'Open Settings, tap your name, choose Subscriptions, select the subscription and tap Cancel Subscription.',
      },
      {
        q: 'Is Reframe cheaper monthly or yearly?',
        a: 'Yearly. At the listed US prices, $13.99 a month comes to $167.88 over a year, against $79.99 for the yearly plan, a saving of about 52%. Choose monthly only if you are unsure you will keep using it.',
      },
      {
        q: 'Which is cheaper, Reframe or I Am Sober?',
        a: 'I Am Sober. Its yearly Sober Plus plan is listed at $39.99, against $79.99 for Reframe Access, and the free version of I Am Sober needs no purchase. They differ in what they offer, so compare features as well as price.',
      },
      {
        q: 'Does deleting the Reframe app stop the charges?',
        a: 'No. Deleting an app does not cancel a subscription. Cancel it in Settings, under your name and Subscriptions, before the trial or renewal date.',
      },
    ],
    related: ['reframe-app-reviews', 'reframe-alternative', 'i-am-sober-vs-reframe', 'free-sobriety-tracker-app', 'best-app-to-quit-drinking'],
    shots: [
      { file: 'benefits', alt: 'Sober Girl feature list showing what is free (days, craving SOS, tree) and what is Plus (milestone cards, journal)', title: 'Free and Plus in Sober Girl', caption: 'What you get free, and what Plus adds.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'gray-area-drinking',
    updated: '2026-11-07',
    metaTitle: 'Gray Area Drinking: Meaning, Signs and a Free Test',
    metaDescription:
      'What gray area drinking means, the measurable lines for women, and a free 3-question gray area drinking test (AUDIT-C, used in clinics) in your browser.',
    h1: 'Gray area drinking: what it means, and what to do with the question',
    dek: 'It describes drinking that is not at rock bottom but that you are not comfortable with. Here is where the term comes from, the measurable lines, and a better question than “which label am I?”.',
    quickAnswer:
      'Gray area drinking is a popular label for drinking between occasional and dependent, popularised by Jolene Park; it is not a clinical diagnosis [[greyAcuk]]. NIAAA defines binge drinking for women as 4 or more drinks within about 2 hours, and heavy drinking as 4 or more on any day or 8 or more in a week [[niaaaBasics]]. Alcohol Change UK suggests a simpler question than a label: are you happy with how much you drink?',
    kicker: 'Explainer',
    keywords: ['gray area drinking', 'grey area drinking', 'gray-area drinking', 'gray area drinking test', 'grey area drinking quiz', 'am i a gray area drinker', 'am i drinking too much'],
    heroAlt:
      'Gray area drinking meaning: a spectrum from occasional drinking to dependence with the gray area in the middle. Not a diagnosis; NIAAA binge and heavy drinking lines for women and the AUDIT-C screen',
    heroImage: 'gray-area-drinking-meaning',
    heroTitle: 'Gray area drinking: what it means',
    sources: ['greyAcuk', 'niaaaBasics', 'delaney', 'bmj', 'nsduh', 'medline', 'navigator', 'samhsa'],
    sections: [
      {
        id: 'what',
        h2: 'What gray area drinking means',
        blocks: [
          {
            t: 'p',
            x: '“Gray area drinking”, or “grey area” in British spelling, is a popular label for the space between occasional drinking and physical alcohol dependence. Alcohol Change UK describes it as a middle ground on a spectrum, noting that for some people in that space drinking appears to cause few problems, while for others it feels far less manageable [[greyAcuk]]. Jolene Park, a self-described functional nutritionist, popularised the term through a TEDx talk [[greyAcuk]].',
          },
          {
            t: 'p',
            x: 'It is a description people use, not a clinical category.',
          },
        ],
      },
      {
        id: 'critique',
        h2: 'Does the label help?',
        blocks: [
          {
            t: 'p',
            x: 'Alcohol Change UK questions whether sorting drinking into categories is useful at all. It suggests a simpler question: are you happy with how much you drink? It also reminds readers there is no such thing as risk-free drinking, and that individual risk varies a lot [[greyAcuk]]. We agree with the spirit of that. A label can feel like relief or like judgement. What helps is the pattern you can actually see.',
          },
        ],
      },
      {
        id: 'numbers',
        h2: 'The measurable lines',
        blocks: [
          {
            t: 'p',
            x: 'These are the definitions NIAAA uses. A standard drink holds 14 grams of pure alcohol. For women, binge drinking is 4 or more drinks within about 2 hours, and heavy drinking is 4 or more drinks on any day or 8 or more in a week. NIAAA also says the less alcohol, the better [[niaaaBasics]].',
          },
          {
            t: 'p',
            x: 'Counting is harder than it sounds, because a generous pour can hold more than one standard drink. If you have never counted, a week of honest tracking is informative on its own.',
          },
        ],
      },
      {
        id: 'test',
        h2: 'Gray area drinking test: a 3-question self-check',
        blocks: [
          {
            t: 'p',
            x: 'There is no validated test for gray area drinking itself, because it is not a clinical category. The closest useful tool is the AUDIT-C, a three-question screen used in clinics and scored from 0 to 12. A score of 3 or more for women, or 4 or more for men, is treated as a positive screen [[delaney]]. A positive screen is not a diagnosis. It means your drinking is worth a conversation with a doctor.',
          },
          { t: 'quiz' },
          {
            t: 'p',
            x: 'Your answers stay in your browser and are not saved. For more on what each score means, see the [drinking problem quiz](/sobergirl/drinking-problem-quiz) page.',
          },
        ],
      },
      {
        id: 'questions',
        h2: 'Questions that are more useful than a label',
        blocks: [
          {
            t: 'ul',
            items: [
              'Am I happy with how much I drink?',
              'Do I use alcohol to manage anxiety, stress or sleep?',
              'Do I regret how much or how often I drank, more than occasionally?',
              'Have I made rules about drinking and broken them?',
              'What would I notice if I did not drink for a month?',
            ],
          },
          {
            t: 'p',
            x: 'These are prompts, not a screening tool and not a diagnosis. The last one can be tested. In one BMJ Open study, 94 people who abstained for a month saw significant falls in insulin resistance, blood pressure, weight and two cancer-related growth factors. It was observational and excluded people with liver disease or alcohol dependence [[bmj]]. A month off is also a way to learn how you feel without it.',
          },
        ],
      },
      {
        id: 'help',
        h2: 'When to talk to someone',
        blocks: [
          {
            t: 'p',
            x: 'In 2024, 8.0% of US women aged 18 and over had alcohol use disorder in the past year [[nsduh]]. If you have tried to cut down and could not, or you feel unwell when you stop, speak to a doctor. If you drink heavily, do not stop suddenly on your own, because withdrawal can be dangerous [[medline]]. The NIAAA Alcohol Treatment Navigator helps adults find evidence-based care [[navigator]], and the SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is gray area drinking?',
        a: 'A popular label for drinking that sits between occasional drinking and physical dependence: not at rock bottom, but not something you feel comfortable with. It is not a clinical diagnosis.',
      },
      {
        q: 'Is there a gray area drinking test?',
        a: 'Not one made for the label, since gray area drinking is not a diagnosis. The 3-question AUDIT-C on this page is a clinical screen: a score of 3 or more for women, or 4 or more for men, is a positive screen worth discussing with a doctor.',
      },
      {
        q: 'Who coined the term gray area drinking?',
        a: 'Jolene Park, a self-described functional nutritionist, popularised it through a TEDx talk, according to Alcohol Change UK.',
      },
      {
        q: 'How much is too much for a woman?',
        a: 'NIAAA defines binge drinking for women as 4 or more drinks in about 2 hours, and heavy drinking as 4 or more on any day or 8 or more in a week. It also says the less alcohol, the better.',
      },
      {
        q: 'Is gray area drinking the same as sober curious?',
        a: 'They overlap. Gray area drinking describes a pattern people are uneasy about, while sober curious describes the choice to question it and try time without alcohol.',
      },
    ],
    related: ['drinking-problem-quiz', 'how-much-alcohol-is-too-much-for-women', 'sober-curious',],
    shots: [
      { file: 'journal', alt: 'Sober Girl journal screen with five mood faces, a one-line note field and weekly check-in insights', title: 'Mood journal in Sober Girl', caption: 'Pick a mood, write one line, and see your week at a glance. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'best-app-to-quit-drinking',
    metaTitle: 'Best App to Quit Drinking or Cut Back (2026): Pick by Goal',
    metaDescription:
      'No one app fits everyone. Which kind suits quitting, cutting down or a month off, what a large trial found, and when an app is not enough.',
    h1: 'The best app to quit drinking depends on your goal',
    dek: 'Stopping completely, cutting down and taking a month off are different goals with different tools. Here is how to match the app to the goal, what the evidence says, and when to get real help.',
    quickAnswer:
      'There is no single best app to quit drinking, and an app is a support tool rather than treatment. To stop completely, look for a day counter with a craving tool, such as I Am Sober [[asIAmSober]] or Sober Girl. To cut down, look for unit tracking and goals, as in Try Dry [[asTryDry]]. A 5,602-person trial of the Drink Less app found a 2.00-unit greater weekly reduction than the NHS web page in one pre-registered analysis, but a non-significant 0.98 units in the strictest one [[oldham]]. If you drink heavily, see a doctor before stopping [[medline]].',
    kicker: 'Guide',
    keywords: ['best app to quit drinking', 'app to quit drinking', 'quit drinking app', 'app to help quit drinking', 'best quit drinking app', 'free quit drinking app'],
    heroAlt:
      'Best app to quit drinking by goal: stop completely with I Am Sober or Sober Girl, cut down or take a month off with Try Dry, follow a program with Reframe, and see a person first if you drink heavily',
    heroImage: 'best-app-to-quit-drinking-by-goal',
    heroTitle: 'The best app to quit drinking, by goal',
    sources: ['medline', 'samhsa', 'asIAmSober', 'asTryDry', 'asSober', 'asReframe', 'oldham', 'khairuddin', 'navigator', 'nsduh'],
    sections: [
      {
        id: 'safety',
        h2: 'First: if you drink heavily, an app is not the first step',
        blocks: [{ t: 'callout', kind: 'safety', title: 'Do not stop suddenly on your own if you drink heavily or daily', x: SAFETY_WITHDRAWAL }],
      },
      {
        id: 'goal',
        h2: 'Apps to help you stop drinking, matched to your goal',
        blocks: [
          {
            t: 'table',
            caption: 'Features are as described in US App Store listings retrieved 6 October 2026. This is a guide to the type of tool, not a ranking.',
            head: ['Your goal', 'What to look for', 'Examples from the listings'],
            rows: [
              [
                'Stop completely',
                'A day counter, milestones, a tool for cravings, and a reason you can read back',
                'I Am Sober: day tracker, daily pledge, milestones [[asIAmSober]]. Sober: Sobriety Tracker: urge tools and a forum [[asSober]]. Sober Girl: day counter and Craving SOS',
              ],
              [
                'Cut down',
                'Logging units or drinks, goals, and a way to separate planned from unplanned drinking',
                'Try Dry: tracks units, calories and money, with drinking goals and planned versus unplanned drinks [[asTryDry]]',
              ],
              [
                'Take a month off',
                'A simple streak, reminders and a calendar',
                'Try Dry has dry-day streaks and a calendar view [[asTryDry]]. See our Dry January guide',
              ],
              [
                'Follow a structured program',
                'A multi-week plan with education and optional coaching',
                'Reframe: a 160-day education program with optional coaching [[asReframe]]',
              ],
              [
                'You may need treatment',
                'A person, not an app',
                'The NIAAA Alcohol Treatment Navigator [[navigator]] and the SAMHSA National Helpline [[samhsa]]',
              ],
            ],
          },
        ],
      },
      {
        id: 'evidence',
        h2: 'What the evidence says about apps',
        blocks: [
          {
            t: 'p',
            x: 'The largest trial we found tested the UCL Drink Less app, which is a different product from the apps in the table. It randomised 5,602 UK drinkers who wanted to cut down, to the app or to the NHS alcohol advice webpage. The strictest pre-registered analysis found a non-significant 0.98-unit greater reduction in weekly drinking at six months, and the data were too weak to settle the question. A second pre-registered analysis that imputed missing responses found a 2.00-unit greater reduction (95% CI −3.76 to −0.24). The authors concluded the app “may be effective” for people who are motivated to cut down [[oldham]].',
          },
          {
            t: 'p',
            x: 'A 2025 systematic review of 10 randomised trials (11,269 participants) found that people using mobile apps tended to drink less than controls, while noting that differences between trials mean more evidence is needed [[khairuddin]]. Two things follow. The evidence is about cutting down among motivated people, not about quitting. And we did not find a trial of the specific apps in this guide, so treat any claim that a particular app “works” with caution, including ours.',
          },
        ],
      },
      {
        id: 'questions',
        h2: 'Five questions before you download',
        blocks: [
          {
            t: 'ol',
            items: [
              '**What is my goal?** Stopping, cutting down and a month off need different features.',
              '**Will I use it daily?** The best feature is the one you open. A simple counter beats a complicated app you abandon.',
              '**What does it cost after the trial?** Look at the yearly price in the in-app purchases list.',
              '**What does it do with my data?** Read the App Store privacy label or the Play data safety section.',
              '**Who can I talk to?** An app does not replace a doctor, a counsellor or a person you trust.',
            ],
          },
        ],
      },
      {
        id: 'help',
        h2: 'When an app is not enough',
        blocks: [
          {
            t: 'p',
            x: 'In 2024, 8.0% of US women aged 18 and over had alcohol use disorder in the past year [[nsduh]]. If you have tried to cut down and could not, or you feel unwell when you stop, speak to a doctor. The NIAAA Alcohol Treatment Navigator helps adults find evidence-based care [[navigator]], and the SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the best app to reduce drinking?',
        a: 'To reduce drinking rather than stop, look for unit or drink tracking, a weekly goal and a way to separate planned from unplanned drinks, as in Try Dry. A 5,602-person trial of the Drink Less app found a 2.00-unit greater weekly reduction than the NHS web page in one pre-registered analysis, but a non-significant 0.98 units in the strictest one. An app supports a plan and is not treatment.',
      },
      {
        q: 'What is the best app to quit drinking?',
        a: 'It depends on whether you want to stop, cut down or take a month off. Day counters such as I Am Sober and Sober Girl suit stopping, Try Dry suits cutting down, and Reframe is a structured program. None replaces treatment.',
      },
      {
        q: 'Is there a free app to quit drinking?',
        a: 'Yes. Try Dry is free with no ads. Several others have free tiers, including I Am Sober and Sober Girl, with paid plans for extra features.',
      },
      {
        q: 'Do apps help you drink less?',
        a: 'Often modestly, and mainly for motivated people. A 5,602-person trial of one app found a significant reduction in one analysis and a non-significant one in the strictest analysis, and a 2025 review of 10 trials found app users tended to drink less.',
      },
      {
        q: 'Can I quit drinking safely on my own?',
        a: 'If you drink heavily or every day, no. Withdrawal can be dangerous, so speak to a doctor first.',
      },
    ],
    related: ['best-sober-tracker-apps', 'sober-curious', 'urge-surfing'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen showing a sober days counter at 92 days, a check-in button, a craving help button and money saved', title: 'Sober Girl days counter and money saved', caption: 'Your days, your savings and a daily check-in on one calm screen. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'alcohol-free-days',
    updated: '2026-10-22',
    metaTitle: 'What Is an Alcohol-Free Day? How Many a Week (NHS, NIAAA)',
    metaDescription:
      'An alcohol-free day has no drinks at all. How many to aim for each week per NHS and NIAAA guidance, and a simple way to track them, with or without an app.',
    h1: 'What is an alcohol-free day? How many to aim for, and how to track them',
    dek: 'Counting alcohol-free days is the simplest way to see your pattern. Here is what official guidance says and how to track it, with an app or on paper.',
    quickAnswer:
      'The NHS advises people not to drink more than 14 units a week on a regular basis, to spread drinking over 3 or more days if they drink that much, and, to cut down, to have several drink-free days each week [[nhs]]. In the US, NIAAA defines heavy drinking for women as 4 or more drinks on any day or 8 or more in a week, and says the less alcohol, the better [[niaaaBasics]]. Tracking alcohol-free days takes one tick a day.',
    kicker: 'Guide',
    keywords: ['alcohol free days', 'alcohol free days per week', 'how to drink less', 'days without alcohol', 'alcohol tracker'],
    heroAlt: 'A week of seven circles, some filled and some outlined, labelled by day',
    sources: ['nhs', 'niaaaBasics', 'bmj', 'asTryDry', 'medline', 'samhsa'],
    sections: [
      {
        id: 'what',
        h2: 'What counts as an alcohol-free day',
        blocks: [
          {
            t: 'p',
            x: 'A day with no alcohol at all. That is the whole definition, and its simplicity is the point: you do not need to measure anything to know whether a day was alcohol-free, which makes it the easiest thing to track honestly.',
          },
          {
            t: 'p',
            x: 'You may also see it called a drink-free day or a dry day. A day with one drink in it does not count, even a small one. If you drink non-alcoholic beer or wine, decide your own rule first: our guides to [non-alcoholic beer](/sobergirl/non-alcoholic-beer) and [non-alcoholic wine](/sobergirl/non-alcoholic-wine) explain what the label means.',
          },
        ],
      },
      {
        id: 'terms',
        h2: 'Alcohol-free day, dry day, sober day: how the terms differ',
        blocks: [
          {
            t: 'table',
            head: ['Term', 'What it usually means', 'Typical length'],
            rows: [
              ['Alcohol-free day (drink-free day, dry day)', 'A single day with no alcohol, as part of a weekly pattern of cutting down', 'One day, repeated each week'],
              ['Sober days', 'An unbroken run since your last drink, often counted as a streak', 'Open-ended'],
              ['Dry January, Sober October', 'A fixed month with no alcohol', 'About 30 days'],
              ['Alcohol-free drink', 'A drink sold as non-alcoholic. Labels differ, so check the percentage', 'Not a day type'],
            ],
          },
          {
            t: 'p',
            x: 'The practical difference: alcohol-free days suit someone who wants to drink less and keep a drink on some days, while sober days suit someone who has stopped. Neither is better in itself. Pick the one that matches your goal, because the tracking tool and the target follow from it. Our Dry January guide covers the month version.',
          },
        ],
      },
      {
        id: 'guidance',
        h2: 'What the guidance says',
        blocks: [
          {
            t: 'p',
            x: 'The NHS says men and women are advised not to drink more than 14 units a week on a regular basis, to spread drinking over 3 or more days if they regularly drink as much as 14 units, and, if they want to cut down, to try to have several drink-free days each week [[nhs]]. That is UK guidance, and it uses UK alcohol units.',
          },
          {
            t: 'p',
            x: 'US guidance is expressed in standard drinks, each holding 14 grams of pure alcohol. For women, NIAAA defines binge drinking as 4 or more drinks within about 2 hours, and heavy drinking as 4 or more drinks on any day or 8 or more in a week. It also says the less alcohol, the better [[niaaaBasics]]. We have not converted between the two systems because the definitions differ, so use the one that matches your country.',
          },
        ],
      },
      {
        id: 'how',
        h2: 'A simple way to track',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Count a baseline week.** Do not change anything. Tick each day you did not drink. This tells you where you are starting.',
              '**Set a small target.** Add one alcohol-free day, or pick specific days. A target you can hit beats an ambitious one you cannot.',
              '**Tick it daily.** Do it in the evening, in the same place every time.',
              '**Note the hard days.** Beside any day you drank, write what led to it. Patterns show up within a few weeks.',
              '**Review monthly.** Count the days, notice the trend, and adjust the target.',
            ],
          },
          {
            t: 'p',
            x: 'A printable [sobriety calendar](/sobergirl/sobriety-calendar) covers the paper version. If you are counting a single unbroken run, the [sobriety calculator](/sobergirl/sobriety-calculator) gives your exact days from a start date.',
          },
        ],
      },
      {
        id: 'saving',
        h2: 'Can I save my drinks for the weekend?',
        blocks: [
          {
            t: 'p',
            x: 'The point of the NHS advice is to spread drinking out, not to bank it. If you regularly drink as much as 14 units, the NHS says to spread it over 3 or more days [[nhs]]. Alcohol-free weekdays followed by a heavy weekend leave the weekly total unchanged and add a binge: NIAAA defines it for women as 4 or more drinks in about 2 hours [[niaaaBasics]]. Alcohol-free days help most when the days you do drink are lighter too.',
          },
          {
            t: 'h3',
            x: 'If you drink every day now',
          },
          {
            t: 'p',
            x: 'Do not jump from daily drinking to many days off in a week. Add one or two alcohol-free days, hold that for a few weeks, then add another. If you feel shaky or anxious on a day off, that is a sign to talk to a doctor before going further, and the safety note below applies to you.',
          },
        ],
      },
      {
        id: 'month',
        h2: 'Why a longer run is informative',
        blocks: [
          {
            t: 'p',
            x: 'If you want to learn what alcohol does for you, a longer run of alcohol-free days is more informative than isolated ones. In a BMJ Open study, 94 people who abstained for a month saw significant falls in insulin resistance, blood pressure, weight and two cancer-related growth factors. It was observational and excluded people with liver disease or alcohol dependence, so it is suggestive rather than proof [[bmj]].',
          },
        ],
      },
      {
        id: 'apps',
        h2: 'Tools for tracking',
        blocks: [
          {
            t: 'p',
            x: 'A calendar and a pen work. If you want an app, two kinds exist. Apps that count units and drinks suit cutting down: Try Dry is free, with no ads, and tracks units, calories and money, with drinking goals and dry-day streaks [[asTryDry]]. Day counters suit stretches of alcohol-free days: Sober Girl counts your days and money saved, with a daily check-in, on iPhone and Android. For a full comparison, see our guide to the best sober tracker apps.',
          },
        ],
      },
      {
        id: 'safety',
        h2: 'A note on safety',
        blocks: [{ t: 'callout', kind: 'safety', title: 'If you drink heavily, speak to a doctor before changing how you drink', x: SAFETY_WITHDRAWAL }],
      },
    ],
    faqs: [
      {
        q: 'What is an alcohol-free day?',
        a: 'A day with no alcohol at all, also called a drink-free or dry day. It is the simplest thing to track because you do not need to measure anything to know whether a day qualifies.',
      },
      {
        q: 'Does non-alcoholic beer count as an alcohol-free day?',
        a: 'It depends on the label and on your own rules. Some drinks sold as non-alcoholic still contain a small amount of alcohol, and our non-alcoholic beer guide explains what the label means. Pick a rule you can keep and use it every time.',
      },
      {
        q: 'How many alcohol-free days a week should I have?',
        a: 'The NHS advises that if you want to cut down you try to have several drink-free days each week, and to spread drinking over 3 or more days if you regularly drink as much as 14 units. There is no single US number; NIAAA says the less alcohol, the better.',
      },
      {
        q: 'What is the NHS weekly limit?',
        a: 'The NHS advises men and women not to drink more than 14 units a week on a regular basis. UK units differ from US standard drinks.',
      },
      {
        q: 'How do I track alcohol-free days?',
        a: 'Tick each day you did not drink on a calendar or in an app. Count a baseline week first, then set a small target and review monthly.',
      },
      {
        q: 'How many alcohol-free days is enough?',
        a: 'There is no single proven number. The NHS says several drink-free days each week if you want to cut down, and NIAAA says the less alcohol, the better. A realistic target is one more than your baseline week.',
      },
      {
        q: 'Do alcohol-free days make up for heavy drinking on other days?',
        a: 'No. The weekly total and the size of each drinking day both matter. The NHS advises spreading drinking over 3 or more days, and NIAAA counts 4 or more drinks in about 2 hours as binge drinking for a woman.',
      },
      {
        q: 'What is the difference between an alcohol-free day and a sober day?',
        a: 'An alcohol-free day is one day off within a weekly pattern of cutting down. Sober days usually means an unbroken run since your last drink.',
      },
      {
        q: 'Is there a free app for tracking alcohol-free days?',
        a: 'Yes. Try Dry is free with no ads, and Sober Girl’s day counter is free.',
      },
    ],
    related: ['sobriety-calendar', 'sobriety-calculator', 'non-alcoholic-beer', 'gray-area-drinking',],
    shots: [
      { file: 'home', alt: 'Sober Girl app home screen with the sober day count, daily check-in button and money saved so far', title: 'Sober days counter in Sober Girl', caption: 'See exactly how many days you have kept, and what you have saved. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'sobriety-calculator',
    updated: '2026-10-19',
    metaTitle: 'Sobriety Date Calculator: How Many Days Sober Am I?',
    metaDescription:
      'Free sobriety date calculator: enter your last drink to see days, weeks and months sober, money saved and your next milestone. Stores nothing.',
    h1: 'Sobriety calculator: how many days sober are you?',
    dek: 'Enter the date of your last drink. See your days sober, the same time in years, months and days, your next milestones with their dates, and a card you can share.',
    quickAnswer:
      'To work out how many days sober you are, count the whole days from the date of your last drink to today. Enter that date in the sobriety calculator below to see your total days, the same time as years, months and days, your hours, an optional money-saved total and the dates of your next three milestones. It runs in your browser and nothing you enter is stored or sent anywhere. Counting conventions vary, so this calculator counts whole days since the date you enter.',
    kicker: 'Tool',
    metaNote: 'A calculator, no external sources needed',
    keywords: ['sobriety calculator', 'sobriety date calculator', 'days sober calculator', 'sober date calculator', 'how many days sober', 'how many days sober am i', 'how many days have i been sober', 'sobriety days calculator', 'aa sobriety calculator'],
    heroAlt:
      'Sobriety calculator milestones in days: 1 week is 7 days, 1 month 28 to 31, 60 days, 3 months 90, 100 days, 6 months 181 to 184 and 1 year 365 days',
    heroImage: 'sobriety-milestones-in-days',
    heroTitle: 'How many days sober is that?',
    sources: [],
    sections: [
      {
        id: 'calculator',
        h2: 'Your sobriety calculator',
        blocks: [{ t: 'sobcalc' }],
      },
      {
        id: 'how',
        h2: 'How it counts',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Days.** The number of whole calendar days between your sobriety date and today. If your last drink was yesterday, you are on day 1.',
              '**Weeks and months.** Weeks are days divided by seven. Months are whole calendar months, so a date on the 31st rolls to the last day of shorter months.',
              '**Years, months and days.** Whole calendar months from your date, then the days left over. From 1 January 2025, 400 days is 1 year, 1 month and 4 days.',
              '**Hours.** Your days times 24, counted from midnight at the start of your date. For a clock that ticks every second, use the [sobriety counter](/sobergirl/sobriety-calculator).',
              '**Money saved.** Your weekly spend divided by seven, times your days. Use an honest average of what you really spent, not your best week.',
              '**Milestones.** The markers are ours (1 day, 1 week, 2 weeks, 30, 60, 90 and 100 days, 6 and 9 months, 1 year, 18 months, 1,000 days and beyond). They are a reason to pause and notice, not a clinical schedule.',
              '**Sharing.** The share text and the milestone card are made in your browser. The bookmark link keeps your date after the # in the web address, a part that browsers do not send to any server.',
            ],
          },
        ],
      },
      {
        id: 'table',
        h2: 'How many days is that? Common sober milestones',
        blocks: [
          {
            t: 'table',
            caption: 'Plain calendar arithmetic. Months and years vary by a day or two depending on the dates they span.',
            head: ['Milestone', 'Days sober', 'Weeks'],
            rows: [
              ['[1 week](/sobergirl/1-week-sober)', '7', '1'],
              ['2 weeks', '14', '2'],
              ['[1 month](/sobergirl/30-days-sober)', '28 to 31', 'about 4'],
              ['60 days', '60', 'about 8.5'],
              ['[90 days](/sobergirl/90-days-sober), about 3 months', '90', 'about 13'],
              ['[100 days](/sobergirl/100-days-sober)', '100', 'about 14'],
              ['6 months', '181 to 184', 'about 26'],
              ['200 days', '200', 'about 28.5 (6 months and about 2.5 weeks)'],
              ['[1 year](/sobergirl/1-year-sober)', '365 or 366', 'about 52'],
              ['500 days', '500', 'about 71 (1 year, 4 months and about 2 weeks)'],
              ['2 years', '730 or 731', 'about 104'],
              ['1,000 days', '1,000', 'about 143 (about 2 years and 9 months)'],
              ['5 years', '1,826 or 1,827', 'about 261'],
            ],
          },
        ],
      },
      {
        id: 'slip',
        h2: 'What if you slip?',
        blocks: [
          {
            t: 'p',
            x: 'This is your call, and people do it differently. Some restart the count from the new date. Others keep the original streak and also note the slip. A useful middle path is to record two numbers: days since your last drink, and total alcohol-free days this year. Whatever you choose, write down what led to the slip, because that is the part you can plan around.',
          },
        ],
      },
      {
        id: 'more',
        h2: 'Keep it somewhere you will see it',
        blocks: [
          {
            t: 'p',
            x: 'A calculator is a snapshot. Sober Girl is a private tracker for women that keeps the count for you, with money saved, a daily check-in, Craving SOS and milestone badges. It is on iPhone and Android. For what research does and does not say about each stage, read our guide to sobriety milestones.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there a sobriety calculator app?',
        a: 'This page is a calculator that runs in your browser. If you want the count on your phone every day, Sober Girl is a free sobriety tracker for iPhone and Android with a day counter, money saved, milestone badges and a Craving SOS. It is made by the same team as this page.',
      },
      {
        q: 'How many days sober am I?',
        a: 'Enter the date of your last drink in the calculator above and it shows your days, weeks, months and years sober. By hand: count the whole days from that date to today.',
      },
      {
        q: 'What is a sober date calculator?',
        a: 'A tool that turns your sobriety date, usually the date of your last drink, into days, weeks, months and years sober. This one also shows money saved and your next milestone.',
      },
      {
        q: 'Is this the AA Grapevine sobriety calculator?',
        a: 'No. AA Grapevine, the AA magazine, has its own sobriety calculator on its website and app. This calculator is independent and not affiliated with AA; it counts the same way, from your sobriety date, and adds money saved and your next milestone.',
      },
      {
        q: 'How do I calculate how many days sober I am?',
        a: 'Count the whole days between the date of your last drink and today. If your last drink was yesterday, you are on day 1. The calculator on this page does it for you.',
      },
      {
        q: 'What counts as my sobriety date?',
        a: 'Most people use the date of their last drink. Pick one convention and keep to it, because consistency matters more than which one you choose.',
      },
      {
        q: 'How many months is 200 days sober?',
        a: 'About 6 months and 2 to 3 weeks. Six calendar months are 181 to 184 days, so 200 days is 6 months plus 16 to 19 days, depending on which months your count spans. The calculator gives the exact split for your date.',
      },
      {
        q: 'Should you count days of sobriety?',
        a: 'It is your choice. A visible count makes milestones easy to notice and mark. If a reset after a slip would feel discouraging, keep a second number too, such as total alcohol-free days this year, as described under "What if you slip?" above.',
      },
      {
        q: 'Can I share or save my count?',
        a: 'Yes. Use "Share my count" for a line of text, "Download a milestone card" for a square image, or "Copy bookmark link" to come back to your count later. All three are made in your browser.',
      },
      {
        q: 'Does this calculator store my date?',
        a: 'No. It runs in your browser, and nothing you enter is stored or sent anywhere.',
      },
      {
        q: 'How is money saved calculated?',
        a: 'Your weekly spend divided by seven and multiplied by your days sober. It is simple arithmetic based on your own estimate.',
      },
    ],
    related: ['money-saved-not-drinking-calculator', 'years-sober', 'urge-surfing'],
    shots: [
      { file: 'home', alt: 'Sober Girl app home screen with the sober day count, daily check-in button and money saved so far', title: 'Sober days counter in Sober Girl', caption: 'See exactly how many days you have kept, and what you have saved. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'urge-surfing',
    metaTitle: 'Urge Surfing: 6 Steps to Ride Out an Alcohol Craving',
    metaDescription:
      'Urge surfing: notice the craving, find it in your body, breathe, watch it change, set a 10-minute timer. How to do it, and what the evidence shows.',
    h1: 'Urge surfing: how to ride out a craving without giving in',
    dek: 'A craving is not a command. Urge surfing is a way to watch one rise and fall without acting on it. Here is how it works, how to try it, and what the research does and does not show.',
    quickAnswer:
      'Urge surfing is a relapse-prevention technique in which you notice a craving, observe it like a wave as it rises and falls, and do not act on it. NIAAA’s Rethinking Drinking advises accepting an urge as normal and temporary, and says urges to drink are short-lived, predictable and controllable [[niaaaUrges]]. The research is early: in a randomised study of 123 student smokers, a brief urge-surfing instruction did not reduce urges but reduced cigarettes smoked over seven days [[urgeSurf]].',
    kicker: 'Guide',
    keywords: ['urge surfing', 'urge surfing alcohol', 'craving technique', 'ride out a craving'],
    heroAlt: 'A single wave rising to a crest and falling, with a small marker riding the top',
    sources: ['niaaaUrges', 'urgeSurf', 'niaaaSupport', 'samhsa'],
    sections: [
      {
        id: 'what',
        h2: 'What urge surfing is',
        blocks: [
          {
            t: 'p',
            x: 'The technique comes from the relapse-prevention work of the psychologist Alan Marlatt, who described it as treating an urge like a wave. You do not fight it and you do not feed it. You watch it build, crest and fall [[urgeSurf]]. NIAAA’s Rethinking Drinking puts it this way: instead of fighting an urge, accept it as normal and temporary, and keep in mind that it will soon crest like an ocean wave and pass [[niaaaUrges]].',
          },
        ],
      },
      {
        id: 'how',
        h2: 'How to do it, step by step',
        blocks: [
          {
            t: 'p',
            x: 'This is a practical adaptation of the idea, not a clinical protocol:',
          },
          {
            t: 'ol',
            items: [
              '**Notice and name it.** Say to yourself, “This is an urge to drink.” Naming it creates a little distance.',
              '**Find it in your body.** Where do you feel it: chest, throat, hands, stomach? Describe it as if to someone who has never felt it.',
              '**Breathe slowly.** A few slow breaths in and out while you keep watching.',
              '**Watch it change.** Urges move. Notice whether it gets stronger, shifts or fades. You are an observer, not a participant.',
              '**Set a timer.** Ten minutes is a workable length. You are not promising never to drink, only to wait for the wave to pass first.',
              '**Then do something else.** Move, call someone, make tea. Do not sit and wait for the urge to be gone before you do anything.',
            ],
          },
          {
            t: 'p',
            x: 'Sober Girl’s Craving SOS is built around the same idea: a breathing exercise, a 10-minute timer and the reason you wrote for yourself.',
          },
        ],
      },
      {
        id: 'evidence',
        h2: 'What the evidence shows',
        blocks: [
          {
            t: 'p',
            x: 'Be clear about how much is known. The best-known study of urge surfing, by Bowen and Marlatt, randomised 123 undergraduate smokers to brief mindfulness instructions based on urge surfing or to no instructions. The two groups did not differ significantly in their urges. But the mindfulness group smoked significantly fewer cigarettes over the following 7 days. The authors concluded the technique may not reduce urges at first, but may change how people respond to them, and called the data preliminary [[urgeSurf]].',
          },
          {
            t: 'p',
            x: 'That study was about smoking, in students, over a week. We did not find a trial that tests urge surfing for alcohol on its own, so we do not claim it works for drinking. What we can say is that NIAAA recommends riding out urges as one of several strategies [[niaaaUrges]].',
          },
        ],
      },
      {
        id: 'others',
        h2: 'Other strategies NIAAA lists',
        blocks: [
          {
            t: 'ul',
            items: [
              'Remind yourself of your reasons for change.',
              'Talk it through with someone you trust.',
              'Distract yourself with a healthy activity.',
              'Challenge the thought that is driving the urge.',
              'Leave a tempting situation quickly [[niaaaUrges]].',
            ],
          },
          {
            t: 'p',
            x: 'See our guide to stopping alcohol cravings for how to combine these.',
          },
        ],
      },
      {
        id: 'enough',
        h2: 'When it is not enough',
        blocks: [
          {
            t: 'p',
            x: 'If urges are frequent, strong or hard to manage, that is worth telling a doctor. NIAAA notes that three medications are FDA-approved for alcohol use disorder [[niaaaSupport]]. The SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is urge surfing?',
        a: 'A technique in which you notice a craving, watch it rise and fall like a wave, and do not act on it. It comes from the relapse-prevention work of Alan Marlatt.',
      },
      {
        q: 'Does urge surfing work for alcohol cravings?',
        a: 'NIAAA recommends riding out urges as a strategy. In the main study we found, with student smokers, brief urge-surfing instructions did not reduce urges but did reduce cigarettes smoked over seven days. We found no trial of it for alcohol alone.',
      },
      {
        q: 'How long does an alcohol craving last?',
        a: 'NIAAA says urges to drink are short-lived, predictable and controllable, and that an urge will soon crest like a wave and pass. It does not give a fixed number of minutes, so we do not either.',
      },
      {
        q: 'What if the craving does not pass?',
        a: 'Talk to a doctor. Medications are available for alcohol use disorder, and the SAMHSA National Helpline can point you to help.',
      },
    ],
    related: ['sobriety-quotes', 'sober-curious', 'gray-area-drinking'],
    shots: [
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle, a 10-minute timer and your own reason for stopping', title: 'Craving SOS in Sober Girl', caption: 'A guided breath, a 10-minute timer and your own reason, for when a craving hits. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'sober-journal-prompts',
    metaTitle: 'Sober Journal Prompts: 30 Questions for Early Sobriety',
    metaDescription:
      '30 sober journal prompts for early sobriety, grouped by moment: day one, cravings, social events, mood and milestones. Plus how to make the habit stick.',
    h1: 'Sober journal prompts: 30 questions for the first months',
    dek: 'A sober journal turns a vague feeling into something you can see and learn from. These prompts are grouped by the moment you are in, with a few tips on keeping the habit.',
    quickAnswer:
      'A sober journal is a place to write your reasons, track cravings and moods, and notice patterns. Start with one prompt a day and a few minutes. The 30 prompts below are grouped by moment: day one, cravings, social events, mood, slips, and milestones. These are our own editorial prompts, not a clinical program or a treatment. If writing brings up distress that does not ease, speak to a health professional.',
    kicker: 'Guide',
    metaNote: 'Original prompts. The safety note cites NIAAA',
    keywords: ['sober journal prompts', 'sobriety journal prompts', 'sobriety journal', 'sober journal', 'journal prompts for sobriety', 'recovery journal prompts'],
    heroAlt: 'An open notebook with lines, a pen and a bloom bookmark',
    sources: ['niaaaSupport'],
    sections: [
      {
        id: 'why',
        h2: 'Why keep a sober journal',
        blocks: [
          {
            t: 'p',
            x: 'Memory is generous to drinking and harsh on early sobriety. A journal gives you an honest record: how many days, how you felt, what triggered an urge, what helped. When a hard day arrives, you can read back what you wrote on a better one. We are not citing a study to claim journaling makes you stay sober. It is a practical habit that many people find useful.',
          },
        ],
      },
      {
        id: 'day-one',
        h2: 'Day one and the first week',
        blocks: [
          {
            t: 'ol',
            items: [
              'Why am I doing this, in one honest sentence?',
              'What do I hope will be different in 30 days?',
              'What did I drink and when, in a normal week? (Just notice. No judgement.)',
              'What am I afraid will be hard?',
              'Who knows, and who could I tell?',
            ],
          },
        ],
      },
      {
        id: 'cravings',
        h2: 'When you have a craving',
        blocks: [
          {
            t: 'ol',
            items: [
              'What am I feeling right now, in my body and in my head?',
              'What happened in the hour before this urge?',
              'What is the story the craving is telling me? Is it true?',
              'What did I do last time this urge came, and what happened after?',
              'What would I do if I knew this would pass in ten minutes?',
            ],
          },
        ],
      },
      {
        id: 'social',
        h2: 'Before and after social events',
        blocks: [
          {
            t: 'ol',
            items: [
              'What is my plan for the first drink offer?',
              'What will I order, and what will I say?',
              'When will I leave, and how will I get home?',
              'Afterwards: what went well? What would I do differently?',
              'Who made it easier, and who made it harder?',
            ],
          },
        ],
      },
      {
        id: 'mood',
        h2: 'Mood, sleep and energy',
        blocks: [
          {
            t: 'ol',
            items: [
              'How did I sleep, and what do I think affected it?',
              'What is my energy like today compared with last week?',
              'What am I using drinking to manage, such as stress, loneliness or boredom?',
              'What could I do for that need instead?',
              'What small thing felt good today?',
            ],
          },
        ],
      },
      {
        id: 'slips',
        h2: 'If you slip',
        blocks: [
          {
            t: 'ol',
            items: [
              'What happened, without blame?',
              'What was the trigger, and what was I feeling before it?',
              'What is one thing I will do differently next time?',
              'What is one thing I did right that day?',
              'What do I need today to carry on?',
            ],
          },
        ],
      },
      {
        id: 'milestones',
        h2: 'At a milestone',
        blocks: [
          {
            t: 'ol',
            items: [
              'What have I learned about myself since I started?',
              'What would I tell the person I was on day one?',
              'What have I saved, in money, time or energy?',
              'What do I want the next stretch to look like?',
              'Who do I want to thank?',
            ],
          },
        ],
      },
      {
        id: 'habit',
        h2: 'Making it a habit',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Keep it small.** Two or three minutes beats a long entry you skip.',
              '**Same time, same place.** Evening works for many people, since evenings are when drinking often happens.',
              '**Write freely.** Nobody is grading it. Spelling does not matter.',
              '**Keep it private.** Sober Girl’s journal (a Plus feature) stays on your device and is never synced or shared. A notebook in a drawer works too.',
            ],
          },
          { t: 'callout', kind: 'safety', title: 'If writing stirs up more than you can manage', x: 'NIAAA advises seeing a doctor or mental health professional if symptoms of depression or anxiety persist or get worse, and, if you are having suicidal thoughts, calling your health care provider or going to the nearest emergency room right away [[niaaaSupport]].' },
        ],
      },
    ],
    faqs: [
      {
        q: 'What should I write in a sober journal?',
        a: 'Your reasons for stopping, how you feel each day, what triggered any cravings, what helped, and how you handled social events. Short and honest is better than long and rare.',
      },
      {
        q: 'How often should I journal in early sobriety?',
        a: 'Daily if you can, for a few minutes. Evening is a common choice because that is when many people used to drink.',
      },
      {
        q: 'Is a sober journal private?',
        a: 'A paper notebook is private if you keep it so. In the Sober Girl app, the journal (a Plus feature) stays on your device and is never synced or shared.',
      },
      {
        q: 'Does journaling help you stay sober?',
        a: 'We have not cited a study showing that, so we do not claim it. Many people find it a useful way to notice patterns and remember their reasons.',
      },
    ],
    related: ['sobriety-quotes', 'urge-surfing', 'sober-curious'],
    shots: [
      { file: 'journal', alt: 'Sober Girl journal screen with five mood faces, a one-line note field and weekly check-in insights', title: 'Mood journal in Sober Girl', caption: 'Pick a mood, write one line, and see your week at a glance. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'hangxiety',
    metaTitle: 'Hangxiety: Why You Feel Anxious After Drinking',
    metaDescription:
      'What hangxiety is, what a UCL and Exeter study found about next-day anxiety, how it differs from withdrawal, what to do, and when to get help.',
    h1: 'Hangxiety: why you feel anxious after drinking, and what to do',
    dek: 'Anxiety the morning after a night out is common enough to have its own nickname. Here is what the research actually shows, what it does not, and how to use the pattern.',
    quickAnswer:
      'Hangxiety is the anxiety some people feel the day after drinking. In a study led by UCL and the University of Exeter, nearly 100 social drinkers were randomised to drink or stay sober: highly shy people felt less anxious while drinking but significantly more anxious the next morning, and next-day anxiety was linked to alcohol use disorder symptoms [[marsh]]. Anxiety is also a recognised symptom of alcohol withdrawal [[medline]]. If it keeps happening, tracking your mood on drinking and alcohol-free days shows the pattern.',
    kicker: 'Explainer',
    keywords: ['hangxiety', 'hangover anxiety', 'why do i feel anxious after drinking', 'anxiety after drinking', 'alcohol anxiety next day'],
    heroAlt: 'A morning sun with a small anxious cloud and a calm bloom beneath it',
    sources: ['marsh', 'sexdiff', 'medline', 'asTryDry', 'niaaaSupport', 'samhsa'],
    sections: [
      {
        id: 'what',
        h2: 'What hangxiety is',
        blocks: [
          {
            t: 'p',
            x: '“Hangxiety” is an informal word for anxiety that shows up during a hangover, the day after drinking. It is not a diagnosis. People describe a racing mind, dread, replaying what they said or did, and a sense that something is wrong. It is common enough that the word has stuck, and searches for it are high, which says something about how many people recognise it.',
          },
        ],
      },
      {
        id: 'research',
        h2: 'What the research found',
        blocks: [
          {
            t: 'p',
            x: 'The best-known study was led by Beth Marsh at UCL with Celia Morgan at the University of Exeter. Nearly 100 social drinkers were randomly assigned to drink (about six units) or to stay sober, and anxiety was measured at baseline, after the drinking or sober period, and the next morning. Highly shy people felt somewhat less anxious while drinking, but showed a significant increase in anxiety the following day. Among highly shy people, higher next-day anxiety was associated with more alcohol use disorder symptoms, which the researchers suggested could be a marker of risk [[marsh]].',
          },
          {
            t: 'p',
            x: '**The limits.** The sample was small, the effect was seen in highly shy people rather than drinkers in general, and an association with symptoms is not proof that anything causes anything. It tells you that hangover anxiety is real and measurable. It does not tell you that everyone who feels it has a problem.',
          },
        ],
      },
      {
        id: 'women',
        h2: 'Does it hit women harder?',
        blocks: [
          {
            t: 'p',
            x: 'We did not find a study that shows hangxiety is worse in women. A study of 2,446 Dutch students compared 22 hangover symptoms after a heavy night. Women reported higher severity of nausea and tiredness in several groups, but the authors said the differences were small and of little clinical relevance [[sexdiff]]. It did not single out anxiety, so we will not claim a difference.',
          },
        ],
      },
      {
        id: 'withdrawal',
        h2: 'Hangxiety versus withdrawal',
        blocks: [
          {
            t: 'p',
            x: 'They overlap, and it matters to know the difference. MedlinePlus lists anxiety among the symptoms of alcohol withdrawal, along with shakiness, sweating, insomnia and a rapid heart rate, and notes that symptoms can start within 8 hours of the last drink and, in severe cases, involve confusion, fever, hallucinations or seizures [[medline]]. If your anxiety comes with those, or you feel you need a drink to settle it, speak to a doctor.',
          },
        ],
      },
      {
        id: 'do',
        h2: 'What to do about it',
        blocks: [
          {
            t: 'p',
            x: 'This is general advice, not medical guidance:',
          },
          {
            t: 'ul',
            items: [
              '**Do not drink more to calm it.** It can feel like it works, but it sets up the same cycle again.',
              '**Look after the basics.** Food, water, a shower, fresh air and rest.',
              '**Name it.** “This is a hangover feeling and it will pass” is more accurate than “I have done something terrible.”',
              '**Avoid big decisions or confrontations** until you feel steadier.',
              '**Note it.** Write down your mood the morning after, and compare it with mornings after alcohol-free days.',
            ],
          },
        ],
      },
      {
        id: 'track',
        h2: 'Turn it into information',
        blocks: [
          {
            t: 'p',
            x: 'The most useful thing you can do with hangxiety is count it. For two or three weeks, rate your mood each morning from 1 to 5 and mark whether you drank the night before. Most people see a pattern within a few weeks. Try Dry, the free app from Alcohol Change UK, logs mood and sleep alongside your drinking [[asTryDry]], and Sober Girl has a daily check-in alongside its day counter. If a month without alcohol sounds worth testing, our Sober October and Dry January guides explain how.',
          },
        ],
      },
      {
        id: 'help',
        h2: 'When to get help',
        blocks: [
          {
            t: 'p',
            x: 'NIAAA advises seeing a doctor or mental health professional if symptoms of anxiety or depression persist or get worse [[niaaaSupport]]. If you drink heavily, do not stop suddenly on your own, because withdrawal can be dangerous [[medline]]. The SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is hangover anxiety the same as post-alcohol anxiety?',
        a: 'Yes. Hangxiety, hangover anxiety, post-drinking anxiety and "the fear" are all names for anxiety in the hours or day after drinking. None is a diagnosis. If it keeps happening, or it feels like more than a bad morning, talk to a doctor.',
      },
      {
        q: 'What is hangxiety?',
        a: 'An informal word for anxiety during a hangover, the day after drinking. It is not a diagnosis. In a UCL and Exeter study, highly shy people felt less anxious while drinking but significantly more anxious the next morning.',
      },
      {
        q: 'Why do I feel anxious after drinking?',
        a: 'Research shows next-day anxiety is real and can be measured, and anxiety is also a symptom of alcohol withdrawal. A study of nearly 100 social drinkers found highly shy people had a significant increase in anxiety the day after drinking.',
      },
      {
        q: 'Is hangxiety a sign of a drinking problem?',
        a: 'Not on its own. In that study, higher next-day anxiety was associated with more alcohol use disorder symptoms in highly shy people, which researchers suggested could be a marker of risk, but the sample was small. If you are worried, talk to a doctor.',
      },
      {
        q: 'How long does hangxiety last?',
        a: 'We did not find a reliable figure, so we do not give one. If anxiety persists or gets worse, speak to a doctor or mental health professional.',
      },
    ],
    related: ['gray-area-drinking', 'how-much-alcohol-is-too-much-for-women', 'urge-surfing'],
    shots: [
      { file: 'sos', alt: 'Sober Girl craving timer showing 9:53 left, a breathing prompt and a personal reason written by the user', title: 'Ride out a craving with Sober Girl', caption: 'Cravings pass. The screen gives you something to do while you wait. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'sobriety-calendar',
    metaTitle: 'Printable Sobriety Calendar: 30, 60, 90, 100, 365 Days',
    metaDescription:
      'Free printable sobriety calendar. Pick 30, 60, 90, 100 or 365 days, add your start date, and print or save as PDF. Runs in your browser, stores nothing.',
    h1: 'Printable sobriety calendar: 30, 60, 90, 100 or 365 days',
    dek: 'A paper calendar you can stick on the fridge and tick each day. Choose a length, add a start date if you like, then print it or save it as a PDF.',
    quickAnswer:
      'This is a free printable sobriety calendar. Choose 30, 60, 90, 100 or 365 days, optionally add your first day so each box shows its date, then print it or save it as a PDF. Tick one circle each day you do not drink. It runs in your browser and nothing you enter is stored or sent anywhere.',
    kicker: 'Tool',
    metaNote: 'A printable tool, no external sources needed',
    keywords: ['sobriety calendar', 'sober calendar', 'printable sobriety calendar', '90 day sobriety calendar', '30 day sober calendar', 'alcohol free calendar'],
    heroAlt: 'A grid of day boxes, some ticked, with a bloom marking the final day',
    sources: [],
    sections: [
      {
        id: 'calendar',
        h2: 'Make your calendar',
        blocks: [{ t: 'sobcal' }],
      },
      {
        id: 'use',
        h2: 'How to use it',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Print it** and put it where you will see it daily, such as the fridge or by the bathroom mirror.',
              '**Tick each night.** Do it at the same time every day, so the habit is easy.',
              '**Write on it.** In the date box or margin, note a hard day, a win or a trigger.',
              '**Mark the milestones.** Circle day 7, 30 and 90, and plan something small for each.',
              '**If you slip,** note it and carry on, or restart a fresh calendar. Either is fine. Our sobriety calculator shows days since your last drink.',
            ],
          },
        ],
      },
      {
        id: 'which',
        h2: 'Which length?',
        blocks: [
          {
            t: 'ul',
            items: [
              '**30 days** suits Dry January or Sober October. See our Dry January guide.',
              '**60 and 90 days** are common early targets in recovery.',
              '**100 days** is a round number some people prefer.',
              '**365 days** gives you a full year on a set of pages.',
            ],
          },
        ],
      },
      {
        id: 'app',
        h2: 'Prefer it on your phone?',
        blocks: [
          {
            t: 'p',
            x: 'Sober Girl is a private tracker for women with a day counter, money saved, a daily check-in and milestone badges, on iPhone and Android. For other options, see our comparison of the best sober tracker apps, or the [best app to quit drinking](/sobergirl/best-app-to-quit-drinking) guide.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there a free printable sobriety calendar?',
        a: 'Yes, the one on this page. Choose 30, 60, 90, 100 or 365 days, add a start date if you like, and print or save it as a PDF.',
      },
      {
        q: 'Does this calendar store my information?',
        a: 'No. It runs in your browser, and nothing you enter is stored or sent anywhere.',
      },
      {
        q: 'How do I save the calendar as a PDF?',
        a: 'Press Print, then choose Save as PDF as the destination in your browser’s print dialog.',
      },
      {
        q: 'Can I start the calendar on any date?',
        a: 'Yes. Enter any first day and each box shows its date, or leave the date blank for numbered days only.',
      },
    ],
    related: ['sobriety-calculator', 'urge-surfing', 'sober-curious'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen showing a sober days counter at 92 days, a check-in button, a craving help button and money saved', title: 'Sober Girl days counter and money saved', caption: 'Your days, your savings and a daily check-in on one calm screen. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'how-much-alcohol-is-too-much-for-women',
    updated: '2026-12-31',
    metaTitle: 'How Much Alcohol Is Too Much for a Woman? Limits',
    metaDescription:
      'For women, NIAAA calls 4 or more drinks (shots, wine or beers) in about two hours binge drinking, and 8 or more a week heavy drinking. NHS limits too.',
    h1: 'How much alcohol is too much for a woman?',
    dek: 'The numbers in official guidance are lower for women than for men, and they are easy to miscount. Here are the definitions from NIAAA and the NHS, and how to count your own week.',
    quickAnswer:
      'NIAAA defines binge drinking for a woman as 4 or more drinks in about two hours, and heavy drinking as 4 or more on any day or 8 or more in a week, with the figures higher for men [[niaaaPatterns]]. A US standard drink holds 14 grams of pure alcohol: a 12-ounce regular beer, a 5-ounce glass of wine or a 1.5-ounce shot of spirits [[niaaaStandard]]. In practice, 4 shots, 4 small glasses of wine, 3 large glasses or most of one bottle in an evening crosses the binge line. NIAAA also says the less alcohol, the better [[niaaaBasics]]. The NHS advises not regularly drinking more than 14 UK units a week [[nhs]].',
    kicker: 'Explainer',
    keywords: ['how much alcohol is too much for a woman', 'how much alcohol is safe for women', 'standard drink', 'binge drinking women', 'heavy drinking women', 'how many drinks a week for a woman'],
    heroAlt:
      'How much alcohol is too much for a woman: NIAAA binge drinking is 4 or more drinks in about 2 hours and heavy drinking is 4 or more a day or 8 or more a week. The binge line is 4 shots, 4 small glasses of wine, 3 large glasses, four-fifths of a bottle, 4 cans or 3 pints of beer',
    heroImage: 'how-much-alcohol-is-too-much-for-a-woman',
    heroTitle: 'How much alcohol is too much for a woman?',
    sources: ['niaaaStandard', 'niaaaPatterns', 'niaaaBasics', 'dga2025', 'nhs', 'surgeon', 'nsduh', 'navigator', 'samhsa'],
    sections: [
      {
        id: 'standard',
        h2: 'What counts as one drink',
        blocks: [
          {
            t: 'p',
            x: 'In the US, one standard drink contains about 14 grams, or about 0.6 fluid ounces, of pure alcohol [[niaaaStandard]]. The amounts that match are:',
          },
          {
            t: 'table',
            caption: 'NIAAA, What Is A Standard Drink?',
            head: ['Drink', 'Amount in one standard drink'],
            rows: [
              ['Regular beer', '12 fl oz at about 5% alcohol by volume [[niaaaStandard]]'],
              ['Table wine', '5 fl oz at about 12% [[niaaaStandard]]'],
              ['Malt liquor or hard seltzer', '8 to 10 fl oz at about 7% [[niaaaStandard]]'],
              ['80-proof spirits', '1.5 fl oz (a shot) at about 40% [[niaaaStandard]]'],
            ],
          },
          {
            t: 'p',
            x: 'This is where counting goes wrong. A generous pour at home, a large wine glass or a strong craft beer can hold more than one standard drink, so your real count may be higher than the number of glasses. Our [standard drink calculator](/sobergirl/standard-drink-calculator) works it out from the size and ABV.',
          },
        ],
      },
      {
        id: 'limits',
        h2: 'What NIAAA calls binge and heavy drinking',
        blocks: [
          {
            t: 'table',
            caption: 'NIAAA, Understanding Alcohol Drinking Patterns.',
            head: ['Pattern', 'Women', 'Men'],
            rows: [
              ['Binge drinking', '4 or more drinks in about 2 hours [[niaaaPatterns]]', '5 or more drinks in about 2 hours [[niaaaPatterns]]'],
              ['Heavy drinking', '4 or more drinks on any day, or 8 or more in a week [[niaaaPatterns]]', '5 or more on any day, or 15 or more in a week [[niaaaPatterns]]'],
            ],
          },
          {
            t: 'p',
            x: 'NIAAA also states that the less alcohol, the better [[niaaaBasics]]. So these are lines to stay under, not targets, and being under them does not mean drinking is risk-free.',
          },
          {
            t: 'p',
            x: 'The Dietary Guidelines for Americans, 2025–2030, give no daily number for women or men. They say to “consume less alcohol for better overall health”, and that some people should avoid it completely, including pregnant women, people recovering from alcohol use disorder or unable to control how much they drink, and people whose medicines or medical conditions can interact with alcohol [[dga2025]].',
          },
        ],
      },
      {
        id: 'in-drinks',
        h2: 'How many shots, glasses or bottles is too much for a woman?',
        blocks: [
          {
            t: 'p',
            x: 'Real drinks rarely match the standard sizes. Here is where the NIAAA lines for women fall in the drinks people actually pour.',
          },
          {
            t: 'table',
            caption: 'Our arithmetic from the US standard drink of 14 g of alcohol [[niaaaStandard]] and NIAAA’s lines for women [[niaaaPatterns]], with alcohol at about 0.79 g per mL. Rounded.',
            head: ['Drink', 'Standard drinks in each', 'Binge line (4 in about 2 hours) reached at', 'Weekly heavy line (8) reached at'],
            rows: [
              ['Shot of 40% spirits (1.5 fl oz)', '1', '4 shots', '8 shots'],
              ['Small glass of 12% wine (5 fl oz, 150 mL)', '1', '4 glasses', '8 glasses'],
              ['Large glass of 13% wine (250 mL)', 'about 1.8', '3 glasses', '5 glasses'],
              ['Bottle of 12% wine (750 mL)', 'about 5.1', 'about four-fifths of a bottle', 'about 1½ bottles'],
              ['Can of 5% beer (12 fl oz)', '1', '4 cans', '8 cans'],
              ['Pint of 5% beer (16 fl oz)', 'about 1.3', '3 pints', '6 pints'],
            ],
          },
          {
            t: 'p',
            x: 'The bottle row is the one that surprises people: a whole bottle of wine in an evening is over the daily line on its own. For the full numbers, see [is a bottle of wine a day too much?](/sobergirl/is-a-bottle-of-wine-a-day-too-much).',
          },
        ],
      },
      {
        id: 'nhs',
        h2: 'What the NHS advises',
        blocks: [
          {
            t: 'p',
            x: 'UK guidance differs because it counts UK units. The NHS advises men and women not to drink more than 14 units a week on a regular basis, to spread drinking over 3 or more days if they regularly drink that much, and to have several drink-free days each week if they want to cut down [[nhs]]. Because units and US standard drinks are defined differently, we have not converted between them.',
          },
        ],
      },
      {
        id: 'health',
        h2: 'Why many women ask the question',
        blocks: [
          {
            t: 'p',
            x: 'The US Surgeon General’s January 2025 advisory identifies alcohol as the third leading preventable cause of cancer in the US and names seven cancers, including breast cancer in women [[surgeon]]. In 2024, 8.0% of US women aged 18 and over (10.7 million) had alcohol use disorder in the past year [[nsduh]].',
          },
        ],
      },
      {
        id: 'count',
        h2: 'Count your own week',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Write down every drink for seven days,** with the size of the pour.',
              '**Convert to standard drinks.** Use the table above.',
              '**Add them up** and compare with the lines above.',
              '**Note the alcohol-free days.** See our guide to alcohol-free days.',
              '**Repeat for a month** if you want a real picture. A tracker makes this easier.',
            ],
          },
        ],
      },
      {
        id: 'help',
        h2: 'If the numbers worry you',
        blocks: [
          {
            t: 'p',
            x: 'If you have tried to cut down and could not, or you feel unwell when you stop, speak to a doctor. The NIAAA Alcohol Treatment Navigator helps adults find evidence-based care [[navigator]], and the SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'How many shots is too much for a woman?',
        a: 'A 1.5-ounce shot of spirits is one US standard drink. NIAAA defines binge drinking for a woman as 4 or more drinks in about two hours, so 4 shots in that time counts, and heavy drinking as 4 or more on any day or 8 or more in a week. It also says the less alcohol, the better.',
      },
      {
        q: 'How many glasses of wine is too much for a woman?',
        a: 'By NIAAA’s lines, 4 small (5 oz, 12%) glasses in about two hours is binge drinking, and 8 in a week is heavy drinking. A large 250 mL glass is nearly 2 standard drinks, so 3 large glasses crosses the binge line and 5 a week crosses the weekly one.',
      },
      {
        q: 'How many beers is too much for a woman?',
        a: 'Four 12 oz cans of 5% beer in about two hours is binge drinking for a woman by NIAAA’s definition, and 8 in a week is heavy drinking. A 16 oz pint is about 1.3 standard drinks, so the lines are reached at 3 pints and 6 pints.',
      },
      {
        q: 'How many units of alcohol should a woman drink a week?',
        a: 'The NHS advises that men and women should not regularly drink more than 14 UK units a week. UK units are smaller than US standard drinks (14 g of alcohol each), so the numbers are not interchangeable. NIAAA defines heavy drinking for a woman as 4 or more drinks on any day or 8 or more in a week. The less alcohol, the better.',
      },
      {
        q: 'How much alcohol is too much for a woman?',
        a: 'NIAAA defines binge drinking for women as 4 or more drinks in about 2 hours and heavy drinking as 4 or more on any day or 8 or more in a week. It also says the less alcohol, the better.',
      },
      {
        q: 'What is one standard drink?',
        a: 'About 14 grams of pure alcohol: a 12-ounce regular beer at 5%, a 5-ounce glass of wine at 12%, or a 1.5-ounce shot of 80-proof spirits.',
      },
      {
        q: 'What is the NHS weekly limit?',
        a: 'The NHS advises not regularly drinking more than 14 units a week, spreading it over 3 or more days, and having several drink-free days. UK units differ from US standard drinks.',
      },
      {
        q: 'Is it safe to drink every night?',
        a: 'NIAAA says the less alcohol, the better, and the NHS advises several drink-free days each week for people who want to cut down. If you cannot skip a night, speak to a doctor.',
      },
    ],
    related: ['standard-drink-calculator', 'is-a-bottle-of-wine-a-day-too-much', 'alcohol-free-days', 'gray-area-drinking', 'sober-curious',],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'alcohol-and-weight',
    metaTitle: 'Alcohol and Weight: Calories, Gain and Quitting',
    metaDescription:
      'How many calories are in a standard drink, what research says about alcohol and weight gain, and what a month without alcohol did to weight in one study.',
    h1: 'Alcohol and weight: calories, weight gain, and what quitting does',
    dek: 'Alcohol has calories, but the research on weight is less simple than the headlines. Here is the arithmetic, what studies found, and what quitting can and cannot do.',
    quickAnswer:
      'Alcohol provides 7 calories per gram [[traversy]], and a US standard drink holds 14 grams of alcohol [[niaaaStandard]], so a standard drink has about 98 calories before any mixer. Research is mixed: a review found light-to-moderate drinking is not consistently linked to weight gain, while heavy drinking is more consistently linked to it [[traversy]]. In a BMJ Open study, 94 people who abstained for a month had a 1.5% fall in body weight, and 54% of Dry January participants self-reported losing weight [[bmj]] [[acuk]].',
    kicker: 'Explainer',
    keywords: ['alcohol and weight gain', 'weight loss after quitting alcohol', 'quit drinking weight loss', 'calories in alcohol', 'lose weight by not drinking', 'does alcohol make you gain weight'],
    heroAlt: 'A simple balance scale with a wine glass on one side and a bloom on the other',
    sources: ['traversy', 'niaaaStandard', 'niaaaCalc', 'bmj', 'acuk', 'niaaaPatterns', 'medline', 'samhsa'],
    sections: [
      {
        id: 'calories',
        h2: 'The calorie arithmetic',
        blocks: [
          {
            t: 'p',
            x: 'A review on alcohol and obesity reports that alcohol carries 7 kilocalories per gram [[traversy]]. NIAAA defines a US standard drink as about 14 grams of pure alcohol [[niaaaStandard]]. Multiply the two and one standard drink has about 98 calories from the alcohol alone. That is arithmetic on those two figures, and it leaves out sugar and mixers, which add more. NIAAA offers a free calorie calculator that counts the calories in the drinks you have each week [[niaaaCalc]].',
          },
          {
            t: 'table',
            caption: 'Alcohol calories only, using 14 g per standard drink and 7 kcal per gram. Mixers and sugar are extra.',
            head: ['Standard drinks per week', 'Alcohol calories per week'],
            rows: [
              ['3', 'about 294'],
              ['7', 'about 686'],
              ['14', 'about 1,372'],
            ],
          },
        ],
      },
      {
        id: 'evidence',
        h2: 'What the research says about weight gain',
        blocks: [
          {
            t: 'p',
            x: 'Calories in does not automatically mean weight gained. The review found recent prospective studies generally show light-to-moderate alcohol intake is not associated with gaining body fat, while heavy drinking is more consistently related to weight gain. Experimental evidence is mixed. The authors concluded alcohol may be a risk factor for obesity in some people, and noted that people who drink moderate amounts often have healthier lifestyles overall, which can muddy the picture [[traversy]].',
          },
          {
            t: 'p',
            x: 'In plain terms: the effect varies by person and by how much they drink. If you drink heavily, which NIAAA defines for women as 4 or more drinks on any day or 8 or more a week [[niaaaPatterns]], cutting down is more likely to show up on the scale.',
          },
        ],
      },
      {
        id: 'quitting',
        h2: 'What happened when people quit for a month',
        blocks: [
          {
            t: 'p',
            x: 'In a BMJ Open study, 94 people who had been drinking about 18 standard drinks a week abstained for a month. Their weight fell by 1.5%, a significant change [[bmj]]. That is small: for someone who weighs 70 kg (about 154 lb), 1.5% is roughly 1 kg. It was observational, and the group excluded people with liver disease or alcohol dependence [[bmj]].',
          },
          { t: 'chart', id: 'bmj' },
          {
            t: 'p',
            x: 'On what people say, Alcohol Change UK’s summary of a 2019 Dry January evaluation reports that 54% of participants lost weight [[acuk]]. That is self-reported by people who chose to take part, so treat it as experience, not a measurement.',
          },
        ],
      },
      {
        id: 'honest',
        h2: 'The honest takeaway',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Quitting alcohol is not a weight-loss plan.** The change in the one study we cite was small.',
              '**The more you drink, the more it may show.** The evidence links heavy drinking most consistently to weight gain.',
              '**The effects are not only on the scale.** The same study found falls in insulin resistance and blood pressure.',
              '**Watch what replaces the drink.** If an evening drink becomes an evening snack, the calories can move rather than disappear. That is a practical observation, not a research finding.',
            ],
          },
          { t: 'callout', kind: 'safety', title: 'Heavy drinkers: speak to a doctor before stopping', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      {
        q: 'How many calories are in a standard drink?',
        a: 'About 98 from the alcohol alone: alcohol has 7 calories per gram and a US standard drink holds 14 grams. Sugar and mixers add more.',
      },
      {
        q: 'Does alcohol make you gain weight?',
        a: 'It can, in some people. A review found light-to-moderate drinking is not consistently linked to weight gain, while heavy drinking is more consistently linked to it, and noted that findings are mixed.',
      },
      {
        q: 'Will I lose weight if I quit drinking?',
        a: 'Maybe a little. In a BMJ Open study, 94 people who abstained for a month had a 1.5% fall in body weight. It varies, and quitting alcohol is not a weight-loss plan.',
      },
      {
        q: 'How much weight do people lose in Dry January?',
        a: 'In a 2019 evaluation summarised by Alcohol Change UK, 54% of participants self-reported losing weight. The amount was not stated in our source.',
      },
    ],
    related: ['how-much-alcohol-is-too-much-for-women', 'alcohol-weight-loss-calculator', 'urge-surfing'],
  },
];

// Programmatic pages (milestones, comparisons, use cases, challenges) live in ./pseo.
ARTICLES.push(...PSEO_ARTICLES);

// 2026-11-13 refresh: info hero (image search) + on-page fixes. Bumps dateModified for these guides only.
const REFRESHED_2026_11_13 = new Set([
  'how-much-alcohol-is-too-much-for-women', 'alcohol-flush-reaction', 'reframe-app-cost', 'i-am-sober-alternative', 'best-sober-tracker-apps',
  'i-am-sober-vs-reframe', 'sobriety-chips', 'sobriety-quotes', 'sobriety-anniversary-messages', 'sobriety-calculator',
  'best-app-to-quit-drinking', 'easy-mocktails', 'non-alcoholic-beer', 'non-alcoholic-wine', 'is-a-bottle-of-wine-a-day-too-much', 'gray-area-drinking', 'dry-february',
]);
for (const a of ARTICLES) if (!a.lang && REFRESHED_2026_11_13.has(a.slug)) a.updated = a.updated && a.updated > '2026-11-13' ? a.updated : '2026-11-13';

/** Which source each chart cites. Charts.tsx holds the data; this keeps numbering in sync. */
export const CHART_SOURCE: Record<string, string> = { gallup: 'gallup', bmj: 'bmj', dryjan: 'acuk' };

export function citedIds(a: Article): string[] {
  const seen: string[] = [];
  const add = (t: string) => {
    for (const m of t.matchAll(/\[\[(\w+)\]\]/g)) if (!seen.includes(m[1])) seen.push(m[1]);
  };
  add(a.quickAnswer);
  for (const s of a.sections) {
    for (const b of s.blocks) {
      if (b.t === 'p') add(b.x);
      else if (b.t === 'ul' || b.t === 'ol') b.items.forEach(add);
      else if (b.t === 'callout') add(b.x);
      else if (b.t === 'table') {
        b.rows.flat().forEach(add);
        if (b.caption) add(b.caption);
      }
      else if (b.t === 'chart') {
        const id = CHART_SOURCE[b.id];
        if (!seen.includes(id)) seen.push(id);
      }
    }
  }
  return seen;
}


// Every guide ends with an honest "is it for you" block and carries one inline prompt after its first section.
for (const a of ARTICLES) {
  a.sections.splice(1, 0, {
    id: 'try-it',
    h2: 'Track it in Sober Girl',
    blocks: [
      {
        t: 'cta',
        title: 'A calm, private place to count your days',
        x: 'Sober Girl is an app for women, on iPhone and Android: a day counter, money saved, a daily check-in, Craving SOS and a tree that grows as you stay sober. Core tools are free.',
      },
    ],
  });
  a.sections.push({ id: 'is-it-for-you', h2: 'Is Sober Girl right for you?', blocks: [{ t: 'fit' }] });
}

// Number sources by first appearance, and fail the build on uncited or missing ones.
for (const a of ARTICLES) {
  const cited = citedIds(a);
  const missing = cited.filter((id) => !a.sources.includes(id));
  const unused = a.sources.filter((id) => !cited.includes(id));
  if (missing.length || unused.length) {
    throw new Error(`${a.slug}: missing sources [${missing}] unused sources [${unused}]`);
  }
  a.sources = cited;
}

// Internal links ([text](/sobergirl/...)) and related slugs must point at pages that exist.
{
  const pages = new Set(['/sobergirl', '/sobergirl/guides', '/sobergirl/support', '/sobergirl/privacy-policy', '/sobergirl/terms-of-service', ...ARTICLES.map((a) => `/sobergirl/${a.slug}`)]);
  const broken: string[] = [];
  for (const a of ARTICLES) {
    const texts = [a.quickAnswer, ...a.sections.flatMap((s) => s.blocks.flatMap((b) => (b.t === 'p' || b.t === 'callout' ? [b.x] : b.t === 'ul' || b.t === 'ol' ? b.items : b.t === 'table' ? b.rows.flat() : [])))];
    for (const t of texts) for (const m of t.matchAll(/\]\((\/sobergirl[^)]*)\)/g)) if (!pages.has(m[1])) broken.push(`${a.slug} -> ${m[1]}`);
    for (const r of a.related) if (!pages.has(`/sobergirl/${r}`)) broken.push(`${a.slug} -> related ${r}`);
  }
  if (broken.length) throw new Error(`Broken Sober Girl links:\n${broken.join('\n')}`);
}

// Search snippets: description 70-155 chars (longer gets cut and SEO extensions flag it), title 30-60.
{
  const bad: string[] = [];
  for (const a of ARTICLES) {
    const d = a.metaDescription.length;
    const t = a.metaTitle.length;
    if (d < 70 || d > 155) bad.push(`${a.slug}: metaDescription is ${d} chars (need 70-155)`);
    if (t < 30 || t > 60) bad.push(`${a.slug}: metaTitle is ${t} chars (need 30-60)`);
  }
  if (bad.length) throw new Error(`Sober Girl meta length check failed:\n${bad.join('\n')}`);
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
