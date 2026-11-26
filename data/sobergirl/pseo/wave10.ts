import type { Article } from '../articles';

// Wave 10 (2026-11-09): app review pages for Sunflower and Try Dry.
// Keyword Planner (free, US, 9 Nov 2026): "sunflower app" 880/mo, "sunflower sober app" 110, "try dry app" 480.
// SERP read 9 Nov 2026 for "sunflower sobriety app review" and "try dry app review": the results are app directories
// (Product Hunt, AppFollow, SourceForge, JustUseApp, AppGoblin), AI review summaries (marlvel.ai) and one editorial Try Dry
// review (ChoosingTherapy). None gives a dated star split, a trend over time, or counted themes from the store reviews.
// Gap we fill: the latest written US App Store reviews read on 9 Nov 2026, counted by stars, by period and by theme,
// with the listing facts, and who each app fits. Same method as reviews.ts.

export const WAVE10_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ Sunflower app review */
  {
    slug: 'sunflower-app-review',
    kicker: 'Reviews',
    sources: [],
    metaTitle: 'Sunflower App Review: What 272 Recent Reviewers Say (2026)',
    metaDescription:
      'Sunflower sober app review: rated 4.8 from 6,550 ratings. What 272 recent reviews say about Sam the AI sponsor, and why 74% of complaints are about paying.',
    h1: 'Sunflower app review: what 272 recent reviewers say',
    dek: 'Sunflower is a sobriety tracker with an AI sponsor and a community feed. Here is what its listing says, how its written reviews split, and what the happy and unhappy reviewers each talk about.',
    quickAnswer:
      'Sunflower is rated 4.8 from 6,550 ratings on the US App Store [[asSunflowerReviewsNov9]]. It counts sober days from alcohol and other substances, gives you a sunflower for each day, and adds an AI sponsor called Sam and a community feed [[asSunflower]]. Of its 272 latest written reviews, 81% are 5 stars and 16% are 1 or 2 stars. The praise is about Sam, the day count and not feeling alone. The complaints are mostly about paying: 32 of the 43 low-rated reviews mention money, a trial or a paywall, often at the end of sign-up [[asSunflowerReviewsNov9]]. These are reviewers’ own accounts, which we could not verify.',
    keywords: ['sunflower app review', 'sunflower sober app', 'sunflower app', 'sunflower sobriety app review', 'is sunflower app free', 'sunflower app reviews', 'sunflower sober tracker review'],
    heroAlt: 'Two app cards side by side, one labeled Sunflower with an AI sponsor and community, one labeled Sober Girl with a day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are and what this is',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a competing app, so weigh our view with that in mind. We did not use Sunflower for this page. Everything below comes from Sunflower’s public App Store listing and written reviews, read on 9 November 2026. We counted the stars and tallied keywords ourselves. Reviews are claims by individual people, and we have not checked any of them.',
          },
        ],
      },
      {
        id: 'listing',
        h2: 'What Sunflower is, from its listing',
        blocks: [
          {
            t: 'table',
            caption: 'From the US App Store listing and Apple’s lookup data, read 9 November 2026 [[asSunflower]] [[asSunflowerReviewsNov9]], and the US Google Play listing read 26 October 2026 [[playDataOct26]].',
            head: ['', 'Sunflower'],
            rows: [
              ['Made by', 'Koby Empire, Inc. [[asSunflowerReviewsNov9]]'],
              ['What it tracks', 'Sober days from alcohol, nicotine, weed and other substances, one sunflower per day [[asSunflower]]'],
              ['Support', 'Sam, an AI sponsor available at any hour, plus a community feed to share wins and challenges [[asSunflower]]'],
              ['Other tools', 'Milestones from one second to ten years, guided exercises for cravings, journaling [[asSunflower]]'],
              ['Cost', 'Free to download. Listed in-app purchases run from $2.95 to $44.95; a subscription is needed for some features, such as unlimited messages with the AI sponsor [[asSunflower]]'],
              ['App Store rating', '4.83 from 6,550 ratings, version 1.6.10 released 6 November 2026 [[asSunflowerReviewsNov9]]'],
              ['Google Play', '500K+ downloads, 4.7 from about 6.5K reviews, no ads [[playDataOct26]]'],
            ],
          },
        ],
      },
      {
        id: 'split',
        h2: 'The star split of the 272 latest reviews',
        blocks: [
          {
            t: 'table',
            caption: 'The 272 written US reviews Apple’s feed returned on 9 November 2026, dated September 2021 to 6 November 2026, 260 of them from 2025 on [[asSunflowerReviewsNov9]]. Shares are ours and rounded.',
            head: ['Stars', 'Reviews', 'Share'],
            rows: [
              ['5 stars', '219', '81%'],
              ['4 stars', '5', '2%'],
              ['3 stars', '5', '2%'],
              ['2 stars', '5', '2%'],
              ['1 star', '38', '14%'],
            ],
          },
          {
            t: 'p',
            x: 'That is a split with almost no middle. People either love Sunflower or are annoyed by it, and very few give it 3 or 4 stars. Some of the 1-star reviews read like praise (one from 25 September 2026 is titled “Very helpful. Really worth it.”), so a few people seem to have tapped the wrong star, and the low share may be a little high. Written reviews also lean negative compared with silent ratings, which is why the store average, 4.83, sits above what the written sample alone suggests.',
          },
          { t: 'h3', x: 'Is it getting better or worse?' },
          {
            t: 'table',
            caption: 'Written reviews per quarter and the share rated 1 or 2 stars [[asSunflowerReviewsNov9]]. Counts are ours. The fourth quarter of 2026 runs only to 6 November.',
            head: ['Quarter', 'Written reviews', '1 or 2 stars', 'Share'],
            rows: [
              ['2025 Q1', '11', '1', '9%'],
              ['2025 Q2', '16', '2', '13%'],
              ['2025 Q3', '18', '4', '22%'],
              ['2025 Q4', '40', '9', '23%'],
              ['2026 Q1', '54', '10', '19%'],
              ['2026 Q2', '46', '4', '9%'],
              ['2026 Q3', '68', '12', '18%'],
              ['2026 Q4 (to 6 Nov)', '12', '1', '8%'],
            ],
          },
          {
            t: 'p',
            x: 'Review volume has grown about sixfold since early 2025, and the low-rated share has swung between about one in ten and one in five with no steady trend. September 2026 alone had 36 written reviews, the most of any month, and 9 of them were 1 or 2 stars. Five of those nine are about being asked to pay [[asSunflowerReviewsNov9]].',
          },
        ],
      },
      {
        id: 'praise',
        h2: 'What the 4 and 5 star reviews praise',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 224 reviews with 4 or 5 stars [[asSunflowerReviewsNov9]]. A review can count under more than one theme.',
            head: ['Theme', 'Reviews that mention it'],
            rows: [
              ['The AI sponsor (Sam, the bee, AI chat)', '77 of 224'],
              ['Tracking days, the count or the streak', '77 of 224'],
              ['Community, the feed, other people, not feeling alone', '43 of 224'],
              ['Free or no ads', '15 of 224'],
              ['Journaling', '8 of 224'],
            ],
          },
          {
            t: 'p',
            x: 'The AI sponsor is what makes Sunflower different, and it is what the fans talk about most, about one in three of the positive reviews. The next theme is simply the count: seeing days and sunflowers add up. Then comes company. Several reviewers say the feed showed them they were not alone, and one mentions Zoom classes with therapists, which we could not find on the listing.',
          },
          {
            t: 'p',
            x: 'Short extracts, copied unchanged, each one a reviewer’s own claim. A 5 star review on 21 October 2026: “I started this app when I was 2 months sober. I am now 13 months sober.” A 5 star review on 6 November 2026: “I can chat with Sam 24/7 about ANYTHING”. A 5 star review on 27 September 2026: “Reading peoples posts on the feed is nice, lets you know you’re not alone.” [[asSunflowerReviewsNov9]]',
          },
        ],
      },
      {
        id: 'complaints',
        h2: 'What the 1 and 2 star reviews complain about',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 43 reviews with 1 or 2 stars [[asSunflowerReviewsNov9]]. A keyword match is not proof of what happened. These are reviewers’ claims, not findings.',
            head: ['Theme', 'Low-rated reviews that mention it'],
            rows: [
              ['Money, a trial, a subscription or a paywall', '32 of 43 (74%)'],
              ['Being asked to start a trial or pay at the end of sign-up', '15 of 43'],
              ['Bugs, a counter that reset, a lost account or an older phone', '10 of 43'],
              ['The AI chat, mostly critical', '7 of 43'],
              ['Being charged, including after cancelling', '5 of 43'],
            ],
          },
          {
            t: 'p',
            x: 'The main complaint is not that Sunflower is bad. It is that people expected a free app and met a payment screen. Reviewers describe going through the setup questions and then finding a trial or plan screen with, in their words, no way to skip it. The listing says it is free with in-app purchases and that a subscription is needed for some features [[asSunflower]], so the gap is between what “free” suggests and what the first screens ask. A handful of reviews report a streak that reset, an account they could not get back into, or an app that stopped working on an older iPhone.',
          },
          {
            t: 'p',
            x: 'Two extracts, copied unchanged. A 1 star review on 11 September 2026: “At the very end it says I need to pick a subscription plan even if I want to choose the free option.” A 1 star review on 24 September 2026: “I had a running streak with check ins when the sunflower bot started my counter over.” [[asSunflowerReviewsNov9]]',
          },
          {
            t: 'ul',
            items: [
              '**If you start a trial, cancel through the store.** On iPhone, subscriptions are managed in your Apple account settings, not only inside the app [[appleCancel]].',
              '**Set a reminder for the day before the trial ends**, and take a screenshot of the plan and price you agreed to.',
              '**Write your sober date down somewhere else too.** If a counter resets, you can set it back from your own note.',
            ],
          },
        ],
      },
      {
        id: 'fit',
        h2: 'Who Sunflower fits, and who should look elsewhere',
        blocks: [
          {
            t: 'ul',
            items: [
              '**It fits if** you want someone to talk to at 3am and are fine with that someone being an AI, you like a community feed, or you are quitting more than one substance.',
              '**Look elsewhere if** you want a counter that is free from the first screen, or you would rather not share with a feed. Reviewers who wanted a free tracker are the largest group of unhappy ones [[asSunflowerReviewsNov9]].',
              '**See a doctor first if** you drink heavily or every day. Stopping suddenly can be dangerous, and no app is treatment.',
            ],
          },
          {
            t: 'p',
            x: 'For other options, see [Sunflower alternatives](/sobergirl/sunflower-alternative) and [I Am Sober vs Sunflower](/sobergirl/i-am-sober-vs-sunflower). If you want a quiet counter with no feed and no account, Sober Girl, which we make, keeps your streak on your phone and is free to start on iPhone and Android.',
          },
          { t: 'cta', title: 'Try a free, private day counter', x: 'Day counter, money saved, daily check-in and a Craving SOS with a 10-minute timer. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is the Sunflower sober app free?', a: 'It is free to download, but its App Store listing says a subscription is needed for some features, such as unlimited messages with the AI sponsor. Listed in-app purchases run from $2.95 to $44.95. Many low-rated reviewers say they were asked to start a trial or pay at the end of sign-up.' },
      { q: 'Is the Sunflower app good?', a: 'Most reviewers think so. It is rated 4.83 from 6,550 US App Store ratings, and 81% of its 272 latest written reviews are 5 stars. Fans praise the AI sponsor, the day count and the community. The unhappy reviews are mostly about paying.' },
      { q: 'What is Sam in the Sunflower app?', a: 'Sam is Sunflower’s AI sponsor, a chat companion the listing says is available at any hour. It is the theme fans mention most, in 77 of 224 positive reviews by our keyword count.' },
      { q: 'What do people complain about in Sunflower?', a: 'Mostly money: 32 of the 43 reviews with 1 or 2 stars mention a trial, a subscription or a paywall. Smaller groups mention a counter that reset, a lost account or the AI chat. These are reviewers’ claims, counted by keyword.' },
      { q: 'Is Sunflower on Android?', a: 'Yes. On Google Play it is listed as "Sober Day Counter - Sunflower", with more than 500,000 downloads and a 4.7 rating when we checked on 26 October 2026.' },
      { q: 'Does Sunflower track drugs and nicotine too?', a: 'Yes. Its listing says it counts sober days from alcohol, nicotine, weed and other substances.' },
    ],
    related: ['sunflower-alternative', 'sunflower-vs-reframe', 'sober-girl-vs-sunflower', 'i-am-sober-vs-sunflower', 'i-am-sober-app-reviews', 'reframe-app-reviews', 'free-sobriety-tracker-app', 'sober-sidekick-app-review'],
    shots: [
      { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Try Dry app review */
  {
    slug: 'try-dry-app-review',
    kicker: 'Reviews',
    sources: [],
    metaTitle: 'Try Dry App Review: Free Dry January App, 151 Reviews Read',
    metaDescription:
      'Try Dry app review: free, no ads, from a UK charity, rated 4.8. What 151 US reviews praise, why 76% of complaints are bugs or wrong counts, who it suits.',
    h1: 'Try Dry app review: the free Dry January app, from 151 reviews',
    dek: 'Try Dry is a free drinking diary from the charity behind Dry January. Here is what its listing says, how its written reviews split year by year, and what its fans and critics each talk about.',
    quickAnswer:
      'Try Dry is free, with no ads and no in-app purchases, and is funded by the UK charity Alcohol Change UK [[asTryDry]]. It is rated 4.8 from 2,985 ratings on the US App Store [[asTryDryReviewsNov9]]. It works as a diary: you log dry days and drinks and it adds up units, calories and money. Of its 151 written US reviews, 63% are 4 or 5 stars and 22% are 1 or 2 stars. Fans praise the calendar and the tracking, and 43% of all reviews were written in January. The complaints are mostly about reliability: 25 of the 33 low-rated reviews mention crashes, freezing, login trouble or a count that came out wrong [[asTryDryReviewsNov9]]. These are reviewers’ own accounts, which we could not verify.',
    keywords: ['try dry app review', 'try dry app', 'try dry app reviews', 'is try dry app free', 'try dry dry january app', 'trydry app review', 'try dry app any good'],
    heroAlt: 'Two app cards side by side, one labeled Try Dry with a drink diary, one labeled Sober Girl with a day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are and what this is',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a competing app, so weigh our view with that in mind. We did not use Try Dry for this page. Everything below comes from Try Dry’s public App Store listing and written US reviews, read on 9 November 2026. We counted the stars and tallied keywords ourselves. Reviews are claims by individual people, and we have not checked any of them.',
          },
        ],
      },
      {
        id: 'listing',
        h2: 'What Try Dry is, from its listing',
        blocks: [
          {
            t: 'table',
            caption: 'From the US App Store listing and Apple’s lookup data [[asTryDry]] [[asTryDryReviewsNov9]], and the US Google Play listing read 26 October 2026 [[playDataOct26]].',
            head: ['', 'Try Dry'],
            rows: [
              ['Made by', 'Alcohol Research UK, funded by the charity Alcohol Change UK [[asTryDry]]'],
              ['What it does', 'A drinking diary: dry days, drinks, units, calories and money, with goals and planned drinking days [[asTryDry]]'],
              ['Extra support', 'A free coaching email programme [[asTryDry]]'],
              ['Cost', 'Free, with no ads and no in-app purchases listed [[asTryDry]]'],
              ['App Store rating', '4.82 from 2,985 ratings, version 1.9.1 released 7 October 2026 [[asTryDryReviewsNov9]]'],
              ['Google Play', '100K+ downloads, 4.7 from about 4.3K reviews, no ads, no in-app purchases [[playDataOct26]]'],
            ],
          },
          {
            t: 'p',
            x: 'One thing US users should know before starting: Try Dry is a British app and counts UK units, which are 8 g of alcohol each [[nhs]]. A US standard drink is 14 g [[niaaaStandard]]. Twelve of the 151 reviews bring up units, ounces or US measures, and a few say setting up their usual drink took some maths [[asTryDryReviewsNov9]].',
          },
        ],
      },
      {
        id: 'split',
        h2: 'The star split of all 151 written US reviews',
        blocks: [
          {
            t: 'table',
            caption: 'Every written US review Apple’s feed returned on 9 November 2026, dated 23 December 2018 to 22 August 2026 [[asTryDryReviewsNov9]]. Shares are ours and rounded.',
            head: ['Stars', 'Reviews', 'Share'],
            rows: [
              ['5 stars', '79', '52%'],
              ['4 stars', '17', '11%'],
              ['3 stars', '22', '15%'],
              ['2 stars', '16', '11%'],
              ['1 star', '17', '11%'],
            ],
          },
          {
            t: 'p',
            x: 'Unlike most sober apps, Try Dry has a real middle: 15% of its reviews are 3 stars. Many of those read the same way, “love it when it works”. Note the sample covers almost eight years, so this is a long average, not a snapshot of the current version.',
          },
          { t: 'h3', x: 'Year by year' },
          {
            t: 'table',
            caption: 'Written US reviews per year and the share rated 1 or 2 stars [[asTryDryReviewsNov9]]. Counts are ours. 2026 runs to 22 August.',
            head: ['Year', 'Written reviews', '1 or 2 stars', 'Share'],
            rows: [
              ['2019', '11', '4', '36%'],
              ['2020', '19', '10', '53%'],
              ['2021', '23', '5', '22%'],
              ['2022', '10', '1', '10%'],
              ['2023', '23', '3', '13%'],
              ['2024', '28', '0', '0%'],
              ['2025', '27', '6', '22%'],
              ['2026 (to 22 Aug)', '9', '3', '33%'],
            ],
          },
          {
            t: 'p',
            x: 'The worst year was 2020, when reviewers described an app that froze or would not open, some of them in the last days of Dry January. 2021 brought a wave of reviews about a calendar that put 1 January on the wrong weekday. 2024 had no low-rated reviews at all. Then 2025 and early 2026 brought freezing and sync complaints again, clustered around January, when most people open the app [[asTryDryReviewsNov9]]. Volumes are small, so one bad update moves these shares a lot.',
          },
          {
            t: 'p',
            x: 'The January effect is strong: 65 of the 151 reviews, 43%, were written in January [[asTryDryReviewsNov9]]. Try Dry is, as its name says, mostly a Dry January app, although many reviewers keep using it for years.',
          },
        ],
      },
      {
        id: 'praise',
        h2: 'What the 4 and 5 star reviews praise',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 96 reviews with 4 or 5 stars [[asTryDryReviewsNov9]]. A review can count under more than one theme.',
            head: ['Theme', 'Reviews that mention it'],
            rows: [
              ['Tracking, logging, the calendar, checking in', '60 of 96'],
              ['Dry January, a 100-day or month-long break', '30 of 96'],
              ['Cutting back or moderating, not only stopping', '18 of 96'],
              ['The emails or daily articles', '14 of 96'],
              ['Money or calories saved', '11 of 96'],
              ['Free, no ads or the charity', '7 of 96'],
            ],
          },
          {
            t: 'p',
            x: 'Fans use Try Dry as a diary. Most praise is about the simple nightly question, did you stay dry, and the calendar filling up. Nearly one in five positive reviews is from someone cutting back rather than quitting, which fits the listing. Some reviewers have used it for three, four or five years.',
          },
          {
            t: 'p',
            x: 'Short extracts, copied unchanged, each one a reviewer’s own claim. A 5 star review on 12 October 2024: “It’s been over five years and I still love to see the days and money and calories saved add up”. A 5 star review on 1 January 2026: “I’ve had over 700 dry days since starting.” [[asTryDryReviewsNov9]]',
          },
        ],
      },
      {
        id: 'complaints',
        h2: 'What the 1 and 2 star reviews complain about',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 33 reviews with 1 or 2 stars [[asTryDryReviewsNov9]]. A keyword match is not proof of what happened. These are reviewers’ claims, not findings.',
            head: ['Theme', 'Low-rated reviews that mention it'],
            rows: [
              ['Crashes, freezing, login trouble or a wrong count, calendar or streak', '25 of 33 (76%)'],
              ['Login or account errors', '5 of 33'],
              ['Money words (including one about the donation prompts)', '6 of 33'],
              ['Units or drink conversions', '2 of 33'],
            ],
          },
          {
            t: 'p',
            x: 'Try Dry’s critics are not unhappy about price, because there is none. They are unhappy when the app breaks. The reports are of freezing on the opening screen, needing to reinstall, streaks counted wrongly, and in one case a long count that jumped backwards. One reviewer also disliked how often the app turns habits into money and nudges you to donate.',
          },
          {
            t: 'p',
            x: 'Two extracts, copied unchanged. A 1 star review on 5 November 2025: “Had 995 days just jumped to 885 days sober and do not know how to correct it!” A 4 star review on 20 January 2026: “Lately (from late November 2025, and especially this January) the math of it seems very off” [[asTryDryReviewsNov9]].',
          },
          {
            t: 'ul',
            items: [
              '**Note your start date somewhere else.** If a count jumps, you can check it against your own record.',
              '**If the app freezes on the first screen**, reviewers say updating or reinstalling fixed it for some of them, at the cost of re-entering data.',
            ],
          },
        ],
      },
      {
        id: 'fit',
        h2: 'Who Try Dry fits, and who should look elsewhere',
        blocks: [
          {
            t: 'ul',
            items: [
              '**It fits if** you want a free diary for Dry January or for cutting back, you like seeing units, calories and money add up, and you are fine with UK units.',
              '**Look elsewhere if** you want a simple sober day counter that is built around one start date, or you are in the US and want standard drinks.',
              '**See a doctor first if** you drink heavily or every day. Stopping suddenly can be dangerous, and no app is treatment.',
            ],
          },
          {
            t: 'p',
            x: 'For a side-by-side with a paid program, see [Reframe vs Try Dry](/sobergirl/reframe-vs-try-dry), and for other free picks see [Try Dry alternatives](/sobergirl/try-dry-alternative). Planning January? Our [Dry January app](/sobergirl/dry-january-app) page compares the options. If you decide to stop rather than cut back, Sober Girl, which we make, counts your days, money and hours from one sober date and is free to start.',
          },
          { t: 'cta', title: 'Try a free, private day counter', x: 'Day counter, money saved, daily check-in and a Craving SOS with a 10-minute timer. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is the Try Dry app free?', a: 'Yes. Its App Store listing shows no ads and no in-app purchases. It is funded by the UK charity Alcohol Change UK, which runs Dry January.' },
      { q: 'Is the Try Dry app good?', a: 'Most reviewers think so. It is rated 4.82 from 2,985 US App Store ratings, and 63% of its 151 written US reviews are 4 or 5 stars. Fans praise the calendar and tracking. Critics mostly report crashes, freezing or a wrong count.' },
      { q: 'What do people complain about in Try Dry?', a: 'Reliability. Of the 33 reviews with 1 or 2 stars, 25 mention crashes, freezing, login trouble or a count, calendar or streak that came out wrong. These are reviewers’ claims, counted by keyword.' },
      { q: 'Does Try Dry use US standard drinks?', a: 'It counts UK units of 8 g of alcohol. A US standard drink holds 14 g, so the numbers are not interchangeable. A few US reviewers say setting up their drinks took some conversion.' },
      { q: 'Can I use Try Dry after Dry January?', a: 'Yes. The Google Play name is "Try Dry: Dry January® & beyond", and many reviewers say they have used it for years to track dry days and cut back.' },
      { q: 'Is Try Dry on Android?', a: 'Yes. It has more than 100,000 Google Play downloads and a 4.7 rating, with no ads and no in-app purchases, when we checked on 26 October 2026.' },
    ],
    related: ['try-dry-alternative', 'reframe-vs-try-dry', 'dry-january-app', 'alcohol-free-days', 'reframe-app-reviews', 'drinkcontrol-app-review'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'One sober date, one count', caption: 'Days, hours and money saved. Example data.' },
      { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' },
    ],
  },
];
