import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, figure } from './shared';

// Third batch (2026-10-13), picked from Search Console and the 2026-10-10 keyword research: big, low-KD queries with
// no page yet. Recipes are our own. Health pages state what the sources support and what they do not.

const page = (a: Omit<Article, 'sources' | 'kicker'> & { kicker?: string }): Article => ({ kicker: 'Explainer', sources: [], ...a });

export const GOLDEN3_ARTICLES: Article[] = [
  /* ================================================================ easy mocktails */
  page({
    slug: 'easy-mocktails',
    kicker: 'Recipes',
    metaTitle: 'Easy Mocktails: 12 Alcohol-Free Drinks in 5 Minutes',
    metaDescription:
      'Twelve easy mocktail recipes with things you already have: a virgin mojito, margarita and daiquiri, a Shirley Temple, plus Halloween and holiday mocktails.',
    h1: 'Easy mocktails: 12 alcohol-free drinks you can make in five minutes',
    dek: 'No shaker, no syrups you have to order online. Each recipe makes one glass from things in a normal kitchen, and each one says what to swap if you are missing something.',
    quickAnswer:
      'An easy mocktail is three parts: something sour (lime or lemon), something sweet (juice, honey or a little sugar) and something long (soda water, ginger ale or tonic), poured over ice with a garnish. The twelve recipes below follow that pattern and take about five minutes. You are in good company: Gallup found 54% of US adults drank in 2025, down from 67% in 2022 [[gallup]]. One caution if you are in recovery: a 2026 commentary says drinks that imitate alcohol can be a cue for some people [[holmes]], so the recipes here lean on fruit and fizz rather than copies of a favourite drink.',
    keywords: ['easy mocktails', 'mocktails', 'mocktail drinks', 'best mocktails', 'virgin mojito', 'virgin margarita', 'virgin strawberry daiquiri', 'shirley temple mocktail', 'halloween mocktails', 'holiday mocktails', 'virgin drinks'],
    heroAlt:
      'Easy mocktail recipe formula: sour (20 to 30 mL lime or lemon) plus sweet (1 to 2 teaspoons or 60 mL juice) plus long (about 150 mL soda, ginger ale or tonic) plus a garnish, poured over ice',
    heroImage: 'easy-mocktail-formula',
    heroTitle: 'Easy mocktail formula',
    sections: [
      {
        id: 'formula',
        h2: 'The five-minute formula',
        blocks: [
          {
            t: 'p',
            x: 'Almost every good mocktail in a bar is a variation on one shape: **sour + sweet + long + garnish**. Squeeze the sour into the glass, add the sweet, stir, fill with ice, top up with the long part, and finish with something you can smell. Once you know the shape you can make a drink from whatever is in the fridge, which is the point: the easier it is, the more likely you are to make one at 6 pm instead of opening a bottle.',
          },
          {
            t: 'table',
            caption: 'Ratios for one tall glass (about 300 mL). Taste and adjust: limes vary a lot.',
            head: ['Part', 'Amount', 'Easy options'],
            rows: [
              ['Sour', '20 to 30 mL (half a lime or lemon)', 'Lime, lemon, grapefruit, a splash of apple cider vinegar'],
              ['Sweet', '1 to 2 teaspoons, or 60 mL juice', 'Honey, maple syrup, sugar, orange, pineapple or cranberry juice'],
              ['Long', 'Top up, about 150 mL', 'Soda water, sparkling water, ginger ale, ginger beer, tonic, cold tea'],
              ['Garnish', 'Something to smell', 'Mint, basil, rosemary, a citrus peel twist, a few berries'],
            ],
          },
          figure(
            'easy-mocktails-card',
            'Diagram of a tall glass split into four layers: sour, sweet, long and garnish, with example ingredients for each',
            'The mocktail formula: sour, sweet, long and a garnish',
            'One shape, endless drinks. Swap any part for what you have.',
          ),
        ],
      },
      {
        id: 'recipes',
        h2: '12 easy mocktail recipes',
        blocks: [
          {
            t: 'table',
            caption: 'Our own recipes, one glass each. Fill the glass with ice before you top up.',
            head: ['Mocktail', 'What you need', 'How'],
            rows: [
              ['**Virgin mojito**', '8 mint leaves, half a lime cut in wedges, 2 tsp sugar, soda water', 'Crush the mint, lime and sugar in the glass with a spoon. Add ice, top with soda, stir up from the bottom.'],
              ['**Virgin margarita**', '30 mL lime juice, 60 mL orange juice, 1 tsp honey, pinch of salt, soda water', 'Rub a lime wedge round the rim and dip it in salt. Stir the juices and honey, add ice, a splash of soda.'],
              ['**Virgin strawberry daiquiri**', '6 frozen strawberries, 20 mL lime juice, 1 tsp sugar, 4 ice cubes', 'Blend until thick. Pour into a chilled glass. A banana makes it creamier.'],
              ['**Shirley Temple**', 'Ginger ale, 15 mL grenadine (or cherry juice), a cherry', 'Pour ginger ale over ice, slide the grenadine down the side so it settles, top with the cherry.'],
              ['**Cucumber gimlet**', '4 cucumber slices, 25 mL lime juice, 2 tsp honey, tonic', 'Crush the cucumber with the lime and honey, add ice, top with tonic.'],
              ['**Grapefruit fizz**', '90 mL grapefruit juice, a sprig of rosemary, pinch of salt, sparkling water', 'Rub the rosemary between your hands, drop it in, add juice, salt, ice and sparkling water.'],
              ['**Ginger lime cooler**', 'Ginger beer, half a lime, mint', 'Squeeze the lime over ice, top with ginger beer, slap a mint sprig and add it.'],
              ['**Cranberry spritz**', '60 mL cranberry juice, 20 mL lime juice, soda water, orange peel', 'Stir juice and lime over ice, top with soda, twist the peel over the glass and drop it in.'],
              ['**Half-and-half iced tea**', 'Cold black tea, 60 mL lemonade, lemon slice', 'Half tea, half lemonade over ice. Sweeten only if it needs it.'],
              ['**Pineapple basil smash**', '90 mL pineapple juice, 4 basil leaves, 15 mL lime juice, soda', 'Crush the basil with the lime, add juice and ice, top with soda.'],
              ['**Apple cider shrub**', '15 mL apple cider vinegar, 2 tsp maple syrup, 60 mL apple juice, sparkling water', 'Stir vinegar, maple and juice until mixed, add ice and sparkling water. Sharp and grown-up.'],
              ['**Berry lemonade**', 'A handful of raspberries, 30 mL lemon juice, 2 tsp sugar, water or soda', 'Crush the berries with lemon and sugar, add ice, top up, strain if you hate seeds.'],
            ],
          },
          {
            t: 'p',
            x: 'If you only make one, make the virgin mojito: it is the one most people already know from a menu, it takes two minutes, and crushing the mint gives your hands something to do at the moment you would usually be pouring a glass of wine.',
          },
        ],
      },
      {
        id: 'halloween',
        h2: 'Halloween mocktails',
        blocks: [
          {
            t: 'p',
            x: 'Halloween is a drinking-heavy night for many adults, so it helps to have something in your hand that looks like it belongs at the party. Three that need no special shopping:',
          },
          {
            t: 'ul',
            items: [
              '**Witch’s brew.** Lime juice and green apple juice over ice, topped with soda. Drop in a few gummy worms just before serving.',
              '**Blood orange punch.** Blood orange or regular orange juice, cranberry juice and ginger ale in a jug. Freeze a few raspberries in the ice cubes.',
              '**Black cherry fizz.** Cherry juice and lime over ice, topped with cola, with a cherry on a cocktail stick.',
            ],
          },
          figure(
            'easy-mocktails-halloween',
            'Three Halloween mocktails in glasses: a green witch’s brew, a red blood orange punch and a dark cherry fizz, with a small pumpkin',
            'Three Halloween mocktails',
            'Witch’s brew, blood orange punch and black cherry fizz. Our own recipes.',
          ),
          {
            t: 'p',
            x: 'If Halloween is part of a Sober October for you, our Sober October guide covers the rest of the month, and sober holidays covers the parties that follow.',
          },
        ],
      },
      {
        id: 'holiday',
        h2: 'Holiday mocktails',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Cranberry rosemary sparkler.** Cranberry juice, a squeeze of lime and sparkling water, with a rosemary sprig that looks like a tiny tree.',
              '**Spiced apple warmer.** Warm apple juice with a cinnamon stick, two cloves and a strip of orange peel. Serve in a mug.',
              '**Pomegranate spritz.** Pomegranate juice and soda water in a wine glass, with seeds dropped in. Good for toasts.',
            ],
          },
          {
            t: 'p',
            x: 'At a party, the hardest moment is usually the offer of a drink. Arriving with your own bottle of ginger beer or sparkling juice means you already have an answer. Our page on what to do instead of drinking has more for the evening itself.',
          },
        ],
      },
      {
        id: 'recovery',
        h2: 'Are mocktails a good idea in early sobriety?',
        blocks: [
          {
            t: 'p',
            x: 'For many people, a good mocktail keeps the ritual of an evening drink without the alcohol. For some, a drink that looks and tastes like the old one is a trigger. The research is thin: a 2026 commentary in Addiction says no and low alcohol drinks may help people who are cutting down, and may carry a real risk of relapse for people recovering from alcohol use disorder [[holmes]]. That is why the recipes on this page are fruit-and-fizz drinks you make yourself, rather than alcohol-free copies of wine, gin or beer.',
          },
          {
            t: 'p',
            x: 'Two practical points. When you order out, say clearly that you want no alcohol and look at what arrives: in a study of 153 recovery-forum posts about non-alcoholic drinks, 6.5% described being served alcohol by mistake [[acuff]]. And if you buy ready-made “0.0” drinks, read the label: an analysis summarised in Canadian Family Physician found 13 of 45 drinks sold as non-alcoholic or low-alcohol contained more alcohol than declared [[adiong]].',
          },
        ],
      },
    ],
    faqs: [
      { q: 'What is the easiest mocktail to make?', a: 'A ginger lime cooler: squeeze half a lime over ice and top with ginger beer. It takes under a minute and needs two ingredients.' },
      { q: 'What is a virgin mojito made of?', a: 'Mint, lime, a little sugar and soda water over ice. Crush the mint, lime and sugar in the glass first so the mint releases its smell.' },
      { q: 'What can I use instead of simple syrup?', a: 'Honey, maple syrup, a teaspoon of sugar stirred into the lime juice until it dissolves, or a sweet juice such as orange or pineapple.' },
      { q: 'Are mocktails OK if I am newly sober?', a: 'It depends on you. Some people find they keep the ritual without the alcohol. Others find a drink that imitates alcohol is a cue. A 2026 commentary says the evidence is limited and the risk may be higher for people recovering from alcohol use disorder. If you are in recovery, ask your clinician.' },
      { q: 'What are good Halloween mocktails?', a: 'A green witch’s brew of lime and apple juice with soda, a blood orange and cranberry punch, or a cherry and cola fizz. All three need no special ingredients.' },
    ],
    related: ['non-alcoholic-wine', 'non-alcoholic-beer', 'alcohol-flush-reaction'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with alcohol-free days, money saved and a daily check-in', title: 'Count the evenings', caption: 'Every mocktail evening adds a day to the counter. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS with a breathing circle and a 10-minute timer', title: 'For the 6 pm craving', caption: 'A guided breath and a 10-minute timer while you make the drink. Example data.' },
    ],
  }),

  /* ================================================================ non-alcoholic beer */
  page({
    slug: 'non-alcoholic-beer',
    metaTitle: 'Non-Alcoholic Beer: Is 0.5% Really Alcohol Free?',
    metaDescription:
      'What non-alcoholic, alcohol free and 0.0 mean on a US beer label, how much alcohol NA beer can contain, and what studies say about NA beer in recovery.',
    h1: 'Non-alcoholic beer: what “NA” means, and whether it is really alcohol free',
    dek: 'NA beer is the biggest alcohol-free category by far. Here is what the label promises in the US, what lab tests have found, and what research says if you are quitting.',
    quickAnswer:
      'In the US, a beer labelled “non-alcoholic” may contain up to just under 0.5% alcohol by volume and must say so: TTB allows the term only with the statement “contains less than 0.5 percent (or .5%) alcohol by volume” beside it. Only “alcohol free” means no alcohol at all [[ttbBeer]]. Labels are not always right: an analysis summarised in Canadian Family Physician found 13 of 45 drinks sold as non-alcoholic or low-alcohol held more alcohol than declared, some labelled 0.0% up to 1.8% [[adiong]]. In recovery, the evidence is mixed: one study of men treated for alcohol dependence found one-year abstinence of 51.2% among non-users of NA beer against 15.3% among users [[yokoyama]].',
    keywords: ['non alcoholic beer', 'na beer', 'alcohol free beer', 'is non alcoholic beer alcohol free', 'zero alcohol beer', 'no alcohol beer', 'non alcoholic beer sobriety', '0.0 beer'],
    heroAlt:
      'Non-alcoholic beer label meaning in the US: alcohol free means 0%, non-alcoholic means less than 0.5% alcohol, and low alcohol means less than 2.5%',
    heroImage: 'non-alcoholic-beer-label-meaning',
    heroTitle: 'Non-alcoholic beer: what the label means',
    sections: [
      {
        id: 'label',
        h2: 'What the label words mean',
        blocks: [
          {
            t: 'table',
            caption: 'From TTB’s malt beverage labeling page. These rules apply to beer, not wine.',
            head: ['On the label', 'What it means in the US', 'Can it contain alcohol?'],
            rows: [
              ['“Non-alcoholic”', 'Allowed only with the statement “contains less than 0.5 percent (or .5%) alcohol by volume” right beside it [[ttbBeer]]', 'Yes, up to just under 0.5%'],
              ['“Alcohol free”', 'Allowed only on products containing no alcohol [[ttbBeer]]', 'No'],
              ['“Low alcohol” or “reduced alcohol”', 'Allowed only on products with less than 2.5% alcohol by volume [[ttbBeer]]', 'Yes, up to just under 2.5%'],
            ],
          },
          {
            t: 'p',
            x: 'So “NA beer” and “alcohol-free beer” are often used as if they mean the same thing, and on a US label they do not. A typical regular beer is several times stronger than 0.5%, so the trace in NA beer is small. Whether small is small enough is your call, and the next section explains why it is worth reading the can anyway.',
          },
          figure(
            'non-alcoholic-beer-card',
            'Scale from 0 to 5 percent alcohol by volume marking alcohol free at zero, non-alcoholic under 0.5, low alcohol under 2.5 and a regular beer above it',
            'Where NA beer sits on the alcohol scale',
            'US label terms for beer, on one scale. A regular beer sits well above the low-alcohol line.',
          ),
        ],
      },
      {
        id: 'tests',
        h2: 'How much alcohol is in non-alcoholic beer, really?',
        blocks: [
          {
            t: 'p',
            x: 'Mostly, but not always. The Motherisk analysis summarised in Canadian Family Physician tested 45 drinks sold as non-alcoholic or low-alcohol and found 13 of them, 29%, contained more ethanol than the label declared. Some brands labelled 0.0% contained up to 1.8% alcohol [[adiong]]. That was a small sample from one market, so it does not tell you about any particular brand you buy today. It is a reason to treat the label as a claim, and to prefer brands that state a specific figure.',
          },
          {
            t: 'p',
            x: 'The same article was written for pregnant and breastfeeding women, and its caution applies there too: if you need to avoid alcohol completely for a medical reason, “non-alcoholic” is not the same as “none”, and your doctor or midwife is the right person to ask [[adiong]].',
          },
        ],
      },
      {
        id: 'recovery',
        h2: 'NA beer in recovery: what studies say',
        blocks: [
          {
            t: 'p',
            x: 'The best evidence is still thin. A 2026 commentary in Addiction argued that no and low alcohol drinks may help people who drink at higher-risk levels but do not have severe alcohol use disorder, and may carry a significant risk of relapse for people recovering from it; the authors called for better studies [[holmes]].',
          },
          {
            t: 'p',
            x: 'The one outcome study we found is from Japan: 198 men treated for alcohol dependence were followed for a year. Abstinence at one year was 51.2% among men who did not drink non-alcoholic beer and 15.3% among those who did, and the authors called NA beer a potential threat to abstinence [[yokoyama]]. It is observational and men only, so it cannot show that the beer caused relapse; men who were already struggling may have been more likely to reach for it.',
          },
          {
            t: 'p',
            x: 'In a study of 153 posts on a recovery forum, most posts about non-alcoholic drinks were positive or neutral (86.8%), while some warned about trace alcohol (9.8%) or described being served real alcohol by mistake (6.5%) [[acuff]]. That is what people say, not what happens to them, but it matches the practical risks.',
          },
          {
            t: 'callout',
            kind: 'safety',
            title: 'If you are stopping after heavy drinking',
            x: SAFETY_WITHDRAWAL,
          },
        ],
      },
      {
        id: 'decide',
        h2: 'Deciding whether NA beer is for you',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Write your rule down before you buy.** “Alcohol free only”, “under 0.5% is fine”, or “not in my first 90 days” are all reasonable. Deciding in the shop is harder.',
              '**Watch the first few.** If the taste makes you want a real beer, that is useful information, not failure.',
              '**Pick the setting.** NA beer at a barbecue with friends is a different test from NA beer alone on the sofa where you used to drink.',
              '**Look at the can every time when out.** Bars sometimes keep both versions in the same fridge.',
              '**If you are in treatment, ask.** The Japanese study is a reason to raise it with your clinician, not a rule for everyone.',
            ],
          },
          {
            t: 'p',
            x: 'Sober Girl lets you set your own sober date and what it means to you; it does not decide whether a 0.4% beer counts. If you would rather avoid the question altogether, our [easy mocktails](/sobergirl/easy-mocktails) are fruit-and-fizz drinks that do not imitate beer, and [non-alcoholic wine](/sobergirl/non-alcoholic-wine) covers the wine labels.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Is non-alcoholic beer really alcohol free?', a: 'Not always. On a US label, non-alcoholic means less than 0.5% alcohol by volume, stated beside the term. Only alcohol free means no alcohol.' },
      { q: 'Can you get drunk on non-alcoholic beer?', a: 'At under 0.5%, it would take a very large amount. The bigger risk is a mislabelled product: one analysis found some drinks labelled 0.0% contained up to 1.8% alcohol.' },
      { q: 'Does NA beer break sobriety?', a: 'There is no official rule. Some people count only alcohol-free drinks, some accept under 0.5%. Decide before you start and keep to it. If you are in treatment, ask your clinician.' },
      { q: 'Is NA beer OK in early recovery?', a: 'The evidence is mixed. A 2026 commentary warned of relapse risk for people recovering from alcohol use disorder, and a Japanese study of 198 men found lower one-year abstinence among those who drank it. Neither proves cause.' },
      { q: 'Can alcoholics drink non-alcoholic beer?', a: 'There is no single answer, and it is worth asking your clinician. A 2026 commentary warned that no and low alcohol drinks may carry a significant relapse risk for people recovering from alcohol use disorder, and a study of 198 Japanese men treated for alcohol dependence found lower one-year abstinence among those who drank non-alcoholic beer.' },
      { q: 'What is the difference between 0.0 and 0.5 beer?', a: 'A 0.5% label in the US is under the non-alcoholic rule and can contain a trace of alcohol. 0.0 is a marketing claim of essentially none; only “alcohol free” on a US label promises no alcohol.' },
    ],
    related: ['non-alcoholic-wine', 'easy-mocktails', 'alcohol-flush-reaction'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter set from your own date', title: 'Your date, your rule', caption: 'You choose the sober date and what counts. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS with a breathing circle and your own reason for stopping', title: 'When the taste brings a craving', caption: 'Craving SOS: a breath, a timer and your reason. Example data.' },
    ],
  }),

  /* ================================================================ alcohol and antidepressants */
  page({
    slug: 'alcohol-and-antidepressants',
    metaTitle: 'Alcohol and Antidepressants: Is It Safe to Drink?',
    metaDescription:
      'What NIAAA, MedlinePlus and the NHS say about drinking on antidepressants such as sertraline: drowsiness, worse depression, MAOI warnings, and what to ask.',
    h1: 'Alcohol and antidepressants: what happens if you drink',
    dek: 'Mixing the two is common and rarely discussed honestly. Here is what official medicine sources say, in plain language, and the questions to take to your prescriber.',
    quickAnswer:
      'Official sources advise caution. NIAAA lists drowsiness, dizziness, increased risk for overdose and increased feelings of depression or hopelessness as possible reactions for all the depression medicines it lists, which include sertraline (Zoloft), fluoxetine (Prozac) and bupropion (Wellbutrin) [[niaaaInteractions]]. The NHS says it is best not to drink while taking sertraline because it can stop the medicine working properly [[nhsSertraline]], and MedlinePlus says alcohol can make sertraline’s side effects worse [[medSertraline]]. Do not stop an antidepressant to drink; ask your prescriber what is safe for you.',
    keywords: ['alcohol and antidepressants', 'drinking and antidepressants', 'antidepressants and alcohol', 'sertraline and alcohol', 'can you drink on antidepressants', 'zoloft and alcohol', 'lexapro and alcohol', 'wellbutrin and alcohol'],
    heroAlt: 'A pill card and a wine glass separated by a caution sign, beside a bloom',
    sections: [
      {
        id: 'sources',
        h2: 'What the official sources say',
        blocks: [
          {
            t: 'table',
            caption: 'Quoted or closely paraphrased from each source. Brand names are as the sources list them.',
            head: ['Source', 'What it says'],
            rows: [
              ['NIAAA, Harmful Interactions', 'For depression medicines including Celexa, Cymbalta, Effexor, Lexapro, Paxil, Prozac, Remeron, Wellbutrin and Zoloft: drowsiness, dizziness, increased risk for overdose, and increased feelings of depression or hopelessness [[niaaaInteractions]]'],
              ['NIAAA, specific medicines', 'Increased alcohol effect with bupropion; impaired motor control with mirtazapine; liver damage with duloxetine [[niaaaInteractions]]'],
              ['NIAAA, MAOIs (such as Nardil)', 'Serious heart-related side effects; dangerously high blood pressure risk when MAOIs meet tyramine, found in beer and red wine [[niaaaInteractions]]'],
              ['NHS, sertraline', 'Best not to drink alcohol while taking sertraline because it can stop the medicine working properly [[nhsSertraline]]'],
              ['MedlinePlus, sertraline', 'Ask your doctor about the safe use of alcohol; alcohol can make the side effects of sertraline worse [[medSertraline]]'],
            ],
          },
          figure(
            'alcohol-and-antidepressants-card',
            'Card listing four possible effects of mixing alcohol with depression medicines: drowsiness and dizziness, overdose risk, worse depression, and a separate MAOI warning for beer and red wine',
            'What NIAAA says can happen when alcohol meets depression medicines',
            'From NIAAA’s Harmful Interactions booklet. Not a full list; ask your prescriber.',
          ),
        ],
      },
      {
        id: 'why',
        h2: 'Why the combination works against you',
        blocks: [
          {
            t: 'p',
            x: 'The first problem is simple: both can make you drowsy and slow, so together they can affect driving, balance and judgement more than either alone [[niaaaInteractions]]. The second is the one people miss. Alcohol is a depressant in its own right, and a review of the research concluded that alcohol use more plausibly increases the risk of depression than the other way round [[boden]]. Drinking to feel better tonight can work against the medicine you are taking to feel better over months.',
          },
          {
            t: 'p',
            x: 'Alcohol also changes sleep, making it lighter and more broken in the second half of the night [[sleep]], and poor sleep is hard on mood. Our page on alcohol and depression covers the research in more depth.',
          },
        ],
      },
      {
        id: 'ask',
        h2: 'Questions to ask your prescriber',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Is any alcohol OK with my medicine and dose?** Answers differ between medicines; MAOIs carry stricter warnings than most [[niaaaInteractions]].',
              '**Could my drinking be why the medicine is not working?** The NHS says alcohol can stop sertraline working properly [[nhsSertraline]].',
              '**What should I do if I have already been drinking?** Ask before it happens, not after.',
              '**If I want to cut down or stop drinking, is it safe to do so suddenly?** If you drink heavily, it may not be (see below).',
            ],
          },
          {
            t: 'callout',
            kind: 'safety',
            title: 'Do not stop either one suddenly',
            x: 'Do not stop or change an antidepressant on your own in order to drink; ask your prescriber. And if you drink heavily or every day, stopping alcohol suddenly can be dangerous. MedlinePlus says to go to the emergency room or call 911 if seizures, fever, severe confusion, hallucinations or an irregular heartbeat occur [[medline]]. If you are in crisis or thinking of harming yourself, call or text 988 in the US [[lifeline988]].',
          },
        ],
      },
      {
        id: 'honest',
        h2: 'If you are drinking on antidepressants now',
        blocks: [
          {
            t: 'p',
            x: 'You are not alone, and you do not need to be ashamed to raise it. Prescribers ask about alcohol because it matters to the treatment, not to judge you. If you want to cut down, counting alcohol-free days is a gentle place to start, and it gives you a concrete number to bring to your next appointment. See [alcohol-free days](/sobergirl/alcohol-free-days) and how to quit drinking on your own.',
          },
          {
            t: 'p',
            x: 'Sober Girl is a tracker, not treatment and not medical advice. It cannot tell you whether a drink is safe with your medicine; only your prescriber or pharmacist can.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Can I drink alcohol on antidepressants?', a: 'Official sources advise caution. NIAAA lists drowsiness, dizziness, increased overdose risk and worse depression for the depression medicines it covers. Ask your prescriber what is safe for your medicine and dose.' },
      { q: 'What happens if you drink on sertraline?', a: 'The NHS says alcohol can stop sertraline working properly and advises not drinking. MedlinePlus says alcohol can make its side effects worse.' },
      { q: 'Is one drink OK on antidepressants?', a: 'We cannot say for you. It depends on the medicine, the dose and your health. MAOIs carry stricter warnings, including about beer and red wine. Ask your prescriber or pharmacist.' },
      { q: 'Should I skip my antidepressant if I am going to drink?', a: 'No. Do not stop or skip an antidepressant to drink without talking to your prescriber first.' },
      { q: 'Does alcohol make depression worse?', a: 'NIAAA lists increased feelings of depression or hopelessness as a possible reaction when alcohol is mixed with depression medicines, and a research review judged that alcohol use more plausibly raises the risk of depression than the reverse.' },
    ],
    related: ['alcohol-free-days', 'hangxiety', 'non-alcoholic-beer'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with alcohol-free days and a daily check-in', title: 'A number for your appointment', caption: 'Alcohol-free days, counted for you. Example data.' },
      { file: 'journal', alt: 'Sober Girl private journal with short entries and a mood for each day', title: 'Notes on mood', caption: 'A private journal to track mood alongside your days. Plus. Example data.' },
    ],
  }),
];
