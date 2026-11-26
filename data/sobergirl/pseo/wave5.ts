import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, figure } from './shared';

// Wave 5 (7 November 2026): picked from a DataForSEO keyword_overview pull (US, 7 November 2026):
// naltrexone for alcohol 14,800 a month, acamprosate 33,100, antabuse 18,100; does alcohol raise blood pressure
// 14,800 plus alcohol and blood pressure 5,400; blackout wednesday 22,200 (seasonal, Thanksgiving Eve).
// Sources were read 7 November 2026.

export const WAVE5_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ Medications: naltrexone, acamprosate, disulfiram */
  {
    slug: 'naltrexone-for-alcohol',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Naltrexone for Alcohol vs Acamprosate and Antabuse',
    metaDescription:
      'Three US-approved, nonaddictive medicines help you cut down or stop: naltrexone, acamprosate and disulfiram (Antabuse). How each works and how to ask.',
    h1: 'Naltrexone for alcohol, acamprosate and Antabuse: how the medicines that help you quit work',
    dek: 'Most people who could use a medicine to drink less have never been offered one. Here is what each of the three approved options does, what the trials found, and what to ask your doctor.',
    quickAnswer:
      'Three medicines are approved in the US to treat alcohol use disorder, and all are nonaddictive: naltrexone, a pill or monthly injection that reduces the urge to drink; acamprosate, a pill that eases the uncomfortable feelings some people have in early abstinence; and disulfiram (Antabuse), a pill that makes drinking cause unpleasant symptoms [[niaaaTreatment]]. In a meta-analysis of 122 trials, for every 12 people treated with acamprosate and every 20 treated with oral naltrexone, one more avoided any return to drinking than on a placebo; for heavy drinking the figure for naltrexone was 1 in 12 [[jonasMeds]]. Yet only 1.6% of US adults with alcohol use disorder used one in 2019 [[hanMaud]]. Naltrexone must not be combined with opioids [[medNaltrexone]].',
    keywords: [
      'naltrexone for alcohol',
      'naltrexone alcohol',
      'acamprosate',
      'antabuse',
      'disulfiram',
      'medication to stop drinking',
      'medication for alcohol cravings',
      'pills to stop drinking alcohol',
    ],
    heroAlt: 'Three pill bottles in a row beside a wine glass with a line through it',
    sections: [
      {
        id: 'compare',
        h2: 'The three approved medicines at a glance',
        blocks: [
          {
            t: 'table',
            caption: 'From NIAAA [[niaaaTreatment]], a JAMA meta-analysis [[jonasMeds]] and MedlinePlus [[medNaltrexone]]. Not medical advice; a prescriber decides what fits you.',
            head: ['Medicine', 'How it helps', 'What trials found', 'Good to know'],
            rows: [
              ['Naltrexone (pill or monthly injection)', 'Reduces the urge to drink [[niaaaTreatment]]', 'Treat 20 for one more to avoid any drinking; treat 12 for one more to avoid heavy drinking (oral, 50 mg a day) [[jonasMeds]]', 'Not with opioid painkillers or opioid drugs; tell your doctor about any opioid use in the last 7 to 10 days [[medNaltrexone]]'],
              ['Acamprosate (pill)', 'Eases the negative feelings some people have during abstinence [[niaaaTreatment]]', 'Treat 12 for one more to avoid any return to drinking [[jonasMeds]]', 'No significant difference from naltrexone in head-to-head trials [[jonasMeds]]'],
              ['Disulfiram, brand name Antabuse (pill)', 'Drinking while on it causes unpleasant symptoms [[niaaaTreatment]]', 'Puts you off drinking rather than easing cravings', 'Only for people aiming to stop completely'],
            ],
          },
          figure(
            'naltrexone-for-alcohol-nnt',
            'Chart of how many people need to take each medicine for one extra person to benefit: acamprosate 12 to prevent any return to drinking, oral naltrexone 20 for any drinking and 12 for heavy drinking',
            'How many people need to take it for one to benefit',
            'Numbers needed to treat from Jonas et al., JAMA 2014. Lower is better.',
          ),
        ],
      },
      {
        id: 'naltrexone',
        h2: 'Naltrexone for alcohol: how it works and who it suits',
        blocks: [
          {
            t: 'p',
            x: 'Naltrexone works by decreasing the craving for alcohol and blocking the effects of opioids [[medNaltrexone]]. It comes as a daily pill or a monthly injection [[niaaaTreatment]]. In the JAMA meta-analysis, the strongest result for oral naltrexone was on heavy drinking: for every 12 people treated, one more avoided returning to heavy drinking than with a placebo [[jonasMeds]]. That makes it a common choice for people whose goal is to cut down as well as for people who want to stop.',
          },
          {
            t: 'ul',
            items: [
              '**Opioids are the big exception.** Do not take opioid medicines or street opioids during treatment, and tell your doctor about any opioid use in the 7 to 10 days before starting. Taking high doses of opioids to override it can cause serious injury, coma or death [[medNaltrexone]].',
              '**Liver.** Tell your doctor if you have, or have had, liver or kidney disease, and call them right away about yellowing skin or eyes or dark urine [[medNaltrexone]].',
              '**Common side effects** include nausea, headache, dizziness, tiredness, anxiety and trouble sleeping [[medNaltrexone]]. In trials, for every 48 people treated, one more dropped out because of side effects than on a placebo [[jonasMeds]].',
            ],
          },
        ],
      },
      {
        id: 'acamprosate-antabuse',
        h2: 'Acamprosate and Antabuse (disulfiram)',
        blocks: [
          {
            t: 'p',
            x: '**Acamprosate** is meant for people who have already stopped drinking. It decreases the negative symptoms that are sometimes felt during abstinence [[niaaaTreatment]], and in trials, for every 12 people treated, one more avoided any return to drinking than on a placebo [[jonasMeds]]. Trials comparing it head to head with naltrexone found no statistically significant difference between the two [[jonasMeds]], so the choice often comes down to your goal, your other medicines and your health.',
          },
          {
            t: 'p',
            x: '**Disulfiram (Antabuse)** is the oldest of the three. It discourages drinking by causing unpleasant symptoms when alcohol is consumed [[niaaaTreatment]]. It does nothing for cravings, so it suits people who have firmly decided to stop and want a reason not to have the first drink, often with someone supporting them to take it daily.',
          },
        ],
      },
      {
        id: 'why-rare',
        h2: 'Why so few people are offered a medicine',
        blocks: [
          {
            t: 'p',
            x: 'Of an estimated 14.1 million US adults with alcohol use disorder in 2019, only about 223,000, or 1.6%, used a medication for it [[hanMaud]]. All three approved medicines are nonaddictive, and they can be used alone or alongside other treatment [[niaaaTreatment]]. You do not need to be in rehab, and you do not need to call yourself an alcoholic, to ask about them. A family doctor can prescribe them.',
          },
          {
            t: 'ol',
            items: [
              '**Say what you want:** “I want to cut down” or “I want to stop” changes which medicine fits.',
              '**List everything you take,** especially opioid painkillers, and mention any liver or kidney problems [[medNaltrexone]].',
              '**Ask how long to try it** and what counts as working: fewer heavy days, fewer drinks, or none.',
              '**Ask about support alongside it.** Medicine and counseling or a peer group can be combined [[niaaaTreatment]].',
            ],
          },
          {
            t: 'p',
            x: 'If you are unsure where to start, the NIAAA Alcohol Treatment Navigator helps adults find evidence-based care [[navigator]], and the SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]].',
          },
          { t: 'callout', kind: 'safety', title: 'If you drink every day', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      { q: 'Does naltrexone work for alcohol?', a: 'For many people, yes. In a meta-analysis of randomized trials, for every 12 people taking oral naltrexone, one more avoided returning to heavy drinking than with a placebo. It works by reducing the urge to drink.' },
      { q: 'Can you drink alcohol while taking naltrexone?', a: 'Naltrexone is often used by people who want to cut down, and it reduces the urge to drink rather than causing a reaction. Follow your prescriber’s advice. Disulfiram (Antabuse) is different: drinking on it causes unpleasant symptoms.' },
      { q: 'What is the difference between naltrexone and acamprosate?', a: 'Naltrexone reduces the urge to drink and has evidence for cutting heavy drinking. Acamprosate eases the uncomfortable feelings of early abstinence and suits people who have already stopped. Head-to-head trials found no significant difference between them for returning to drinking.' },
      { q: 'Is Antabuse still used?', a: 'Yes. Disulfiram (Antabuse) is one of three medicines approved in the US for alcohol use disorder. It causes unpleasant symptoms if you drink, so it suits people aiming to stop completely.' },
      { q: 'Are medicines for alcohol addictive?', a: 'No. NIAAA says all approved medications for alcohol use disorder are nonaddictive.' },
      { q: 'Who should not take naltrexone?', a: 'Anyone taking opioid medicines or opioid drugs, or who has used them in the last 7 to 10 days. People with liver or kidney disease should tell their doctor before starting.' },
    ],
    related: ['how-to-stop-alcohol-cravings', 'how-to-quit-drinking-on-your-own', 'aa-alternatives', 'alcohol-withdrawal-timeline', 'moderation-management', 'acamprosate-for-alcohol', 'antabuse', 'gabapentin-for-alcohol', 'sinclair-method'],
    shots: [
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle and a 10-minute timer', title: 'Cravings, between doses', caption: 'A guided breath and a 10-minute timer. Not a medical tool. Example data.' },
      { file: 'journal', alt: 'Sober Girl private journal screen with a short entry', title: 'Track how it is going', caption: 'Note cravings and drinks to bring to your next appointment (Plus). Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Alcohol and blood pressure */
  {
    slug: 'alcohol-and-blood-pressure',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Does Alcohol Raise Blood Pressure? What Cutting Down Does',
    metaDescription:
      'Yes: each daily drink is linked to higher blood pressure, with no safe level found. What cutting down or a dry month does in three studies, when to check.',
    h1: 'Does alcohol raise blood pressure? What the studies show, and what cutting down does',
    dek: 'Blood pressure is one of the clearest ways alcohol shows up in your health numbers, and one of the fastest to respond when you drink less.',
    quickAnswer:
      'Yes. In a 2023 meta-analysis of adults without high blood pressure, every 12 grams of alcohol a day, a little under one US standard drink, was linked to systolic pressure 1.25 mm Hg higher and diastolic 1.14 mm Hg higher over about five years, with no threshold below which alcohol had no effect [[diFederico]]. Cutting down works: in trials, reducing alcohol lowered blood pressure in people drinking more than 2 drinks a day, most (about 5.5 mm Hg systolic) in those drinking 6 or more who cut by about half [[roerecke]]. In a study of a dry month, systolic blood pressure fell 6.6% [[bmj]].',
    keywords: [
      'does alcohol raise blood pressure',
      'alcohol and blood pressure',
      'does alcohol lower blood pressure',
      'how long after quitting alcohol does blood pressure go down',
      'alcohol and hypertension',
      'can quitting alcohol lower blood pressure',
      'blood pressure after quitting alcohol',
    ],
    heroAlt: 'A blood pressure cuff and gauge beside a wine glass and a falling line',
    sections: [
      {
        id: 'answer',
        h2: 'Does alcohol raise blood pressure?',
        blocks: [
          {
            t: 'p',
            x: 'Over time, yes. The 2023 meta-analysis in Hypertension pooled seven cohort studies of 19,548 adults who did not have high blood pressure at the start, followed for a median of 5.3 years. The more people drank, the more their blood pressure rose, in a roughly straight line and with no sign of a safe threshold [[diFederico]]. Each extra 12 grams of alcohol a day went with 1.25 mm Hg higher systolic and 1.14 mm Hg higher diastolic pressure [[diFederico]]. A US standard drink holds 14 grams [[niaaaStandard]].',
          },
          {
            t: 'table',
            caption: 'Our arithmetic from the average slope in Di Federico et al. (2023) [[diFederico]], scaled to US standard drinks of 14 g [[niaaaStandard]]. An average across people, not a prediction for you. Few women were in the studies.',
            head: ['Daily habit', 'Alcohol a day', 'Linked systolic rise', 'Linked diastolic rise'],
            rows: [
              ['1 drink a day', '14 g', 'about 1.5 mm Hg', 'about 1.3 mm Hg'],
              ['2 drinks a day', '28 g', 'about 2.9 mm Hg', 'about 2.7 mm Hg'],
              ['3 drinks a day', '42 g', 'about 4.4 mm Hg', 'about 4.0 mm Hg'],
              ['A bottle of wine (about 5 drinks)', '70 g', 'about 7.3 mm Hg', 'about 6.7 mm Hg'],
            ],
          },
          figure(
            'alcohol-and-blood-pressure-dose',
            'Bar chart of the average systolic blood pressure rise linked to daily drinking: about 1.5 mm Hg at 1 drink, 2.9 at 2, 4.4 at 3 and 7.3 at a bottle of wine',
            'More drinks a day, higher blood pressure',
            'Average slope from a 2023 meta-analysis, scaled to US standard drinks. Illustrative.',
          ),
          {
            t: 'p',
            x: 'Women were under-represented in the studies, and for diastolic pressure the pattern in women was less clear [[diFederico]].',
          },
        ],
      },
      {
        id: 'cutting-down',
        h2: 'Does quitting or cutting down lower blood pressure?',
        blocks: [
          {
            t: 'p',
            x: 'The trial evidence says yes, if you were drinking more than about 2 drinks a day. A Lancet Public Health meta-analysis of 36 trials found that reducing alcohol lowered blood pressure in a dose-dependent way: for people drinking 2 or fewer drinks a day, the reduction was not significant, while for heavier drinkers it grew with how much they had been drinking [[roerecke]]. The biggest effect was in people drinking 6 or more drinks a day who cut by about half: 5.5 mm Hg lower systolic and about 4 mm Hg lower diastolic [[roerecke]].',
          },
          {
            t: 'p',
            x: 'It can happen within weeks. In a BMJ Open study of people who chose to stop drinking for a month, systolic blood pressure fell 6.6%, alongside improvements in insulin resistance and weight [[bmj]]. That study was observational, so it shows what happened rather than proving the cause, but it fits the trial results. See [30 days sober](/sobergirl/30-days-sober) for the rest of what changed.',
          },
        ],
      },
      {
        id: 'myths',
        h2: 'Does alcohol lower blood pressure?',
        blocks: [
          {
            t: 'p',
            x: 'Not over time. In the cohort studies, higher habitual drinking went with higher blood pressure, and no amount was found to be protective [[diFederico]]. If your readings are high, cutting down is one of the changes most likely to help [[roerecke]].',
          },
        ],
      },
      {
        id: 'track',
        h2: 'How to see your own change',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Take a baseline week.** Measure at the same time each morning, seated and rested, before coffee.',
              '**Cut down or stop for at least 4 weeks.** The one-month study is the clearest guide to timing [[bmj]].',
              '**Measure again for a week** and compare the averages, not single readings.',
              '**Share the numbers with your doctor,** especially if you take blood pressure medicine, since your dose may need review.',
            ],
          },
          {
            t: 'p',
            x: 'If you drink heavily, plan the change with a doctor rather than stopping suddenly. Related: [how much alcohol is too much for a woman](/sobergirl/how-much-alcohol-is-too-much-for-women) and [benefits of quitting alcohol](/sobergirl/benefits-of-quitting-alcohol).',
          },
          { t: 'callout', kind: 'safety', title: 'If you drink every day', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      { q: 'Does alcohol raise blood pressure?', a: 'Yes, over time. A 2023 meta-analysis found each 12 g of alcohol a day was linked to 1.25 mm Hg higher systolic and 1.14 mm Hg higher diastolic pressure, with no safe threshold.' },
      { q: 'How long after quitting alcohol does blood pressure go down?', a: 'Often within weeks. In a study of people who stopped for a month, systolic blood pressure fell 6.6%. Trials show the biggest drops in people who had been drinking heavily.' },
      { q: 'Does one glass of wine a day raise blood pressure?', a: 'On average, a little. The cohort meta-analysis found a steady rise with each daily drink and no level that was protective, about 1.5 mm Hg systolic for one US standard drink a day.' },
      { q: 'Will cutting down help if I only drink 1 or 2 drinks a day?', a: 'In trials, cutting down from 2 or fewer drinks a day did not lower blood pressure significantly. The benefit was clear above 2 drinks a day and largest at 6 or more.' },
      { q: 'Does alcohol lower blood pressure?', a: 'Not over time. In long-term studies, regular drinking was linked to higher blood pressure, and no amount was found to be protective.' },
      { q: 'Should I stop drinking if I have high blood pressure?', a: 'Cutting down is one of the changes most likely to help, especially if you drink more than 2 drinks a day. Talk to your doctor, particularly if you take blood pressure medicine or drink heavily.' },
    ],
    related: ['holiday-heart-syndrome', 'alcohol-and-cholesterol', '30-days-sober', 'benefits-of-quitting-alcohol', 'how-much-alcohol-is-too-much-for-women', 'alcohol-free-days', 'does-alcohol-cause-cancer', 'alcohol-and-diabetes', 'alcohol-and-gout'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Count to 4 weeks', caption: 'Know when it is time to retake your readings. Example data.' },
      { file: 'journal', alt: 'Sober Girl private journal screen with a short entry', title: 'Log your readings', caption: 'Keep blood pressure notes next to your sober days (Plus). Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Blackout Wednesday */
  {
    slug: 'blackout-wednesday',
    kicker: 'Holidays',
    sources: [],
    metaTitle: 'Blackout Wednesday 2026: What It Is and a Sober Plan',
    metaDescription:
      'Blackout Wednesday is the night before Thanksgiving, 25 November 2026. What it is, why blackouts happen, and a sober plan for the night and the day after.',
    h1: 'Blackout Wednesday: what it is, and how to get through it sober',
    dek: 'The night before Thanksgiving has a reputation as one of the biggest drinking nights of the year. Here is why, what a blackout actually is, and a plan that gets you to Thursday clear-headed.',
    quickAnswer:
      'Blackout Wednesday, also called Drinksgiving, is the night before Thanksgiving, when people home for the holiday go out to drink with old friends. In 2026 it falls on Wednesday 25 November. A blackout is a gap in memory for events that happened while you were drunk [[niaaaBlackouts]]. Blackouts are more likely when you drink quickly or on an empty stomach, and women appear to be at higher risk because they reach higher peak blood alcohol levels per drink [[niaaaBlackouts]]. NIAAA counts 4 or more drinks in about 2 hours as binge drinking for a woman [[niaaaPatterns]]. You can go out and stay sober with a plan: arrive with a drink order, an exit time and a ride.',
    keywords: [
      'blackout wednesday',
      'blackout wednesday 2026',
      'what is blackout wednesday',
      'drinksgiving',
      'thanksgiving eve drinking',
      'sober thanksgiving',
      'night before thanksgiving bar',
    ],
    heroAlt: 'A calendar page for Wednesday 25 November beside a soda glass with a lime and a small pie',
    sections: [
      {
        id: 'what',
        h2: 'What is Blackout Wednesday?',
        blocks: [
          {
            t: 'p',
            x: 'Blackout Wednesday is the nickname for the night before Thanksgiving in the US. College students and young adults are back in their hometowns, most people have Thursday off, and the bars fill with reunions. In 2026 it is **Wednesday 25 November**, the eve of Thanksgiving on Thursday 26 November.',
          },
          {
            t: 'p',
            x: 'The name is not an exaggeration of the risk. A blackout is a gap in your memory for events that happened while you were intoxicated [[niaaaBlackouts]]. They are more likely when blood alcohol rises fast: drinking quickly, binge drinking or drinking on an empty stomach, and some sleep and anxiety medicines raise the risk [[niaaaBlackouts]]. Women appear to be at higher risk, because on average they reach a higher peak blood alcohol level with each drink [[niaaaBlackouts]] [[niaaaWomen]].',
          },
          {
            t: 'table',
            caption: 'Binge and heavy drinking as defined by NIAAA [[niaaaPatterns]].',
            head: ['', 'Women', 'Men'],
            rows: [
              ['Binge drinking', '4 or more drinks in about 2 hours [[niaaaPatterns]]', '5 or more drinks in about 2 hours [[niaaaPatterns]]'],
              ['Heavy drinking', '4 or more on any day, or 8 or more in a week [[niaaaPatterns]]', '5 or more on any day, or 15 or more in a week [[niaaaPatterns]]'],
            ],
          },
        ],
      },
      {
        id: 'plan',
        h2: 'A sober plan for Blackout Wednesday',
        blocks: [
          figure(
            'blackout-wednesday-plan',
            'A four-step evening plan for the night before Thanksgiving: eat first, order your drink, set an exit time, ride home',
            'Four decisions to make before you go out',
            'Decide them at home, not at the bar.',
          ),
          {
            t: 'ol',
            items: [
              '**Decide whether to go at all.** A coffee, breakfast or a walk on Friday morning catches up with the same friends without the bar.',
              '**Eat first.** If you do drink, food slows the rise in blood alcohol that makes blackouts likely [[niaaaBlackouts]].',
              '**Order before anyone asks.** Soda and lime, a [non-alcoholic beer](/sobergirl/non-alcoholic-beer) or a [mocktail](/sobergirl/easy-mocktails). A drink in your hand ends most offers.',
              '**Set an exit time** and tell one friend. Early leavers miss the worst hour of the night.',
              '**Sort your ride home in advance,** and never get in a car with someone who has been drinking.',
            ],
          },
          {
            t: 'p',
            x: 'If a craving hits mid-evening, step outside for ten minutes and let it peak and pass. [Urge surfing](/sobergirl/urge-surfing) walks you through it.',
          },
        ],
      },
      {
        id: 'say',
        h2: 'What to say when someone hands you a drink',
        blocks: [
          {
            t: 'ul',
            items: [
              '“I’m driving.” Short, and nobody argues with it.',
              '“I’m doing a no-drinking month.” True for many people in [Sober October](/sobergirl/sober-october) or a winter challenge.',
              '“I want to actually remember tonight.” Said with a smile, it usually gets a laugh and an end to the topic.',
              '“I’m good, thanks.” You do not owe an explanation.',
            ],
          },
        ],
      },
      {
        id: 'thursday',
        h2: 'Thanksgiving Day itself',
        blocks: [
          {
            t: 'p',
            x: 'Waking up clear on Thursday is the reward. You will remember the reunions, skip the [hangxiety](/sobergirl/hangxiety) at the family table, and have the energy to cook or help. For the rest of the season, see [sober holidays](/sobergirl/sober-holidays), and if you want a fresh start after it, [Dry January 2027](/sobergirl/dry-january-guide) begins on a Friday.',
          },
          {
            t: 'p',
            x: 'If you wake up after Wednesday unable to remember part of the night and it worries you, that is worth taking seriously. The [3-question drinking quiz](/sobergirl/drinking-problem-quiz) is a quick private check, and the SAMHSA National Helpline (1-800-662-4357) is free and open 24/7 [[samhsa]].',
          },
        ],
      },
    ],
    faqs: [
      { q: 'What is Blackout Wednesday?', a: 'The nickname for the night before Thanksgiving in the US, known as a big bar night as people home for the holiday go out with old friends. It is also called Drinksgiving.' },
      { q: 'When is Blackout Wednesday 2026?', a: 'Wednesday 25 November 2026, the night before Thanksgiving on Thursday 26 November.' },
      { q: 'What is a blackout?', a: 'A gap in memory for events that happened while you were intoxicated. Blackouts are more likely when blood alcohol rises fast, for example drinking quickly or on an empty stomach.' },
      { q: 'Why are women more at risk of blackouts?', a: 'NIAAA says females appear to be at higher risk, because on average they reach higher peak blood alcohol levels with each drink.' },
      { q: 'How do I stay sober on Blackout Wednesday?', a: 'Decide in advance: eat first, have your non-alcoholic order ready, set an exit time, tell a friend, and arrange your ride home. Or meet friends the next morning instead.' },
    ],
    related: ['sober-holidays', 'holiday-heart-syndrome', 'easy-mocktails', 'hangxiety', 'how-long-does-alcohol-stay-in-your-system', 'hangover-cure', 'alcohol-poisoning-symptoms', 'drunk-words-sober-thoughts'],
    shots: [
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle and a 10-minute timer', title: 'Craving at the bar', caption: 'Ten minutes outside with a breathing timer. Example data.' },
      { file: 'milestones', alt: 'Sober Girl milestones screen with badges from 1 day to 365 days', title: 'Keep the streak', caption: 'Thursday morning, one more day on the counter. Example data.' },
    ],
  },
];
