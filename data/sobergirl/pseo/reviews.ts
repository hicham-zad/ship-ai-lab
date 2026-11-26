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
    related: ['reframe-app-cost', 'reframe-alternative', 'i-am-sober-vs-reframe', 'free-sobriety-tracker-app', 'sobriety-calculator', 'reframe-vs-sunnyside'],
    shots: [
      { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' },
    ],
  },
  {
    slug: 'i-am-sober-app-reviews',
    kicker: 'Reviews',
    sources: [],
    metaTitle: 'I Am Sober App Reviews: What 500 Recent Reviewers Say (2026)',
    metaDescription:
      'I Am Sober is rated 4.9 on the App Store. What 500 recent reviews praise, the complaints that come up (paywall, updates, community), and who it fits.',
    h1: 'I Am Sober app reviews: what 500 recent reviewers say',
    dek: 'I Am Sober has one of the highest ratings among sobriety apps. Here is the star count for its recent reviews, what people like, and what the low ratings say.',
    quickAnswer:
      'I Am Sober is rated 4.9 from about 189,000 ratings on the US App Store [[asIAmSoberReviews]]. Among its 500 most recent written reviews, dated 21 January to 20 October 2026, 74% are 5 stars and 11% are 1 or 2 stars. The praise is for the day counter, the daily pledge and the community. The low ratings are mostly about a paywall or subscription, a redesign, and community moderation. These are reviewers’ own accounts and we could not verify them. The low-rated share was 21% in June and 18% in July, against 4% to 10% in the other months from February to October [[asIAmSoberReviewsOct26]].',
    keywords: ['i am sober app reviews', 'i am sober app review', 'is i am sober app good', 'i am sober app problems', 'i am sober app complaints', 'i am sober reviews'],
    heroAlt: 'Two app cards side by side, one labeled I Am Sober with a community icon and one labeled Sober Girl with a day counter',
    sections: [
      {
        id: 'disclosure',
        h2: 'Before you read: who we are and what this is',
        blocks: [
          {
            t: 'callout',
            kind: 'disclosure',
            title: 'We make Sober Girl',
            x: 'Sober Girl is a competing app, so weigh our view accordingly. We did not use I Am Sober for this page. Everything below comes from its public App Store reviews and listing, read on 22 October 2026. We counted the stars and tallied keywords ourselves. Reviews are claims by individual people, and we have not checked any of them.',
          },
        ],
      },
      {
        id: 'split',
        h2: 'The star split of the 500 most recent reviews',
        blocks: [
          {
            t: 'table',
            caption: 'The 500 most recent written US reviews, dated 21 January to 20 October 2026 [[asIAmSoberReviews]]. Percentages are ours and are rounded. This is a sample of reviews people chose to write, not every rating.',
            head: ['Stars', 'Reviews', 'Share'],
            rows: [
              ['5 stars', '369', '74%'],
              ['4 stars', '40', '8%'],
              ['3 stars', '35', '7%'],
              ['2 stars', '14', '3%'],
              ['1 star', '42', '8%'],
            ],
          },
          {
            t: 'p',
            x: 'That is a much happier picture than most apps in this space, and it matches the 4.9 overall rating [[asIAmSoberReviews]]. The low-rated reviews are few, which makes their themes easier to read.',
          },
        ],
      },
      {
        id: 'trend',
        h2: 'Month by month: a dip in June and July',
        blocks: [
          {
            t: 'p',
            x: 'We read the feed again on 26 October 2026 and grouped the 500 most recent written reviews, dated 27 January to 24 October, by month [[asIAmSoberReviewsOct26]]. I Am Sober gets a steady 50 to 60 written reviews a month from February to July, so the months are comparable.',
          },
          webpFigure('i-am-sober-app-reviews-by-month-2026', 'Stacked columns of I Am Sober review star bands by month: the share of 1 or 2 star reviews was 9% in February, 10% in March, 8% in April, 10% in May, 21% in June, 18% in July, 4% in August, 5% in September and 7% in October 2026', 'I Am Sober written reviews by month', 'The 500 latest US App Store written reviews by star band, grouped by month, read 26 October 2026. January starts on the 27th [[asIAmSoberReviewsOct26]].'),
          {
            t: 'table',
            caption: 'Reviews per month and the share rated 1 or 2 stars, from the chart above [[asIAmSoberReviewsOct26]]. Counts are ours.',
            head: ['Month (2026)', 'Written reviews', '1 or 2 stars', 'Share'],
            rows: [
              ['January (from the 27th)', '10', '2', '20%'],
              ['February', '56', '5', '9%'],
              ['March', '58', '6', '10%'],
              ['April', '59', '5', '8%'],
              ['May', '59', '6', '10%'],
              ['June', '57', '12', '21%'],
              ['July', '60', '11', '18%'],
              ['August', '50', '2', '4%'],
              ['September', '37', '2', '5%'],
              ['October (to the 24th)', '54', '4', '7%'],
            ],
          },
          {
            t: 'p',
            x: 'For most of the year about one review in ten is 1 or 2 stars. June and July are the exception: 12 of 57 and 11 of 60. We read all 23 of those low-rated reviews. Three subjects recur: payment (reviewers say the app used to be free, or that they were charged, or that features need a paid plan), community bans or posting limits, and lost data or a purchase that would not restore. By August the low share was back at 4%, and it has stayed under 8% since [[asIAmSoberReviewsOct26]]. The data cannot tell us what changed in June or why it eased, so we will not guess.',
          },
          {
            t: 'h3',
            x: 'In their own words',
          },
          {
            t: 'p',
            x: 'Short extracts, copied unchanged, each one a reviewer’s own claim that we have not verified. On 24 October 2026 a 5 star review said: “This app has made a genuine difference. I 100% recommend”. On 21 October another said: “It’s a wonderful community full of people who understand your struggle”. A 1 star review on 11 June said: “After you enter all your data then you’re hit a a yearly or monthly fee.” A 1 star review on 15 July said: “You need a skip button for all the people that just want a tracking clock.” And a 1 star review on 18 July said: “I have premium through 2027 and after reinstalling the app it will not restore my purchase.” [[asIAmSoberReviewsOct26]]',
          },
          {
            t: 'p',
            x: 'The practical takeaways are the same as before. Write your start date down somewhere outside the app, check what the free version includes before you rely on posting or syncing, and cancel in your store account if you try Sober Plus and change your mind [[appleCancel]].',
          },
        ],
      },
      {
        id: 'praise',
        h2: 'What the 4 and 5 star reviews praise',
        blocks: [
          {
            t: 'p',
            x: 'Of the 409 reviews with 4 or 5 stars, 127 mention the counter, tracking or counting days, 69 mention the daily pledge, reminders or motivation, 61 mention the community, support or other people, and 37 mention that it is free [[asIAmSoberReviews]]. The listing says the app is free, with Sober Plus from $9.99 a month [[asIAmSober]].',
          },
          {
            t: 'p',
            x: 'In short, reviewers like it as a simple count plus a daily check-in, with other people around them. That is close to what a day counter promises, which may be why the ratings are high.',
          },
        ],
      },
      {
        id: 'complaints',
        h2: 'What the 1 and 2 star reviews complain about',
        blocks: [
          {
            t: 'table',
            caption: 'Keyword counts across the 56 reviews with 1 or 2 stars [[asIAmSoberReviews]]. A review can fall under more than one row, and a keyword match is not proof of what happened. These are reviewers’ claims, not findings.',
            head: ['Theme', 'Low-rated reviews that mention it'],
            rows: [
              ['Subscription, paywall, price or premium', '32 of 56'],
              ['Lost data, reset dates, restoring purchases or login', '14 of 56'],
              ['Community posting limits, bans or moderation', '13 of 56'],
              ['A recent update, redesign or changed layout', '8 of 56'],
            ],
          },
          {
            t: 'p',
            x: 'The common thread is that the free version feels limited to some people. One reviewer says they would not recommend it while it requires payment for something this simple, and another says posting in the community is restricted without an upgrade. Several describe a changed layout after an update, and a handful say a start date reset or a purchase would not restore after reinstalling [[asIAmSoberReviews]]. A day count you cannot restore is a serious problem for a sobriety app, so keep a note of your start date somewhere else.',
          },
          {
            t: 'ul',
            items: [
              '**Write your start date down** outside the app, so a reset costs you nothing.',
              '**Check what the free version includes** before you rely on a feature such as posting or syncing.',
              '**Cancel in your store account** if you try Sober Plus and decide against it. Apple explains how [[appleCancel]].',
            ],
          },
        ],
      },
      {
        id: 'fit',
        h2: 'Who I Am Sober fits, and who should look elsewhere',
        blocks: [
          {
            t: 'ul',
            items: [
              '**It fits if** you want a day counter plus a daily pledge and a community, and are happy to keep an account.',
              '**Look elsewhere if** you want everything free with no account, or you dislike apps that change layout. Several free trackers count days without a subscription.',
              '**See a doctor first if** you drink heavily or every day. Stopping suddenly can be dangerous, and no app is treatment.',
            ],
          },
          {
            t: 'p',
            x: 'For options that are not I Am Sober, see [I Am Sober alternatives](/sobergirl/i-am-sober-alternative), [Sober Girl versus I Am Sober](/sobergirl/sober-girl-vs-i-am-sober) and [free sobriety tracker apps](/sobergirl/free-sobriety-tracker-app). To see your own count without an app, use the [sobriety calculator](/sobergirl/sobriety-calculator).',
          },
          { t: 'cta', title: 'Try a free, private day counter', x: 'Day counter, money saved, daily check-in and a Craving SOS with a 10-minute timer. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'Are I Am Sober reviews getting worse?', a: 'No. In the 500 latest written reviews, the share rated 1 or 2 stars was 21% in June and 18% in July 2026, then fell to 4% in August, 5% in September and 7% in October. Most months run at about 10%.' },
      { q: 'Why did I Am Sober get bad reviews in June and July 2026?', a: 'The low-rated reviews from those two months mention three things: payment (the app used to be free, or they were charged), community bans or posting limits, and lost data or purchases that would not restore. These are reviewers’ claims we could not verify, and the data does not show what caused the dip.' },
      { q: 'How many I Am Sober reviews are 1 star?', a: 'In the 500 most recent written US App Store reviews, read on 26 October 2026, about 8% are 1 star and 11% are 1 or 2 stars. The overall rating is 4.9 from about 189,000 ratings.' },
      { q: 'Is the I Am Sober app good?', a: 'It is rated 4.9 from about 189,000 ratings on the US App Store, and 74% of its 500 most recent written reviews are 5 stars. People like the day counter, daily pledge and community. The complaints are mainly about the paywall and subscription.' },
      { q: 'What are the problems with the I Am Sober app?', a: 'In 56 low-rated recent reviews, the most common themes are subscription or paywall (32), lost data or login and restore problems (14), community moderation (13) and a recent redesign (8). These are reviewers’ claims we could not verify.' },
      { q: 'Is I Am Sober free?', a: 'It is free to download. The US listing shows Sober Plus from $9.99 a month. Some reviewers say features such as posting need an upgrade. Check the listing before you rely on a feature.' },
      { q: 'Does I Am Sober lose your sober date?', a: 'A few recent reviewers say a start date reset or a purchase would not restore after reinstalling. They are a small share of reviews, but keep your start date written down elsewhere.' },
      { q: 'What is a free alternative to I Am Sober?', a: 'Sober Girl, Try Dry and Sunflower are free to download with optional paid features. Sober Girl is our own app, and needs no account.' },
    ],
    related: ['i-am-sober-alternative', 'sober-girl-vs-i-am-sober', 'i-am-sober-vs-reframe', 'free-sobriety-tracker-app', 'sobriety-calculator', 'i-am-sober-app-cost'],
    shots: [
      { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' },
    ],
  },
];
