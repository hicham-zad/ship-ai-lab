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
  /* ------------------------------------------------------------------ Sober Sidekick */
  {
    slug: 'sober-sidekick-app-review',
    kicker: 'Reviews',
    sources: [],
    metaTitle: 'Sober Sidekick App Review: Free Sober Community, 500 Reviews',
    metaDescription:
      'Sober Sidekick review: a free sober social network with a counter and 24/7 Zoom meetings, rated 4.83. What 500 recent reviews say, and who it fits.',
    h1: 'Sober Sidekick app review: a free sober community, from 500 reviews',
    dek: 'Sober Sidekick is a sober social network with a day counter, anonymous posts and links to round-the-clock online meetings. Here is what its listing says and what its reviewers report.',
    quickAnswer:
      'Sober Sidekick is a free sober community app from Sidekick Mobile Technologies, rated 4.83 from 8,108 US App Store ratings, with no in-app purchases listed [[asSidekick]]. You count your days, post anonymously, give “empathy badges”, message people directly, and get links to AA and NA meetings on Zoom at any hour [[asSidekick]]. On Google Play it has 1M+ downloads and a 4.8 rating [[playSidekick]]. Of its 500 latest written reviews, 92% are 5 stars and only 10 are 1 or 2 stars. The praise is about people: 207 of 483 positive reviews mention the community or support [[asReviewsNov10]]. The few complaints are about glitches, posts that get no replies, and scammers.',
    keywords: ['sober sidekick', 'sober sidekick app', 'sober sidekick app review', 'sober sidekick review', 'is sober sidekick free', 'sober social network app', 'sober buddy app'],
    heroAlt: 'Two app cards side by side, one labeled Sober Sidekick with a community feed, one labeled Sober Girl with a private day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are and what this is',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a sobriety tracker, so weigh our view with that in mind. It has no community, which is the main thing Sober Sidekick offers. We did not use Sober Sidekick for this page. Facts come from its listings and written US reviews, read on 10 November 2026. Reviews are claims by individuals, which we could not check.',
          },
        ],
      },
      {
        id: 'listing',
        h2: 'What Sober Sidekick is, from its listing',
        blocks: [
          {
            t: 'table',
            caption: 'From the US App Store listing and lookup data [[asSidekick]] and the US Google Play listing [[playSidekick]], read 10 November 2026.',
            head: ['', 'Sober Sidekick'],
            rows: [
              ['Made by', 'Sidekick Mobile Technologies Inc., first released January 2019 [[asSidekick]]'],
              ['Community', 'Anonymous posts, comments, “empathy badges” (likes) and direct messages; accountability partners [[asSidekick]]'],
              ['Tracking', 'Days sober in days, weeks, months and years, with milestones [[asSidekick]]'],
              ['Meetings and help', 'Links to AA and NA meetings on Zoom around the clock, recovery counsellors, blogs and treatment options [[asSidekick]]'],
              ['Cost', 'Free; no in-app purchases listed on the App Store [[asSidekick]]'],
              ['Privacy label', 'Lists purchases, contact info, user content, identifiers, usage data and diagnostics, all as not linked to you [[asSidekick]]'],
              ['App Store rating', '4.83 from 8,108 ratings, 18+, 24 languages [[asSidekick]]'],
              ['Google Play', '1M+ downloads, 4.8 from about 24.5K reviews [[playSidekick]]'],
            ],
          },
          {
            t: 'p',
            x: 'One detail in the listing is worth reading twice: it says “AA support is available every time you reach out, guaranteed” [[asSidekick]]. What you get is other members and links to open meetings, not a counsellor on call. If you are in danger, call 988 or your local emergency number.',
          },
        ],
      },
      {
        id: 'split',
        h2: 'The star split of the 500 latest reviews',
        blocks: [
          {
            t: 'table',
            caption: 'The 500 most recent written US reviews, dated 10 October 2024 to 6 November 2026 [[asReviewsNov10]]. Shares are ours and rounded.',
            head: ['Stars', 'Reviews', 'Share'],
            rows: [
              ['5 stars', '460', '92%'],
              ['4 stars', '23', '5%'],
              ['3 stars', '7', '1%'],
              ['2 stars', '2', 'under 1%'],
              ['1 star', '8', '2%'],
            ],
          },
          {
            t: 'table',
            caption: 'Written reviews per quarter and how many were 1 or 2 stars [[asReviewsNov10]]. 2026 Q4 runs to 6 November.',
            head: ['Quarter', 'Reviews', '1 or 2 stars'],
            rows: [
              ['2024 Q4 (from 10 Oct)', '71', '0'],
              ['2025 Q1', '82', '1'],
              ['2025 Q2', '70', '1'],
              ['2025 Q3', '77', '2'],
              ['2025 Q4', '111', '3'],
              ['2026 Q1', '45', '1'],
              ['2026 Q2', '22', '0'],
              ['2026 Q3', '15', '1'],
              ['2026 Q4 (to 6 Nov)', '7', '1'],
            ],
          },
          {
            t: 'p',
            x: 'The tone has stayed positive throughout. What changed is volume: 111 written reviews in the last quarter of 2025, then 22 and 15 in the middle quarters of 2026 [[asReviewsNov10]]. We cannot tell why. Many recent 5-star reviews are short and written on the first day, such as “So far so good with this app just trying to learn it” (17 September 2026). One 2-star reviewer on 21 October 2026 says the developer asked them for a review right after they downloaded it.',
          },
        ],
      },
      {
        id: 'praise',
        h2: 'What the 4 and 5 star reviews praise',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 483 reviews with 4 or 5 stars [[asReviewsNov10]]. A review can count under more than one theme.',
            head: ['Theme', 'Reviews that mention it'],
            rows: [
              ['The community, people, support, not feeling alone', '207 of 483'],
              ['The counter, tracking days or the streak', '68 of 483'],
              ['Meetings, AA or NA', '61 of 483'],
              ['Being there at night or at any time', '31 of 483'],
              ['Being free', '16 of 483'],
            ],
          },
          {
            t: 'p',
            x: 'Sober Sidekick is, for its fans, a place to talk. The counter matters, but it is mentioned a third as often as the people. One new member wrote on 25 September 2026 that it has “resources and filtered safe friends everywhere unlike other social media.” Another, on 24 October 2026: “We definitely need more apps like this!” [[asReviewsNov10]]',
          },
        ],
      },
      {
        id: 'complaints',
        h2: 'What the 1 and 2 star reviews complain about',
        blocks: [
          {
            t: 'p',
            x: 'With 10 low-rated reviews out of 500, these are anecdotes [[asReviewsNov10]]. Four mention glitches or being unable to post or comment. One says you must give “love” to another post before yours is published, and then got no replies. One, on 26 August 2026, says “most people on here aren’t really even sober they just want attention also so many scammers on this app”. Any open community has that risk.',
          },
          {
            t: 'ul',
            items: [
              '**Keep it anonymous.** Use a username that is not your name, and do not share your phone number or address in messages.',
              '**Never send money** to someone you met in the app, whatever the story.',
              '**Use the block and report tools** if a conversation turns sexual, aggressive or pushy.',
            ],
          },
        ],
      },
      {
        id: 'fit',
        h2: 'Who Sober Sidekick fits, and who should look elsewhere',
        blocks: [
          {
            t: 'ul',
            items: [
              '**It fits if** you want people to talk to at any hour, for free, and are comfortable in an anonymous social feed.',
              '**Look elsewhere if** you want your count and your thoughts to stay private, or if social feeds pull you into comparing yourself with others.',
              '**See a doctor first if** you drink heavily or every day. Stopping suddenly can be dangerous.',
            ],
          },
          {
            t: 'p',
            x: 'For other community apps, see our [NewForm app review](/sobergirl/newform-app-review), [Sunflower app review](/sobergirl/sunflower-app-review) and [AA apps](/sobergirl/aa-apps) guide. If you want the opposite, a quiet counter with no feed, Sober Girl, which we make, keeps your streak and your reason on your phone and is free to start.',
          },
          { t: 'cta', title: 'A private counter, no feed', x: 'Day counter, money saved and a Craving SOS with a 10-minute timer. No account, no posts.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is Sober Sidekick free?', a: 'Yes. Its US App Store listing shows it free with no in-app purchases, and Google Play flags no ads or in-app purchases, as of 10 November 2026.' },
      { q: 'Is Sober Sidekick good?', a: 'Its reviewers think so: it is rated 4.83 from 8,108 App Store ratings, and 92% of its 500 latest written reviews are 5 stars. Most praise the community and support.' },
      { q: 'Is Sober Sidekick anonymous?', a: 'Its listing says posts are anonymous and you can keep your identity private. You can still message people directly, so do not share personal details.' },
      { q: 'Does Sober Sidekick have meetings?', a: 'It links to AA and NA meetings on Zoom at any hour, according to its listing. These are open online meetings, not a private service from the app.' },
      { q: 'What are the complaints about Sober Sidekick?', a: 'Only 10 of its 500 latest written reviews are 1 or 2 stars. They mention glitches, posts that got no replies, and scammers or people who are not sober.' },
    ],
    related: ['newform-app-review', 'sunflower-app-review', 'aa-apps', 'sober-dating-apps', 'best-sober-tracker-apps', 'sober-companion'],
    shots: [SHOT_PRIVATE, SHOT_HOME],
  },

  /* ------------------------------------------------------------------ NewForm */
  {
    slug: 'newform-app-review',
    kicker: 'Reviews',
    sources: [],
    metaTitle: 'NewForm App Review: The Phoenix’s Free Sober Events App',
    metaDescription:
      'NewForm, formerly The Phoenix app: free sober events, groups and a recovery tracker, rated 4.89. What 139 reviews say about the events and the bugs.',
    h1: 'NewForm app review: free sober events, formerly The Phoenix',
    dek: 'NewForm is the free app from The Phoenix, the sober active community, now with groups from other recovery organizations too. Here is what it offers and what its reviewers report, before and after the rename.',
    quickAnswer:
      'NewForm is a free recovery community app from Phoenix Multisport, the nonprofit behind The Phoenix, rated 4.89 from 11,004 US App Store ratings with no in-app purchases listed [[asNewForm]]. It lists free sober events in person and online, from workouts to workshops, plus support groups from organizations such as The Phoenix, She Recovers, SMART Recovery and Recovery Dharma, and a recovery tracker [[asNewForm]]. The Phoenix app became NewForm in an update on 25 February 2025 [[phoenixNewForm]]. Of its 139 written US reviews, 79% are 5 stars; fans praise the events and the people, while most complaints, 10 of 18, are about bugs, freezing or logging in [[asReviewsNov10]].',
    keywords: ['newform app', 'newform app review', 'newform recovery app', 'the phoenix app', 'phoenix sober app', 'newform phoenix', 'sober events app', 'free sober events'],
    heroAlt: 'Two app cards side by side, one labeled NewForm with event tiles, one labeled Sober Girl with a private day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are and what this is',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a private sobriety tracker with no events or groups, so the two do different jobs. We did not use NewForm for this page. Facts come from its listings, The Phoenix’s own FAQ and its written US reviews, read on 10 November 2026. Reviews are claims by individuals, which we could not check.',
          },
        ],
      },
      {
        id: 'listing',
        h2: 'What NewForm is, from its listing',
        blocks: [
          {
            t: 'table',
            caption: 'From the US App Store listing and lookup data [[asNewForm]], the US Google Play listing [[playNewForm]] and The Phoenix’s FAQ [[phoenixNewForm]], read 10 November 2026.',
            head: ['', 'NewForm: Recovery & Wellbeing'],
            rows: [
              ['Made by', 'Phoenix Multisport, Inc., the organization behind The Phoenix [[asNewForm]] [[phoenixNewForm]]'],
              ['What it offers', 'Free sober events near you and online (meetups, workshops, fitness classes), support groups, moderated discussion spaces and a recovery tracker [[asNewForm]]'],
              ['Communities inside', 'The Phoenix, She Recovers, SMART Recovery, Recovery Dharma, Ben’s Friends, Mindfulness in Recovery and dozens of others [[asNewForm]]'],
              ['Cost', 'Free; no in-app purchases listed on the App Store; release notes mention optional donations [[asNewForm]]'],
              ['Privacy label', 'Coarse location, contact info, identifiers and sensitive info linked to you, for app functionality [[asNewForm]]'],
              ['App Store rating', '4.89 from 11,004 ratings, version 11.10.0 (27 October 2026) [[asNewForm]]'],
              ['Google Play', '100K+ downloads, 4.7 from about 9K reviews [[playNewForm]]'],
            ],
          },
          {
            t: 'p',
            x: 'The Phoenix is known for free sober workouts, climbing and running groups. NewForm keeps those events and widens the app to other organizations, so a person in SMART Recovery and a person in a Buddhist recovery group can find their meetings in the same place [[asNewForm]] [[phoenixNewForm]]. Because it shows events near you, it asks for your rough location, and the privacy label also lists sensitive info linked to you [[asNewForm]].',
          },
        ],
      },
      {
        id: 'split',
        h2: 'What 139 written reviews say',
        blocks: [
          {
            t: 'table',
            caption: 'All 139 written US reviews the feed returned on 10 November 2026, dated November 2021 to 4 September 2026 [[asReviewsNov10]]. Shares are ours and rounded.',
            head: ['Stars', 'Reviews', 'Share'],
            rows: [
              ['5 stars', '110', '79%'],
              ['4 stars', '5', '4%'],
              ['3 stars', '6', '4%'],
              ['2 stars', '3', '2%'],
              ['1 star', '15', '11%'],
            ],
          },
          { t: 'h3', x: 'Before and after the rename' },
          {
            t: 'table',
            caption: 'Written reviews before and after the switch from The Phoenix app to NewForm on 25 February 2025 [[phoenixNewForm]] [[asReviewsNov10]]. Counts are ours.',
            head: ['Period', 'Reviews', '1 or 2 stars', 'Share'],
            rows: [
              ['The Phoenix app (Nov 2021 to 24 Feb 2025)', '89', '8', '9%'],
              ['NewForm (25 Feb 2025 to 4 Sep 2026)', '50', '10', '20%'],
            ],
          },
          {
            t: 'p',
            x: 'The low-rated share roughly doubled after the change. Several reviews from March 2025 describe the new app not opening, sign-up emails not arriving, or a new layout that made events harder to browse. One long-time volunteer wrote on 11 February 2026: “The community has been a blessing for me but as much as I’ve tried I can’t get behind this app.” Since then the developer’s release notes list fixes such as smoother event scrolling and saved event filters [[asNewForm]].',
          },
        ],
      },
      {
        id: 'praise',
        h2: 'What the 4 and 5 star reviews praise',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 115 reviews with 4 or 5 stars [[asReviewsNov10]]. A review can count under more than one theme.',
            head: ['Theme', 'Reviews that mention it'],
            rows: [
              ['The community, people, connection or support', '51 of 115'],
              ['Events, classes, workouts, climbing, yoga or hiking', '30 of 115'],
              ['The Phoenix by name', '24 of 115'],
            ],
          },
          {
            t: 'p',
            x: 'The fans are mostly fans of what happens off the app: the events and the people at them. One wrote on 8 June 2026: “So many cool activities online and in person to attend!” Another, on 4 September 2026, adds a detail we could not verify, that for people on a court card “these events are recognized by the courts as a meeting.” If that matters to you, check with your court or probation officer first.',
          },
        ],
      },
      {
        id: 'complaints',
        h2: 'What the 1 and 2 star reviews complain about',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 18 reviews with 1 or 2 stars [[asReviewsNov10]]. These are reviewers’ claims, counted by keyword.',
            head: ['Complaint', 'Low-rated reviews that mention it'],
            rows: [
              ['Bugs, freezing, loading or login problems', '10 of 18'],
              ['Finding events or events nearby', '5 of 18'],
              ['The switch from The Phoenix app or the new design', '4 of 18'],
            ],
          },
          {
            t: 'p',
            x: 'No low-rated review complains about cost, which fits a free app. The problems are technical and about the redesign. If the app gives you trouble, The Phoenix’s FAQ says its events and communities are all inside NewForm now, so it is worth reinstalling rather than looking for the old app [[phoenixNewForm]].',
          },
        ],
      },
      {
        id: 'fit',
        h2: 'Who NewForm fits, and who should look elsewhere',
        blocks: [
          {
            t: 'ul',
            items: [
              '**It fits if** you want to meet sober people in person, through workouts, classes or groups, for free, or want to try several recovery approaches in one place.',
              '**Look elsewhere if** you mainly want a private day counter, or you live somewhere with few events nearby.',
              '**See a doctor first if** you drink heavily or every day. Stopping suddenly can be dangerous.',
            ],
          },
          {
            t: 'p',
            x: 'Compare with [Sober Sidekick](/sobergirl/sober-sidekick-app-review), an online-only community, and the [AA apps](/sobergirl/aa-apps). Many people pair an events app with a private counter. Sober Girl, which we make, is a free day counter with money saved and a Craving SOS that stays on your phone.',
          },
          { t: 'cta', title: 'Pair it with a private counter', x: 'Day counter, money saved and a Craving SOS. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is NewForm the same as The Phoenix app?', a: 'Yes. The Phoenix’s FAQ says The Phoenix app updated automatically to NewForm on 25 February 2025, and Phoenix events and communities are inside NewForm.' },
      { q: 'Is NewForm free?', a: 'Yes. The US App Store listing shows no in-app purchases, and the app describes itself as free with no fees. Release notes mention optional donations.' },
      { q: 'What is on the NewForm app?', a: 'Free sober events in person and online, support groups from organizations including The Phoenix, She Recovers, SMART Recovery and Recovery Dharma, moderated discussion spaces, and a recovery tracker.' },
      { q: 'Is NewForm good?', a: 'It is rated 4.89 from 11,004 App Store ratings, and 79% of its 139 written US reviews are 5 stars. Most praise is for the events and the people; most complaints are about bugs and the redesign.' },
      { q: 'Does NewForm have a sobriety counter?', a: 'It has a Recovery Tracker for marking milestones, according to its listing. It is built around events and groups rather than a counter.' },
    ],
    related: ['sober-sidekick-app-review', 'aa-alternatives', 'aa-apps', 'sober-curious', 'best-sober-tracker-apps'],
    shots: [SHOT_HOME, SHOT_SOS],
  },

  /* ------------------------------------------------------------------ DrinkControl */
  {
    slug: 'drinkcontrol-app-review',
    kicker: 'Reviews',
    sources: [],
    metaTitle: 'DrinkControl App Review: Alcohol Tracker to Drink Less',
    metaDescription:
      'DrinkControl review: an iPhone drink tracker in units, calories and money, rated 4.77, Premium from $11.99 a year. What 500 reviews say, and its limits.',
    h1: 'DrinkControl app review: a drink tracker for cutting back',
    dek: 'DrinkControl is one of the oldest drink trackers on the iPhone. It logs what you drink and turns it into units, calories and money. Here is what is free, what costs extra, and what 500 reviewers say.',
    quickAnswer:
      'DrinkControl is an iPhone app for logging drinks and cutting back, from E-protect, rated 4.77 from 4,378 US App Store ratings and first released in 2011 [[asDrinkControl]]. It turns each drink into standard units or grams of alcohol, calories and money, marks dry days and streaks, and syncs with Apple Health. Widgets, reminders, longer history, custom drinks, export and backup are Premium, listed at $3.99 a month, $11.99 a year or a lifetime purchase from $14.99 [[asDrinkControl]]. Of its 500 latest written reviews, 92% are 4 or 5 stars and 16 are 1 or 2 stars; 96 positive reviews mention drinking less [[asReviewsNov10]]. It is a diary, not a sober counter.',
    keywords: ['drinkcontrol', 'drinkcontrol app', 'drinkcontrol app review', 'drink control app', 'alcohol tracker app', 'drink tracker app', 'drink less app'],
    heroAlt: 'Two app cards side by side, one labeled DrinkControl with a drink log, one labeled Sober Girl with a day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are and what this is',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a sobriety tracker, so weigh our view with that in mind. DrinkControl is built for logging and cutting back rather than stopping, so the two overlap less than it seems. We did not use DrinkControl for this page. Facts come from its listing and written US reviews, read on 10 November 2026.',
          },
        ],
      },
      {
        id: 'listing',
        h2: 'What DrinkControl does, and what is free',
        blocks: [
          {
            t: 'table',
            caption: 'From the US App Store listing and lookup data, read 10 November 2026 [[asDrinkControl]].',
            head: ['', 'Free', 'Premium'],
            rows: [
              ['Logging', 'Log drinks and what you spent; see them on a calendar [[asDrinkControl]]', 'Custom drink types and serving sizes [[asDrinkControl]]'],
              ['Units and limits', 'Converts drinks to standard units or grams of alcohol; low-risk limits [[asDrinkControl]]', '-'],
              ['Dry days', 'Mark dry or sober days and streaks [[asDrinkControl]]', '-'],
              ['Stats', 'Charts and trends for alcohol, calories and money; Apple Health sync [[asDrinkControl]]', 'Stats for past weeks, months, quarters and years; yearly infographic [[asDrinkControl]]'],
              ['Reminders and widgets', '-', 'Home-screen widgets, custom reminders [[asDrinkControl]]'],
              ['Your data', 'Stored on your device, per the description [[asDrinkControl]]', 'CSV export, backup to iCloud or Dropbox [[asDrinkControl]]'],
            ],
          },
          {
            t: 'p',
            x: 'Premium is listed at $3.99 a month or $11.99 a year, with lifetime options from $14.99 to $24.99 and several other similarly named items [[asDrinkControl]]. It is iPhone only, with no Android version and no Apple Watch app listed. Backup is a Premium feature, so on the free tier your history lives only on your phone; at least one reviewer lost theirs after a reset [[asReviewsNov10]].',
          },
        ],
      },
      {
        id: 'split',
        h2: 'The star split of the 500 latest reviews',
        blocks: [
          {
            t: 'table',
            caption: 'The 500 most recent written US reviews, dated 17 December 2019 to 8 November 2026 [[asReviewsNov10]]. Shares are ours and rounded.',
            head: ['Stars', 'Reviews', 'Share'],
            rows: [
              ['5 stars', '404', '81%'],
              ['4 stars', '58', '12%'],
              ['3 stars', '22', '4%'],
              ['2 stars', '7', '1%'],
              ['1 star', '9', '2%'],
            ],
          },
          {
            t: 'p',
            x: 'That is a steady record over seven years: no year has more than 5 low-rated reviews, and 2025 had none in 93 [[asReviewsNov10]]. The high share of 4-star reviews, 12%, is unusual. Many say they like it but want one more feature.',
          },
        ],
      },
      {
        id: 'praise',
        h2: 'What the 4 and 5 star reviews praise',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 462 reviews with 4 or 5 stars [[asReviewsNov10]]. A review can count under more than one theme.',
            head: ['Theme', 'Reviews that mention it'],
            rows: [
              ['Tracking, logging, or seeing how much they drink', '223 of 462'],
              ['Drinking less, cutting back or moderating', '96 of 462'],
              ['Units, calories or money', '72 of 462'],
              ['Dry days, sober days or streaks', '42 of 462'],
              ['Charts, stats or trends', '37 of 462'],
              ['Using it for years', '26 of 462'],
            ],
          },
          {
            t: 'p',
            x: 'The theme is awareness. People log, see the number and drink less. One reviewer wrote on 21 October 2026: “I have been using this app for five years now. Over that period I have reduced my drinking by 40% since I began.” Another, on 28 October 2026: “This app keeps me honest about my consumption.” [[asReviewsNov10]]',
          },
        ],
      },
      {
        id: 'complaints',
        h2: 'What the 1 and 2 star reviews complain about',
        blocks: [
          {
            t: 'p',
            x: 'Only 16 of 500 reviews are 1 or 2 stars [[asReviewsNov10]]. Five are about paying: that the free tier is too limited, or, in January 2026, that pop-ups pushed a lifetime purchase. Four are about bugs or lost data, including a paid user whose history did not survive a phone reset. Three are about units or drink sizes. One reviewer disliked how obvious the app icon is on a shared phone; Premium includes alternate icons [[asDrinkControl]].',
          },
          {
            t: 'ul',
            items: [
              '**Check which units it uses.** It follows health-institution guidelines, but a US standard drink is 14 g of alcohol [[niaaaStandard]] and a UK unit is 8 g [[nhs]]. Make sure the units and limits it shows match the guidance where you live.',
              '**Back up if you rely on the history**, since backup is Premium.',
              '**If you want to stop rather than cut back**, a diary of zero entries is less motivating than a day count.',
            ],
          },
        ],
      },
      {
        id: 'fit',
        h2: 'Who DrinkControl fits, and who should look elsewhere',
        blocks: [
          {
            t: 'ul',
            items: [
              '**It fits if** you are on an iPhone, want to cut back or drink within limits, and like seeing units, calories and money in charts.',
              '**Look elsewhere if** you are on Android, want a free tool with backup, or want to stop drinking altogether and count sober days.',
              '**See a doctor first if** you drink heavily or every day. Cutting down fast can be dangerous too.',
            ],
          },
          {
            t: 'p',
            x: 'For other ways to cut back, see our [Try Dry app review](/sobergirl/try-dry-app-review), [mindful drinking](/sobergirl/mindful-drinking) and [alcohol-free days](/sobergirl/alcohol-free-days) guides. If cutting back turns into stopping, Sober Girl, which we make, counts your days and money from one sober date and is free to start.',
          },
          { t: 'cta', title: 'Ready to count days instead?', x: 'A free day counter with money saved and a Craving SOS. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is DrinkControl free?', a: 'The core logging, units, dry days and charts are free. Widgets, reminders, longer history, custom drinks, export and backup are Premium, listed at $3.99 a month, $11.99 a year or lifetime from $14.99, as of 10 November 2026.' },
      { q: 'Is DrinkControl on Android?', a: 'No. Its App Store listing says it is only for iPhone, and we found no Android version.' },
      { q: 'Is DrinkControl private?', a: 'Its description says your data is on your device only. Its privacy label lists some data collected but not linked to you, such as usage data and diagnostics.' },
      { q: 'Does DrinkControl work for quitting?', a: 'It marks dry and sober days and streaks, but it is built around logging drinks. If you want to stop completely, a sober day counter is a simpler fit.' },
      { q: 'Is DrinkControl good?', a: 'It is rated 4.77 from 4,378 ratings, and 92% of its 500 latest written reviews are 4 or 5 stars. Reviewers say seeing their drinks logged helped them drink less.' },
    ],
    related: ['try-dry-app-review', 'mindful-drinking', 'alcohol-free-days', 'how-much-alcohol-is-too-much-for-women', 'moderation-management'],
    shots: [SHOT_HOME, SHOT_SOS],
  },
];
