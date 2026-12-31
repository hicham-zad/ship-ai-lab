import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, drinksTable, figure, moneyTable } from './shared';

// Fourth batch (2026-10-13), from the DataForSEO content-ideas pull (sobergirl-traffic-plan.md section 9).
// Wine arithmetic uses a 750 mL bottle, US standard drinks of 14 g and ethanol at about 0.79 g per mL.

const page = (a: Omit<Article, 'sources' | 'kicker'> & { kicker?: string }): Article => ({ kicker: 'Explainer', sources: [], ...a });

export const GOLDEN4_ARTICLES: Article[] = [
  /* ================================================================ bottle a day */
  page({
    slug: 'is-a-bottle-of-wine-a-day-too-much',
    updated: '2026-12-31',
    metaTitle: 'Is a Bottle of Wine a Day Too Much? Yes: 5–6 Drinks Daily',
    metaDescription:
      'Yes. A 750 mL bottle is 5 to 6 US standard drinks, about 35 to 40 a week, against a heavy-drinking line of 8 for women. How to cut back safely.',
    h1: 'Is a bottle of wine a day too much?',
    dek: 'It is a very common habit and a question many women type quietly at night. Here is the plain answer with the numbers behind it, and what to do next without stopping dangerously.',
    quickAnswer:
      'Yes, by NIAAA’s definition of heavy drinking. A 750 mL bottle of 12% wine is about 5 standard drinks, and closer to 6 at 13.5% [[niaaaStandard]]. NIAAA defines heavy drinking for women as 4 or more drinks on any day or 8 or more in a week [[niaaaPatterns]], so a bottle a day passes the daily line every day and the weekly line by the second evening, at about 35 to 40 drinks a week. NIAAA also says even one drink a day can raise a woman’s breast cancer risk by 5% to 15% [[niaaaWomen]]. If you drink this much every day, do not stop suddenly without talking to a doctor.',
    keywords: ['is a bottle of wine a day too much', 'bottle of wine a day', 'drinking a bottle of wine every night', 'is drinking a bottle of wine a day bad', 'how much wine is too much', 'is 2 glasses of wine a day too much', 'am i an alcoholic if i drink a bottle of wine a day'],
    heroAlt:
      'Is a bottle of wine a day too much: bar chart of standard drinks a week, from 7 for one glass a night to 35 for a bottle of 12% wine and 43 at 14.5%, against the heavy drinking line of 8 a week for women',
    heroImage: 'bottle-of-wine-a-day-drinks-per-week',
    heroTitle: 'Is a bottle of wine a day too much?',
    sections: [
      {
        id: 'numbers',
        h2: 'A bottle a day against the guidelines',
        blocks: [
          {
            t: 'table',
            caption: 'Standard drinks from our bottle arithmetic (750 mL, US standard drink of 14 g). Heavy drinking line from NIAAA [[niaaaPatterns]].',
            head: ['Habit', 'Standard drinks a day', 'Standard drinks a week', 'NIAAA heavy drinking for women: 4+ a day or 8+ a week'],
            rows: [
              ['One 5 oz glass of 12% wine a night', '1', '7', 'Under both lines'],
              ['Two large 8 oz glasses of 13.5% wine', 'about 3.6', 'about 25', 'Over the weekly line'],
              ['Half a bottle of 13.5% wine', 'about 2.9', 'about 20', 'Over the weekly line'],
              ['A bottle of 12% wine', 'about 5.1', 'about 35', 'Over both, every day'],
              ['A bottle of 14.5% wine', 'about 6.1', 'about 43', 'Over both, every day'],
            ],
          },
          figure(
            'is-a-bottle-of-wine-a-day-too-much-card',
            'Bar chart of standard drinks per week: 7 for a glass a night, 20 for half a bottle, 35 for a bottle a day, against a line at 8 marking heavy drinking for women',
            'A bottle a day is over four times the weekly heavy-drinking line',
            'Weekly standard drinks for three wine habits, against NIAAA’s line for women.',
          ),
          {
            t: 'p',
            x: 'Two glasses a night sounds moderate, but modern glasses are big and modern wines are strong. Two 8 oz pours of a 13.5% red add up to about 25 standard drinks a week, three times the weekly line.',
          },
        ],
      },
      {
        id: 'weekly',
        h2: 'What about a bottle a week, or three?',
        blocks: [
          {
            t: 'p',
            x: 'If a bottle a day is clearly too much, where does it stop being too much? Using the same arithmetic (about 5 standard drinks in a 12% bottle), you can see how a weekly habit compares with NIAAA’s line of 8 or more drinks a week for heavy drinking in women [[niaaaPatterns]].',
          },
          {
            t: 'table',
            caption: 'Bottles of 12% wine against the weekly heavy-drinking line for women. Our arithmetic: 750 mL, US standard drink of 14 g [[niaaaStandard]].',
            head: ['Bottles a week', 'Standard drinks a week', 'Against the line of 8+ a week'],
            rows: [
              ['1', 'about 5', 'Under, if spread out and never more than 3 drinks in a day'],
              ['2', 'about 10', 'Over'],
              ['3', 'about 15', 'Over, almost double'],
              ['7 (a bottle a day)', 'about 35', 'Over by more than four times'],
            ],
          },
          {
            t: 'p',
            x: 'So three bottles a week, a habit many people consider ordinary, already sits well above the heavy-drinking line. One bottle a week stays under it only if it is spread over several evenings. Finishing it in one night is a binge for a woman, which NIAAA defines as 4 or more drinks in about two hours [[niaaaPatterns]].',
          },
          {
            t: 'h3',
            x: 'In the UK: units, not standard drinks',
          },
          {
            t: 'p',
            x: 'UK guidance counts units, where one unit is 10 mL of pure alcohol. A 750 mL bottle at 12% is 9 units (750 × 12 ÷ 1,000). The NHS advises men and women not to drink more than 14 units a week on a regular basis, and to spread it over 3 or more days [[nhs]], so a single bottle is already close to two-thirds of the weekly limit, and a bottle a day is about 63 units, four and a half times over.',
          },
        ],
      },
      {
        id: 'body',
        h2: 'What a bottle a day does over time',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Breast cancer.** Even one drink a day can raise a woman’s risk by 5% to 15%, according to NIAAA [[niaaaWomen]]. The 2025 Surgeon General advisory named breast cancer in women among seven cancers linked to alcohol [[surgeon]].',
              '**Liver.** Heavy drinking can cause fatty liver. The good news in the research is that fatty liver can be reversed when drinking stops [[liver]].',
              '**Sleep.** Alcohol can sedate at first, then fragment sleep in the second half of the night and reduce REM sleep [[sleep]]. A bottle at 9 pm is often why you wake at 3 am.',
              '**Mood.** A review judged that alcohol use more plausibly increases the risk of depression than the reverse [[boden]].',
              '**Calories.** A bottle of 12% wine carries about 500 calories from the alcohol alone [[traversy]], so a bottle a day is roughly 3,500 a week.',
            ],
          },
        ],
      },
      {
        id: 'am-i',
        h2: 'Does a bottle a day mean I am an alcoholic?',
        blocks: [
          {
            t: 'p',
            x: 'A label is not something a web page can give you, and it is not the most useful question. A diagnosis of alcohol use disorder depends on symptoms, not just amounts. The useful questions are practical: have you tried to cut down and found it hard? Do you feel shaky, sweaty or anxious on mornings after a night off? Do evenings feel impossible without it? If the answer to any of these is yes, it is worth talking to a doctor, and NIAAA’s Alcohol Treatment Navigator helps adults find evidence-based care [[navigator]].',
          },
          {
            t: 'p',
            x: 'Many women who drink a bottle a night are not in crisis; they are in a habit that crept up one glass at a time. That is also exactly the habit that is easiest to see once you count it. The less alcohol, the better, as NIAAA puts it [[niaaaBasics]].',
          },
        ],
      },
      {
        id: 'cut',
        h2: 'Cutting back from a bottle a day, safely',
        blocks: [
          {
            t: 'callout',
            kind: 'safety',
            title: 'Daily drinking at this level can mean withdrawal',
            x: SAFETY_WITHDRAWAL,
          },
          {
            t: 'ol',
            items: [
              '**Talk to a doctor first** if you drink a bottle or more every day. They can tell you whether to taper and how.',
              '**Measure for a week before you change anything.** Pour into a measuring jug once to see what your usual glass holds.',
              '**Pick your first alcohol-free night** for an evening with a plan in it, not a quiet one at home.',
              '**Change the ritual, not just the drink.** A [mocktail](/sobergirl/easy-mocktails), a bath, a walk at the time you would open the bottle.',
              '**Count the nights you do not drink.** A run of alcohol-free days is easier to protect than a vague intention. See [alcohol-free days](/sobergirl/alcohol-free-days).',
            ],
          },
          {
            t: 'p',
            x: 'When a craving comes, NIAAA suggests riding it out, reminding yourself of your reasons, or distracting yourself with a healthy activity [[niaaaUrges]]. Our wine every night guide has a fuller plan.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Is a bottle of wine a day too much?', a: 'Yes, by NIAAA’s definition of heavy drinking. A bottle is about 5 to 6 standard drinks, and NIAAA defines heavy drinking for women as 4 or more drinks on any day or 8 or more in a week.' },
      { q: 'Is 2 glasses of wine a night too much?', a: 'It depends on the glass. Two 5 oz glasses of 12% wine is 2 standard drinks a day and 14 a week, which is over the 8-a-week heavy-drinking line for women. Two large 8 oz glasses of a strong red is about 25 a week.' },
      { q: 'Is 3 bottles of wine a week too much?', a: 'By US guidelines, yes for a woman. Three 12% bottles is about 15 standard drinks, almost double NIAAA’s weekly heavy-drinking line of 8. In UK units it is 27, nearly double the NHS limit of 14.' },
      { q: 'How many units are in a bottle of wine?', a: 'A 750 mL bottle at 12% is 9 UK units, and at 13.5% it is about 10. The NHS limit is 14 units a week, so one bottle is most of it.' },
      { q: 'Can I stop drinking a bottle of wine a day on my own?', a: 'Talk to a doctor first. Stopping suddenly after heavy daily drinking can cause withdrawal, which can be dangerous. A doctor can help you taper or stop safely.' },
      { q: 'How long after stopping wine does the liver recover?', a: 'We did not find a reliable timeline. The research says fatty liver can be reversed when drinking stops, while more advanced disease can stabilise. A doctor can check your liver.' },
      { q: 'How many calories is a bottle of wine a day?', a: 'About 500 calories from the alcohol in a 12% bottle, so about 3,500 a week, before any sugar in the wine.' },
    ],
    related: ['standard-drink-calculator', 'gray-area-drinking', 'how-much-alcohol-is-too-much-for-women', 'alcohol-weight-loss-calculator',],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with alcohol-free days, money saved and a daily check-in', title: 'Count the nights off', caption: 'Each night without the bottle adds a day and the money you kept. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS with a breathing circle and a 10-minute timer', title: 'For the moment you reach for the bottle', caption: 'A breath, a timer and your own reason. Example data.' },
    ],
  }),

  /* ================================================================ sobriety quotes */
  page({
    slug: 'sobriety-quotes',
    kicker: 'Words',
    updated: '2026-10-22',
    metaTitle: 'Funny and Short Sobriety Quotes: 60 Original Lines',
    metaDescription:
      '60 original sobriety quotes, free to share: short and funny lines, day one, cravings, milestones, proud-of-you messages and affirmations, with image cards.',
    h1: 'Sobriety quotes: 60 short, funny and inspiring lines to keep going',
    dek: 'Every line here is original, written by the Sober Girl team, so you can share it without wondering who really said it. Free to use, no credit needed.',
    quickAnswer:
      'Here are 60 original sobriety quotes and affirmations, sorted by moment: short lines, day one, cravings, milestones, proud-of-you messages and funny ones. They are free to share. A quote is most useful at the moment of an urge, and that matches NIAAA’s advice to remind yourself of your reasons for changing when a craving hits [[niaaaUrges]]. Save the one that fits you as your phone wallpaper or as the reason in your tracker, so it is in front of you when you need it.',
    keywords: ['sobriety quotes', 'quotes about sobriety', 'short sobriety quotes', 'funny sobriety quotes', 'inspirational sobriety quotes', 'sober quotes', 'recovery affirmations', 'proud of your sobriety quotes', 'motivational sobriety quotes', 'sobriety affirmations'],
    heroAlt:
      'Four funny sobriety quotes on cards, including my hangover and I broke up, it is not getting the house, and still the life of the party, now I also remember the party',
    heroImage: 'funny-sobriety-quotes',
    heroTitle: 'Funny sobriety quotes',
    sections: [
      {
        id: 'short',
        h2: 'Short sobriety quotes',
        blocks: [
          {
            t: 'ul',
            items: [
              'Clear head, full heart.',
              'Not tonight. Not because I can’t. Because I don’t want to.',
              'One evening at a time.',
              'I remember everything now. That is the gift.',
              'Sober is my soft place to land.',
              'The craving is a wave. I am the shore.',
              'My mornings are mine again.',
              'Less wine, more me.',
              'Choosing myself, daily.',
              'Quiet mind, loud life.',
            ],
          },
          figure(
            'sobriety-quotes-card-1',
            'Blush quote card reading: The craving is a wave. I am the shore.',
            'The craving is a wave. I am the shore.',
            'Original quote card. Free to share.',
            1080,
            1080,
          ),
        ],
      },
      {
        id: 'funny',
        h2: 'Funny sobriety quotes and short funny sober quotes',
        blocks: [
          {
            t: 'p',
            x: 'Funny works best as a caption, a reply in the group chat or a line on a card. For a card at a milestone, see our [soberversary messages](/sobergirl/sobriety-anniversary-messages), and for what each milestone means, sobriety milestones.',
          },
          {
            t: 'ul',
            items: [
              'My hangover and I broke up. It is not getting the house.',
              'Sober me texts back at a reasonable hour and with full sentences.',
              'Turns out I am not a morning person. I was just a hungover person.',
              'I used to wake up and check my phone in fear. Now I just check the weather.',
              'Still the life of the party. Now I also remember the party.',
              'My new drink order is a sparkling water and a smug expression.',
              'I tried moderation. It did not try me back.',
              'The only thing I am pouring now is my heart. And oat milk.',
              'Zero hangovers this year. My couch misses our Sundays.',
              'Sober girls leave the party at 10 and still win the next day.',
            ],
          },
        ],
      },
      {
        id: 'day-one',
        h2: 'Quotes for day one',
        blocks: [
          {
            t: 'ul',
            items: [
              'Day one is not a failure. It is a door.',
              'Everyone with a long streak started with a day one.',
              'I only have to not drink today.',
              'Starting again is still starting.',
              'The hardest day is the one I am already in.',
              'Today I stop arguing with myself and just begin.',
              'Day one: the bravest number on the counter.',
              'I do not need to see the whole year. Just tonight.',
            ],
          },
          {
            t: 'p',
            x: 'If today is day one after a slip, our page on lapse vs relapse is worth reading before tonight.',
          },
        ],
      },
      {
        id: 'cravings',
        h2: 'Quotes for a craving',
        blocks: [
          {
            t: 'p',
            x: 'NIAAA’s advice for an urge includes reminding yourself of your reasons and riding it out, accepting it as normal and temporary, like a wave that crests and passes [[niaaaUrges]]. These lines are written for that ten minutes.',
          },
          {
            t: 'ul',
            items: [
              'This feeling has a shelf life of ten minutes.',
              'I have survived every craving so far. Every single one.',
              'The drink will not fix what I am feeling. It will only postpone it.',
              'Play the tape forward to tomorrow morning.',
              'I can want it and still not have it.',
              'Ride the wave. Do not drink the wave.',
              'Urges are loud and temporary. My reasons are quiet and permanent.',
              'What I really want is to feel better. Wine never once delivered that.',
            ],
          },
          figure(
            'sobriety-quotes-card-2',
            'Sage quote card reading: I can want it and still not have it.',
            'I can want it and still not have it.',
            'Original quote card. Free to share.',
            1080,
            1080,
          ),
        ],
      },
      {
        id: 'milestones',
        h2: 'Quotes for milestones',
        blocks: [
          {
            t: 'ul',
            items: [
              'One week of mornings I fully remember.',
              'Thirty days ago I did not believe this was possible.',
              'Ninety days: the version of me I was waiting for showed up.',
              'Six months of keeping a promise to myself.',
              'One year. Three hundred and sixty-five times I chose me.',
              'The number on the counter is just proof. The change is in me.',
              'Every badge is a day I did the hard thing.',
              'Not a streak. A life.',
            ],
          },
          {
            t: 'p',
            x: 'For milestone cards and messages to send someone else, see [sobriety anniversary messages](/sobergirl/sobriety-anniversary-messages) and the milestones series.',
          },
        ],
      },
      {
        id: 'proud',
        h2: 'Proud of your sobriety: lines to send someone',
        blocks: [
          {
            t: 'ul',
            items: [
              'I see how hard you are working, and I am so proud of you.',
              'You chose yourself again today. That matters.',
              'I love the clear-eyed you. I always loved you, but this is special.',
              'Every day you stay sober is a gift to the people who love you, and mostly to you.',
              'You do not have to be perfect. You just have to keep going, and you are.',
              'Watching you come back to yourself has been beautiful.',
              'Whatever day you are on, I am on your side.',
              'You make brave look ordinary.',
            ],
          },
        ],
      },
      {
        id: 'affirmations',
        h2: 'Sobriety affirmations',
        blocks: [
          {
            t: 'ul',
            items: [
              'I am allowed to change.',
              'I can handle hard feelings without numbing them.',
              'My body is healing every day I do not drink.',
              'I deserve to wake up feeling well.',
              'I am the kind of woman who keeps promises to herself.',
              'I do not owe anyone an explanation for not drinking.',
              'Rest is my reward now.',
              'I am becoming someone I trust.',
            ],
          },
          figure(
            'sobriety-quotes-card-3',
            'Plum quote card reading: I am becoming someone I trust.',
            'I am becoming someone I trust.',
            'Original affirmation card. Free to share.',
            1080,
            1080,
          ),
        ],
      },
      {
        id: 'use',
        h2: 'How to make a quote actually work',
        blocks: [
          {
            t: 'p',
            x: 'A quote helps most when it is in front of you at the moment you need it, not in a saved folder. Three ways to do that:',
          },
          {
            t: 'ol',
            items: [
              '**Pick one, not ten.** Choose the line that hits hardest today and use only that one for a week.',
              '**Put it where the craving happens.** A sticky note on the wine cabinet, the lock screen, the fridge.',
              '**Make it your reason.** In Sober Girl, the reason you write in Craving SOS is shown when you open it, so your own words are there during an urge.',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'Can I share these sobriety quotes?', a: 'Yes. Every quote on this page is original, written by the Sober Girl team, and free to share without credit.' },
      { q: 'What is a good short sobriety quote?', a: 'Try “One evening at a time” or “The craving is a wave. I am the shore.” Short lines are easier to remember during an urge.' },
      { q: 'What do you say to someone proud of their sobriety?', a: 'Keep it simple and personal, for example: “I see how hard you are working, and I am so proud of you.” Name what you have noticed in them.' },
      { q: 'Do affirmations help with sobriety?', a: 'We did not find a trial of affirmations for drinking. NIAAA does suggest reminding yourself of your reasons for changing when an urge hits, which is what a well-chosen line can do.' },
      { q: 'What is a funny sober quote?', a: '“My hangover and I broke up. It is not getting the house.” There are ten more in the funny section above.' },
    ],
    related: ['sobriety-anniversary-messages', 'sober-journal-prompts', 'urge-surfing',],
    shots: [
      { file: 'sos', alt: 'Sober Girl craving SOS showing your own written reason for staying sober', title: 'Your own line, during an urge', caption: 'Write your reason once; it shows in Craving SOS. Example data.' },
      { file: 'share', alt: 'Sober Girl milestone card with a rosette badge and a share button', title: 'Milestone cards to share', caption: 'Plus members can save or share a card for each badge. Example data.' },
    ],
  }),
];
