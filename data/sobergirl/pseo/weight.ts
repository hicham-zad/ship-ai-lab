import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, figure } from './shared';

// Alcohol weight loss calculator (GSC, 7 November 2026: "how much weight will i lose if i stop drinking
// alcohol calculator" at about position 45). Calories per drink are NIAAA's calculator averages, read
// 7 November 2026. The weight rule is Hall et al., Lancet 2011 (100 kJ a day ≈ 1 kg eventually, about
// half within a year, about 95% within about 3 years). Worked examples use the same formula as the tool:
// eventual kg = calories a day ÷ 24, and the first-year figure is half of that.

export const WEIGHT_ARTICLES: Article[] = [
  {
    slug: 'alcohol-weight-loss-calculator',
    kicker: 'Free tool',
    sources: [],
    metaTitle: 'Quit Drinking Weight Loss Calculator: How Much Will I Lose?',
    metaDescription:
      'Free calculator: enter your weekly drinks to see the calories and how much weight you could lose after 1 year and long term. NIAAA calories, Lancet model.',
    h1: 'Alcohol weight loss calculator: how much weight will you lose if you stop drinking?',
    dek: 'Enter what you drink in a normal week. The calculator adds up the calories and estimates the weight change from stopping, using a published model of how weight responds to eating less, not the old 3,500-calorie rule.',
    quickAnswer:
      'If nothing replaces them, every 24 calories a day you stop drinking leads to about 1 kg (2.2 lb) less body weight in the long run, with about half of that lost in the first year and about 95% within about 3 years [[hall]]. Two 5 oz glasses of red wine a night are about 250 calories a day, using NIAAA’s average of 125 calories a glass [[niaaaCalc]], which works out to about 5 kg (11.5 lb) in the first year and about 10 kg (23 lb) eventually. In a BMJ Open study, 94 people who stopped drinking for a month lost 1.5% of their body weight on average [[bmj]]. Real results are usually smaller, because some of those calories come back as food.',
    keywords: [
      'how much weight will i lose if i stop drinking alcohol calculator',
      'alcohol weight loss calculator',
      'quit drinking weight loss calculator',
      'stop drinking weight loss calculator',
      'how much weight will i lose if i stop drinking',
      'weight loss after quitting alcohol',
      'calories in alcohol calculator',
      'will i lose weight if i stop drinking wine',
    ],
    heroAlt: 'A wine glass and a beer on one side of a balance, a downward weight line on a calendar on the other',
    sections: [
      {
        id: 'calculator',
        h2: 'Alcohol weight loss calculator',
        blocks: [
          {
            t: 'p',
            x: 'Enter how many of each drink you have in a typical week. Then choose how much of those calories you think will come back as snacks, desserts or sugary drinks once you stop. Pick "None" for the most optimistic estimate and "Half" for a cautious one.',
          },
          { t: 'weightcalc' },
        ],
      },
      {
        id: 'method',
        h2: 'How the calculator works',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Calories per drink.** Each drink uses NIAAA’s average: 153 calories for a 12 oz regular beer, 103 for a light beer, 125 for a 5 oz glass of red wine, 121 for white, 84 for a 4 oz glass of champagne, 97 for a 1.5 oz shot of 80-proof spirits, 168 for a margarita, 146 for a cosmopolitan and 143 for a mojito [[niaaaCalc]].',
              '**Calories a day.** Your weekly total is divided by 7, then reduced by the share you expect to replace with other food or drink.',
              '**Weight.** Hall and colleagues modelled how body weight responds to a lasting change in what people take in. Their rule of thumb is that a permanent change of 100 kJ a day (about 24 calories) leads to an eventual weight change of about 1 kg, that it takes about a year to reach half of it, and that about 95% arrives within about 3 years [[hall]]. The calculator divides your calories a day by 24 for the eventual figure and halves it for the first year.',
            ],
          },
          {
            t: 'p',
            x: 'The rule was worked out for an average adult with overweight. If you are lighter, very active, older or younger than that, your own number will differ. Treat the result as a sense of scale, not a forecast.',
          },
          { t: 'h3', x: 'Why not the 3,500-calorie rule?' },
          {
            t: 'p',
            x: 'Many calculators assume that every 3,500 calories you cut removes a pound, forever, in a straight line. Hall’s team showed that this overestimates long-term weight loss, because the body uses less energy as it gets lighter, so the loss slows down and levels off [[hall]]. By the old rule, 250 calories a day would mean about 26 lb a year, every year. By the Hall rule, it is about 11.5 lb in the first year and about 23 lb in total.',
          },
        ],
      },
      {
        id: 'examples',
        h2: 'How much weight you could lose: worked examples',
        blocks: [
          {
            t: 'table',
            caption: 'Our arithmetic from NIAAA’s calories per drink [[niaaaCalc]] and the Hall et al. rule of thumb [[hall]], assuming none of the calories are replaced. Rounded.',
            head: ['Drinking habit', 'Calories a day', 'Estimated loss after 1 year', 'Estimated eventual loss'],
            rows: [
              ['4 shots of vodka with soda water at the weekend', 'about 55', 'about 1.2 kg (2.5 lb)', 'about 2.3 kg (5 lb)'],
              ['1 glass of red wine (5 oz) every night', 'about 125', 'about 2.6 kg (5.7 lb)', 'about 5.2 kg (11.5 lb)'],
              ['3 regular beers on Friday and on Saturday', 'about 131', 'about 2.7 kg (6 lb)', 'about 5.5 kg (12 lb)'],
              ['1 regular beer every night', 'about 153', 'about 3.2 kg (7 lb)', 'about 6.4 kg (14 lb)'],
              ['A margarita and 2 glasses of white wine, 3 nights a week', 'about 176', 'about 3.7 kg (8 lb)', 'about 7.3 kg (16 lb)'],
              ['2 glasses of red wine every night', 'about 250', 'about 5.2 kg (11.5 lb)', 'about 10.4 kg (23 lb)'],
              ['A bottle of red wine (five 5 oz glasses) every night', 'about 625', 'about 13 kg (29 lb)', 'about 26 kg (57 lb)'],
            ],
          },
          {
            t: 'p',
            x: 'The last row is the least reliable. Very heavy drinking often changes how much people eat in ways no simple model captures, and anyone drinking a bottle a day should talk to a doctor before stopping (see the safety note below). For what a bottle a day means on the guidelines, see [is a bottle of wine a day too much?](/sobergirl/is-a-bottle-of-wine-a-day-too-much).',
          },
        ],
      },
      {
        id: 'timeline',
        h2: 'How fast the weight comes off',
        blocks: [
          {
            t: 'ul',
            items: [
              '**After 1 month.** The best measured figure is from a BMJ Open study: 94 people who had been drinking about 18 standard drinks a week and stopped for a month lost 1.5% of their body weight on average [[bmj]]. For someone who weighs 80 kg (176 lb), that is about 1.2 kg (2.6 lb). Some of the early drop may be water rather than fat. In Alcohol Change UK’s summary of a 2019 Dry January evaluation, 54% of participants said they had lost weight [[acuk]].',
              '**After 1 year.** About half of the eventual change, by the Hall rule [[hall]].',
              '**After about 3 years.** About 95% of it, after which weight levels off at a new, lower point as long as the change lasts [[hall]].',
            ],
          },
          figure(
            'alcohol-weight-loss-calculator-timeline',
            'A curve of estimated weight lost after stopping 2 glasses of wine a night: about 5 kg after 1 year, levelling off near 10 kg by about 3 years',
            'Weight loss slows and levels off',
            'Illustrative curve for 250 calories a day, drawn from the Hall rule of thumb.',
          ),
        ],
      },
      {
        id: 'smaller',
        h2: 'Why your real weight loss may be smaller',
        blocks: [
          {
            t: 'p',
            x: 'Calories from alcohol are real: alcohol itself carries about 7 calories per gram [[traversy]], and a US standard drink holds about 14 grams of it [[niaaaStandard]], so a drink has close to 100 calories before any mixer. But the research on drinking and body weight is mixed. A review found that light to moderate drinking is not consistently linked to weight gain, while heavy drinking is more consistently linked to it [[traversy]]. Several things narrow the gap between the calculator and the scale:',
          },
          {
            t: 'ul',
            items: [
              '**The calories move.** A glass of wine at 7 p.m. can turn into chocolate at 7 p.m. That is why the calculator lets you set a share that comes back.',
              '**You drank less than you think, or more.** Home pours are often bigger than 5 oz, which would make the real saving larger.',
              '**Light drinkers have less to lose.** If you have a few drinks a week, the change will be small, whatever the headlines say.',
              '**Late-night food.** Some people eat less after stopping, because drinking used to come with takeaways or snacks. That is a practical observation, not a research finding, but it can push the result the other way.',
            ],
          },
          {
            t: 'p',
            x: 'For the wider picture, see [alcohol and weight](/sobergirl/alcohol-and-weight) and [alcohol belly and bloating](/sobergirl/alcohol-belly-and-bloating).',
          },
        ],
      },
      {
        id: 'beyond',
        h2: 'What changes besides the scale',
        blocks: [
          {
            t: 'p',
            x: 'Weight was the smallest change in the BMJ Open study. The same month without alcohol also cut insulin resistance by 25.9% and lowered blood pressure [[bmj]]. It was observational and excluded people with liver disease or alcohol dependence, so it shows what happened to that group, not what will happen to you.',
          },
          {
            t: 'p',
            x: 'If weight is your reason to stop, it is a good one, but a slow one. Many people find that better sleep, money saved and steadier mornings show up long before the scale moves. A tracker that counts the days and the money can keep that visible.',
          },
          { t: 'callout', kind: 'safety', title: 'Heavy drinkers: speak to a doctor before stopping', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      { q: 'How much weight will I lose if I stop drinking alcohol?', a: 'It depends on how much you drink. As a rule of thumb from a Lancet model, every 24 calories a day you stop leads to about 1 kg (2.2 lb) less in the long run, about half in the first year. Two glasses of red wine a night, about 250 calories a day, works out to about 5 kg (11.5 lb) in a year and about 10 kg (23 lb) eventually, if nothing replaces those calories.' },
      { q: 'How much weight will I lose if I stop drinking for a month?', a: 'A little. In a BMJ Open study, people who had been drinking about 18 standard drinks a week lost 1.5% of their body weight after a month without alcohol. For someone who weighs 80 kg (176 lb), that is about 1.2 kg (2.6 lb).' },
      { q: 'Will I lose weight if I stop drinking wine?', a: 'Probably, if you drank regularly and do not replace the calories. A 5 oz glass of red wine has about 125 calories on NIAAA’s figures, so one glass a night is about 875 calories a week, or roughly 2.6 kg (5.7 lb) over the first year by the Hall rule.' },
      { q: 'How many calories are in alcohol?', a: 'Alcohol itself has about 7 calories per gram, so a US standard drink with 14 grams has about 98 before any mixer. NIAAA’s averages are 153 for a regular beer, 125 for a 5 oz glass of red wine and 97 for a 1.5 oz shot of spirits.' },
      { q: 'Why am I not losing weight after quitting alcohol?', a: 'Common reasons are that some of the calories came back as food or sugary drinks, that you were a light drinker with little to lose, or that it is still early: by the Lancet model, only about half the eventual change arrives in the first year.' },
      { q: 'Is this calculator accurate?', a: 'It gives a sense of scale, not a forecast. Calories per drink are NIAAA averages, and the weight rule was worked out for an average adult with overweight. Your body, activity and what you eat instead change the result.' },
    ],
    related: ['alcohol-and-weight', 'alcohol-belly-and-bloating', 'is-a-bottle-of-wine-a-day-too-much', 'how-much-alcohol-is-too-much-for-women', '30-days-no-alcohol-before-and-after', 'alcohol-and-diabetes'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Days and money saved', caption: 'Count the days and the money while the scale catches up. Example data.' },
      { file: 'benefits', alt: 'Sober Girl screen listing what the app tracks: day counter, money saved, craving SOS and private journal', title: 'What Sober Girl tracks', caption: 'What the app tracks for you. Example data.' },
    ],
  },
];
