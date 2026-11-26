import type { Article, Shot } from '../articles';

// Wave 11 (2026-11-10). Five app-intent pages, picked from free Keyword Planner volumes (US, 9 Nov 2026) and checked
// against existing slugs so none targets the same query as another page:
//   aa-apps              "aa app" 2.9k, "aa meetings app" 1.3k, "meeting guide app" 880, "aa daily reflections app" 390, "aa sober counter" 390
//   sober-dating-apps    "sober dating app" 1k, "loosid" 590, "loosid dating app" 480, "sober dating sites" 260, "sober grid" 210
//   sobriety-gifts       "sobriety gifts" 880, "1 year sober gift" 480, "sobriety anniversary gifts" 390, "for men" 320, "for women" 260
//   sober-time-app-review "sober time app" 590
//   nomo-app-review      "nomo app" 390, "nomo sobriety clock" 40
// SERP read 9 Nov 2026 for each query. Gaps found:
//   AA apps: results are App Store pages only; no page compares the official AA apps with the unofficial ones, who makes
//     each, what each costs, or what their reviewers say.
//   Sober dating: listicles still recommend Sober Grid, which Wikipedia says stopped operating and left the App Store in
//     November 2023; none reports Loosid's written-review split (76% are 1 or 2 stars) or its current prices.
//   Gifts: results are thin, sales-led or spam pages; none says what AA itself says about medallions, or gives gifts by
//     milestone and budget with what to avoid.
//   Sober Time and Nomo: app directories and AI summaries; none counts the recent reviews or dates the pricing and ads.
// Facts come from the App Store listings and lookup API, Google Play pages and the reviews feed, all read 9 Nov 2026.

