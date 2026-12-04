import type { Article } from '../articles';
import { webpFigure } from './shared';

// App review pages (plan docs/sobergirl-seo-plan-2026-10.md, section E). The star split and themes come from the
// 500 most recent written US App Store reviews of each app, read on 22 October 2026 through Apple's public
// customer reviews feed. Counts are keyword tallies by us and are labelled as such. Prices come from the store
// listings read on 10 October 2026 (see compare.ts) and the rating figures from Apple's lookup API on 22 October 2026.
// Price and cancellation questions about Reframe are answered on /reframe-app-cost; this page is about what reviewers say.

export const REVIEW_ARTICLES: Article[] = [
  {
    slug: 'reframe-app-reviews',
    kicker: 'Reviews',
    sources: [],
    metaTitle: 'Reframe App Reviews: What 500 Recent Reviewers Say (2026)',
    metaDescription:
      'Reframe is rated 4.7, yet 36% of its 500 latest reviews are 1 or 2 stars. Month-by-month trend, what reviewers praise, billing complaints and who it fits.',
    h1: 'Reframe app reviews: what 500 recent reviewers say',
    dek: 'Reframe’s overall rating is high, but its recent written reviews are split. Here is the star count, how it changed month by month, the themes on each side, and how to read them.',
    quickAnswer:
      'Reframe is rated 4.7 from about 45,000 ratings on the US App Store [[asReframeReviews]]. Among its 500 most recent written reviews, dated 29 January to 19 October 2026, 57% are 5 stars and 36% are 1 or 2 stars. The praise centres on the daily readings, the course and the community. The complaints are mostly about money: about two in three of the low-rated reviews mention charges, trials, cancelling or refunds. These are reviewers’ own accounts and we could not verify them. The share of low-rated reviews fell from about half in June to August to 17% in October, as the number of reviews a month rose from about 40 to about 100 [[asReframeReviewsOct26]]. We cannot tell why.',
    keywords: ['reframe app reviews', 'reframe app review', 'is reframe app legit', 'reframe app complaints', 'reframe app scam', 'reframe app worth it', 'reframe reviews'],
    heroAlt: 'Two app cards side by side, one labeled Reframe with a course icon and one labeled Sober Girl with a day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are and what this is',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a competing app, so weigh our view accordingly. We did not use Reframe ourselves. Everything below comes from Reframe’s public App Store reviews and listing, read on 22 October 2026. We counted the stars and tallied keywords ourselves. Reviews are claims by individual people, and we have not checked any of them.',
          },
        ],
      },
      {
        id: 'split',
        h2: 'The star split of the 500 most recent reviews',
        blocks: [
          {
            t: 'table',
            caption: 'The 500 most recent written US reviews, dated 29 January to 19 October 2026 [[asReframeReviews]]. Percentages are ours and are rounded. This is a sample of reviews people chose to write, not every rating.',
            head: ['Stars', 'Reviews', 'Share'],
            rows: [
              ['5 stars', '287', '57%'],
              ['4 stars', '19', '4%'],
              ['3 stars', '15', '3%'],
              ['2 stars', '25', '5%'],
              ['1 star', '154', '31%'],
            ],
          },
          {
            t: 'p',
            x: 'The overall rating of 4.7 [[asReframeReviews]] is built from every star rating, most of which come with no written review. People who are angry are more likely to write, so a written-review sample leans more negative than the rating. Even allowing for that, a 1-star share of nearly one in three is large for an app with a 4.7 average, and it is the main thing to understand before you start a trial.',
          },
        ],
      },
      {
        id: 'trend',
        h2: 'Are the reviews getting better? The month-by-month trend',
        blocks: [
          {
            t: 'p',
            x: 'We read the feed a second time on 26 October 2026 and grouped the 500 most recent written reviews, dated 3 February to 24 October, by month [[asReframeReviewsOct26]]. Two things changed in September.',
          },
          webpFigure('reframe-app-reviews-by-month-2026', 'Stacked columns of Reframe review star bands by month: the share of 1 or 2 star reviews was 65% in February, 43% in March, 35% in April, 42% in May, 54% in June, 50% in July, 49% in August, 26% in September and 17% in October 2026', 'Reframe written reviews by month', 'The 500 latest US App Store written reviews by star band, grouped by month, read 26 October 2026. February starts on the 3rd [[asReframeReviewsOct26]].'),
          {
            t: 'table',
            caption: 'Reviews per month and the share rated 1 or 2 stars, from the chart above [[asReframeReviewsOct26]]. Counts are ours.',
            head: ['Month (2026)', 'Written reviews', '1 or 2 stars', 'Share'],
            rows: [
              ['February (from the 3rd)', '31', '20', '65%'],
              ['March', '30', '13', '43%'],
              ['April', '48', '17', '35%'],
              ['May', '53', '22', '42%'],
              ['June', '39', '21', '54%'],
              ['July', '32', '16', '50%'],
              ['August', '47', '23', '49%'],
              ['September', '117', '30', '26%'],
              ['October (to the 24th)', '103', '18', '17%'],
            ],
          },
          {
            t: 'p',
            x: 'First, volume: September had 117 written reviews and October 103 so far, against 30 to 53 a month from February to August. Second, tone: the share of 1 and 2 star reviews fell from 49% in August to 26% in September and 17% in October, while 5 star reviews rose to 68% of the month in September and 78% in October. We cannot tell from outside why. A change in how or when the app asks for a review would produce exactly this pattern, as would a real improvement, and the data cannot separate them.',
          },
          {
            t: 'p',
            x: 'One thing did not change. In September and October, 26 of the 30 and 16 of the 18 low-rated reviews mention money words such as charge, subscription, cancel, refund or trial, by our keyword count [[asReframeReviewsOct26]]. So when people are unhappy, it is still mostly about billing. The practical reading: recent reviews look better than the spring and summer ones, but the main complaint has the same subject.',
          },
          {
            t: 'h3',
            x: 'In their own words',
          },
          {
            t: 'p',
            x: 'Four short reviews, copied unchanged, each one a reviewer’s own claim that we have not verified. A 5 star review on 24 October 2026: “Found this app when I needed it the most and it has such a supportive framework. I love the daily lessons!” A 5 star review on 22 October: “I have learned so much about what alcohol does to your brain, the details of the science and chemistry of it has truly helped my mindset.” A 1 star review on 11 October: “Do not waste your time signing up and going through the whole survey thing. There is no free version and you can’t do anything without paying.” And a 1 star review on 29 September: “They keep trying to take my money. And I don’t even have a subscription anymore!” [[asReframeReviewsOct26]]',
          },
        ],
      },
      {
        id: 'praise',
        h2: 'What the 4 and 5 star reviews praise',
        blocks: [
          {
            t: 'p',
            x: 'Of the 306 reviews with 4 or 5 stars, 128 mention the course, the daily reading or lessons, 104 talk about quitting or staying sober, 77 mention community, chat or support groups, and 26 mention tracking or streaks [[asReframeReviews]]. The listing describes a 160-day program and Reframe Access at $13.99 a month or $79.99 a year after a 7-day trial [[asReframe]].',
          },
          {
            t: 'p',
            x: 'The people who rate it highly are, in other words, using it as a course, not as a day counter. If you want guided lessons and a group to talk to, that is what the praise is about.',
          },
        ],
      },
      {
        id: 'complaints',
        h2: 'What the 1 and 2 star reviews complain about',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 179 reviews with 1 or 2 stars [[asReframeReviews]]. A review can fall under more than one row, and a keyword match is not proof of what happened. These are reviewers’ claims, not findings.',
            head: ['Theme', 'Low-rated reviews that mention it'],
            rows: [
              ['Charges, trials, cancelling, refunds or renewals', '105 of 179'],
              ['Words like scam, fraud, steal or rip-off', '40 of 179'],
              ['Login, crashes, bugs or loading problems', '18 of 179'],
              ['The long intake survey or questions before use', '10 of 179'],
              ['Wanting to use it for free and finding a paywall', '9 of 179'],
            ],
          },
          {
            t: 'p',
            x: 'The pattern is consistent: reviewers say they started a free trial, cancelled, and were charged anyway, or found cancelling hard, or were unable to get a refund. Some say they were charged after cancelling within the trial, and a few say they were charged more than the listed price. We cannot tell from outside whether these are billing errors, misread subscription screens or something else, and we are not saying Reframe acts unfairly. What we can say is that this is the dominant complaint among its recent low reviews [[asReframeReviews]].',
          },
          {
            t: 'ul',
            items: [
              '**Cancel through the store, not just in the app.** On iPhone, a subscription is cancelled in your Apple account settings. Apple explains how [[appleCancel]].',
              '**Set a reminder for the day before the trial ends**, and screenshot the price screen you agreed to.',
              '**Use a card or a payment method you can stop** if you are worried, and keep the confirmation emails.',
            ],
          },
        ],
      },
      {
        id: 'fit',
        h2: 'Who Reframe fits, and who should look elsewhere',
        blocks: [
          {
            t: 'ul',
            items: [
              '**It fits if** you want a structured, daily, educational program, are comfortable paying for it, and will read the subscription screens carefully.',
              '**Look elsewhere if** you only want a free day counter. Reviewers who wanted a free tracker report hitting a paywall [[asReframeReviews]], and several free apps count days at no cost.',
              '**See a doctor first if** you drink heavily or every day. Stopping suddenly can be dangerous, and no app is treatment. NIAAA’s navigator can help you find options.',
            ],
          },
          {
            t: 'p',
            x: 'For the price and the free-trial terms in detail, read [Is Reframe free? Reframe app cost](/sobergirl/reframe-app-cost). For cheaper and free options, see [Reframe alternatives](/sobergirl/reframe-alternative) and [I Am Sober versus Reframe](/sobergirl/i-am-sober-vs-reframe). If you decide to count days without a subscription, the [sobriety calculator](/sobergirl/sobriety-calculator) is free and needs no account.',
          },
          { t: 'cta', title: 'Try a free, private day counter', x: 'Day counter, money saved, daily check-in and a Craving SOS with a 10-minute timer. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'Is the Reframe app legit?', a: 'It is a real app with a 4.7 rating from about 45,000 ratings on the US App Store. Its recent written reviews are split, and the main complaint is about charges and cancelling. Those are reviewers’ claims we could not verify, so read the subscription terms before you start a trial.' },
      { q: 'Is Reframe a scam?', a: 'We have no evidence that it is. Some recent reviewers use the word scam, mostly about being charged after a trial or finding cancelling hard. A keyword count found words like scam, fraud or steal in 40 of 179 low-rated reviews. Check the price screen, and cancel in your Apple or Google account.' },
      { q: 'Is Reframe worth it?', a: 'It depends on what you want. Reviewers who praise it describe a structured daily course and a community. If you only want a free day counter, a free tracker is simpler. The listing gives $13.99 a month or $79.99 a year after a 7-day trial.' },
      { q: 'Are Reframe reviews getting better?', a: 'Recently, yes. In the 500 latest written reviews, the share rated 1 or 2 stars fell from 49% in August to 26% in September and 17% in October 2026, while reviews per month rose from about 40 to over 100. The reason is not visible in the data, and most low-rated reviews still mention billing.' },
      { q: 'How many Reframe reviews are 1 star?', a: 'In the 500 most recent written US App Store reviews, read on 26 October 2026, about 31% are 1 star and 36% are 1 or 2 stars. The overall rating is 4.7 from about 45,000 ratings, because most ratings come without a written review.' },
      { q: 'Why are so many Reframe reviews 1 star?', a: 'In the 500 most recent written reviews, 36% are 1 or 2 stars. About two in three of those mention charges, trials, cancelling or refunds. Written reviews also lean negative, so the overall 4.7 is a gentler picture.' },
      { q: 'How do I cancel Reframe?', a: 'If you subscribed on an iPhone, cancel in your Apple account’s subscription settings, not only inside the app. Apple has a guide. Our Reframe cost page has the trial and price details.' },
    ],
    related: ['reframe-app-cost', 'reframe-alternative', 'i-am-sober-vs-reframe', 'free-sobriety-tracker-app', 'sobriety-calculator',],
    shots: [
      { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' },
    ],
  },
];
