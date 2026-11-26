import type { Article, Shot } from '../articles';

// Wave 15 (2026-11-13): "double down on what works". GSC shows our pages at #3-10 for standard-drink
// questions ("standard drinks in a bottle of wine" #3, NIAAA standard drink queries #4-10). Keyword Planner
// (US, 13 Nov 2026): standard drink calculator 4.4k, std drink calculator 4.4k, how many shots in a 750ml
// bottle 9.9k, how many drinks is a bottle of wine 4.4k, how many standard drinks in a bottle of wine 1.6k,
// standard drink converter 480. SERP: tool pages (drinkaware.ie, Omni, AU government, small calculator
// sites). Gap: almost none convert between US, UK, Australian and Canadian definitions at once, or explain
// why a home pour is not one drink. All numbers below use ml x ABV x 0.789 / grams per standard drink.

const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter, a daily check-in and money saved', title: 'Days and money saved', caption: 'Sober Girl counts days without a drink, not drinks. Example data.' };
const SHOT_SOS: Shot = { file: 'sos', alt: 'Sober Girl Craving SOS screen with a breathing circle, a 10-minute timer and the user’s own reason', title: 'Craving SOS', caption: 'For the moment the count gets hard. Example data.' };

export const WAVE15_ARTICLES: Article[] = [
  {
    slug: 'standard-drink-calculator',
    kicker: 'Calculator',
    sources: [],
    metaTitle: 'Standard Drink Calculator: US, UK Units, Australia, Canada',
    metaDescription:
      'Free standard drink calculator: enter size and ABV to get US standard drinks, UK units and AU/CA drinks. Plus how many are in a bottle of wine or vodka.',
    h1: 'Standard drink calculator',
    dek: 'Enter the size of your drink and the alcohol percentage on the label. You get US standard drinks, UK units, and Australian and Canadian standard drinks side by side, with the math shown.',
    quickAnswer:
      'A US standard drink is 14 grams of pure alcohol: a 12 oz beer at 5%, a 5 oz glass of wine at 12% or a 1.5 oz shot of 40% spirits [[niaaaStandard]]. To count any drink, multiply its size in mL by its ABV and by 0.789, then divide by 14. A 750 mL bottle of 12% wine is about 5.1 US standard drinks, and a 750 mL bottle of 40% vodka is about 17. Other countries use different sizes: a UK unit is 10 mL of alcohol [[nhs]], an Australian standard drink is 10 g [[qldStandard]] and a Canadian one is 13.45 g [[ccsaStandard]].',
    keywords: ['standard drink calculator', 'std drink calculator', 'standard drink converter', 'how many standard drinks in a bottle of wine', 'how many shots in a 750ml bottle', 'how many drinks is a bottle of wine', 'alcohol units calculator', 'standard drink formula'],
    heroAlt:
      'Standard drink calculator chart: one US standard drink is 14 g of alcohol, equal to a 12 oz beer at 5%, a 5 oz glass of wine at 12% or a 1.5 oz shot at 40%. A 750 mL bottle of wine is about 5 drinks and a 750 mL bottle of vodka about 17',
    heroImage: 'standard-drink-calculator-chart',
    heroTitle: 'What counts as one standard drink',
    sections: [
      {
        id: 'calculator',
        h2: 'Standard drink calculator',
        blocks: [
          { t: 'drinkcalc' },
          {
            t: 'p',
            x: 'The calculator works for any drink with an ABV on the label: beer, wine, seltzer, cider, spirits or a cocktail if you know what went in. For a mixed drink, add up each pour of alcohol on its own line and run them one at a time.',
          },
        ],
      },
      {
        id: 'formula',
        h2: 'The standard drink formula',
        blocks: [
          {
            t: 'p',
            x: 'Every calculator, ours included, does the same three steps. First, find how much pure alcohol is in the glass: size in mL times ABV. Second, turn that volume into weight: alcohol weighs about 0.789 grams per mL. Third, divide by the grams in one standard drink where you live.',
          },
          {
            t: 'table',
            head: ['Country', 'One standard drink', 'Formula'],
            rows: [
              ['United States', '14 g of pure alcohol (about 0.6 fl oz) [[niaaaStandard]]', 'mL × ABV × 0.789 ÷ 14'],
              ['United Kingdom', '1 unit = 10 mL (8 g) of pure alcohol [[nhs]]', 'mL × ABV ÷ 1,000'],
              ['Australia', '10 g of alcohol [[qldStandard]]', 'mL × ABV × 0.789 ÷ 10'],
              ['Canada', '13.45 g of pure alcohol [[ccsaStandard]]', 'mL × ABV × 0.789 ÷ 13.45'],
            ],
            caption: 'ABV as a decimal in the formula, so 12% is 0.12. In the UK formula, ABV is used as a whole number (12).',
          },
          {
            t: 'p',
            x: 'Worked example: a 5 oz glass of wine is 148 mL. At 12% that is 17.8 mL of alcohol, which weighs 14.0 g. In the US that is exactly 1 standard drink. In the UK the same glass is 1.8 units, and in Australia it is 1.4 standard drinks. Same glass, three different numbers, which is why advice from one country does not transfer to another by the headline figure alone.',
          },
        ],
      },
      {
        id: 'common',
        h2: 'How many standard drinks are in common drinks?',
        blocks: [
          {
            t: 'table',
            head: ['Drink', 'US standard drinks', 'UK units', 'Australia', 'Canada'],
            rows: [
              ['12 oz can of beer, 5%', '1.0', '1.8', '1.4', '1.0'],
              ['16 oz pint of beer, 5%', '1.3', '2.4', '1.9', '1.4'],
              ['16 oz pint of IPA, 7%', '1.9', '3.3', '2.6', '1.9'],
              ['12 oz hard seltzer, 5%', '1.0', '1.8', '1.4', '1.0'],
              ['5 oz glass of wine, 12%', '1.0', '1.8', '1.4', '1.0'],
              ['250 mL large glass of wine, 13%', '1.8', '3.2', '2.6', '1.9'],
              ['750 mL bottle of wine, 12%', '5.1', '9.0', '7.1', '5.3'],
              ['750 mL bottle of wine, 13.5%', '5.7', '10.1', '8.0', '5.9'],
              ['1.5 oz shot of spirits, 40%', '1.0', '1.8', '1.4', '1.0'],
              ['750 mL bottle of spirits, 40%', '16.9', '30.0', '23.7', '17.6'],
              ['1.75 L handle of spirits, 40%', '39.5', '70.0', '55.2', '41.1'],
            ],
            caption: 'Calculated with the formulas above. Real drinks vary: check the ABV on your label.',
          },
        ],
      },
      {
        id: 'bottle',
        h2: 'How many standard drinks in a bottle of wine, or shots in a bottle of vodka?',
        blocks: [
          {
            t: 'p',
            x: 'A standard 750 mL bottle of wine at 12% holds about 5.1 US standard drinks, so “5 glasses” is right only if every glass is a measured 5 oz pour. At 13.5%, common for red wine, it is about 5.7. Pour 8 oz glasses and the same bottle gives you just over 3 glasses that are each close to 2 drinks. For what that adds up to across a week, see [is a bottle of wine a day too much](/sobergirl/is-a-bottle-of-wine-a-day-too-much).',
          },
          {
            t: 'p',
            x: 'A 750 mL bottle of vodka, gin, rum or whiskey at 40% holds about 17 shots of 1.5 oz, and each shot is one US standard drink. A 1.75 L handle holds about 39. If your bottle is stronger, say 50% ABV, every shot counts as 1.25 drinks.',
          },
        ],
      },
      {
        id: 'pour',
        h2: 'Why your drink is often more than one',
        blocks: [
          {
            t: 'p',
            x: 'NIAAA notes that many people do not know what counts as a standard drink and can drink more than they think, because a single cocktail or a large glass can hold more than one [[niaaaStandard]]. Three things push the count up without you noticing:',
          },
          {
            t: 'ul',
            items: [
              '**The glass.** Restaurant wine pours run 6 to 9 oz, and a large home glass can take half a bottle without looking full.',
              '**The ABV.** Craft beers at 7 to 10% and wines at 14 to 15% count for more than the 5% and 12% the standard assumes.',
              '**The mixer.** A cocktail with two or three spirits can be 2 to 3 drinks in one glass.',
            ],
          },
          {
            t: 'p',
            x: 'For women, NIAAA defines binge drinking as 4 or more drinks in about 2 hours and heavy drinking as 4 or more on any day or 8 or more a week [[niaaaPatterns]]. Our guide to [how much alcohol is too much for a woman](/sobergirl/how-much-alcohol-is-too-much-for-women) turns those lines into shots, glasses and bottles.',
          },
        ],
      },
      {
        id: 'use',
        h2: 'What to do with the number',
        blocks: [
          {
            t: 'p',
            x: 'A count is most useful over a week, not a night. Add up a normal week honestly, with real pours. If the total surprises you, two simple next steps are [alcohol-free days](/sobergirl/alcohol-free-days) during the week, or a straight 30-day break to see how you feel without it.',
          },
          {
            t: 'cta',
            title: 'Counting days instead of drinks',
            x: 'Sober Girl, which we make, does not log drinks. It counts the days since your last one, the money you have kept and how you feel each day, with a Craving SOS for the hard minutes. The core tools are free on iPhone and Android.',
          },
        ],
      },
      { id: 'fit', h2: 'Is Sober Girl right for you?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      { q: 'How do you calculate a standard drink?', a: 'Multiply the drink size in mL by its ABV (as a decimal) and by 0.789, then divide by 14 for US standard drinks. A 355 mL beer at 5% is 355 × 0.05 × 0.789 ÷ 14 = 1.0.' },
      { q: 'How many standard drinks are in a bottle of wine?', a: 'About 5.1 US standard drinks in a 750 mL bottle at 12%, and about 5.7 at 13.5%. In UK units the same bottles are 9 and about 10 units.' },
      { q: 'How many shots are in a 750 mL bottle?', a: 'About 17 shots of 1.5 oz. At 40% ABV each shot is one US standard drink, so the bottle is about 17 standard drinks.' },
      { q: 'Is a UK unit the same as a standard drink?', a: 'No. A UK unit is 10 mL (8 g) of pure alcohol. A US standard drink is 14 g, so one US standard drink is about 1.8 UK units.' },
      { q: 'How many grams of alcohol is one standard drink?', a: 'It depends on the country: 14 g in the US, 13.45 g in Canada, 10 g in Australia. The UK uses 8 g units instead.' },
      { q: 'Is one drink an hour safe?', a: 'Not as a rule. NIAAA says the less alcohol, the better, and how fast alcohol clears differs between people. Counting standard drinks tells you how much you had, not that it was safe.' },
    ],
    related: ['how-much-alcohol-is-too-much-for-women', 'is-a-bottle-of-wine-a-day-too-much', 'alcohol-free-days', 'mindful-drinking', 'money-saved-not-drinking-calculator', 'best-app-to-quit-drinking'],
    shots: [SHOT_HOME, SHOT_SOS],
  },
];