const SHOT_PRIVATE: Shot = { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' };
const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' };
const SHOT_SHARE: Shot = { file: 'share', alt: 'Sober Girl milestone card reading Day 90 sober, ready to share', title: 'Shareable milestone card', caption: 'A milestone card you can save or share (Plus). Example data.' };
const SHOT_MILESTONES: Shot = { file: 'milestones', alt: 'Sober Girl milestones screen with badges from 1 day to 365 days, seven of nine unlocked', title: 'Milestone badges', caption: 'Nine badges from day 1 to day 365. Example data.' };

export const WAVE11_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ AA apps */
  {
    slug: 'aa-apps',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'AA Apps: Meeting Guide, Everything AA and More (2026)',
    metaDescription:
      'The official AA apps, Meeting Guide and Everything AA, vs unofficial Big Book and step apps: who makes each, cost, privacy, and what 730 reviews say.',
    h1: 'AA apps compared: the official ones and the rest',
    dek: 'Two apps come from Alcoholics Anonymous itself. Many more use AA’s name, texts or steps. Here is who makes each, what it costs, and what its reviewers say.',
    quickAnswer:
      'Alcoholics Anonymous World Services publishes two free apps. Meeting Guide finds meetings: its listing says over 150,000 are listed, refreshed twice a day from more than 500 AA service offices [[asMeetingGuide]]. Everything AA holds the Big Book and the Twelve and Twelve in text and audio, the Daily Reflection, an online meeting finder and a sobriety counter, with optional Supporter purchases and no ads; it is rated 4.93 from 75,064 ratings [[asEverythingAA]]. Other popular apps, such as 12 Steps, My Spiritual Toolkit and Twenty-Four Hours a Day, are made by other companies, and some show ads or charge [[as12Steps]] [[asSpiritualToolkit]] [[asTwentyFour]].',
    keywords: ['aa app', 'aa apps', 'aa meetings app', 'meeting guide app', 'everything aa app', 'aa big book app', 'aa daily reflections app', 'aa sober counter', 'alcoholics anonymous app', 'best aa app'],
    heroAlt: 'Two app cards, one labeled Meeting Guide with a map pin and one labeled Everything AA with an open book, beside a day counter',
    sections: [
      {
        id: 'official',
        h2: 'The two official AA apps',
        blocks: [
          {
            t: 'p',
            x: 'Searching “AA app” brings up dozens of apps with AA in the name. Two list Alcoholics Anonymous World Services, Inc., the body that publishes AA’s literature, as the seller [[asMeetingGuide]] [[asEverythingAA]]. Both are free. (AA’s magazine has its own app too, AA Grapevine, from AA Grapevine, Inc.) Everything else on this page is made by someone else, which is not a mark against it, but it is worth knowing before you share your sober date or your journal with it.',
          },
          {
            t: 'table',
            caption: 'From the US App Store listings and Apple’s lookup data, read 9 November 2026 [[asMeetingGuide]] [[asEverythingAA]].',
            head: ['', 'Meeting Guide', 'Everything AA'],
            rows: [
              ['What it is for', 'Finding in-person and online meetings near you or anywhere [[asMeetingGuide]]', 'Reading and listening: Big Book, 12 and 12, Daily Reflection, Living Sober, pamphlets [[asEverythingAA]]'],
              ['Meetings', 'Over 150,000 listed, refreshed twice daily from more than 500 AA service entities [[asMeetingGuide]]', 'A worldwide online meeting finder [[asEverythingAA]]'],
              ['Sobriety counter', 'No', 'Yes, and it now shows months as well as days [[asEverythingAA]]'],
              ['Cost', 'Free [[asMeetingGuide]]', 'Free, no ads; optional Supporter purchases of $1.99 or $19.99 [[asEverythingAA]]'],
              ['App Store rating', '4.39 from 1,056 ratings [[asMeetingGuide]]', '4.93 from 75,064 ratings [[asEverythingAA]]'],
              ['Privacy, in its own words', 'Location only if you share it; no ad-tracking; usage collected by Google Analytics in aggregate [[asMeetingGuide]]', 'Label: device ID linked to you for analytics; coarse location not linked [[asEverythingAA]]'],
            ],
          },
        ],
      },
      {
        id: 'reviews',
        h2: 'What their reviewers say',
        blocks: [
          {
            t: 'p',
            x: 'We read the latest written US reviews of both on 9 November 2026: 500 for Everything AA, dated 30 March to 7 November 2026, and all 230 the feed holds for Meeting Guide, going back to 2015 [[asReviewsNov9b]]. The two could hardly be more different.',
          },
          {
            t: 'table',
            caption: 'Star split of the latest written US reviews [[asReviewsNov9b]]. Shares are ours and rounded. Written reviews lean more negative than silent ratings.',
            head: ['Stars', 'Everything AA (500)', 'Meeting Guide (230)'],
            rows: [
              ['5 stars', '455 (91%)', '128 (56%)'],
              ['4 stars', '19 (4%)', '24 (10%)'],
              ['3 stars', '8 (2%)', '12 (5%)'],
              ['2 stars', '8 (2%)', '13 (6%)'],
              ['1 star', '10 (2%)', '53 (23%)'],
            ],
          },
          { t: 'h3', x: 'Everything AA: the literature in your pocket' },
          {
            t: 'p',
            x: 'Of the 474 positive Everything AA reviews, 138 mention the Big Book, the audio or the literature, 46 mention meetings, 39 the Daily Reflection and 37 the counter, by our keyword count [[asReviewsNov9b]]. Only 18 of 500 are 1 or 2 stars, and only 2 of those mention money. Two short extracts, copied unchanged: “I love that all my AA tools are right in app. Especially appreciate the audio version of daily refection.” (5 stars, 30 October 2026) and “This keeps AA in my pocket!” (5 stars, 7 November 2026).',
          },
          { t: 'h3', x: 'Meeting Guide: useful, but check the meeting' },
          {
            t: 'p',
            x: 'Meeting Guide’s 66 low-rated reviews are about the data more than the app: 24 mention their area or location, 21 a bug or loading problem, and 19 a meeting that was wrong, outdated or did not exist [[asReviewsNov9b]]. That fits how it works. The app relays listings from local AA offices [[asMeetingGuide]], so a meeting is only as current as the office that lists it. One reviewer wrote on 13 December 2024: “I went to three and non of them existed. I’ve found online meetings tho and those work.” If a meeting matters, call the local intergroup or check its website first.',
          },
        ],
      },
      {
        id: 'others',
        h2: 'Popular AA-style apps from other makers',
        blocks: [
          {
            t: 'table',
            caption: 'From each US App Store listing and Apple’s lookup data, read 9 November 2026. None of these is published by AA World Services.',
            head: ['App', 'Made by', 'What it offers', 'Cost', 'Rating'],
            rows: [
              ['12 Steps • Tools for Recovery', 'Product Growth LLC', 'Big Book text, daily reflections, a community, a counter with milestone coins, a meeting finder [[as12Steps]]', 'Free; subscriptions from $1.99 a month to $29.99 a year, and ad-free passes [[as12Steps]]', '4.82 from 14,912 [[as12Steps]]'],
              ['My Spiritual Toolkit', 'A member in recovery since 1996 (LOOK BEFORE YOU LEAP NET, LLC)', 'Spot-check and nightly inventories, a recovery journal [[asSpiritualToolkit]]', 'Free with premium; no ads; hardship discounts [[asSpiritualToolkit]]', '4.89 from 13,093 [[asSpiritualToolkit]]'],
              ['Twenty-Four Hours a Day', 'Hazelden Publishing', 'A thought, meditation and prayer for each day, plus the Steps and Traditions [[asTwentyFour]]', '$7.99 [[asTwentyFour]]', '4.93 from 28,786 [[asTwentyFour]]'],
            ],
          },
          {
            t: 'p',
            x: 'A privacy note: the 12 Steps listing’s label says usage data and diagnostics are used to track you, and some of that data feeds third-party advertising [[as12Steps]]. Everything AA’s label lists only a device ID linked to you, for analytics [[asEverythingAA]]. If you want the Big Book on your phone without ads, the official app does that for free.',
          },
        ],
      },
      {
        id: 'counter',
        h2: 'An AA sobriety counter, with or without AA',
        blocks: [
          {
            t: 'p',
            x: 'Many people search for an “AA sober counter”. Everything AA has one built in [[asEverythingAA]], and our free [sobriety calculator](/sobergirl/sobriety-calculator) works out your days, months and years from any date. AA groups traditionally mark 24 hours, 30, 60 and 90 days, and then years, with chips or coins, though the colours vary by group [[coinWiki]]; our [sobriety chips](/sobergirl/sobriety-chips) page lets you make a free virtual one.',
          },
          {
            t: 'p',
            x: 'Sober Girl, which we make, is not an AA app and has no step work or meetings. It is a private day counter for women, with money saved, a Craving SOS for the hard hour and milestone badges at the same points many groups use. Some people use it alongside meetings, and some instead of them. If AA is not for you, our [AA alternatives](/sobergirl/aa-alternatives) guide covers SMART Recovery, Women for Sobriety and others.',
          },
          { t: 'cta', title: 'Count your days privately', x: 'A free day counter with money saved, a Craving SOS and milestone badges. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is the official AA app?', a: 'There are two, both free and both published by Alcoholics Anonymous World Services, Inc.: Meeting Guide, for finding meetings, and Everything AA, for the Big Book, the Twelve and Twelve, the Daily Reflection, an online meeting finder and a sobriety counter.' },
      { q: 'Is the Meeting Guide app free?', a: 'Yes. Its listing says it is free of charge and has no ad-tracking. Meetings come from more than 500 local AA offices and are refreshed twice a day, so check with the local office if a listing looks wrong.' },
      { q: 'Is there an AA app with the Big Book?', a: 'Yes. Everything AA, from AA World Services, has the Big Book in text and audio, free with no ads. Unofficial apps such as 12 Steps • Tools for Recovery also include it, some with subscriptions or ads.' },
      { q: 'Does the AA app have a sobriety counter?', a: 'Everything AA does. Meeting Guide does not. You can also use a free sobriety calculator in your browser, or a separate counter app.' },
      { q: 'Is the Everything AA app really from AA?', a: 'Its App Store seller is Alcoholics Anonymous World Services, Inc., the same as Meeting Guide. It is free with no ads, and lists two optional Supporter purchases.' },
      { q: 'What is the AA daily reflections app?', a: 'The Daily Reflection is included in Everything AA, and Meeting Guide reviewers say it shows there too. Twenty-Four Hours a Day, a different daily book from Hazelden, is a separate $7.99 app.' },
    ],
    related: ['aa-alternatives', 'sobriety-chips', 'sobriety-calculator', 'best-sober-tracker-apps', 'sobriety-milestones', 'newform-app-review', 'sober-companion'],
    shots: [SHOT_HOME, SHOT_MILESTONES],
  },

  /* ------------------------------------------------------------------ Sober dating apps */
  {
    slug: 'sober-dating-apps',
    kicker: 'Comparison',
    sources: [],
    metaTitle: 'Sober Dating Apps in 2026: Loosid, Bumble and What Shut Down',
    metaDescription:
      'Sober dating apps checked Nov 2026: Loosid’s prices and why 76% of its written reviews are 1 or 2 stars, Bumble’s Sober badge, and why Sober Grid is gone.',
    h1: 'Sober dating apps: what is actually out there in 2026',
    dek: 'Most lists of sober dating apps were written years ago. We checked what is still on the App Store, what it costs, and what its users say.',
    quickAnswer:
      'The main sober dating app is Loosid Sober Dating: free to join, with paid plans from $9.99 a week to $119.99 a year, rated 4.42 from 3,956 App Store ratings [[asLoosidDating]]. Its written reviews are much harsher: of 178, 76% are 1 or 2 stars, mostly about fake or scam profiles, the cost, and too few people nearby [[asReviewsNov9b]]. Sober Grid, still on many lists, stopped operating and left the App Store in November 2023 [[soberGridWiki]]. The other route is a mainstream app: Bumble lets you add a Sober badge to your profile [[bumbleSober]].',
    keywords: ['sober dating app', 'sober dating apps', 'loosid', 'loosid dating app', 'sober dating sites', 'sober grid', 'loosid review', 'best sober dating app', 'dating app for sober people'],
    heroAlt: 'Two speech bubbles with a heart between them, beside a glass of sparkling water and a day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl, which is not a dating app',
            x: 'Sober Girl is a private sobriety tracker with no dating or community, so we do not compete with these apps. We did not use them for this page. Facts come from their store listings and public reviews, read on 9 November 2026. Reviews are claims by individual people that we could not check.',
          },
        ],
      },
      {
        id: 'options',
        h2: 'The options, checked November 2026',
        blocks: [
          {
            t: 'table',
            caption: 'From US App Store and Google Play listings, read 9 November 2026 [[asLoosidDating]] [[asLoosid]] [[playLoosid]], Bumble’s own page [[bumbleSober]] and Wikipedia on Sober Grid [[soberGridWiki]].',
            head: ['Option', 'What it is', 'Cost', 'Status'],
            rows: [
              ['Loosid Sober Dating', 'A dating-only app: match with sober singles nearby, chat, prompts such as “My idea of a perfect Sober Saturday” [[asLoosidDating]]', 'Free to join; Dating Pro and Premium plans listed from $9.99 a week to $119.99 a year [[asLoosidDating]]', 'Active. 4.42 from 3,956 App Store ratings; 3.6 on Google Play, 100K+ downloads [[asLoosidDating]] [[playLoosid]]'],
              ['Loosid Recovery & Sober App', 'The same company’s community app: counter, groups, events, and a dating section [[asLoosid]]', 'Free; Dating Pro listed at $19.99 a month, plus other plans [[asLoosid]]', 'Active. 4.67 from 7,236 App Store ratings [[asLoosid]]'],
              ['Bumble', 'A mainstream app with a Sober badge you can add under Drinking [[bumbleSober]]', 'Free, with paid tiers', 'Active'],
              ['Sober Grid', 'A sober social network, often listed as a dating option', 'n/a', 'No longer operating; unpublished from the App Store in November 2023 [[soberGridWiki]]'],
            ],
          },
          {
            t: 'p',
            x: 'Two Loosid apps can be confusing. The dating app is only for dating. The recovery app is a social network with a sober counter, groups and events, and it also has a dating section with its own paid plan [[asLoosid]]. If you want to meet people as friends first, the community app may suit you better.',
          },
        ],
      },
      {
        id: 'loosid-reviews',
        h2: 'What Loosid Dating’s reviewers say',
        blocks: [
          {
            t: 'p',
            x: 'Loosid Sober Dating’s average rating, 4.42, is good. Its written reviews are not. Apple’s feed returned all 178 written US reviews on 9 November 2026, dated September 2023 to 7 November 2026, and 136 of them, 76%, are 1 or 2 stars [[asReviewsNov9b]]. We cannot say why the rating and the written reviews differ so much; most ratings come with no text, and people with a complaint are more likely to write.',
          },
          {
            t: 'table',
            caption: 'Star split of all 178 written US reviews [[asReviewsNov9b]]. Shares are ours and rounded.',
            head: ['Stars', 'Reviews', 'Share'],
            rows: [
              ['5 stars', '22', '12%'],
              ['4 stars', '6', '3%'],
              ['3 stars', '14', '8%'],
              ['2 stars', '29', '16%'],
              ['1 star', '107', '60%'],
            ],
          },
          {
            t: 'table',
            caption: 'Keyword counts across the 136 reviews with 1 or 2 stars [[asReviewsNov9b]]. One review can count under several themes. These are claims, not findings.',
            head: ['Complaint', 'Low-rated reviews that mention it'],
            rows: [
              ['Paying, the price or the subscription', '54 of 136'],
              ['Fake profiles, scammers or bots', '53 of 136'],
              ['Crashes, errors or features that fail', '40 of 136'],
              ['Too few people nearby, or old and inactive profiles', '30 of 136'],
              ['Trouble deleting the account or cancelling', '13 of 136'],
            ],
          },
          {
            t: 'p',
            x: 'The pattern has held: 51 of 62 written reviews in 2024, 48 of 59 in 2025 and 34 of 47 so far in 2026 are 1 or 2 stars [[asReviewsNov9b]]. The happy reviewers describe the thing the app is for. One wrote on 21 June 2026: “i was so sick of having to explain why i don’t drink on regular dating apps, so finding this was a lifesaver.” The unhappy ones describe a small pool. One wrote on 23 October 2026: “The app has a very limited number of real members. It’s overrun by fake accounts.”',
          },
        ],
      },
      {
        id: 'safety',
        h2: 'Dating safely when you are sober',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Watch for romance scams.** Reviewers on every dating app report them. Never send money, gift cards or crypto to someone you have not met, however long you have talked.',
              '**Try a free week before paying.** Loosid’s developer says you can like, match and chat for free [[asLoosidDating]]; see how many real, active people are near you before you subscribe.',
              '**If you subscribe on iPhone, cancel in your Apple account**, not only by deleting the app [[appleCancel]].',
              '**Pick a first date with no bar in sight.** Coffee, a walk, a climbing gym. It also tells you quickly whether someone respects that you do not drink.',
              '**Early sobriety is a lot.** Many people in recovery wait until their footing is steadier before dating. There is no rule, but it is worth asking yourself honestly.',
            ],
          },
        ],
      },
      {
        id: 'mainstream',
        h2: 'Or use a mainstream app and say it up front',
        blocks: [
          {
            t: 'p',
            x: 'A sober app has a small pool. A mainstream app has a big one with more people who drink. Bumble’s Sober badge lets you put it on your profile so people who care can find you [[bumbleSober]]. Being clear on your profile filters out people who would push you to drink, and saves the conversation on the first date. Whichever you use, keep your own count somewhere private. Sober Girl, our app, is a free day counter that stays on your phone and asks for no account.',
          },
          { t: 'cta', title: 'Keep your count private', x: 'A free day counter with money saved and a Craving SOS. No account, no profile, no feed.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is the best sober dating app?', a: 'Loosid Sober Dating is the main app built for it, rated 4.42 on the App Store. Its written reviews are mostly negative, about fake profiles, price and few people nearby, so try it free first. Bumble’s Sober badge is the mainstream alternative.' },
      { q: 'Is Loosid free?', a: 'You can join free. Its App Store listing shows paid Dating Pro and Premium plans from $9.99 a week to $119.99 a year. The developer says liking, matching and chatting are free; some reviewers say key features need a plan.' },
      { q: 'Is Sober Grid still available?', a: 'No. Wikipedia says Sober Grid is no longer operational and was unpublished from the Apple App Store in November 2023, and we could not find it in a US App Store search on 9 November 2026.' },
      { q: 'Are there sober dating sites as well as apps?', a: 'Most sober dating has moved to apps. Loosid is app-based. On mainstream sites and apps, adding that you do not drink to your profile does the same job.' },
      { q: 'Is Loosid legit?', a: 'It is a real app from Loosid App LLC with 100,000+ Google Play downloads. But of its 178 written App Store reviews, 53 of the 136 low-rated ones mention fake profiles, scammers or bots, so treat matches with care.' },
    ],
    related: ['sober-curious', 'sobriety-app-with-journal', 'best-sober-tracker-apps', 'sober-holidays', 'sober-sidekick-app-review'],
    shots: [SHOT_PRIVATE, SHOT_HOME],
  },

  /* ------------------------------------------------------------------ Sobriety gifts */
  {
    slug: 'sobriety-gifts',
    kicker: 'Guide',
    sources: [],
    metaTitle: 'Sobriety Gifts: Ideas by Milestone, and What to Avoid',
    metaDescription:
      'Sobriety gift ideas for 30 days, 90 days, 1 year and 5 years, for men and women, from free to splurge. What AA says about medallions, and gifts to avoid.',
    h1: 'Sobriety gifts: ideas by milestone, and what to avoid',
    dek: 'The best sobriety gift says “I see how hard you worked”. Here are ideas for each milestone and budget, the history of the chip, and a few things that land badly.',
    quickAnswer:
      'A good sobriety gift marks the effort, not the drinking. Classic picks are an engraved medallion or chip for the anniversary (AA itself does not make or sell them; groups buy them from outside sellers) [[aaChipsFaq]], a journal, a book, an experience you can share, or something for the new hobbies sobriety makes room for. A handwritten note naming what you have noticed often matters most. Avoid anything with alcohol, bar or wine themes, and ask before giving non-alcoholic beer or wine, which some people in recovery avoid. Free ideas: a digital chip, or a card with the exact day count.',
    keywords: ['sobriety gifts', 'sober gifts', '1 year sober gift', 'sobriety anniversary gifts', 'sobriety gifts for men', 'sobriety gifts for women', 'gifts for recovering alcoholics', 'sober anniversary gift', '5 year sobriety gift'],
    heroAlt: 'A wrapped gift box with a bronze sobriety medallion on top and a small sprig of flowers',
    sections: [
      {
        id: 'principles',
        h2: 'What makes a sobriety gift land',
        blocks: [
          {
            t: 'ul',
            items: [
              '**It is about them, not about alcohol.** The milestone is the occasion; their life is the subject.',
              '**It is specific.** “For your first year” beats a generic recovery slogan.',
              '**It fits how public they are.** Some people celebrate loudly; others would hate a “sober” T-shirt at work. If they are private, keep it private.',
              '**It comes with words.** A note that says what you have seen change, more patience, earlier mornings, a laugh you missed, is the part people keep.',
            ],
          },
        ],
      },
      {
        id: 'by-milestone',
        h2: 'Gift ideas by milestone',
        blocks: [
          {
            t: 'table',
            caption: 'Ideas, not rules. AA groups commonly mark 24 hours, 30, 60 and 90 days, then each year, but customs vary by group [[coinWiki]].',
            head: ['Milestone', 'Low-key ideas', 'Bigger ideas'],
            rows: [
              ['30 days', 'A card with the exact day count, a good journal, their favourite alcohol-free drink in a nice glass (ask first)', 'A class they mentioned wanting to try'],
              ['90 days', 'A book they would enjoy, a plant that grows with them, a digital or printed milestone card', 'A day out, a concert, a spa day'],
              ['6 months', 'A framed photo from the last six months, a subscription to something they use daily', 'Gear for a new hobby: running shoes, a camera, art supplies'],
              ['1 year', 'An engraved medallion or a keychain with the date, a letter from the people closest to them', 'A trip or weekend away, engraved jewellery, a watch'],
              ['5 years and up', 'A milestone medallion in a display case, a photo book of the years', 'Something lasting: a piece of art, a tree planted in their name'],
            ],
          },
          {
            t: 'p',
            x: 'If you want words to go with the gift, our [sobriety anniversary messages](/sobergirl/sobriety-anniversary-messages) page has lines for each milestone, and what not to say.',
          },
        ],
      },
      {
        id: 'medallions',
        h2: 'Medallions and chips: what AA says',
        blocks: [
          {
            t: 'p',
            x: 'The medallion is the classic one-year gift, and it is easy to assume AA makes it. It does not. AA’s own FAQ says neither its General Service Office nor AA produces, distributes or sells chips, coins or medallions; groups and members buy them from outside sources [[aaChipsFaq]]. So any “AA medallion” you buy online is from a private seller, and an engraved one with their date and initials is a fine gift.',
          },
          {
            t: 'p',
            x: 'Colours and intervals vary by group, so if they belong to one, match its custom [[coinWiki]]. One myth worth knowing: there is a story that bars give a free drink for an AA medallion. Snopes looked into it and found no such practice [[snopesMedallion]].',
          },
          {
            t: 'p',
            x: 'For a free version, our [sobriety chip maker](/sobergirl/sobriety-chips) makes a virtual chip with their sober date that you can download and send.',
          },
        ],
      },
      {
        id: 'for-whom',
        h2: 'For men, for women, for someone private',
        blocks: [
          {
            t: 'p',
            x: 'Searches split gifts by gender, but the better split is by person. Think about what they have started doing since they stopped. Someone who now runs on Saturday mornings will use good socks more than a slogan mug. Someone who reads at night where they used to drink will use a book light. A man who never talks about it may value a quiet engraved keychain more than a party. A woman who has gone public about sobriety may love a piece of recovery jewellery she can wear.',
          },
          {
            t: 'p',
            x: 'If they are private about it, give something that does not announce itself, and say the meaning in the card. If you are not sure they want the milestone marked at all, ask, or just tell them you are proud of them.',
          },
        ],
      },
      {
        id: 'avoid',
        h2: 'Gifts to avoid',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Anything alcohol-themed:** wine glasses, a bar cart, beer-scented candles, “wine o’clock” jokes, even as irony.',
              '**Non-alcoholic beer, wine or spirits without asking.** Some people in recovery enjoy them; others steer clear of anything that tastes like the old drink. The evidence is mixed, as our [non-alcoholic beer](/sobergirl/non-alcoholic-beer) guide explains.',
              '**Gifts that put them on show** if they are private about recovery, such as a loud “sober” T-shirt.',
              '**Money with strings or a test.** A gift is not a reward for good behaviour or a bet on the next year.',
              '**A gift that centres you.** “You owe it to us” notes miss the point. The year was theirs.',
            ],
          },
        ],
      },
      {
        id: 'free',
        h2: 'Free and digital ideas',
        blocks: [
          {
            t: 'ul',
            items: [
              '**A virtual chip** with their date, from our [chip maker](/sobergirl/sobriety-chips).',
              '**The exact count.** Our [sobriety calculator](/sobergirl/sobriety-calculator) gives their days, months and hours, which makes a striking card: “Today is your 8,760th hour.”',
              '**A printed calendar** of the year with every day crossed off, from our [printable sobriety calendar](/sobergirl/sobriety-calendar).',
              '**Your time.** Cook dinner, take the walk, go to the meeting with them if they want company.',
            ],
          },
          {
            t: 'p',
            x: 'If the person is just starting out, the most useful gift may be a way to keep count. Sober Girl, our app, is a free private day counter with money saved, milestone badges, and shareable milestone cards in Plus.',
          },
          { t: 'cta', title: 'A free day counter to share', x: 'Days, money saved, milestone badges and a Craving SOS. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is a good gift for 1 year sober?', a: 'An engraved medallion or keychain with the date, a letter from people close to them, or an experience you can share, such as a trip or a concert. Pair it with a note about what you have seen change.' },
      { q: 'Does AA give out medallions?', a: 'Many AA groups give chips or medallions at meetings, but AA itself does not make or sell them. Its FAQ says groups and members buy them from outside sources, so medallions sold online are from private sellers.' },
      { q: 'What should you not give someone in recovery?', a: 'Anything with alcohol or bar themes, and non-alcoholic drinks unless you know they like them, since some people find them a trigger. Avoid gifts that make their recovery public if they keep it private.' },
      { q: 'What are good sobriety gifts for men?', a: 'Think about what he has started doing since he stopped: gear for a new hobby, a quiet engraved keychain or medallion, a watch, or a day doing something together. The milestone matters more than the gender.' },
      { q: 'What is a free sobriety gift?', a: 'A virtual chip with their sober date, a card with their exact day or hour count, a printed calendar of the year, or simply your time and a note saying you are proud of them.' },
    ],
    related: ['sobriety-anniversary-messages', 'sobriety-chips', 'sobriety-milestones', '1-year-sober'],
    shots: [SHOT_SHARE, SHOT_MILESTONES],
  },

  /* ------------------------------------------------------------------ Sober Time app review */
  {
    slug: 'sober-time-app-review',
    kicker: 'Reviews',
    sources: [],
    metaTitle: 'Sober Time App Review: What 500 Recent Reviewers Say (2026)',
    metaDescription:
      'Sober Time app review: 4.85 from 43K ratings, free with ads, Premium from $29.99 a year. What 500 recent reviews praise, and why 68% of complaints are ads.',
    h1: 'Sober Time app review: what 500 recent reviewers say',
    dek: 'Sober Time is one of the most-rated sobriety counters. Here is what its listing says about price and ads, how its recent reviews split, and what people praise and complain about.',
    quickAnswer:
      'Sober Time is a free sobriety counter from Sociosoftware LLC, rated 4.85 from 43,359 US App Store ratings [[asSoberTimeNov9]]. It tracks any number of habits to the second, with goals, daily messages, a community forum and money saved [[asSoberTime]]. It shows ads, and Premium costs $4.99 a month or $29.99 to $49.99 a year [[asSoberTimeNov9]]. Of its 500 latest written reviews, 82% are 4 or 5 stars and 13% are 1 or 2 stars. The praise is about the live counter and the daily motivation. The complaints are mostly about ads: 45 of the 66 low-rated reviews mention them, 13 say the ads were for gambling, and some say the widget moved behind the paywall [[asReviewsNov9b]].',
    keywords: ['sober time app review', 'sober time app', 'sober time app reviews', 'is sober time app free', 'sober time premium', 'sober time ads', 'sober time sobriety counter review'],
    heroAlt: 'Two app cards side by side, one labeled Sober Time with a live counter, one labeled Sober Girl with a day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are and what this is',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a competing counter, so weigh our view with that in mind. We did not use Sober Time for this page. Everything below comes from its public listings and written US reviews, read on 9 November 2026. We counted stars and tallied keywords ourselves. Reviews are claims by individual people, which we have not checked.',
          },
        ],
      },
      {
        id: 'listing',
        h2: 'What Sober Time is, from its listing',
        blocks: [
          {
            t: 'table',
            caption: 'From the US App Store listing and lookup data [[asSoberTime]] [[asSoberTimeNov9]] and the US Google Play listing [[playDataNov9]], read 9 November 2026.',
            head: ['', 'Sober Time'],
            rows: [
              ['Made by', 'Sociosoftware LLC [[asSoberTimeNov9]]'],
              ['What it does', 'Tracks any number of addictions to the second, with goals, daily motivational messages, relapse notes, money saved and a community forum you can browse without an account [[asSoberTime]]'],
              ['Cost', 'Free with ads. Premium: $4.99 a month, or $29.99, $39.99 or $49.99 a year as listed [[asSoberTimeNov9]]'],
              ['Ads and tracking', 'The age rating lists Advertising; the privacy label says identifiers are used to track you and a device ID is used for third-party advertising [[asSoberTimeNov9]]'],
              ['App Store rating', '4.85 from 43,359 ratings, version 4.4.10 [[asSoberTimeNov9]]'],
              ['Google Play', '1M+ downloads, 4.8, contains ads and in-app purchases [[playDataNov9]]'],
              ['Devices', 'iPhone, iPad, Mac with Apple silicon, Apple Vision and Apple Watch [[asSoberTimeNov9]]'],
            ],
          },
        ],
      },
      {
        id: 'split',
        h2: 'The star split of the 500 latest reviews',
        blocks: [
          {
            t: 'table',
            caption: 'The 500 most recent written US reviews, dated 22 December 2024 to 7 November 2026 [[asReviewsNov9b]]. Shares are ours and rounded.',
            head: ['Stars', 'Reviews', 'Share'],
            rows: [
              ['5 stars', '382', '76%'],
              ['4 stars', '27', '5%'],
              ['3 stars', '25', '5%'],
              ['2 stars', '21', '4%'],
              ['1 star', '45', '9%'],
            ],
          },
          { t: 'h3', x: 'Quarter by quarter' },
          {
            t: 'table',
            caption: 'Written reviews per quarter, how many were 1 or 2 stars, and how many of those mention ads [[asReviewsNov9b]]. Counts are ours. 2026 Q4 runs to 7 November.',
            head: ['Quarter', 'Reviews', '1 or 2 stars', 'Of those, about ads'],
            rows: [
              ['2025 Q1', '88', '17 (19%)', '15'],
              ['2025 Q2', '54', '7 (13%)', '6'],
              ['2025 Q3', '56', '3 (5%)', '2'],
              ['2025 Q4', '82', '9 (11%)', '6'],
              ['2026 Q1', '71', '10 (14%)', '7'],
              ['2026 Q2', '52', '7 (13%)', '3'],
              ['2026 Q3', '66', '8 (12%)', '3'],
              ['2026 Q4 (to 7 Nov)', '22', '2 (9%)', '1'],
            ],
          },
          {
            t: 'p',
            x: 'Early 2025 was the low point, with 17 low-rated reviews in one quarter, 15 of them about ads. Since then the share has settled around one in eight, and ads make up a smaller part of the complaints. In July 2026 a new complaint appeared: four reviews that month say the home-screen widget, which they had used for free, now needed Premium [[asReviewsNov9b]].',
          },
        ],
      },
      {
        id: 'praise',
        h2: 'What the 4 and 5 star reviews praise',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 409 reviews with 4 or 5 stars [[asReviewsNov9b]]. A review can count under more than one theme.',
            head: ['Theme', 'Reviews that mention it'],
            rows: [
              ['The counter, the clock or tracking days', '148 of 409'],
              ['Daily messages, quotes, questions or motivation', '77 of 409'],
              ['Ads, even in a positive review', '17 of 409'],
              ['The community or forum', '15 of 409'],
              ['The widget', '10 of 409'],
            ],
          },
          {
            t: 'p',
            x: 'People like Sober Time for the counter itself: watching seconds and days add up, often for years. One reviewer wrote on 7 November 2026: “I have been sober for two years and this keeps me on track.” Another, on 2 November 2026, found it through peer support: “Sober Time was suggested to me by my peer support person”. The daily messages are the second theme. The forum comes up less than you might expect.',
          },
        ],
      },
      {
        id: 'complaints',
        h2: 'What the 1 and 2 star reviews complain about',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 66 reviews with 1 or 2 stars [[asReviewsNov9b]]. These are reviewers’ claims, counted by keyword.',
            head: ['Complaint', 'Low-rated reviews that mention it'],
            rows: [
              ['Ads, pop-ups or full-screen ads', '45 of 66 (68%)'],
              ['Ads for gambling, including Kalshi', '13 of 66'],
              ['Paying, Premium or a paywall', '12 of 66'],
              ['The widget moving behind the paywall', '6 of 66'],
            ],
          },
          {
            t: 'p',
            x: 'The gambling ads stand out. Thirteen low-rated reviewers say an app for people with addictions showed them betting ads, and several of them use the app to quit gambling. One wrote on 18 June 2026: “Pretty messed up that the ads on an app targeted towards people with addiction issues are for gambling.” We cannot verify which ads anyone saw, but if gambling is one of your triggers, that is worth knowing before you install it, or a reason to pay for Premium or pick an ad-free counter.',
          },
          {
            t: 'p',
            x: 'The widget change caused the most anger per review. On 4 July 2026 one reviewer wrote: “I’d gladly pay like $10 one time, but there’s no way I’m paying $30 a year for widget access.” [[asReviewsNov9b]]',
          },
        ],
      },
      {
        id: 'fit',
        h2: 'Who Sober Time fits, and who should look elsewhere',
        blocks: [
          {
            t: 'ul',
            items: [
              '**It fits if** you want a precise live counter for several habits, like daily motivation, and do not mind ads or will pay for Premium.',
              '**Look elsewhere if** ads bother you, gambling ads could be a trigger, or you want a free home-screen widget.',
              '**See a doctor first if** you drink heavily or every day. Stopping suddenly can be dangerous.',
            ],
          },
          {
            t: 'p',
            x: 'For other options see [Sober Time alternatives](/sobergirl/sober-time-alternative) and our [Nomo app review](/sobergirl/nomo-app-review), a free counter with no in-app purchases. Sober Girl, which we make, is a private day counter with no ads, a Craving SOS and money saved, free to start.',
          },
          { t: 'cta', title: 'Try a counter with no ads', x: 'Day counter, money saved and a Craving SOS with a 10-minute timer. No ads, no account.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is the Sober Time app free?', a: 'Yes, with ads. Premium is listed at $4.99 a month, or $29.99, $39.99 or $49.99 a year, on the US App Store as of 9 November 2026.' },
      { q: 'Does Sober Time have ads?', a: 'Yes. Its age rating lists Advertising, its privacy label lists a device ID used for third-party advertising, and Google Play says it contains ads. Ads are the top complaint in its low-rated reviews.' },
      { q: 'Does Sober Time show gambling ads?', a: 'Thirteen of its 66 recent low-rated reviews say they saw gambling ads, some naming Kalshi. We could not verify this. If gambling is a trigger for you, consider Premium or an ad-free counter.' },
      { q: 'Is the Sober Time widget free?', a: 'Several reviewers in July 2026 said the widget they had used free now needed Premium. Check in the app before relying on it.' },
      { q: 'Is Sober Time good?', a: 'Most reviewers think so: it is rated 4.85 from 43,359 ratings, and 82% of its 500 latest written reviews are 4 or 5 stars. Fans praise the precise counter and the daily messages.' },
    ],
    related: ['sober-time-alternative', 'nomo-app-review', 'nomo-vs-sober-time', 'sober-girl-vs-sober-time', 'sobriety-counter', 'i-am-sober-app-reviews', 'free-sobriety-tracker-app'],
    shots: [SHOT_HOME, SHOT_PRIVATE],
  },

  /* ------------------------------------------------------------------ Nomo app review */
  {
    slug: 'nomo-app-review',
    kicker: 'Reviews',
    sources: [],
    metaTitle: 'Nomo App Review: Free Sobriety Clocks, 500 Reviews Read',
    metaDescription:
      'Nomo sobriety clocks review: free, no in-app purchases, made by one person in recovery, 97% five-star in 500 recent reviews. Complaints and who it suits.',
    h1: 'Nomo app review: free sobriety clocks, from 500 reviews',
    dek: 'Nomo is a free sobriety clock app built by one developer in recovery. Its reviews are almost all five stars. Here is what it does, what people love, and the few problems they report.',
    quickAnswer:
      'Nomo is a free sobriety clock app with no in-app purchases on the US App Store, rated 4.79 from 16,959 ratings [[asNomoNov9]]. Its developer, Parker, says he made it as a tool for his own recovery [[asNomo]]. You can run as many private clocks as you want, and add accountability partners, an encouragement wall, milestone tokens, journaling and check-ins if you want them [[asNomo]]. Of its 500 latest written reviews, 97% are 5 stars and only 5 are 1 or 2 stars [[asReviewsNov9b]]. The Android version shows ads [[playDataNov9]], and home-screen widgets are a separate $1.99 app [[asNomoNov9]].',
    keywords: ['nomo app review', 'nomo app', 'nomo sobriety clock', 'nomo sobriety clocks review', 'is nomo app free', 'nomo app reviews', 'nomo sobriety app'],
    heroAlt: 'Two app cards side by side, one labeled Nomo with several clocks, one labeled Sober Girl with a day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are and what this is',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a competing counter. We did not use Nomo for this page. Everything below comes from its public listings and written US reviews, read on 9 November 2026. We counted stars and tallied keywords ourselves. Reviews are claims by individual people, which we have not checked.',
          },
        ],
      },
      {
        id: 'listing',
        h2: 'What Nomo is, from its listing',
        blocks: [
          {
            t: 'table',
            caption: 'From the US App Store listing and lookup data [[asNomo]] [[asNomoNov9]] and the US Google Play listing [[playDataNov9]], read 9 November 2026.',
            head: ['', 'Nomo - Sobriety Clocks'],
            rows: [
              ['Made by', 'One developer in recovery, Parker; the seller is listed as Anthony Stech [[asNomo]] [[asNomoNov9]]'],
              ['What it does', 'As many sobriety clocks as you want, private by default, with optional accountability partners, an encouragement wall, milestone tokens, journaling, daily check-ins and refocus exercises [[asNomo]]'],
              ['Cost', 'Free; no in-app purchases listed on the App Store. Nomo Widgets is a separate $1.99 app [[asNomoNov9]]'],
              ['App Store rating', '4.79 from 16,959 ratings, version 8.1.9 (23 October 2026) [[asNomoNov9]]'],
              ['Google Play', '100K+ downloads, 4.8, contains ads [[playDataNov9]]'],
            ],
          },
          {
            t: 'p',
            x: 'The name is short for “No More”. The idea is simple: a clock for each hurt, habit or hang-up, which counts until you stop it [[asNomo]]. Everything social is optional, so it works as a private counter or as a small support network.',
          },
        ],
      },
      {
        id: 'split',
        h2: 'The star split of the 500 latest reviews',
        blocks: [
          {
            t: 'table',
            caption: 'The 500 most recent written US reviews, dated 9 November 2025 to 8 November 2026 [[asReviewsNov9b]]. Shares are ours and rounded.',
            head: ['Stars', 'Reviews', 'Share'],
            rows: [
              ['5 stars', '484', '97%'],
              ['4 stars', '9', '2%'],
              ['3 stars', '2', 'under 1%'],
              ['2 stars', '2', 'under 1%'],
              ['1 star', '3', '1%'],
            ],
          },
          {
            t: 'p',
            x: 'That is the most one-sided split of any sober app we have counted. For comparison, 5-star shares in the latest written reviews were 74% for I Am Sober and 58% for Reframe in October 2026 [[asReviewStarsOct26]], and 76% for Sober Time in November [[asReviewsNov9b]]. A free app with no paywall removes the most common complaint in this category, which is paying.',
          },
          {
            t: 'p',
            x: 'Volume was highest in November 2025 (91 reviews), January 2026 (79) and December 2025 (62), and has fallen since, to 8 in October 2026 [[asReviewsNov9b]].',
          },
        ],
      },
      {
        id: 'praise',
        h2: 'What reviewers praise',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 493 reviews with 4 or 5 stars [[asReviewsNov9b]]. A review can count under more than one theme.',
            head: ['Theme', 'Reviews that mention it'],
            rows: [
              ['Clocks, counting or tracking days', '237 of 493'],
              ['Simple or easy to use', '109 of 493'],
              ['Community, encouragement, partners or accountability', '97 of 493'],
              ['Free, no ads or donations', '61 of 493'],
              ['Using it for years', '43 of 493'],
              ['Tracking more than one habit', '41 of 493'],
              ['Tokens, chips or milestones', '11 of 493'],
            ],
          },
          {
            t: 'p',
            x: 'The same words recur: simple, free, clocks, accountability. Many reviews thank the developer by name. One wrote on 22 October 2026: “Early recovery was day by day then month by month and I still check to see what day im on every once in a while.” Another, on 2 November 2026: “Not only is the layout for this app incredibly clean and well thought out, for myself and I can imagine many other users it has been life-changing in many ways.”',
          },
        ],
      },
      {
        id: 'complaints',
        h2: 'The few complaints',
        blocks: [
          {
            t: 'p',
            x: 'Only 5 of 500 recent reviews are 1 or 2 stars, so these are anecdotes rather than patterns [[asReviewsNov9b]]. In November 2025, three reviewers reported that a deleted clock came back, that days rolled over at 11:01 pm after the clock change, and that they were asked to log in and could not remember which email they had used. In November 2026, one reviewer was stuck in a loop creating a clock, and another found it “way too involved” and wanted only a start date and chips.',
          },
          {
            t: 'ul',
            items: [
              '**Remember the email you sign in with**, and write your sober dates down somewhere else too.',
              '**Check your day count after a clock change** in spring and autumn.',
              '**On Android, expect ads** [[playDataNov9]].',
            ],
          },
        ],
      },
      {
        id: 'fit',
        h2: 'Who Nomo fits, and who should look elsewhere',
        blocks: [
          {
            t: 'ul',
            items: [
              '**It fits if** you want a free counter with no paywall on iPhone, track more than one habit, or want an accountability partner who gets a nudge when you are tempted.',
              '**Look elsewhere if** you want widgets without buying a second app, no ads on Android, or a single-purpose counter with as few screens as possible.',
              '**See a doctor first if** you drink heavily or every day. Stopping suddenly can be dangerous.',
            ],
          },
          {
            t: 'p',
            x: 'See [Nomo alternatives](/sobergirl/nomo-alternative) and our [Sober Time app review](/sobergirl/sober-time-app-review) for a comparison. Sober Girl, which we make, is a single-purpose private counter for women with money saved and a Craving SOS, free to start.',
          },
          { t: 'cta', title: 'A simple, private counter', x: 'One sober date, a day count, money saved and a Craving SOS. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is the Nomo app free?', a: 'Yes. The US App Store listing shows it free with no in-app purchases. Home-screen widgets come from a separate app, Nomo Widgets, which costs $1.99. The Android version shows ads.' },
      { q: 'Is Nomo a good sobriety app?', a: 'Its reviewers think so: 97% of its 500 latest written US reviews are 5 stars, and it is rated 4.79 from 16,959 ratings. They praise its simplicity, the clocks and the accountability features.' },
      { q: 'Who makes Nomo?', a: 'One developer in recovery, Parker, who says he built it to keep himself on track. The App Store seller is listed as Anthony Stech.' },
      { q: 'Can Nomo track more than one addiction?', a: 'Yes. You can create as many clocks as you need, each private by default, and share selected clocks with accountability partners.' },
      { q: 'Does Nomo have widgets?', a: 'Widgets come from a separate $1.99 app, Nomo Widgets, which shows your clocks on the home screen.' },
    ],
    related: ['nomo-alternative', 'sober-time-app-review', 'nomo-vs-sober-time', 'sober-girl-vs-nomo', 'sobriety-counter', 'free-sobriety-tracker-app', 'best-sober-tracker-apps'],
    shots: [SHOT_HOME, SHOT_PRIVATE],
  },
];
