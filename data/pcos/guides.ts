/*
 * PCOS search-intent pages: calculators and competitor pages. Built 2026-11-10.
 *
 * Volumes: Google Keyword Planner, US, read 2026-11-10.
 *   homa ir calculator 5.4k, calculate homa ir 5.4k, insulin resistance calculator 720, lh fsh ratio (pcos) 1k cluster,
 *   fsh lh ratio calculator 210, pcos pal 480, cysterhood 390, pcos app 390, pcos tracker app 260, best pcos app 110, askpcos app 70.
 *
 * SERP read 2026-11-10 and the gaps each page fills:
 *   homa ir calculator: Omni, mitohealth, mdsaude and a long tail of pages.dev clones. None is written for PCOS, few convert
 *     pmol/L insulin, and none says what to bring to the appointment. Gap: PCOS context, both units, cut-offs shown as varying.
 *   lh fsh ratio pcos calculator: only spam/clone sites. Gap: a real calculator with timing (day 2 to 5) and guideline context.
 *   is pcos pal free / pcos pal alternative: the App Store listing and aggregators (appshunter, appfelstrudel, marlvel).
 *     No page shows the price list or the privacy label. Gap: prices from the listing, what is free, privacy.
 *   cysterhood app: listing + aggregators with conflicting prices. Gap: the full price list from the listing in one table.
 *   best pcos app: vendor listicles (Floriva, Nutrola, Welling) and appshunter. Gap: real store prices side by side.
 *
 * Wave 2 (2026-11-10). KP US vol / DataForSEO KD, SERP titles read via DataForSEO + web search:
 *   ferriman gallwey score/scale 1.3k+1.3k KD0: top 9 are papers, PDFs, NICE CKS. Only one calculator (MetricGate) and it is for clinicians.
 *     Gap: a patient-facing scorer with plain levels, the ethnicity cut-offs and honest self-score accuracy (2024 study).
 *   do i have pcos 2.4k, pcos test 8.1k (mixed), pcos symptoms quiz 1.6k, pcos quiz 1.3k, KD0-2: GoodRx, Mira, Rite Aid, UK Meds quizzes
 *     that add up symptoms. Gap: answers mapped to the 2023 criteria (cycle table by years since menarche, teen rule, tests to ask for).
 *   free androgen index (calculator) 590+320, KD0-2: lab info pages with conflicting ranges. Gap: calculator + real NHS lab ranges side by side.
 *   pcos pregnancy test 590 KD0: forums and spam clones. Gap: NHS timing rule, hCG trigger shots, a date calculator.
 *   endometriosis quiz 880 KD0: OSF, GoodRx, Nemours checklists. Gap: built on the NICE NG73 list, with next steps and a pain diary.
 *   Facts: 2023 guideline text read from the ASRM PDF (rec numbers cited in sources); NHS, NICE QS172, WHO, York + North Bristol lab pages read 2026-11-10.
 *
 * Wave 3 (2026-11-10). Seeds from Semrush free (KD 0-29 filter) + KP US vol / DataForSEO KD:
 *   pcos new name 27.1k (Semrush 12.1k KD10), pmos vs pcos 9.9k KD15, pcos to pmos 5.4k KD11: news pages. Gap: plain explainer from the Lancet paper.
 *   period blood clots 40.5k KD4, large clots 22.2k KD3, jelly-like clots 6.6k KD11: Clue, Healthline, NHS. Gap: a PBAC calculator.
 *   period every 2 weeks 2.9k KD8, period lasting 10 days 720 KD14: Cleveland, forums. Gap: FIGO cycle checker.
 *   pcos vs endometriosis 3.6k KD0, is pcos genetic 5.4k KD1, endometriosis flare up 3.6k KD0.
 *
 * Wave 4 (2026-11-10). Semrush free screenshots from the user (KD very easy), SERPs read via web search (blogs/clinics, no guideline):
 *   pcos and hair loss 1.9k KD7, hair thinning 1k KD12, regrowth 880 KD5; facial hair/chin/face ~900 KD10-14;
 *   can you have kids with pcos 880 KD13 + pregnancy questions; best diet for pcos 4.4k KD7, pcos weight gain 2.4k KD7;
 *   what is meant by polycystic ovaries 2.9k KD7, pcod vs pcos 1.9k KD11; adenomyosis vs leiomyoma 880 KD14, vs fibroids 390+390.
 *
 * Every competitor fact is from the US App Store listing read 2026-11-10 (iTunes lookup API + listing page). Re-check before editing.
 */

import type { ToolKind } from '@/components/pcos/Calculators';
import { FEATURES } from './features';

export const PCOS_GUIDES_UPDATED = '2026-11-10';

export interface GuideSection {
  h2: string;
  paras?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface Guide {
  slug: string;
  kind: 'tool' | 'compare';
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: [string, string];
  lede: string;
  tags: string[];
  tool?: ToolKind;
  toolH2?: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  related: string[]; // feature or guide slugs
}

const ASOF = 'US App Store, checked November 10, 2026';

export const GUIDES: Guide[] = [
  {
    slug: 'homa-ir-calculator',
    kind: 'tool',
    name: 'HOMA-IR calculator',
    short: 'Insulin resistance score from fasting glucose and insulin, in mg/dL or mmol/L.',
    metaTitle: 'HOMA-IR Calculator for PCOS: Insulin Resistance Score',
    metaDescription:
      'Free HOMA-IR calculator: enter fasting glucose (mg/dL or mmol/L) and fasting insulin (µIU/mL or pmol/L). What the score means with PCOS, and its limits.',
    keywords: ['HOMA-IR calculator', 'calculate HOMA-IR', 'insulin resistance calculator', 'HOMA-IR PCOS', 'HOMA-IR formula'],
    h1: ['HOMA-IR calculator ', 'for insulin resistance and PCOS'],
    lede:
      'HOMA-IR turns two numbers from one fasting blood test, glucose and insulin, into a rough score for insulin resistance. Insulin resistance is common with PCOS, so it is a number many people end up asking about. Enter your results below in the units on your lab report.',
    tags: ['Free', 'Both unit systems', 'Runs in your browser'],
    tool: 'homa',
    toolH2: 'Calculate your HOMA-IR',
    sections: [
      {
        h2: 'The formula',
        paras: [
          'HOMA-IR = fasting glucose (mg/dL) × fasting insulin (µIU/mL) ÷ 405.',
          'If your glucose is in mmol/L, the divisor is 22.5 instead: glucose (mmol/L) × insulin (µIU/mL) ÷ 22.5. Both give the same result. If your insulin is in pmol/L, divide it by 6 first to get µIU/mL. The calculator above does both conversions for you.',
          'Worked example: glucose 92 mg/dL and insulin 12 µIU/mL gives 92 × 12 ÷ 405 = 2.73.',
        ],
      },
      {
        h2: 'What the number means',
        paras: [
          'There is no single official cut-off. Many studies use 2.5 as the point above which insulin resistance is likely. Others use values anywhere from about 1.9 to 3.8, depending on the population studied, and lower numbers are usually described as more insulin-sensitive.',
          'Because of that spread, the most useful reading is your own number over time: the same lab, the same fasting conditions, months apart. A single value is a starting point for a conversation, not a diagnosis.',
        ],
        table: {
          head: ['HOMA-IR', 'How it is commonly described'],
          rows: [
            ['Under 1.0', 'Insulin-sensitive'],
            ['1.0 to 2.4', 'Below the cut-off most studies use'],
            ['2.5 and above', 'Above the cut-off many studies use for insulin resistance'],
          ],
        },
      },
      {
        h2: 'Why it comes up with PCOS',
        paras: [
          'Insulin resistance is common with PCOS, including in people who are not overweight. Higher insulin can push the ovaries to make more androgens, which is one reason it is linked to irregular cycles, acne and extra hair growth.',
          'Insulin resistance is not one of the criteria used to diagnose PCOS. The 2023 international PCOS guideline calls it a key feature of PCOS, but says commercial insulin tests are not recommended in routine care because they are not accurate enough. So many doctors will not order fasting insulin at all. If yours does, HOMA-IR is a simple way to read it next to your glucose.',
        ],
      },
      {
        h2: 'Getting a result you can compare',
        list: [
          'Fast for 8 to 12 hours before the test. Water is fine.',
          'Glucose and insulin must come from the same blood draw.',
          'Note the date and, if you can, the cycle day. Illness, poor sleep and some medicines can move the numbers.',
          'Keep each result. One number tells you little; three over a year tell you a direction.',
        ],
      },
      {
        h2: 'Keeping track over time',
        paras: [
          'PCOS & Endo Tracker already logs everyday blood sugar readings next to your cycle and symptoms. The next app update adds a Labs tab: you enter fasting glucose and insulin from a test and it works out HOMA-IR with this same formula, keeps every result, and puts them in the doctor report.',
        ],
      },
    ],
    faq: [
      { q: 'What is a normal HOMA-IR?', a: 'There is no single normal value. Under 1.0 is usually described as insulin-sensitive, and many studies use 2.5 as the cut-off for insulin resistance. Ask which cut-off your doctor or lab uses.' },
      { q: 'Can I use a finger-prick glucose reading?', a: 'Use fasting glucose from the same lab draw as your insulin. A meter reading taken at a different time will not match the insulin value and makes the score meaningless.' },
      { q: 'Is HOMA-IR the same as HOMA2?', a: 'No. This page uses the original HOMA formula (HOMA1-IR). HOMA2 is an updated computer model from the University of Oxford that gives slightly different numbers; it is available as a separate download.' },
      { q: 'Does a high HOMA-IR mean I have PCOS?', a: 'No. Insulin resistance can happen with or without PCOS, and PCOS is diagnosed from cycles, androgen levels or signs, and ovary ultrasound, not from HOMA-IR.' },
      { q: 'Is anything I type saved?', a: 'No. The calculation runs in your browser and nothing is sent or stored.' },
    ],
    sources: [
      { label: 'Matthews DR et al. Homeostasis model assessment (1985), Diabetologia', url: 'https://pubmed.ncbi.nlm.nih.gov/3899825/' },
      { label: 'HOMA2 calculator, University of Oxford', url: 'https://www2.dtu.ox.ac.uk/homacalculator/' },
      { label: 'Teede HJ et al. Recommendations from the 2023 International Evidence-based Guideline for PCOS, JCEM', url: 'https://academic.oup.com/jcem/article/108/10/2447/7242360' },
    ],
    related: ['lh-fsh-ratio-calculator', 'blood-sugar-weight-log', 'doctor-report'],
  },

  {
    slug: 'lh-fsh-ratio-calculator',
    kind: 'tool',
    name: 'LH:FSH ratio calculator',
    short: 'Work out your LH to FSH ratio and see what the 2:1 figure does and does not mean.',
    metaTitle: 'LH:FSH Ratio Calculator: What the Ratio Means for PCOS',
    metaDescription:
      'Free LH:FSH ratio calculator. Enter LH and FSH from the same test and see your ratio, why 2:1 comes up with PCOS, and why it does not diagnose it.',
    keywords: ['LH FSH ratio', 'LH FSH ratio PCOS', 'FSH LH ratio calculator', 'LH to FSH ratio', 'LH FSH ratio normal'],
    h1: ['LH:FSH ratio calculator ', 'and what it means for PCOS'],
    lede:
      'LH and FSH are the two hormones that drive the menstrual cycle. Some people with PCOS have LH that runs high compared with FSH, which is why the ratio shows up on so many forums. Enter both numbers from the same blood test.',
    tags: ['Free', 'Runs in your browser', 'Not a diagnosis'],
    tool: 'lhfsh',
    toolH2: 'Calculate your LH:FSH ratio',
    sections: [
      {
        h2: 'How the ratio is worked out',
        paras: [
          'Divide LH by FSH. Both are usually reported in IU/L or mIU/mL, which are the same size unit, so no conversion is needed. LH 10 and FSH 5 gives a ratio of 2, written 2:1.',
          'Timing matters. LH rises sharply just before ovulation, so a test taken mid-cycle can show a high ratio in anyone. That is why doctors usually ask for these hormones on day 2 to 5 of a cycle, or on a random day if periods are very irregular or absent.',
        ],
      },
      {
        h2: 'What a ratio of 2:1 or more means',
        paras: [
          'In the early part of a typical cycle LH and FSH are similar, so the ratio is around 1. A ratio of 2:1 or 3:1 is often described in older studies of PCOS.',
          'But many people with PCOS have a normal ratio, and neither LH nor the LH:FSH ratio is among the diagnostic criteria in the 2023 international PCOS guideline. Doctors mainly use LH and FSH to rule out other causes of missing periods.',
        ],
        table: {
          head: ['Ratio', 'What it usually reflects'],
          rows: [
            ['Under 1', 'FSH higher than LH, common early in the cycle'],
            ['About 1 to 2', 'Within what is commonly seen'],
            ['2 or more', 'Often discussed with PCOS, but not diagnostic on its own'],
          ],
        },
      },
      {
        h2: 'How PCOS is actually diagnosed',
        paras: ['Under the Rotterdam criteria, used by the international guideline, a diagnosis needs two of these three, after other causes are ruled out:'],
        list: [
          'Irregular or absent ovulation, usually seen as irregular or missing periods.',
          'Signs of high androgens: blood tests or symptoms such as extra hair growth or acne.',
          'Polycystic ovaries on ultrasound, or a high AMH level in adults.',
        ],
      },
      {
        h2: 'Keeping track over time',
        paras: [
          'PCOS & Endo Tracker logs your cycles and symptoms, which is the first criterion above. The next app update adds a Labs tab: enter LH and FSH from a test and it shows the ratio with this same formula, next to your cycle history and in the doctor report.',
        ],
      },
    ],
    faq: [
      { q: 'What is a normal LH:FSH ratio?', a: 'In the early follicular phase (day 2 to 5) LH and FSH are usually close, so a ratio around 1 is typical. Your lab report gives separate reference ranges for each hormone.' },
      { q: 'Can I have PCOS with a normal LH:FSH ratio?', a: 'Yes. Many people with PCOS have a normal ratio. It is not one of the diagnostic criteria.' },
      { q: 'My ratio is 3:1. Do I have PCOS?', a: 'Not necessarily. A mid-cycle LH surge alone can give that ratio. Bring the numbers, the cycle day of the test and your cycle history to your doctor.' },
      { q: 'Do I need to convert units?', a: 'No, as long as both are in the same unit. IU/L and mIU/mL are equal.' },
    ],
    sources: [
      { label: 'Teede HJ et al. Recommendations from the 2023 International Evidence-based Guideline for PCOS, JCEM', url: 'https://academic.oup.com/jcem/article/108/10/2447/7242360' },
      { label: 'Rotterdam ESHRE/ASRM consensus on PCOS diagnostic criteria (2004)', url: 'https://pubmed.ncbi.nlm.nih.gov/14688154/' },
    ],
    related: ['homa-ir-calculator', 'period-cycle-tracker', 'doctor-report'],
  },

  {
    slug: 'pcos-pal-alternative',
    kind: 'compare',
    name: 'PCOS Pal alternative',
    short: 'Is PCOS Pal free? Its price list next to a tracker you can use free.',
    metaTitle: 'Is PCOS Pal Free? Price List and a Free PCOS Pal Alternative',
    metaDescription:
      'PCOS Pal is free to download, but its listing says it works through a subscription or Lifetime purchase. Prices from the App Store and a free alternative.',
    keywords: ['PCOS Pal', 'is PCOS Pal free', 'PCOS Pal price', 'PCOS Pal alternative', 'apps like PCOS Pal', 'PCOS Help app'],
    h1: ['Is PCOS Pal free? ', 'Prices, and a free alternative'],
    lede:
      'PCOS Pal (called PCOS Help in some countries) is one of the most-rated PCOS apps on the App Store. It is a meal plan and weight app with a community, and its own listing says it is available through a paid subscription or a Lifetime purchase. Here is what it costs and when a free tracker is the better fit.',
    tags: ['Prices from the App Store', 'Checked Nov 10, 2026'],
    sections: [
      {
        h2: 'Is PCOS Pal free?',
        paras: [
          'Free to download, not free to use. The App Store description says: “This app is available through a paid subscription or a non-consumable Lifetime Access option.”',
          `These are the in-app purchases on the listing (${ASOF}). The same plan name appears at several prices, which usually means different offers or older prices.`,
        ],
        table: {
          head: ['Plan', 'Price'],
          rows: [
            ['PCOS Weekly Plan', '$3.99, $4.99, $9.99 or $14.00'],
            ['PCOS Plan Monthly', '$19.99'],
            ['PCOS Plan Annual', '$69.99'],
            ['Lifetime Access', '$69.00 or $199.00'],
          ],
        },
      },
      {
        h2: 'What PCOS Pal is good at',
        list: [
          'Personalized meal plans and a weight tracker, which is what its listing leads with.',
          'A community: the age rating lists user-generated content and social media features.',
          'A large user base: 4.65 stars from 2,696 ratings, and an update on November 2, 2026.',
          'Apple Health: it reads steps and activity for its calorie tracker.',
        ],
      },
      {
        h2: 'Where PCOS & Endo Tracker is different',
        table: {
          head: ['', 'PCOS Pal', 'PCOS & Endo Tracker'],
          rows: [
            ['Price to use', 'Subscription or Lifetime purchase', 'Logging free and unlimited; Premium optional'],
            ['Main focus', 'Meal plans, weight, community', 'Symptoms, irregular cycles, pain, food scans, doctor report'],
            ['Endometriosis', 'Not a focus', 'Pain location, clots, pad changes'],
            ['Account', 'Not stated on the listing', 'None, no sign-up'],
            ['Privacy label', 'Usage data used to track you', 'No analytics, ad or tracking SDKs'],
            ['Platforms', 'iPhone, Android', 'Android now, iPhone coming'],
          ],
        },
        paras: [
          'Pick PCOS Pal if you want someone to plan your meals and you like a community around you. Pick a tracker if what you need is a record of your cycles, symptoms and pain to take to a doctor, without paying first.',
        ],
      },
      {
        h2: 'What our tracker does not do',
        paras: [
          'It has no meal plans, recipes, workouts or community. It does not count calories. The food scanner grades packaged food by barcode; it does not plan what you eat.',
        ],
      },
    ],
    faq: [
      { q: 'Is PCOS Pal free?', a: 'It is free to download. Its App Store listing says the app is available through a paid subscription or a Lifetime Access purchase. The annual plan is listed at $69.99 in the US.' },
      { q: 'How much is PCOS Pal Lifetime?', a: 'The US listing shows two Lifetime Access prices: $69.00 and $199.00 (checked November 10, 2026). Which one you see can depend on the offer.' },
      { q: 'Is PCOS Pal the same as PCOS Help?', a: 'Yes. The same App Store app (id 6474100020, by Slayyy, Inc.) is listed as PCOS Help in some countries.' },
      { q: 'What is a free alternative to PCOS Pal?', a: 'For tracking rather than meal plans: PCOS & Endo Tracker has free, unlimited logging of periods, symptoms, pain, food and blood sugar, with no account. AskPCOS from Monash University is a free information app.' },
    ],
    sources: [
      { label: 'PCOS Pal on the App Store (US)', url: 'https://apps.apple.com/us/app/pcos-pal/id6474100020' },
    ],
    related: ['best-pcos-apps', 'cysterhood-alternative', 'pcos-polly-alternative', 'private-no-account'],
  },

  {
    slug: 'cysterhood-alternative',
    kind: 'compare',
    name: 'Cysterhood alternative',
    short: 'What the Cysterhood app costs, what you get, and a free tracker alongside it.',
    metaTitle: 'Cysterhood App Price: Plans Listed and a Free Alternative',
    metaDescription:
      'Cysterhood app prices from the App Store: monthly $27.99 to $29.99, annual $149.99 to $214.99. What the plan includes and a free PCOS tracker alternative.',
    keywords: ['Cysterhood', 'Cysterhood app', 'Cysterhood price', 'Cysterhood cost', 'Cysterhood alternative', 'Cysterhood PCOS'],
    h1: ['Cysterhood app price ', 'and a free alternative'],
    lede:
      'The Cysterhood is a PCOS weight loss program by a registered dietitian who has PCOS, with meal plans, workouts and weekly coaching. It is a paid membership. Here is the price list from the App Store and when a free tracker is enough.',
    tags: ['Prices from the App Store', 'Checked Nov 10, 2026'],
    sections: [
      {
        h2: 'How much is Cysterhood?',
        paras: [`The app is free to download and sells memberships in the app. These are the purchases on the listing (${ASOF}):`],
        table: {
          head: ['Plan', 'Price'],
          rows: [
            ['Monthly', '$27.99, $28.99 or $29.99'],
            ['1 year subscription', '$149.99'],
            ['Annual membership / plan', '$209.00 or $214.99'],
          ],
        },
      },
      {
        h2: 'What the membership includes',
        list: [
          'A “PCOS type” quiz, then weekly meal and workout plans for that type.',
          '250+ gluten-free and dairy-free recipes, with grocery lists, by Tallene Hacatoryan, a registered dietitian.',
          'Workouts by Sirak, a personal trainer, plus weekly coaching and a community.',
          'Habit and progress trackers. 4.57 stars from 654 ratings; the developer says it collects no data.',
        ],
      },
      {
        h2: 'Where PCOS & Endo Tracker is different',
        table: {
          head: ['', 'Cysterhood', 'PCOS & Endo Tracker'],
          rows: [
            ['Price to use', 'Paid membership', 'Logging free and unlimited; Premium optional'],
            ['Main focus', 'Weight loss program: meals, workouts, coaching', 'Symptoms, irregular cycles, pain, food scans, doctor report'],
            ['Cycle history', 'Not a focus', 'Every cycle length, flags outside 21 to 35 days'],
            ['Endometriosis', 'Not a focus', 'Pain location, clots, pad changes'],
            ['Account', 'Not stated on the listing', 'None, no sign-up'],
          ],
        },
        paras: [
          'They solve different problems. Cysterhood tells you what to eat and how to train. A tracker records what is happening to your body so you and your doctor can see it. Some people use both.',
        ],
      },
      {
        h2: 'What our tracker does not do',
        paras: ['No meal plans, recipes, workouts, coaching or community. If a guided weight loss program is what you want, a tracker will not replace it.'],
      },
    ],
    faq: [
      { q: 'How much does Cysterhood cost?', a: 'On the US App Store (checked November 10, 2026) monthly plans are listed at $27.99 to $29.99 and annual plans at $149.99, $209.00 or $214.99.' },
      { q: 'Is there a free version of Cysterhood?', a: 'The app is free to download, but the plan content is sold as a membership.' },
      { q: 'Who is behind Cysterhood?', a: 'Tallene Hacatoryan, a registered dietitian who has PCOS, with personal trainer Sirak. The App Store seller is Tallene Hacatoryan Inc.' },
      { q: 'What is a free alternative to Cysterhood?', a: 'For tracking periods, symptoms, pain and food rather than a weight loss program, PCOS & Endo Tracker logs everything free with no account.' },
    ],
    sources: [{ label: 'Cysterhood: PCOS Weight Loss on the App Store (US)', url: 'https://apps.apple.com/us/app/cysterhood-pcos-weight-loss/id1638723168' }],
    related: ['best-pcos-apps', 'pcos-pal-alternative', 'pcos-polly-alternative', 'pcos-food-scanner'],
  },

  {
    slug: 'pcos-polly-alternative',
    kind: 'compare',
    name: 'PCOS Polly alternative',
    short: 'PCOS Polly prices and privacy label next to a free, account-free tracker.',
    metaTitle: 'PCOS Polly App: Price, Privacy and a Free Alternative',
    metaDescription:
      'PCOS Polly prices from the App Store ($9.99 to $79.99), what data it links to you, and a free PCOS tracker alternative with no account.',
    keywords: ['PCOS Polly', 'PCOS Polly app', 'PCOS Polly price', 'PCOS Polly alternative', 'is PCOS Polly free'],
    h1: ['PCOS Polly: price, privacy ', 'and a free alternative'],
    lede:
      'PCOS Polly is an all-in-one PCOS tracker for meals, symptoms, cycle and habits, with recipes, workouts and an AI chat. It is well rated, and most features need a membership. Here is what it costs and how it compares.',
    tags: ['Prices from the App Store', 'Checked Nov 10, 2026'],
    sections: [
      {
        h2: 'How much is PCOS Polly?',
        paras: [`The purchases on the listing (${ASOF}):`],
        table: {
          head: ['Plan', 'Price'],
          rows: [
            ['Membership', '$9.99'],
            ['Monthly', '$19.99'],
            ['Quarterly', '$24.99, $29.99 or $34.99'],
            ['Annual', '$59.99 or $79.99'],
          ],
        },
      },
      {
        h2: 'What PCOS Polly does well',
        list: [
          'Logs meals, symptoms, period and habits such as supplements, sleep and exercise.',
          'Hundreds of PCOS-friendly recipes, meal plans and guided workouts.',
          'Barcode and food label scanning, and a chat assistant called Polly.',
          'Apple Health support. 4.79 stars from 574 ratings.',
        ],
      },
      {
        h2: 'Privacy, side by side',
        paras: [
          'PCOS Polly’s App Store privacy label lists these as Data Linked to You: Health & Fitness, Sensitive Info, Contact Info, User Content, Identifiers, Usage Data and Purchases. That is normal for an app with accounts and cloud features, but worth knowing for health data.',
          'PCOS & Endo Tracker has no account and keeps your log in a database on your phone. The only thing that goes online is a barcode number when you scan, to look the product up on Open Food Facts.',
        ],
        table: {
          head: ['', 'PCOS Polly', 'PCOS & Endo Tracker'],
          rows: [
            ['Price to use', 'Most features need a membership', 'Logging free and unlimited; Premium optional'],
            ['Health data', 'Linked to you (privacy label)', 'Stays on your phone'],
            ['Meal plans and workouts', 'Yes', 'No'],
            ['Irregular cycle history', 'Period logging', 'Every cycle length, flags outside 21 to 35 days, late period check'],
            ['Endometriosis pain', 'Not a focus', 'Pain location, clots, pad changes'],
            ['Platforms', 'iPhone', 'Android now, iPhone coming'],
          ],
        },
      },
    ],
    faq: [
      { q: 'Is PCOS Polly free?', a: 'It is free to download. Most features need a membership, listed from $9.99 to $79.99 on the US App Store (checked November 10, 2026).' },
      { q: 'Does PCOS Polly have an AI chat?', a: 'Yes. Its listing describes a chat with “Polly”, an in-app assistant.' },
      { q: 'What is a private alternative to PCOS Polly?', a: 'PCOS & Endo Tracker needs no account and stores your log only on your phone. It does not have meal plans or workouts.' },
    ],
    sources: [{ label: 'PCOS Polly on the App Store (US)', url: 'https://apps.apple.com/us/app/pcos-polly/id6749661310' }],
    related: ['best-pcos-apps', 'pcos-pal-alternative', 'cysterhood-alternative', 'private-no-account'],
  },

  {
    slug: 'best-pcos-apps',
    kind: 'compare',
    name: 'Best PCOS apps compared',
    short: 'PCOS Pal, Cysterhood, PCOS Polly, AskPCOS and more, with real store prices.',
    metaTitle: 'Best PCOS Apps in 2026: Trackers Compared With Real Prices',
    metaDescription:
      'PCOS apps compared with prices and privacy from their store listings: PCOS Pal, Cysterhood, PCOS Polly, AskPCOS and PCOS & Endo Tracker. Pick by need.',
    keywords: ['best PCOS app', 'PCOS app', 'PCOS tracker app', 'best app for PCOS', 'PCOS apps', 'AskPCOS app', 'Flo PCOS'],
    h1: ['The best PCOS apps, ', 'compared with real prices'],
    lede:
      'Most “best PCOS app” lists are written by one of the apps on them. This one is too: we make PCOS & Endo Tracker. So every price and rating below is copied from the store listings on the date shown, and each app is listed for what it is actually good at.',
    tags: ['Prices from the App Store', 'Checked Nov 10, 2026', 'Written by an app maker'],
    sections: [
      {
        h2: 'At a glance',
        paras: [`Prices and ratings: ${ASOF}.`],
        table: {
          head: ['App', 'Best for', 'Price', 'Rating'],
          rows: [
            ['PCOS Pal', 'Meal plans, weight, community', 'Annual $69.99; Lifetime $69 or $199', '4.65 (2,696)'],
            ['Cysterhood', 'Guided weight loss program by a dietitian', 'Monthly $27.99 to $29.99; annual $149.99 to $214.99', '4.57 (654)'],
            ['PCOS Polly', 'All-in-one habits, recipes, workouts, AI chat', '$9.99 to $79.99', '4.79 (574)'],
            ['AskPCOS', 'Free information from the guideline team', 'Free', 'Too few US ratings'],
            ['PCOS & Endo Tracker', 'Symptoms, irregular cycles, endo pain, doctor report', 'Logging free; Premium optional', 'Android, new'],
          ],
        },
      },
      {
        h2: 'Pick by what you need',
        list: [
          'Someone to tell you what to eat: PCOS Pal or Cysterhood. Both are paid. Cysterhood is a full program with coaching; PCOS Pal costs less.',
          'One app for everything with recipes and workouts: PCOS Polly. Most features need a membership and your data is linked to an account.',
          'Trustworthy information, free: AskPCOS, from Monash University, the group that leads the international PCOS guideline.',
          'A record of cycles, symptoms and pain for your doctor, free and private: PCOS & Endo Tracker.',
          'A general period tracker: Flo and Clue are the big names. They are built around predicting regular cycles, which is a weak spot with PCOS. In 2021 the US FTC finalized an order against Flo for sharing users’ health data with Facebook, Google and others.',
        ],
      },
      {
        h2: 'Why a PCOS tracker differs from a period app',
        paras: [
          'Standard period apps predict the next date from the last cycle. With PCOS cycles of 30, 41, then 33 days, those predictions are wrong more often than right. A PCOS tracker should list every cycle as it happened, flag the long ones, and wait for enough data before estimating.',
          'It should also log what PCOS and endometriosis bring with them: pain and where it is, clots, acne, hair changes, blood sugar, and the supplements you take. And it should turn months of that into a short summary a doctor can read in two minutes.',
        ],
      },
      {
        h2: 'Our app, honestly',
        paras: [
          'PCOS & Endo Tracker is free to log, needs no account, and keeps everything on your phone. It has a barcode food scanner with reasons, a late period check, symptom trends and a doctor report. It does not have meal plans, workouts, coaching or a community, and right now it is on Android only, with iPhone coming.',
        ],
      },
    ],
    faq: [
      { q: 'What is the best free PCOS app?', a: 'For information, AskPCOS from Monash University is free. For tracking periods, symptoms and pain, PCOS & Endo Tracker has free, unlimited logging. The meal plan apps (PCOS Pal, Cysterhood, PCOS Polly) need a paid plan for most features.' },
      { q: 'Is Flo good for PCOS?', a: 'Flo is a general period tracker built around predicting regular cycles. It can log symptoms, but irregular PCOS cycles make its predictions less useful. Check its privacy settings: in 2021 the FTC finalized an order against Flo over sharing health data with Facebook, Google and others.' },
      { q: 'Which PCOS app is the most private?', a: 'Read each App Store privacy label. Cysterhood’s says it collects no data. PCOS & Endo Tracker has no account and stores your log only on your phone.' },
      { q: 'Can an app diagnose PCOS?', a: 'No. PCOS is diagnosed by a doctor. An app can help by keeping an accurate record of your cycles and symptoms.' },
    ],
    sources: [
      { label: 'PCOS Pal on the App Store (US)', url: 'https://apps.apple.com/us/app/pcos-pal/id6474100020' },
      { label: 'Cysterhood on the App Store (US)', url: 'https://apps.apple.com/us/app/cysterhood-pcos-weight-loss/id1638723168' },
      { label: 'PCOS Polly on the App Store (US)', url: 'https://apps.apple.com/us/app/pcos-polly/id6749661310' },
      { label: 'AskPCOS on the App Store', url: 'https://apps.apple.com/app/id1395816147' },
      { label: 'FTC finalizes order with Flo Health (June 22, 2021)', url: 'https://www.ftc.gov/news-events/news/press-releases/2021/06/ftc-finalizes-order-flo-health-fertility-tracking-app-shared-sensitive-health-data-facebook-google' },
    ],
    related: ['pcos-pal-alternative', 'cysterhood-alternative', 'period-cycle-tracker'],
  },
  // ---------------------------------------------------------------- wave 2 (2026-11-10)

  {
    slug: 'ferriman-gallwey-score',
    kind: 'tool',
    name: 'Ferriman-Gallwey score calculator',
    short: 'Score excess hair growth across 9 body areas and see what the total means.',
    metaTitle: 'Ferriman-Gallwey Score Calculator: Check Hirsutism at Home',
    metaDescription:
      'Free modified Ferriman-Gallwey (mFG) calculator: rate 9 body areas from 0 to 4 and see what your total means for hirsutism and PCOS, and its limits.',
    keywords: ['Ferriman-Gallwey score', 'Ferriman-Gallwey scale', 'mFG score', 'hirsutism score', 'hirsutism calculator', 'Ferriman-Gallwey calculator'],
    h1: ['Ferriman-Gallwey score calculator ', 'for excess hair growth'],
    lede:
      'Doctors measure excess hair growth, called hirsutism, with the modified Ferriman-Gallwey (mFG) score. It rates 9 body areas from 0 to 4. Search for it and you mostly find research papers with no way to score yourself. Here you can score each area and see what the total means, including how far to trust a self-score.',
    tags: ['Free', '9 areas', 'Runs in your browser'],
    tool: 'fg',
    toolH2: 'Score yourself',
    sections: [
      {
        h2: 'How the score works',
        paras: [
          'Each of 9 areas gets a score from 0 (no coarse hair) to 4 (full coverage, like a typical adult man). The 9 scores are added up, so the total runs from 0 to 36.',
          'The original scale, published by Ferriman and Gallwey in 1961, rated 11 areas. A 1981 revision by Hatch and colleagues dropped the forearms and lower legs. The 9-area version is the one doctors use today.',
          'Only terminal hair counts: the coarse, dark hair that grows in response to androgens. Fine, light vellus hair does not.',
        ],
        table: {
          head: ['Score', 'What it looks like'],
          rows: [
            ['0', 'No coarse hair'],
            ['1', 'A few scattered hairs'],
            ['2', 'More hairs, but sparse'],
            ['3', 'Covers most of the area'],
            ['4', 'Full, dense coverage'],
          ],
        },
      },
      {
        h2: 'What total counts as hirsutism',
        paras: [
          'There is no single cut-off. The 2023 international PCOS guideline says an mFG score of 4 to 6 should be used to detect hirsutism, depending on ethnicity. Older studies, mostly in white women, used 8. A 2024 Brazilian study used 6 for Latin-American women.',
          'The guideline also notes that the amount of hair varies by ethnicity, while the share of women with hirsutism looks similar across groups. That is why one number does not fit everyone.',
        ],
        table: {
          head: ['Cut-off', 'Where it comes from'],
          rows: [
            ['4 to 6', '2023 international PCOS guideline, depending on ethnicity'],
            ['6', 'Used for Latin-American women in recent studies'],
            ['8', 'The classic cut-off from older studies, mostly in white women'],
          ],
        },
      },
      {
        h2: 'How far to trust a self-score',
        paras: [
          'Not very far on its own. In a 2024 study, 188 women scored themselves and two trained doctors scored them separately. The self-scores caught 95% of the women the doctors found to be hirsute, but they also flagged many women who were not (specificity 56%). The authors concluded that self-scores should not be used to diagnose hirsutism.',
          'So a high self-score is a reason to ask a doctor, not an answer. A low self-score is more reassuring, because few women with real hirsutism scored themselves low.',
          'Hair removal makes it harder. The guideline notes that self-treatment is common and limits assessment. Score what grows back, not the day after you shave, wax or use a laser.',
        ],
      },
      {
        h2: 'Hirsutism and PCOS',
        paras: [
          'Hirsutism is one of the signs of high androgens, which is one of the three PCOS criteria. The 2023 guideline says that in adults, hirsutism alone predicts high androgen levels on a blood test and PCOS. Acne or hair thinning on their own are weaker signs.',
          'If your score is high, a doctor may check total and free testosterone; the free androgen index is one way to estimate the free part. Hair growth that starts suddenly or gets worse quickly needs a prompt visit, because the guideline treats fast onset as a reason to look for other causes.',
        ],
      },
      {
        h2: 'Keeping track',
        paras: [
          'Excess hair is one of the symptoms you can log each day in PCOS & Endo Tracker, next to your cycle, acne and other symptoms. It shows up in the doctor report, so you can show how long it has been going on.',
        ],
      },
    ],
    faq: [
      { q: 'What is a normal Ferriman-Gallwey score?', a: 'Below 4 is under every cut-off in common use. The 2023 international guideline uses 4 to 6 depending on ethnicity, and older studies used 8.' },
      { q: 'Which 9 areas does the mFG score cover?', a: 'Upper lip, chin, chest, upper back, lower back, upper abdomen, lower abdomen, upper arms and thighs.' },
      { q: 'Does a high score mean I have PCOS?', a: 'No. Hirsutism is one sign of high androgens, which is one of three PCOS criteria. Other conditions can cause it too. A doctor confirms it with an exam and blood tests.' },
      { q: 'Should I score myself before or after hair removal?', a: 'Score the hair that grows when you have not removed it. A score taken right after shaving, waxing or laser will be too low.' },
      { q: 'Why do cut-offs differ by ethnicity?', a: 'How much body and facial hair is typical varies between ethnic groups, so the guideline uses a range of 4 to 6 instead of one number.' },
    ],
    sources: [
      { label: 'Ferriman D, Gallwey JD. Clinical assessment of body hair growth in women (1961), J Clin Endocrinol Metab', url: 'https://pubmed.ncbi.nlm.nih.gov/13892577/' },
      { label: 'Hatch R et al. Hirsutism: implications, etiology, and management (1981), Am J Obstet Gynecol', url: 'https://pubmed.ncbi.nlm.nih.gov/7258262/' },
      { label: 'Recommendations from the 2023 International Evidence-based Guideline for PCOS (rec. 1.3.1 to 1.3.7), Fertility and Sterility via ASRM', url: 'https://www.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/recommendations_from_the_2023_int_evidence-based_guideline_on_pcos.pdf' },
      { label: 'Comparison of self-assessed and clinician-assessed hirsutism by the mFG scale (2024), Arch Endocrinol Metab', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11213573/' },
    ],
    related: ['do-i-have-pcos-quiz', 'free-androgen-index-calculator', 'daily-symptom-log'],
  },

  {
    slug: 'do-i-have-pcos-quiz',
    kind: 'tool',
    name: 'Do I have PCOS? Symptom check',
    short: 'Seven questions mapped to the criteria doctors use, not a points score.',
    metaTitle: 'Do I Have PCOS? Free Quiz Based on the 2023 Criteria',
    metaDescription:
      'A free PCOS symptom quiz built on the 2023 international criteria: irregular cycles, high androgens and ovaries. See which you match and what to test next.',
    keywords: ['do I have PCOS', 'PCOS quiz', 'PCOS symptoms quiz', 'PCOS test', 'PCOS self test', 'Rotterdam criteria', 'PMOS quiz'],
    h1: ['Do I have PCOS? ', 'A symptom check built on the real criteria'],
    lede:
      'Most PCOS quizzes add up symptoms into a score. Doctors do not diagnose PCOS that way. They check three specific features, defined in the 2023 international guideline. This check asks 7 questions, shows which of the three your answers match, and lists the tests a doctor would use next.',
    tags: ['Free', '7 questions', 'Based on the 2023 guideline'],
    tool: 'pcosq',
    toolH2: 'Check your symptoms',
    sections: [
      {
        h2: 'How PCOS is actually diagnosed',
        paras: [
          'Adults need two of these three, after other causes have been ruled out:',
        ],
        list: [
          'Irregular cycles or not ovulating.',
          'High androgens: either signs such as excess hair growth, or a blood test.',
          'Polycystic ovaries on an ultrasound, or a high AMH level on a blood test.',
        ],
      },
      {
        h2: 'Two shortcuts in the guideline',
        paras: [
          'If you have irregular cycles and signs of high androgens, that is already two of three. The guideline says no ultrasound or AMH test is needed in that case.',
          'Teenagers are treated differently. Both irregular cycles and high androgens are needed, and ultrasound and AMH are not used, because they are not reliable during puberty. A teen with one feature is considered “at risk” and checked again later.',
          'You may also see the name PMOS, polyendocrine metabolic ovarian syndrome. It is a newer name for the same condition.',
        ],
      },
      {
        h2: 'What counts as an irregular cycle',
        paras: ['Count from the first day of one period to the first day of the next. The guideline’s definition depends on how long it has been since your first period:'],
        table: {
          head: ['Time since first period', 'Irregular if'],
          rows: [
            ['Under 1 year', 'Irregular cycles are normal at this stage'],
            ['1 to 3 years', 'Under 21 or over 45 days'],
            ['3 years to perimenopause', 'Under 21 or over 35 days, or fewer than 8 cycles a year'],
            ['From 1 year after the first period', 'Any single cycle over 90 days'],
          ],
        },
      },
      {
        h2: 'What counts as high androgens',
        list: [
          'Excess hair growth (hirsutism) is the strongest sign. The guideline uses a Ferriman-Gallwey score of 4 to 6 or more, depending on ethnicity.',
          'Acne or thinning hair on the head count too, but on their own they are weaker signs.',
          'On a blood test, doctors check total and free testosterone. Free testosterone is often estimated with the free androgen index.',
          'The combined pill raises SHBG and lowers androgens, so blood tests taken while you are on it are hard to read.',
        ],
      },
      {
        h2: 'Tests to ask about',
        table: {
          head: ['Test', 'Why'],
          rows: [
            ['TSH, prolactin, 17-OH progesterone, FSH', 'To rule out other causes, as the guideline requires'],
            ['Total and free testosterone (or free androgen index)', 'To check for high androgens'],
            ['Pelvic ultrasound or AMH, not both', 'Adults only, and only when cycles or androgens alone are not enough'],
          ],
        },
        paras: ['On ultrasound, the adult threshold for polycystic ovaries is 20 or more follicles in at least one ovary.'],
      },
      {
        h2: 'Before your appointment',
        paras: [
          'The most useful thing you can bring is your cycle history: the start date of each period for the last few months. PCOS & Endo Tracker lists every cycle length, marks the ones outside 21 to 35 days, and puts them in a one-page doctor report with your symptoms.',
        ],
      },
    ],
    faq: [
      { q: 'Can a quiz tell me if I have PCOS?', a: 'No. Only a doctor can diagnose PCOS, after ruling out other causes with blood tests. A quiz can show whether your symptoms match the criteria, which helps you decide to book an appointment.' },
      { q: 'Can I have PCOS with regular periods?', a: 'Yes. You can still meet two criteria through high androgens and polycystic ovaries. The guideline also notes that you can have regular cycles without ovulating; a progesterone blood test can check that.' },
      { q: 'Do I need an ultrasound to be diagnosed?', a: 'Not always. If you have irregular cycles and signs of high androgens, the guideline says an ultrasound is not needed. Teens should not be diagnosed by ultrasound at all.' },
      { q: 'Can I have PCOS if I am not overweight?', a: 'Yes. Weight is not one of the criteria. PCOS is diagnosed from cycles, androgens and ovaries.' },
      { q: 'Do I have to have cysts to have PCOS?', a: 'No. The “cysts” are small follicles, and polycystic ovaries are only one of the three criteria. You can meet two criteria without them.' },
    ],
    sources: [
      { label: 'Recommendations from the 2023 International Evidence-based Guideline for PCOS (rec. 1.1 to 1.5, Algorithm 1), Fertility and Sterility via ASRM', url: 'https://www.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/recommendations_from_the_2023_int_evidence-based_guideline_on_pcos.pdf' },
      { label: 'Rotterdam ESHRE/ASRM consensus on PCOS diagnostic criteria (2004), Hum Reprod', url: 'https://pubmed.ncbi.nlm.nih.gov/14688154/' },
    ],
    related: ['ferriman-gallwey-score', 'free-androgen-index-calculator', 'homa-ir-calculator', 'lh-fsh-ratio-calculator', 'polycystic-ovaries-meaning'],
  },

  {
    slug: 'free-androgen-index-calculator',
    kind: 'tool',
    name: 'Free androgen index calculator',
    short: 'FAI from testosterone and SHBG, with real lab ranges side by side.',
    metaTitle: 'Free Androgen Index Calculator (FAI): Testosterone and SHBG',
    metaDescription:
      'Free FAI calculator: enter total testosterone (nmol/L or ng/dL) and SHBG. See your free androgen index, why normal ranges differ by lab, and PCOS context.',
    keywords: ['free androgen index calculator', 'free androgen index', 'FAI calculator', 'FAI normal range female', 'testosterone SHBG ratio', 'free androgen index PCOS'],
    h1: ['Free androgen index calculator: ', 'testosterone and SHBG'],
    lede:
      'The free androgen index (FAI) estimates how much testosterone is free to act in your body. It needs two numbers from the same blood test: total testosterone and SHBG. The sum is easy. The hard part is the normal range, which differs from lab to lab, so this page shows real examples.',
    tags: ['Free', 'nmol/L or ng/dL', 'Runs in your browser'],
    tool: 'fai',
    toolH2: 'Calculate your FAI',
    sections: [
      {
        h2: 'The formula',
        paras: [
          'FAI = total testosterone (nmol/L) ÷ SHBG (nmol/L) × 100.',
          'If your testosterone is in ng/dL, multiply by 0.0347 to get nmol/L first. The calculator does this for you.',
          'Worked example: testosterone 1.8 nmol/L and SHBG 40 nmol/L gives 1.8 ÷ 40 × 100 = 4.5.',
        ],
      },
      {
        h2: 'Why SHBG matters',
        paras: [
          'SHBG (sex hormone-binding globulin) is a protein that holds on to testosterone. Testosterone bound to SHBG is not active. So two people with the same total testosterone can have very different amounts of active hormone, depending on their SHBG.',
          'Low SHBG means a higher FAI. That is why a “normal” total testosterone can still come with a high FAI.',
        ],
      },
      {
        h2: 'What is a normal FAI? It depends on the lab',
        paras: [
          'There is no single normal range. Each lab sets its own, based on its testing method and population. Two UK NHS labs show how wide the gap can be:',
        ],
        table: {
          head: ['Lab (women)', 'Age', 'Reference range'],
          rows: [
            ['York and Scarborough Teaching Hospitals NHS', '20 to 49', '0.3 to 5.6'],
            ['York and Scarborough Teaching Hospitals NHS', '50 and over', '0.2 to 3.6'],
            ['North Bristol NHS Trust', '18 to 46', '0.7 to 10.9'],
            ['North Bristol NHS Trust', '47 and over', '0.2 to 6.8'],
          ],
        },
      },
      {
        h2: 'FAI and PCOS',
        paras: [
          'High androgens are one of the three PCOS criteria. The 2023 international guideline says doctors should use total and free testosterone to check for them, and that free testosterone can be estimated with the free androgen index.',
          'If those are normal, the guideline says androstenedione and DHEA-S could be measured, though they are less specific. It also asks labs to use a more accurate method (LC-MS/MS) for testosterone, which is one reason results vary between labs.',
          'The combined pill raises SHBG, which pushes FAI down. The guideline says androgen tests are hard to read while on the pill, and that if testing is essential the pill would need to be stopped for at least three months. That is a decision to make with your doctor.',
        ],
      },
      {
        h2: 'Keeping track',
        paras: [
          'The next update of PCOS & Endo Tracker adds a Labs tab. It keeps testosterone, free testosterone and SHBG results with their dates and units, next to your cycle history, and puts them in the doctor report.',
        ],
      },
    ],
    faq: [
      { q: 'What is a normal free androgen index for women?', a: 'It depends on the lab. For adult women under 50, York’s NHS lab uses 0.3 to 5.6 and North Bristol’s uses 0.7 to 10.9 for ages 18 to 46. Use the range printed on your own report.' },
      { q: 'Does a high FAI mean I have PCOS?', a: 'No. It points to high androgens, which is one of three PCOS criteria. Other conditions can raise it, so a doctor will look at your cycles and other tests too.' },
      { q: 'Is FAI the same as free testosterone?', a: 'No. FAI is a ratio that estimates free testosterone. Free testosterone can also be calculated with other formulas or measured directly, for example by equilibrium dialysis.' },
      { q: 'Does the pill affect FAI?', a: 'Yes. The combined pill raises SHBG and lowers androgen production, so FAI usually reads lower while you take it.' },
      { q: 'My testosterone is in ng/dL. What do I do?', a: 'Pick ng/dL in the calculator. It converts to nmol/L by multiplying by 0.0347. SHBG is almost always reported in nmol/L.' },
    ],
    sources: [
      { label: 'Recommendations from the 2023 International Evidence-based Guideline for PCOS (rec. 1.2.1 to 1.2.6), Fertility and Sterility via ASRM', url: 'https://www.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/recommendations_from_the_2023_int_evidence-based_guideline_on_pcos.pdf' },
      { label: 'Free androgen index, York and Scarborough Teaching Hospitals NHS test directory', url: 'https://yorkhospitals.nhs.uk/our-services/a-z-of-services/lab-med/test-directory/clinical-biochemistry/free-androgen-index' },
      { label: 'Free androgen index, North Bristol NHS Trust (Severn Pathology)', url: 'https://www.nbt.nhs.uk/severn-pathology/requesting/test-information/free-androgen-index' },
    ],
    related: ['do-i-have-pcos-quiz', 'ferriman-gallwey-score', 'homa-ir-calculator'],
  },

  {
    slug: 'pcos-pregnancy-test',
    kind: 'tool',
    name: 'PCOS and pregnancy tests',
    short: 'When to test with irregular cycles, false negatives, and a date calculator.',
    metaTitle: 'PCOS and Pregnancy Tests: When to Test and False Negatives',
    metaDescription:
      'When to take a pregnancy test with PCOS and irregular periods, why tests can come back negative too early, what causes false positives, plus a calculator.',
    keywords: ['PCOS pregnancy test', 'pregnancy test with PCOS', 'PCOS false negative pregnancy test', 'when to take a pregnancy test with PCOS', 'PCOS false positive pregnancy test'],
    h1: ['PCOS and pregnancy tests: ', 'when to test so the result means something'],
    lede:
      'With PCOS you often do not know when you ovulated, so you do not know when your period is actually late. That is the main reason a test comes back negative and then positive a week later. Here is how to time a test, what PCOS does and does not do to the result, and a calculator for the date.',
    tags: ['Free', 'Date calculator', 'Based on NHS advice'],
    tool: 'preg',
    toolH2: 'When can I test?',
    sections: [
      {
        h2: 'When to test with irregular periods',
        paras: [
          'Most home tests work from the first day of a missed period. With PCOS, the “missed” day is hard to know. The NHS advice for that case is simple: if you do not know when your next period is due, test at least 21 days after you last had unprotected sex.',
          'The reason is how the test works. It detects hCG, a hormone made only after a fertilised egg implants. That happens after ovulation, and with a long cycle ovulation comes later. If your cycle is 45 days and you count from a 28-day calendar, you will test before there is any hCG to find.',
        ],
      },
      {
        h2: 'Can PCOS cause a false negative?',
        paras: [
          'PCOS does not hide hCG from a test. What it does is make ovulation late or unpredictable, so people test too early. A negative test only tells you about the day you took it.',
          'If the test is negative and you still think you could be pregnant, wait a few days and test again. If a second test is negative and your period has not come, see a doctor. They can also do a blood test for hCG.',
        ],
      },
      {
        h2: 'Can PCOS cause a false positive?',
        paras: [
          'PCOS does not make hCG, so it does not cause a positive test on its own.',
          'Fertility treatment can. Trigger shots such as Ovidrel, Pregnyl and Novarel are hCG, and the usual advice is to wait at least 2 weeks after the shot before testing. Letrozole, clomiphene and metformin, common in PCOS treatment, do not contain hCG and do not affect the result.',
        ],
        table: {
          head: ['Medicine', 'Can it make a test positive?'],
          rows: [
            ['hCG trigger shot (Ovidrel, Pregnyl, Novarel)', 'Yes, for about 2 weeks after the shot'],
            ['Letrozole', 'No'],
            ['Clomiphene (Clomid)', 'No'],
            ['Metformin', 'No'],
          ],
        },
      },
      {
        h2: 'Negative test and still no period',
        paras: [
          'Long gaps between periods are common with PCOS. The late period check on this site shows your cycle day and what the length can mean: over 45 days is worth mentioning to your doctor, and 3 months or more without a period is worth a visit even if you feel fine.',
        ],
      },
    ],
    faq: [
      { q: 'How long should I wait to take a pregnancy test with PCOS?', a: 'If you do not know when your period is due, the NHS says to test at least 21 days after you last had unprotected sex.' },
      { q: 'Can PCOS cause a negative pregnancy test when I am pregnant?', a: 'Not directly. The usual cause is testing too early, because ovulation happened later than expected. Test again a few days later.' },
      { q: 'Can PCOS cause a faint positive?', a: 'PCOS does not produce hCG. A faint line usually means a small amount of hCG, which is common very early in pregnancy. Read the test within the time in its instructions, retest in a couple of days, or ask for a blood test.' },
      { q: 'Does metformin or letrozole affect a pregnancy test?', a: 'No. Neither contains hCG. Only medicines that contain hCG, like a trigger shot, can make a test positive.' },
      { q: 'Should I get a blood test instead?', a: 'If home tests keep giving unclear results, a doctor can order a blood hCG test, which can confirm or rule out pregnancy.' },
    ],
    sources: [
      { label: 'NHS: Doing a pregnancy test', url: 'https://www.nhs.uk/pregnancy/trying-for-a-baby/doing-a-pregnancy-test/' },
      { label: 'Healthline: Trigger shots and pregnancy tests (cites Mayo Clinic’s 2-week wait)', url: 'https://www.healthline.com/health/infertility/trigger-shot' },
    ],
    related: ['late-period-check', 'period-cycle-tracker', 'do-i-have-pcos-quiz'],
  },

  {
    slug: 'endometriosis-quiz',
    kind: 'tool',
    name: 'Endometriosis quiz',
    short: 'Your symptoms checked against the NICE list doctors use.',
    metaTitle: 'Endometriosis Quiz: Check Your Symptoms Against NICE',
    metaDescription:
      'Free endometriosis symptom quiz based on the NICE guideline list. See which symptoms you have, what tests come next, and why a pain diary helps.',
    keywords: ['endometriosis quiz', 'do I have endometriosis quiz', 'endometriosis symptoms test', 'endometriosis self assessment', 'endometriosis symptom checker'],
    h1: ['Endometriosis quiz: ', 'your symptoms against the NICE list'],
    lede:
      'Endometriosis often takes years to diagnose, partly because period pain gets brushed off as normal. NICE, the UK body that writes clinical guidelines, lists the symptoms that should make a doctor suspect it. This quiz uses that list, so your result is something you can say word for word at an appointment.',
    tags: ['Free', '6 questions', 'Based on NICE NG73'],
    tool: 'endoq',
    toolH2: 'Check your symptoms',
    sections: [
      {
        h2: 'The symptoms NICE lists',
        paras: ['NICE says to suspect endometriosis, including in girls aged 17 and under, when someone has one or more of these:'],
        list: [
          'Chronic pelvic pain.',
          'Period pain that affects daily activities and quality of life.',
          'Deep pain during or after sex.',
          'Bowel symptoms tied to periods, especially painful bowel movements.',
          'Urinary symptoms tied to periods, especially blood in the urine or pain when peeing.',
          'Fertility problems, together with one or more of the above.',
        ],
      },
      {
        h2: 'What a doctor should do next',
        paras: [
          'NICE recommends an abdominal and pelvic examination, and a transvaginal ultrasound even if the examination is normal.',
          'A normal exam or scan does not rule endometriosis out. Some endometriosis does not show on imaging. If symptoms continue, NICE says referral to a specialist should be considered.',
        ],
      },
      {
        h2: 'Keep a pain and symptom diary',
        paras: [
          'NICE says women with suspected or confirmed endometriosis should be told that a pain and symptom diary can help their discussions with doctors. A good diary records:',
        ],
        list: [
          'How bad the pain is, from 0 to 10, and where it is.',
          'Which day of your cycle it happens.',
          'Pain during sex, when you poo or when you pee.',
          'How heavy your bleeding is, and any clots.',
          'What it stopped you from doing.',
        ],
      },
      {
        h2: 'Endometriosis or PCOS?',
        paras: [
          'They are different conditions, and you can have both. Endometriosis is mostly about pain. PCOS is mostly about irregular cycles and high androgens, such as excess hair growth. If irregular periods are your main problem, the PCOS symptom check on this site is the better place to start.',
        ],
      },
      {
        h2: 'How common is it?',
        paras: [
          'The World Health Organization estimates that endometriosis affects about 10% of women and girls of reproductive age worldwide, around 190 million people. There is no cure yet, but treatment can control symptoms.',
        ],
      },
    ],
    faq: [
      { q: 'Can a quiz tell me if I have endometriosis?', a: 'No. It shows whether your symptoms match the list doctors use. Endometriosis is diagnosed by a doctor, with an exam, imaging and sometimes surgery.' },
      { q: 'Are painful periods normal?', a: 'Some period pain is common. Pain that stops you from working, studying or sleeping is on NICE’s list of symptoms that should make a doctor think about endometriosis.' },
      { q: 'Will endometriosis show on an ultrasound?', a: 'Sometimes. NICE recommends a transvaginal ultrasound, but a normal scan does not rule endometriosis out.' },
      { q: 'Can teenagers have endometriosis?', a: 'Yes. NICE’s list applies to girls aged 17 and under too.' },
    ],
    sources: [
      { label: 'NICE NG73: Endometriosis, diagnosis and management', url: 'https://www.nice.org.uk/guidance/ng73/chapter/Recommendations' },
      { label: 'NICE QS172, statement 1: Presentation with suspected endometriosis', url: 'https://www.nice.org.uk/guidance/qs172/chapter/quality-statement-1-presentation-with-suspected-endometriosis' },
      { label: 'World Health Organization: Endometriosis fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/endometriosis' },
    ],
    related: ['endometriosis-pain-tracker', 'doctor-report', 'do-i-have-pcos-quiz'],
  },
  {
    slug: 'pcos-new-name-pmos',
    kind: 'compare',
    name: 'PCOS new name: PMOS',
    short: 'Why PCOS is now polyendocrine metabolic ovarian syndrome, and what changes.',
    metaTitle: 'PCOS New Name: Why It Is Now PMOS and What Changes for You',
    metaDescription:
      'PCOS has a new name: polyendocrine metabolic ovarian syndrome (PMOS). What it means, why it changed, the 3-year switch, and what stays the same.',
    keywords: ['PCOS new name', 'PMOS vs PCOS', 'PCOS to PMOS', 'what is PMOS', 'PCOS renamed PMOS', 'polyendocrine metabolic ovarian syndrome'],
    h1: ['PCOS has a new name: ', 'PMOS, and what it means for you'],
    lede:
      'Polycystic ovary syndrome is now called polyendocrine metabolic ovarian syndrome, or PMOS. The new name was published in The Lancet on May 12, 2026, after a global process led by Monash University. It is the same condition with a more accurate name. Here is what the name means, why it changed, and what it changes for you (not much, yet).',
    tags: ['Plain English', 'From the Lancet paper', 'Updated November 2026'],
    sections: [
      {
        h2: 'What PMOS stands for',
        table: {
          head: ['Word', 'What it points to'],
          rows: [
            ['Polyendocrine', 'Several hormone systems are involved, not just the ovaries. High androgens such as testosterone are one example.'],
            ['Metabolic', 'Insulin resistance, weight and the higher risk of type 2 diabetes that come with the condition.'],
            ['Ovarian', 'Irregular ovulation and periods, and the ovary changes seen on a scan.'],
            ['Syndrome', 'A group of features that show up together, so not everyone has all of them.'],
          ],
        },
      },
      {
        h2: 'Why the name changed',
        paras: [
          'The paper says the old name was inaccurate. "Polycystic" suggests harmful cysts on the ovaries, which is not what the condition is. Monash Health, which led the work, puts it plainly: there is no increase in abnormal cysts in the condition. What shows on a scan are many small follicles, which are eggs that have not been released.',
          'The authors also say the old name hid the hormone and metabolic side of the condition, and that this added to late diagnosis, scattered care and stigma. Someone with no "cysts" could be told they did not have PCOS, even with irregular periods and high androgens.',
        ],
      },
      {
        h2: 'How the new name was chosen',
        paras: [
          'The process involved 56 academic, clinical and patient organisations. Global surveys collected responses from 14,360 people with PCOS and health professionals from every world region, followed by expert voting rounds and workshops. An accurate new name was picked over keeping the PCOS letters or using a generic name.',
          'Not everyone agrees with it. The Lancet published letters debating the new name, and the authors replied in July 2026.',
        ],
      },
      {
        h2: 'When the switch happens',
        list: [
          'May 12, 2026: the new name is published in The Lancet.',
          'Over the next 3 years: a planned transition, with education for patients, doctors and health systems.',
          '2028: the new name is expected to be fully built into the international PCOS guideline update.',
          'Already done: the NHS website has renamed its page to "Polyendocrine metabolic ovarian syndrome (PMOS)" and lists PCOS as the old name.',
        ],
        paras: ['During the transition you will see both names, often side by side. Many doctors, apps and websites, including this one, still say PCOS so people can find what they are looking for.'],
      },
      {
        h2: 'What changes for you',
        paras: [
          'If you were diagnosed with PCOS, you have PMOS. It is the same condition, so your diagnosis still stands and you do not need new tests.',
          'The Lancet paper is about the name only. The way the condition is diagnosed today still follows the 2023 international guideline: irregular cycles, high androgens, and polycystic ovaries on a scan or a high AMH, with two of the three needed. Our PCOS symptom check walks through those criteria.',
        ],
      },
    ],
    faq: [
      { q: 'Is PMOS a different condition from PCOS?', a: 'No. PMOS is the new name for the same condition. If you have a PCOS diagnosis, you have PMOS.' },
      { q: 'Does the new name mean I do not have cysts?', a: 'The old name was misleading. The small "cysts" seen on a scan are follicles, and Monash Health says there is no increase in abnormal cysts in the condition.' },
      { q: 'When will doctors start saying PMOS?', a: 'The change is planned over 3 years, with the new name expected to be fully built into the 2028 international guideline. Some, like the NHS website, already use it.' },
      { q: 'Is PMOS the same as PMDD?', a: 'No. PMDD is premenstrual dysphoric disorder, a severe form of premenstrual mood symptoms. PMOS is the new name for PCOS.' },
      { q: 'What does PMOS stand for?', a: 'Polyendocrine metabolic ovarian syndrome: several hormone systems (polyendocrine), insulin and weight (metabolic), and the ovaries (ovarian).' },
    ],
    sources: [
      { label: 'Teede HJ et al. Polyendocrine metabolic ovarian syndrome, the new name for polycystic ovary syndrome. The Lancet, 2026', url: 'https://pubmed.ncbi.nlm.nih.gov/42119588/' },
      { label: 'Bahri Khomami M et al. From PCOS to PMOS: perspectives on the new nomenclature, authors’ reply. The Lancet, July 2026', url: 'https://pubmed.ncbi.nlm.nih.gov/42392101/' },
      { label: 'Monash Health: Polycystic ovary syndrome renamed to reflect condition’s complexity', url: 'https://monashhealth.org/news/polycystic-ovary-syndrome-renamed-to-reflect-conditions-complexity/' },
      { label: 'NHS: Polyendocrine metabolic ovarian syndrome (PMOS)', url: 'https://www.nhs.uk/conditions/polyendocrine-metabolic-ovarian-syndrome-pmos/' },
    ],
    related: ['do-i-have-pcos-quiz', 'polycystic-ovaries-meaning', 'pcos-vs-endometriosis', 'is-pcos-genetic'],
  },
  {
    slug: 'period-blood-clots',
    kind: 'tool',
    name: 'Period blood clots and PBAC score',
    short: 'When clots point to heavy bleeding, with a free PBAC score calculator.',
    metaTitle: 'Period Blood Clots: When They Mean Heavy Bleeding + PBAC',
    metaDescription:
      'Are period blood clots normal? The NHS size rule, other signs of heavy periods, and a free PBAC calculator that scores how heavy your period really is.',
    keywords: ['period blood clots', 'large blood clots during period', 'jelly like blood clots during period', 'PBAC score', 'how much blood do you lose on your period', 'how many pads a day is normal'],
    h1: ['Period blood clots: ', 'normal, or a sign of heavy bleeding?'],
    lede:
      'Clots during a period are common, and most are nothing to worry about. Size is what matters. The NHS lists clots larger than about 2.5 cm as one sign of heavy periods. Below, the full list of signs, and a PBAC calculator: the chart doctors and researchers use to score how heavy a period is.',
    tags: ['Free', 'PBAC calculator', 'Runs in your browser'],
    tool: 'pbac',
    toolH2: 'Score your period (PBAC)',
    sections: [
      {
        h2: 'When clots are a sign of heavy periods',
        paras: [
          'A clot is blood that has thickened before leaving your body. Small clots on heavier days are common. The NHS does not list small clots as a problem. It lists clots larger than about 2.5 cm, the size of a 10p coin (close to a US quarter), as a sign of heavy periods. The NHS signs are:',
        ],
        list: [
          'Changing your pad or tampon every 1 to 2 hours.',
          'Needing 2 types of period product together, such as a pad and a tampon.',
          'Periods lasting more than 7 days.',
          'Blood clots larger than about 2.5 cm.',
          'Bleeding through to your clothes or bedding.',
          'Avoiding daily activities, or taking time off work, because of your period.',
          'Feeling tired or short of breath a lot.',
        ],
      },
      {
        h2: 'How the PBAC score works',
        paras: [
          'The pictorial blood loss assessment chart (PBAC) was published by Higham and colleagues in 1990. You count each pad or tampon by how soaked it is, plus any clots, and add up the points. In their study, a total of 100 or more picked out heavy bleeding with more than 80% sensitivity and specificity.',
        ],
        table: {
          head: ['Item', 'Light', 'Moderate', 'Soaked'],
          rows: [
            ['Pad', '1', '5', '20'],
            ['Tampon', '1', '5', '10'],
            ['Clot', 'Small (grape): 1', '', 'Large (strawberry): 5'],
          ],
        },
      },
      {
        h2: 'How much blood is a heavy period?',
        paras: [
          'In research, heavy menstrual bleeding means losing 80 mL or more in one period. Almost nobody measures that at home, and doctors rarely do either. In the UK, NICE defines heavy bleeding by its effect on your life: physical, social, emotional or practical. So if your periods are getting in the way of your life, that counts, whatever your score.',
          'For scale, US tampon absorbency labels are set by the FDA: regular tampons hold 6 to 9 grams of fluid and super plus 12 to 15 grams. Soaking a super plus tampon every 1 to 2 hours is a lot of blood.',
        ],
      },
      {
        h2: 'How many pads a day is normal?',
        paras: [
          'There is no official normal number, because pads, flow and habits vary so much. The sign the NHS uses is how often you need to change: every 1 to 2 hours is heavy. The PBAC score above is a better guide than a count, because it weighs how soaked each one was.',
        ],
      },
      {
        h2: 'When to see a doctor',
        paras: ['The NHS says to see a GP if:'],
        list: [
          'Heavy periods are affecting your life.',
          'You have had heavy periods for some time.',
          'You have severe pain during your periods.',
          'You bleed between periods or after sex.',
          'You have heavy periods with other symptoms, such as pain when peeing, pooing or having sex.',
        ],
      },
    ],
    faq: [
      { q: 'Are blood clots during a period normal?', a: 'Small clots are common. The NHS lists clots larger than about 2.5 cm, the size of a 10p coin, as a sign of heavy periods.' },
      { q: 'Are jelly-like clots during a period normal?', a: 'Clots often look dark red and jelly-like. What matters is their size and how often you get them. Large clots, or clots with other signs of heavy bleeding, are worth mentioning to a doctor.' },
      { q: 'What PBAC score is heavy?', a: 'A score of 100 or more. In the original 1990 study it matched measured blood loss over 80 mL with more than 80% sensitivity and specificity.' },
      { q: 'How much blood do you lose on your period?', a: 'Research defines heavy bleeding as 80 mL or more per period. In the UK, doctors judge heavy bleeding by its effect on your life rather than by volume.' },
      { q: 'Does PBAC work with a menstrual cup?', a: 'No. The chart was built for pads and tampons. With a cup you can read the volume off its markings instead.' },
    ],
    sources: [
      { label: 'Higham JM, O’Brien PM, Shaw RW. Assessment of menstrual blood loss using a pictorial chart. BJOG, 1990', url: 'https://pubmed.ncbi.nlm.nih.gov/2400752/' },
      { label: 'National Bleeding Disorders Foundation: Menstrual chart and scoring system (PBAC)', url: 'https://www.bleeding.org/sites/default/files/document/files/byk-menstrual-chart-scoring-system.pdf' },
      { label: 'NHS: Heavy periods', url: 'https://www.nhs.uk/conditions/heavy-periods/' },
      { label: 'NICE NG88: Heavy menstrual bleeding, assessment and management', url: 'https://www.nice.org.uk/guidance/ng88' },
      { label: 'Magnay JL et al. A systematic review of methods to measure menstrual blood loss. BMC Womens Health, 2018', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5779559/' },
      { label: 'US FDA: 21 CFR 801.430, tampon absorbency labeling', url: 'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-H/part-801/subpart-H/section-801.430' },
    ],
    related: ['period-every-2-weeks', 'endometriosis-quiz', 'period-cycle-tracker'],
  },
  {
    slug: 'period-every-2-weeks',
    kind: 'tool',
    name: 'Period every 2 weeks: cycle check',
    short: 'Check cycle length, regularity and period length against the FIGO limits.',
    metaTitle: 'Period Every 2 Weeks? Causes, Normal Limits + Cycle Check',
    metaDescription:
      'Period every 2 weeks, or one lasting 10 days? Check your cycle against the FIGO normal limits, see the common causes, and know when to see a doctor.',
    keywords: ['period every 2 weeks', 'period twice a month', 'period lasting 10 days', 'how long is too long for a period', 'normal menstrual cycle length', 'frequent periods'],
    h1: ['Period every 2 weeks? ', 'Check your cycle against the normal limits'],
    lede:
      'Doctors use limits set by FIGO, the international federation of gynecologists, to decide whether a cycle is normal. A period every 2 weeks falls outside them, and so does one that lasts 10 days. Enter your numbers below to see where you stand, then read the common causes and when it is worth seeing a doctor.',
    tags: ['Free', '5 questions', 'FIGO 2018 limits'],
    tool: 'cycle',
    toolH2: 'Check your cycle',
    sections: [
      {
        h2: 'What a normal cycle looks like',
        paras: ['A cycle runs from the first day of one period to the first day of the next. These are the FIGO limits for ages 18 to 45:'],
        table: {
          head: ['Measure', 'Normal', 'Outside the limits'],
          rows: [
            ['Cycle length', '24 to 38 days', 'Under 24 days is frequent. Over 38 days is infrequent.'],
            ['Period length', '8 days or fewer', 'Over 8 days is prolonged.'],
            ['Regularity (shortest vs longest cycle)', 'Up to 7 days apart at 26 to 41. Up to 9 days at 18 to 25 and 42 to 45.', 'More than that is irregular.'],
          ],
        },
      },
      {
        h2: 'Why your period might come every 2 weeks',
        paras: [
          'First check whether it is really a period. Bleeding or spotting between periods is a separate symptom, and the NHS says it is always worth seeing a GP about.',
          'For cycles that change length, the NHS lists these common causes:',
        ],
        list: [
          'Puberty, in the first years after periods start.',
          'The run-up to menopause (perimenopause).',
          'Pregnancy.',
          'Some hormonal contraceptives, such as the pill, implant, injection or hormonal coil.',
          'Losing or gaining a lot of weight.',
          'Stress and anxiety.',
          'Exercising a lot.',
          'Conditions such as PMOS (the new name for PCOS) or thyroid problems.',
        ],
      },
      {
        h2: 'A period lasting 10 days',
        paras: [
          'FIGO calls bleeding for more than 8 days prolonged. The NHS goes further: it lists periods lasting more than 7 days as a sign of heavy periods and a reason to see a GP. If long periods come with soaked pads or large clots, the PBAC score on our period clots page gives you a number to bring along.',
        ],
      },
      {
        h2: 'When to see a doctor',
        paras: ['The NHS says to see a GP if:'],
        list: [
          'Your periods are irregular.',
          'Your periods last longer than 7 days.',
          'You bleed between periods.',
          'Your periods are irregular and you are struggling to get pregnant.',
          'You have irregular periods with weight gain, tiredness, facial hair growth or changes in how oily your skin is.',
        ],
      },
      {
        h2: 'What to bring',
        paras: [
          'The start date of every period for the last 3 to 6 months, how many days each lasted, and any bleeding in between. With those dates a doctor can see your pattern in a minute. Logging each period in an app as it starts is the easiest way to have them ready.',
        ],
      },
    ],
    faq: [
      { q: 'Is it normal to get your period every 2 weeks?', a: 'No. A cycle of about 14 days is well under the 24-day lower limit FIGO uses, so it is worth seeing a doctor, especially if it keeps happening.' },
      { q: 'Can stress make my period come twice a month?', a: 'Stress and anxiety are on the NHS list of common causes of irregular periods. A doctor can check for other causes too.' },
      { q: 'Is a 10-day period normal?', a: 'No. FIGO calls bleeding for more than 8 days prolonged, and the NHS says to see a GP if periods last longer than 7 days.' },
      { q: 'Can PCOS cause frequent periods?', a: 'It can. The 2023 international PCOS guideline counts cycles shorter than 21 days as irregular, as well as cycles longer than 35 days.' },
      { q: 'How do I count my cycle length?', a: 'Count from the first day of one period to the day before the next one starts. Day 1 is the first day of real bleeding, not spotting.' },
    ],
    sources: [
      { label: 'Munro MG et al. The two FIGO systems for normal and abnormal uterine bleeding: 2018 revisions. Int J Gynaecol Obstet', url: 'https://pubmed.ncbi.nlm.nih.gov/30198563/' },
      { label: 'StatPearls: Physiology, Menstrual Cycle (FIGO normal limits)', url: 'https://www.ncbi.nlm.nih.gov/books/NBK500020/' },
      { label: 'NHS: Irregular periods', url: 'https://www.nhs.uk/symptoms/irregular-periods/' },
      { label: 'NHS: Heavy periods', url: 'https://www.nhs.uk/conditions/heavy-periods/' },
      { label: 'International evidence-based guideline for PCOS, 2023 (rec 1.1.1)', url: 'https://www.monash.edu/medicine/mchri/pcos/guideline' },
    ],
    related: ['period-blood-clots', 'late-period-check', 'do-i-have-pcos-quiz'],
  },
  {
    slug: 'pcos-vs-endometriosis',
    kind: 'compare',
    name: 'PCOS vs endometriosis',
    short: 'The differences side by side, and what it means if you might have both.',
    metaTitle: 'PCOS vs Endometriosis: Differences, Symptoms and Having Both',
    metaDescription:
      'PCOS vs endometriosis side by side: main symptoms, how each is diagnosed, how common each is, and what it means if you think you might have both.',
    keywords: ['PCOS vs endometriosis', 'endometriosis and PCOS', 'PCOS and endometriosis together', 'difference between PCOS and endometriosis', 'can you have PCOS and endometriosis'],
    h1: ['PCOS vs endometriosis: ', 'how to tell them apart'],
    lede:
      'Both are common, both affect women of the same ages, and both can make it harder to get pregnant, so they get mixed up a lot. But they are different conditions. Endometriosis is mostly about pain. PCOS, now renamed PMOS, is mostly about hormones, cycles and metabolism. Here is the comparison side by side.',
    tags: ['Side by side', 'Sourced', 'Updated November 2026'],
    sections: [
      {
        h2: 'Side by side',
        table: {
          head: ['', 'PCOS (now PMOS)', 'Endometriosis'],
          rows: [
            ['What it is', 'A hormone and metabolic condition affecting ovulation', 'Tissue similar to the womb lining growing outside the womb'],
            ['Main symptoms', 'Irregular or missing periods, excess hair, acne, weight and insulin problems', 'Pelvic pain, painful periods, pain during sex, pain when pooing or peeing around periods'],
            ['How it is diagnosed', 'Two of three: irregular cycles, high androgens, polycystic ovaries on a scan or high AMH', 'Symptoms, an exam and a scan. A normal scan does not rule it out. Sometimes surgery confirms it'],
            ['How common', 'About 1 in 8 women', 'About 10% of women and girls of reproductive age'],
            ['Fertility', 'Can affect it, mainly through irregular ovulation', 'Can affect it'],
            ['First treatments', 'Depends on symptoms. The combined pill can help make periods regular', 'Painkillers such as paracetamol or ibuprofen, and hormones such as the combined pill'],
          ],
        },
      },
      {
        h2: 'The quickest way to tell them apart',
        paras: [
          'Ask what bothers you most. If it is pain, especially pain that tracks your period, start with endometriosis. If it is cycles that are too long, too short or unpredictable, with signs such as excess hair or acne, start with PCOS.',
          'Our two quizzes follow the official criteria for each: the NICE symptom list for endometriosis, and the 2023 international guideline for PCOS. Taking both takes about 3 minutes.',
        ],
      },
      {
        h2: 'Can you have both?',
        paras: [
          'Yes, but it seems to be uncommon. A nationwide Korean study of 157,662 women aged 15 to 45 found the two rarely occurred together. It also found different patterns around them: PCOS was linked with more metabolic conditions such as high cholesterol and type 2 diabetes, and endometriosis mainly with pain. Infertility was linked with both.',
          'If you have symptoms of both, say so. A PCOS diagnosis does not explain severe pelvic pain, and endometriosis does not explain excess hair growth.',
        ],
      },
      {
        h2: 'Track both in one place',
        paras: [
          'Because the symptoms differ, the useful records differ too: cycle dates for PCOS, and pain by day and by place for endometriosis. A diary that holds both makes it much easier for a doctor to see which pattern you have.',
        ],
      },
    ],
    faq: [
      { q: 'What is the main difference between PCOS and endometriosis?', a: 'Endometriosis is mainly a pain condition, caused by tissue like the womb lining growing outside the womb. PCOS, now called PMOS, is a hormone and metabolic condition that mainly affects cycles and ovulation.' },
      { q: 'Can you have PCOS and endometriosis at the same time?', a: 'Yes, though a large Korean study found it is rare. If you have symptoms of both, tell your doctor about all of them.' },
      { q: 'Which is more painful, PCOS or endometriosis?', a: 'Pain is the main symptom of endometriosis. PCOS is not mainly a pain condition, so severe pelvic pain deserves its own check.' },
      { q: 'Does an ultrasound show both?', a: 'An ultrasound can show polycystic ovaries. It can show some endometriosis, but NICE says a normal scan does not rule endometriosis out.' },
    ],
    sources: [
      { label: 'Jeong HG et al. Similar but distinct comorbidity patterns between PCOS and endometriosis in Korean women. J Korean Med Sci, 2024', url: 'https://pubmed.ncbi.nlm.nih.gov/39561807/' },
      { label: 'Teede HJ et al. Polyendocrine metabolic ovarian syndrome, the new name for PCOS. The Lancet, 2026', url: 'https://pubmed.ncbi.nlm.nih.gov/42119588/' },
      { label: 'World Health Organization: Endometriosis fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/endometriosis' },
      { label: 'NICE NG73: Endometriosis, diagnosis and management', url: 'https://www.nice.org.uk/guidance/ng73/chapter/Recommendations' },
      { label: 'NHS: Endometriosis treatment', url: 'https://www.nhs.uk/conditions/endometriosis/treatment/' },
      { label: 'NHS: Irregular periods', url: 'https://www.nhs.uk/symptoms/irregular-periods/' },
    ],
    related: ['endometriosis-quiz', 'endometriosis-flare-up', 'adenomyosis-vs-fibroids', 'do-i-have-pcos-quiz', 'pcos-new-name-pmos'],
  },
  {
    slug: 'is-pcos-genetic',
    kind: 'compare',
    name: 'Is PCOS genetic?',
    short: 'What twin and gene studies show about PCOS running in families.',
    metaTitle: 'Is PCOS Genetic? What Twin and Gene Studies Show',
    metaDescription:
      'Is PCOS hereditary? What a study of 3,205 twins and sisters and a gene study of over 113,000 women found, and what a family history means for you.',
    keywords: ['is PCOS genetic', 'is PCOS hereditary', 'is PCOS a genetic disease', 'PCOS family history', 'PCOS genes'],
    h1: ['Is PCOS genetic? ', 'What the twin and gene studies found'],
    lede:
      'Yes, genes play a big part in PCOS, which is now being renamed PMOS. It often runs in families, and studies of twins and of DNA from thousands of women back that up. But there is no single PCOS gene, and genes are not the whole story. Here is what the research actually found.',
    tags: ['Short answer: yes, partly', 'Sourced', 'Updated November 2026'],
    sections: [
      {
        h2: 'What twin studies show',
        paras: [
          'Identical twins share all their genes. Non-identical twins and ordinary sisters share about half. If a condition is genetic, identical twins should match more often.',
          'A Dutch study looked at 1,332 identical twins and 1,873 non-identical twins and sisters. For PCOS, identical twins were about twice as alike as the others (a correlation of 0.71 against 0.38). The authors concluded that genes have a large influence on PCOS.',
          'The match was not perfect, though. Identical twins did not always both have it, which means other factors matter too.',
        ],
      },
      {
        h2: 'What gene studies show',
        paras: [
          'A 2018 study compared the DNA of 10,074 women with PCOS and 103,164 without, all of European ancestry. It confirmed 11 known gene regions and found 3 new ones. The genes involved are linked to testosterone levels and the hormones that control the ovaries.',
          'It also found that PCOS shares genetic roots with obesity, fasting insulin, type 2 diabetes, cholesterol levels and heart disease. That fits the new name: the condition is metabolic as well as ovarian.',
          'That study only included women of European ancestry. A 2025 study in Nature Genetics ran the same kind of analysis across several ancestries, including a large group of Chinese women, and describes PCOS as highly heritable.',
        ],
      },
      {
        h2: 'Genes are not the whole story',
        paras: [
          'Genes raise the risk; they do not decide it. Researchers at Boston Children’s Hospital put it this way: a child of a mother with PCOS inherits roughly half of her risk factors, and the other part is the environment before birth.',
          'They also say lifestyle can change genetic risk. That is one reason the twin match above was high but not perfect.',
        ],
      },
      {
        h2: 'Men can carry PCOS genes too',
        paras: [
          'Men do not get PCOS, but they can carry and pass on the same gene variants. A study of 176,360 men in the UK Biobank found that men with a high PCOS genetic risk score had a higher risk of heart disease, type 2 diabetes, male-pattern baldness and obesity.',
          'So a father, brother or son with early diabetes or early balding can be part of the same family picture.',
        ],
      },
      {
        h2: 'What this means for you',
        list: [
          'There is no single PCOS gene, and no genetic test is used to diagnose it. Diagnosis uses the clinical criteria: cycles, androgens and the ovaries.',
          'If your mother or sister has PCOS, your chance is higher, but not certain.',
          'Tell your doctor about any family history. It is useful context when you have symptoms.',
          'Know the signs: irregular periods, excess hair, acne and weight that is hard to manage.',
        ],
      },
    ],
    faq: [
      { q: 'Is PCOS hereditary?', a: 'Partly. A Dutch twin study found identical twins were about twice as alike for PCOS as non-identical twins and sisters, which points to a strong genetic influence.' },
      { q: 'Is there a genetic test for PCOS?', a: 'No. Gene studies have found many regions that each add a little risk, but PCOS is diagnosed with clinical criteria, not a DNA test.' },
      { q: 'If my mom has PCOS, will I get it?', a: 'Not necessarily. Your chance is higher, but even identical twins do not always both have it. Knowing the signs helps you catch it early.' },
      { q: 'Is PCOS from the mother or the father?', a: 'The gene regions found so far are not tied to one parent, so either side of the family can pass them on.' },
      { q: 'Can men carry PCOS genes?', a: 'Yes. Men cannot have PCOS, but a UK Biobank study of 176,360 men linked a high PCOS genetic risk score to more heart disease, type 2 diabetes, male-pattern baldness and obesity.' },
    ],
    sources: [
      { label: 'Vink JM et al. Heritability of polycystic ovary syndrome in a Dutch twin-family study. J Clin Endocrinol Metab, 2006', url: 'https://pubmed.ncbi.nlm.nih.gov/16219714/' },
      { label: 'Day F et al. Large-scale genome-wide meta-analysis of polycystic ovary syndrome. PLoS Genet, 2018', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6300389/' },
      { label: 'Teede HJ et al. Polyendocrine metabolic ovarian syndrome, the new name for PCOS. The Lancet, 2026', url: 'https://pubmed.ncbi.nlm.nih.gov/42119588/' },
      { label: 'Zhao H et al. Multi-ancestry genome-wide association analyses of polycystic ovary syndrome. Nat Genet, 2025', url: 'https://pubmed.ncbi.nlm.nih.gov/41188533/' },
      { label: 'Boston Children’s Hospital. Rethinking polycystic ovary syndrome, 2025', url: 'https://answers.childrenshospital.org/rethinking-polycystic-ovary-syndrome/' },
      { label: 'Boston Children’s Hospital. PCOS connected to genetic factors outside the female reproductive system, 2022', url: 'https://answers.childrenshospital.org/pcos-connected-to-genetic-factors-outside-of-female-reproductive-system/' },
    ],
    related: ['do-i-have-pcos-quiz', 'polycystic-ovaries-meaning', 'pcos-new-name-pmos', 'homa-ir-calculator'],
  },
  {
    slug: 'endometriosis-flare-up',
    kind: 'compare',
    name: 'Endometriosis flare up',
    short: 'What a flare can feel like, relief at home, and when to get help.',
    metaTitle: 'Endometriosis Flare Up: Symptoms, Relief, When to Get Help',
    metaDescription:
      'What an endometriosis flare up can feel like, home relief the NHS suggests, when pain needs urgent help, and how a flare diary helps your doctor.',
    keywords: ['endometriosis flare up', 'endometriosis flare up symptoms', 'endometriosis flare relief', 'what does an endometriosis flare feel like', 'endo flare'],
    h1: ['Endometriosis flare up: ', 'symptoms, relief and when to get help'],
    lede:
      '"Flare" is not a medical term, but most people with endometriosis know exactly what it means: days when the pain and other symptoms get much worse. Here is what flares often involve, the home relief the NHS suggests, when to get help fast, and how to turn your flares into a pattern a doctor can act on.',
    tags: ['Practical', 'Sourced', 'Updated November 2026'],
    sections: [
      {
        h2: 'What a flare can feel like',
        paras: ['A flare is usually a worse version of your everyday endometriosis symptoms, such as the ones NICE lists:'],
        list: [
          'Pelvic or lower belly pain.',
          'Period pain that stops you working, studying or sleeping.',
          'Deep pain during or after sex.',
          'Pain when you poo or pee, often worse around your period.',
        ],
      },
      {
        h2: 'Relief at home',
        paras: ['For period pain, the NHS suggests:'],
        list: [
          'A heat pad or hot water bottle, wrapped in a tea towel, on your tummy.',
          'A warm bath or shower.',
          'Massaging your tummy and back.',
          'Gentle exercise such as yoga, swimming, walking or cycling, if you can manage it.',
          'Painkillers such as paracetamol or ibuprofen. The NHS says these are often the first treatment for endometriosis too.',
        ],
      },
      {
        h2: 'When to get help fast',
        paras: [
          'The NHS says to get urgent advice if your pelvic or period pain is severe or worse than usual and painkillers have not helped. In the UK that means calling 111. Elsewhere, call your doctor or an urgent care service the same day.',
          'Flares that keep coming back are a reason to book a regular appointment too. Hormone treatments, such as the combined pill, and surgery are options a doctor can discuss.',
        ],
      },
      {
        h2: 'Keep a flare diary',
        paras: [
          'NICE says a pain and symptom diary can help your conversations with doctors. For each flare, note:',
        ],
        list: [
          'The date and your cycle day.',
          'How bad the pain was, from 0 to 10, and where it was.',
          'Other symptoms: bowel, bladder, sex, bleeding, tiredness.',
          'What you took or did, and whether it helped.',
          'What you had to cancel or miss.',
        ],
      },
      {
        h2: 'Look for your pattern',
        paras: [
          'After two or three cycles, line the flares up by cycle day. Pain that lands in the same part of each cycle, such as just before or during your period, is the kind of pattern NICE’s symptom list describes, and it gives your doctor something concrete to work with.',
        ],
      },
    ],
    faq: [
      { q: 'How long does an endometriosis flare up last?', a: 'It varies from person to person, and there is no standard length. A flare diary shows your own pattern over a few cycles.' },
      { q: 'What helps an endometriosis flare at home?', a: 'The NHS suggests heat on your tummy, a warm bath, massage, gentle exercise and painkillers such as paracetamol or ibuprofen.' },
      { q: 'When should I go to the doctor for a flare?', a: 'Get urgent advice if the pain is severe or worse than usual and painkillers have not helped. Book a regular appointment if flares keep coming back.' },
      { q: 'Can flares happen outside my period?', a: 'Yes. NICE lists chronic pelvic pain and pain during sex as endometriosis symptoms, and neither is tied only to periods.' },
    ],
    sources: [
      { label: 'NHS: Period pain', url: 'https://www.nhs.uk/conditions/period-pain/' },
      { label: 'NHS: Endometriosis treatment', url: 'https://www.nhs.uk/conditions/endometriosis/treatment/' },
      { label: 'NICE NG73: Endometriosis, diagnosis and management', url: 'https://www.nice.org.uk/guidance/ng73/chapter/Recommendations' },
    ],
    related: ['endometriosis-pain-tracker', 'endometriosis-quiz', 'pcos-vs-endometriosis'],
  },
  {
    slug: 'pcos-hair-loss',
    kind: 'compare',
    name: 'PCOS hair loss',
    short: 'Why PCOS can thin the hair on your head, and the treatments with evidence.',
    metaTitle: 'PCOS Hair Loss: Why It Happens and What Helps It Regrow',
    metaDescription:
      'PCOS hair loss and thinning explained with the 2023 guideline: why androgens thin scalp hair, which treatments have evidence, and what to ask your doctor.',
    keywords: ['PCOS hair loss', 'PCOS hair thinning', 'PCOS hair regrowth', 'PCOS and thinning hair', 'female pattern hair loss PCOS'],
    h1: ['PCOS hair loss: ', 'why it happens and what helps'],
    lede:
      'With PCOS, now renamed PMOS, the same androgens that can cause unwanted hair on the face and body can thin the hair on your head. Doctors call it female pattern hair loss. Most pages on this sell a supplement or a shampoo. This one sticks to what the 2023 international PCOS guideline and the NHS actually say.',
    tags: ['Guideline-based', 'No supplements to sell', 'Updated November 2026'],
    sections: [
      {
        h2: 'What PCOS hair loss looks like',
        paras: [
          'Female pattern hair loss usually shows as thinning over the top of the head, often first noticed as a wider parting, rather than bald patches.',
          'The 2023 guideline lists female pattern hair loss as one of the signs of high androgens that doctors should ask about and examine for, alongside acne and excess hair growth (hirsutism).',
        ],
      },
      {
        h2: 'Hair loss alone does not mean PCOS',
        paras: [
          'The guideline says female pattern hair loss and acne on their own, without excess body or facial hair, are weak predictors of high androgen levels in the blood. Many people with thinning hair have normal androgens, and hair loss has other causes. The NHS notes that pattern hair loss often runs in families.',
          'So if thinning hair is your only symptom, PCOS is one possibility to check, not the likely answer. If you also have irregular periods or excess hair growth, it is more likely to be part of the picture. Our PCOS symptom check walks through the full criteria.',
        ],
      },
      {
        h2: 'Treatments with evidence',
        list: [
          'Combined pill plus an anti-androgen: the guideline says this could be tried for female pattern hair loss, given its effect on wellbeing, while noting that evidence in PCOS specifically is limited.',
          'Anti-androgens must be taken with reliable contraception. The guideline warns they can affect the development of a male baby’s genitals if you get pregnant while taking them.',
          'Minoxidil: the NHS says it can be used for female pattern hair loss, but it only works for as long as you keep using it, and it does not work for everyone.',
          'Finasteride: the NHS says women should not use it.',
        ],
        paras: ['Hair grows slowly, so any treatment takes months to judge. Taking a photo of your parting in the same light each month is a simple way to see real change.'],
      },
      {
        h2: 'Before you spend money on supplements',
        paras: [
          'The guideline does not recommend any supplement for PCOS hair loss. The NHS also advises seeing a GP to find out what is causing your hair loss before going to a commercial hair clinic. A GP can look for the cause before you spend money on treatments that may not fit it.',
        ],
      },
      {
        h2: 'It is not just about looks',
        paras: [
          'The guideline asks doctors to recognise the psychological impact of hair loss and excess hair, and to take it seriously when you report it. If it is affecting your mood or confidence, say so at the appointment. That is a valid reason to treat it.',
        ],
      },
    ],
    faq: [
      { q: 'Can PCOS cause hair loss?', a: 'Yes. High androgens with PCOS can cause female pattern hair loss, thinning on the top of the head. But hair loss on its own is a weak sign of PCOS, so other causes should be checked too.' },
      { q: 'Does PCOS hair loss grow back?', a: 'Treatment can slow it and sometimes thicken hair again, but results take months. The NHS notes minoxidil only works while you keep using it.' },
      { q: 'What is the best treatment for PCOS hair loss?', a: 'The 2023 guideline says the combined pill with an anti-androgen could be tried, with reliable contraception. The NHS lists minoxidil for female pattern hair loss. A doctor can help you choose.' },
      { q: 'Can I take finasteride for PCOS hair loss?', a: 'The NHS says women should not use finasteride. Ask your doctor about other options.' },
    ],
    sources: [
      { label: 'Recommendations from the 2023 International Evidence-based Guideline for PCOS (rec. 1.3.2 to 1.3.4, 4.6.2, 4.6.3), Fertility and Sterility via ASRM', url: 'https://www.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/recommendations_from_the_2023_int_evidence-based_guideline_on_pcos.pdf' },
      { label: 'NHS: Hair loss', url: 'https://www.nhs.uk/conditions/hair-loss/' },
    ],
    related: ['pcos-facial-hair', 'do-i-have-pcos-quiz', 'free-androgen-index-calculator'],
  },
  {
    slug: 'pcos-facial-hair',
    kind: 'compare',
    name: 'PCOS facial hair',
    short: 'Chin and face hair with PCOS: what the guideline recommends, step by step.',
    metaTitle: 'PCOS Facial Hair: How to Reduce Chin and Face Hair Growth',
    metaDescription:
      'How to reduce PCOS facial hair on the chin and face: the order of treatments the 2023 guideline recommends, how laser works with PCOS, and what to expect.',
    keywords: ['PCOS facial hair', 'PCOS hair on chin', 'how to stop facial hair growth due to PCOS', 'PCOS hair on face', 'PCOS hirsutism treatment'],
    h1: ['PCOS facial hair: ', 'how to reduce chin and face hair'],
    lede:
      'Coarse, dark hair on the chin, upper lip or jaw is one of the most common and most upsetting signs of PCOS, now renamed PMOS. Doctors call it hirsutism. The 2023 international guideline lays out a clear order of treatments. Here it is in plain English, including what "naturally" can and cannot do.',
    tags: ['Guideline-based', 'Step by step', 'Updated November 2026'],
    sections: [
      {
        h2: 'Why PCOS causes facial hair',
        paras: [
          'Androgens, such as testosterone, turn fine, light hair into coarse, dark hair in places like the chin, upper lip, chest and lower belly. With PCOS, androgen levels or the body’s response to them are often higher. The guideline says excess hair growth on its own is a good predictor of high androgens and PCOS in adults, which is why doctors take it seriously.',
          'To put a number on it, our Ferriman-Gallwey calculator scores 9 body areas the same way doctors do.',
        ],
      },
      {
        h2: 'The treatment order the guideline recommends',
        list: [
          'Hair removal you can do now: shaving, waxing, threading or creams treat the hair you have while other treatments take effect.',
          'Laser or light therapy: the guideline says it should be considered for facial hair, and that it can also help with related anxiety, low mood and quality of life.',
          'The combined pill: recommended for excess hair in adults with PCOS, especially if your periods are also irregular. The guideline prefers it over metformin for hair.',
          'Anti-androgens: if hair growth is still a problem after at least 6 months of the pill and/or cosmetic treatment, anti-androgens could be added. They must be taken with reliable contraception, because they can affect a male baby’s development if you get pregnant. Of the options, the guideline notes that spironolactone at 25 to 100 mg a day appears to have lower risks of side effects.',
        ],
      },
      {
        h2: 'Laser with PCOS: what to expect',
        paras: [
          'The guideline notes that people with PCOS may need more laser sessions than people with excess hair from other causes. Side effects appear limited when the treatment is done by experienced, qualified providers, so it is worth choosing the clinic carefully. Treatment needs to match your skin and hair type.',
          'A few more points from the guideline: laser works poorly on blond, grey or white hair. Adding the combined pill (with or without an anti-androgen) may give better and longer-lasting results than laser alone. Low-energy laser seems to work as well as high-energy laser on facial hair, and hurts less.',
          'Intense pulsed light (IPL) could be considered too, but the benefit may be smaller than with laser. The guideline says there is no evidence that home IPL kits work.',
        ],
      },
      {
        h2: 'Can you stop it naturally?',
        paras: [
          'There is no natural remedy with good evidence for stopping facial hair growth. The guideline recommends healthy eating and activity for everyone with PCOS for overall health, but it does not list any diet, tea or supplement as a treatment for excess hair.',
          'What helps without medicine is cosmetic removal, and laser, which treats the hair follicle itself. If you would rather not take hormones, tell your doctor. Laser does not involve them.',
        ],
      },
      {
        h2: 'Give it time',
        paras: [
          'Hair grows in cycles, so the pill and anti-androgens take months to show a difference. That is why the guideline waits at least 6 months before adding an anti-androgen. Rescoring with the Ferriman-Gallwey calculator every few months, or taking photos in the same light, shows real progress better than memory does.',
        ],
      },
    ],
    faq: [
      { q: 'How do I stop facial hair growth from PCOS?', a: 'The 2023 guideline recommends the combined pill, laser or light therapy for facial hair, and anti-androgens if there is not enough improvement after at least 6 months. Cosmetic removal treats the hair in the meantime.' },
      { q: 'Can PCOS facial hair be stopped naturally?', a: 'No natural remedy has good evidence. Cosmetic removal and laser work without hormones. Healthy eating and activity help overall health but are not a hair treatment on their own.' },
      { q: 'Does laser hair removal work with PCOS?', a: 'Yes. The guideline says it should be considered for facial hair. People with PCOS may need more sessions than usual.' },
      { q: 'Do at-home IPL devices work for PCOS facial hair?', a: 'The 2023 guideline says there is no evidence that home IPL kits work. Laser in a clinic is the option it recommends, and clinic IPL could be considered, with possibly smaller benefits.' },
      { q: 'Is chin hair a sign of PCOS?', a: 'Coarse, dark hair on the chin can be a sign of high androgens, a key PCOS feature. A doctor will look at your periods and other signs too. Our PCOS symptom check covers the full criteria.' },
    ],
    sources: [
      { label: 'Recommendations from the 2023 International Evidence-based Guideline for PCOS (rec. 1.3.1, 3.1, 4.2.1, 4.4.1, 4.6.1, 4.6.3, 4.6.5, 4.8.1 to 4.8.5), Fertility and Sterility via ASRM', url: 'https://www.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/recommendations_from_the_2023_int_evidence-based_guideline_on_pcos.pdf' },
    ],
    related: ['ferriman-gallwey-score', 'pcos-hair-loss', 'free-androgen-index-calculator', 'do-i-have-pcos-quiz'],
  },
  {
    slug: 'getting-pregnant-with-pcos',
    kind: 'compare',
    name: 'Getting pregnant with PCOS',
    short: 'Yes, most can. The steps the guideline recommends, from first try to IVF.',
    metaTitle: 'Getting Pregnant With PCOS: The Steps That Help, in Order',
    metaDescription:
      'Can you get pregnant with PCOS? Yes. What makes it harder, what to do before trying, and the fertility treatments the 2023 guideline recommends, in order.',
    keywords: ['can you get pregnant with PCOS', 'can you have kids with PCOS', 'is it harder to get pregnant with PCOS', 'best way to get pregnant with PCOS', 'getting pregnant with irregular periods'],
    h1: ['Can you get pregnant with PCOS? ', 'Yes. Here is what helps, in order'],
    lede:
      'A PCOS diagnosis, now renamed PMOS, often comes with a fear of never having children. It is one of the most searched questions about the condition. The short answer is that many people with PCOS get pregnant, some naturally and some with simple treatment. The 2023 international guideline sets out what to do, step by step.',
    tags: ['Guideline-based', 'Step by step', 'Updated November 2026'],
    sections: [
      {
        h2: 'Why PCOS can make it harder',
        paras: [
          'The main reason is ovulation. With PCOS you may release an egg less often, or at unpredictable times. Fewer ovulations mean fewer chances each year, and irregular cycles make it hard to know when to try. That is also why "I have PCOS but regular periods" is a common question: if your cycles are regular, you are more likely to be ovulating.',
          'The guideline also says excess weight lowers pregnancy and live birth rates and raises miscarriage risk after fertility treatment, so it asks doctors to discuss weight when you plan a pregnancy.',
        ],
      },
      {
        h2: 'Before you start trying',
        paras: ['The guideline recommends the same preconception checks as for anyone, with a few points that matter more with PCOS:'],
        list: [
          'Folic acid, at a higher dose if your BMI is over 30. Ask your doctor for the dose.',
          'Weight, blood pressure, smoking, alcohol, diet, exercise and sleep.',
          'Mental and emotional health.',
          'Start prenatal vitamins when ovulation treatment begins.',
        ],
      },
      {
        h2: 'Treatments, in the order the guideline uses',
        table: {
          head: ['Step', 'Treatment', 'What the guideline says'],
          rows: [
            ['1', 'Letrozole', 'First-line medicine to trigger ovulation, if you do not ovulate and have no other fertility problem. Off-label in many countries.'],
            ['Option', 'Metformin alone', 'Could be used to improve pregnancy and live birth rates, but there are more effective ovulation medicines.'],
            ['2', 'Gonadotrophins (injections)', 'Can be used when tablets have not worked, or considered instead of clomiphene.'],
            ['2', 'Ovarian drilling (keyhole surgery)', 'A second-line option if clomiphene has not worked.'],
            ['3', 'IVF', 'For when other treatments fail, or there are other fertility factors.'],
          ],
        },
        paras: ['A doctor should rule out pregnancy before starting ovulation medicine. Whether to test that your fallopian tubes are open first is decided case by case.'],
      },
      {
        h2: 'Tracking ovulation with irregular periods',
        paras: [
          'Ovulation tests and calendar apps are built for regular cycles, so they can mislead with PCOS. Logging your period dates for a few months still helps: it shows your doctor how often you ovulate, and the length of your cycles is one of the first things they will ask about. If you are not sure when to take a pregnancy test with long cycles, our PCOS pregnancy test page covers it.',
        ],
      },
      {
        h2: 'When to see a fertility specialist',
        paras: [
          'The usual rule from the American Society for Reproductive Medicine (ASRM) is to start a fertility check after 12 months of trying if you are under 35, and after 6 months if you are 35 or older.',
          'ASRM also says testing should start without delay when you have a condition known to cause infertility. It lists cycles shorter than 25 days or longer than 35 days, and no periods at all, as reasons for a closer look. If your cycles are irregular, tell your doctor when you start trying, and ask whether you need to wait the full 6 or 12 months.',
        ],
      },
    ],
    faq: [
      { q: 'Can you have kids with PCOS?', a: 'Yes. Many people with PCOS get pregnant, some naturally and some with treatment. Letrozole is the first-line medicine to help you ovulate.' },
      { q: 'Is it harder to get pregnant with PCOS?', a: 'It can be, mainly because you may ovulate less often. Regular cycles are a good sign you are ovulating.' },
      { q: 'What is the best way to get pregnant with PCOS?', a: 'Start with preconception checks, including folic acid. If you do not ovulate regularly, the 2023 guideline recommends letrozole as the first medicine to try.' },
      { q: 'How long should I take metformin to get pregnant with PCOS?', a: 'The guideline says metformin alone could help, but that more effective ovulation medicines exist. How long to take it is a question for your doctor.' },
      { q: 'When should I see a fertility doctor with PCOS?', a: 'ASRM says after 12 months of trying under 35, or 6 months at 35 or older, and without delay if you have a condition known to cause infertility. With irregular cycles, raise it with your doctor when you start trying.' },
      { q: 'Can you get pregnant with irregular periods?', a: 'Yes. Irregular periods mean you ovulate less often or less predictably, not never. Logging your cycles helps a doctor decide whether you need help ovulating.' },
    ],
    sources: [
      { label: 'Recommendations from the 2023 International Evidence-based Guideline for PCOS (rec. 5.1 to 5.7), Fertility and Sterility via ASRM', url: 'https://www.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/recommendations_from_the_2023_int_evidence-based_guideline_on_pcos.pdf' },
      { label: 'ASRM Practice Committee. Definition of infertility: a committee opinion, 2023', url: 'https://prod.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/definition-of-infertility.pdf' },
      { label: 'ASRM Practice Committee. Fertility evaluation of infertile women: a committee opinion, 2026', url: 'https://www.asrm.org/practice-guidance/practice-committee-documents/fertility-evaluation-of-infertile-women-a-committee-opinion-2026/' },
    ],
    related: ['pcos-pregnancy-test', 'lh-fsh-ratio-calculator', 'best-diet-for-pcos', 'period-cycle-tracker'],
  },
  {
    slug: 'best-diet-for-pcos',
    kind: 'compare',
    name: 'Best diet for PCOS',
    short: 'What the guideline found when it compared PCOS diets, and what to do instead.',
    metaTitle: 'Best Diet for PCOS: What the Evidence Actually Says (2023)',
    metaDescription:
      'Is there a best diet for PCOS? The 2023 guideline compared them and found no winner. What works instead, why PCOS weight gain is real, and what to avoid.',
    keywords: ['best diet for PCOS', 'PCOS diet', 'PCOS weight gain', 'PCOS diet plan', 'what to eat with PCOS'],
    h1: ['Best diet for PCOS: ', 'what the evidence actually says'],
    lede:
      'Search for the best PCOS diet and you get keto, low GI, anti-inflammatory, dairy-free and gluten-free, often with a meal plan to buy. The 2023 international PCOS guideline looked at the evidence for all of them. Its answer is less exciting but more useful, and it takes some pressure off.',
    tags: ['Guideline-based', 'Nothing to buy', 'Updated November 2026'],
    sections: [
      {
        h2: 'The short answer: no single best diet',
        paras: [
          'The guideline says there is no evidence that any one type of diet is better than another for PCOS. That covers weight, metabolism, hormones, fertility and mood. Any way of eating that matches normal healthy eating advice has benefits.',
          'What matters is a way of eating you can keep up, tailored to your preferences and goals. The guideline says to avoid unduly restrictive or nutritionally unbalanced diets, and to talk through what gets in the way, from money and culture to mood and physical limits.',
        ],
      },
      {
        h2: 'PCOS weight gain is real, and not your fault',
        paras: [
          'The guideline says many people with PCOS have underlying mechanisms that drive more weight gain over time, even though studies have not found consistent differences in what they eat or how active they are compared with people without PCOS.',
          'In practice that means two things. Managing weight can be harder with PCOS, so goals should be realistic. And preventing gain over the years matters as much as losing it.',
        ],
      },
      {
        h2: 'What works instead',
        list: [
          'Healthy eating and physical activity are recommended for everyone with PCOS, whatever their weight, for general health, quality of life and body composition.',
          'Exercise alone, or diet plus exercise plus habit strategies, improves metabolic health, including belly fat and cholesterol.',
          'Habit strategies that help: setting goals, self-monitoring, problem solving and planning for setbacks.',
          'For higher weight, medicines such as semaglutide or liraglutide could be considered alongside lifestyle changes, as for anyone else. The guideline says to use reliable contraception with these if pregnancy is possible.',
        ],
      },
      {
        h2: 'What about low GI, keto or cutting dairy?',
        paras: [
          'They can all be part of healthy eating if they suit you and you can keep them up. None has been shown to beat the others for PCOS. Be cautious of any plan that cuts out whole food groups without a medical reason, or that comes with supplements to buy.',
        ],
      },
      {
        h2: 'Make it easier day to day',
        paras: [
          'Small, repeatable choices beat a perfect plan you drop after two weeks. The guideline points to flexible changes that fit your food preferences, and support from a dietitian when you need it.',
        ],
      },
    ],
    faq: [
      { q: 'What is the best diet for PCOS?', a: 'The 2023 international guideline found no evidence that any single diet is best. Any healthy eating pattern you can keep up, tailored to you, has benefits.' },
      { q: 'Why do I gain weight so easily with PCOS?', a: 'The guideline says many people with PCOS have underlying mechanisms that drive more weight gain over time. It is not simply about eating more or moving less.' },
      { q: 'Is keto good for PCOS?', a: 'There is no evidence it beats other diets for PCOS. If it suits you and you can keep it up safely, it can be one option, but very restrictive diets are not recommended.' },
      { q: 'Can semaglutide help with PCOS weight?', a: 'The guideline says medicines like semaglutide or liraglutide could be considered alongside lifestyle changes for higher weight, with reliable contraception if pregnancy is possible.' },
    ],
    sources: [
      { label: 'Recommendations from the 2023 International Evidence-based Guideline for PCOS (rec. 3.1 to 3.5, 4.5), Fertility and Sterility via ASRM', url: 'https://www.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/recommendations_from_the_2023_int_evidence-based_guideline_on_pcos.pdf' },
    ],
    related: ['pcos-food-scanner', 'blood-sugar-weight-log', 'homa-ir-calculator'],
  },
  {
    slug: 'polycystic-ovaries-meaning',
    kind: 'compare',
    name: 'Polycystic ovaries meaning',
    short: 'What "polycystic ovaries" on a scan means, the exact thresholds, and PCO vs PCOS.',
    metaTitle: 'Polycystic Ovaries Meaning: What the Scan Shows (vs PCOS)',
    metaDescription:
      'What polycystic ovaries means on an ultrasound: they are follicles, not cysts. The exact thresholds doctors use, and why polycystic ovaries are not PCOS.',
    keywords: ['what is meant by polycystic ovaries', 'polycystic ovaries meaning', 'PCO vs PCOS', 'polycystic ovarian morphology', 'PCOD vs PCOS'],
    h1: ['Polycystic ovaries: ', 'what the scan result actually means'],
    lede:
      'If a scan report says "polycystic ovaries" or "polycystic ovarian morphology", it describes how your ovaries look. It is not a diagnosis on its own, and despite the name, it is not about cysts. Here is what the words mean, the thresholds doctors use, and how it relates to PCOS, now renamed PMOS.',
    tags: ['Plain English', 'Exact thresholds', 'Updated November 2026'],
    sections: [
      {
        h2: 'Follicles, not cysts',
        paras: [
          'The "cysts" in polycystic ovaries are follicles: small fluid-filled sacs, each holding an egg that has not been released. Every ovary has follicles. Polycystic ovaries simply have more of them, or are larger than usual. This is one reason PCOS was renamed PMOS in 2026: the old name suggested harmful cysts that are not part of the condition.',
        ],
      },
      {
        h2: 'The thresholds doctors use',
        paras: ['The 2023 international guideline sets these thresholds for adults:'],
        table: {
          head: ['Measure', 'Counts as polycystic', 'When it is used'],
          rows: [
            ['Follicles in the whole ovary', '20 or more, in at least one ovary', 'The preferred measure, with a modern transvaginal scan'],
            ['Ovary volume', '10 mL or more, in at least one ovary', 'With older equipment, or a scan through the tummy'],
            ['Follicles in one cross-section', '10 or more, in at least one ovary', 'With older equipment, or a scan through the tummy'],
          ],
        },
      },
      {
        h2: 'Polycystic ovaries are not the same as PCOS',
        paras: [
          'Polycystic ovaries are one of three features of PCOS. The others are irregular cycles and high androgens. You need two of the three for a diagnosis, after other causes are ruled out. So:',
        ],
        list: [
          'You can have polycystic ovaries on a scan and not have PCOS, if your cycles and androgens are normal.',
          'You can have PCOS without polycystic ovaries, if you have irregular cycles and high androgens. The guideline says no scan is needed in that case.',
          'A blood test for AMH can be used instead of a scan in adults.',
          'Scans are not recommended for diagnosing PCOS in teenagers, because there are no reliable thresholds at that age.',
        ],
      },
      {
        h2: 'What to do with your result',
        paras: [
          'If your report mentions polycystic ovaries, look at the other two features. Are your cycles irregular? Do you have excess hair growth, acne or thinning hair, or a high testosterone result? Our PCOS symptom check maps your answers to the guideline in about 2 minutes, and gives you the tests to ask about.',
        ],
      },
    ],
    faq: [
      { q: 'What is meant by polycystic ovaries?', a: 'Ovaries with more follicles than usual (20 or more in one ovary on a modern scan) or a larger volume (10 mL or more). The follicles are eggs that have not been released, not harmful cysts.' },
      { q: 'Do polycystic ovaries mean I have PCOS?', a: 'Not on their own. PCOS needs two of three features: irregular cycles, high androgens and polycystic ovaries.' },
      { q: 'What is the difference between PCOD and PCOS?', a: 'PCOD is a term used mostly in India. The international guideline does not use it as a separate diagnosis. It uses PCOS, now renamed PMOS, with defined criteria.' },
      { q: 'Can AMH replace the ultrasound?', a: 'In adults, yes. The guideline says a blood test for AMH can be used to define polycystic ovaries, but not as a test for PCOS on its own, and not yet in teenagers.' },
    ],
    sources: [
      { label: 'Recommendations from the 2023 International Evidence-based Guideline for PCOS (rec. 1.4.1 to 1.4.9, 1.5), Fertility and Sterility via ASRM', url: 'https://www.asrm.org/globalassets/_asrm/practice-guidance/practice-guidelines/pdf/recommendations_from_the_2023_int_evidence-based_guideline_on_pcos.pdf' },
      { label: 'Teede HJ et al. Polyendocrine metabolic ovarian syndrome, the new name for PCOS. The Lancet, 2026', url: 'https://pubmed.ncbi.nlm.nih.gov/42119588/' },
    ],
    related: ['do-i-have-pcos-quiz', 'pcos-new-name-pmos', 'lh-fsh-ratio-calculator'],
  },
  {
    slug: 'adenomyosis-vs-fibroids',
    kind: 'compare',
    name: 'Adenomyosis vs fibroids',
    short: 'Adenomyosis, fibroids and endometriosis side by side, from NHS guidance.',
    metaTitle: 'Adenomyosis vs Fibroids: Differences, Symptoms and Treatment',
    metaDescription:
      'Adenomyosis vs fibroids (leiomyoma) side by side: what each is, symptoms, how scans tell them apart, treatments, and how endometriosis fits in.',
    keywords: ['adenomyosis vs fibroids', 'adenomyosis vs leiomyoma', 'adenomyosis versus fibroid', 'adenomyosis vs endometriosis', 'difference between adenomyosis and fibroids'],
    h1: ['Adenomyosis vs fibroids: ', 'how they differ, and why they get mixed up'],
    lede:
      'Both cause heavy, painful periods, both affect the womb, and both often show up on the same scan report, so they are easy to confuse. But they are different conditions with different treatments. Here they are side by side, with endometriosis added because it is the third one people mix up.',
    tags: ['Side by side', 'From NHS guidance', 'Updated November 2026'],
    sections: [
      {
        h2: 'Side by side',
        table: {
          head: ['', 'Adenomyosis', 'Fibroids (leiomyoma)', 'Endometriosis'],
          rows: [
            ['What it is', 'The womb lining grows into the muscle wall of the womb', 'Non-cancerous growths in or around the womb', 'Tissue like the womb lining grows outside the womb'],
            ['Main symptoms', 'Painful, heavy periods; pelvic pain; pain during or after sex', 'Heavy or painful periods, tummy pain, difficulty getting pregnant', 'Pelvic pain, painful periods, pain during sex, bowel or bladder pain around periods'],
            ['Who', 'Symptoms usually start over age 35; more likely after giving birth', 'Mainly before menopause', 'Women and girls of reproductive age'],
            ['How found', 'Transvaginal ultrasound first; MRI confirms it best and tells it apart from fibroids', 'Usually an ultrasound', 'Exam and scan; a normal scan does not rule it out'],
            ['Can be silent?', 'Yes', 'Yes', 'Sometimes'],
          ],
        },
      },
      {
        h2: 'The key difference',
        paras: [
          'Fibroids are separate lumps of muscle tissue. A scan can usually see their edges, count them and measure them, and surgery can remove them one by one.',
          'Adenomyosis is spread through the wall of the womb rather than forming a separate lump, so there is nothing distinct to remove. That is why it can be harder to diagnose and why MRI is sometimes needed. The NHS says removing the womb (hysterectomy) is the only cure.',
          'They often occur together: up to half of people with adenomyosis also have fibroids, according to a 2022 review in American Family Physician. The NHS notes you have a higher chance of adenomyosis if you have endometriosis.',
        ],
      },
      {
        h2: 'Treatments compared',
        table: {
          head: ['', 'Adenomyosis', 'Fibroids'],
          rows: [
            ['Pain relief', 'NSAIDs, paracetamol, heat pads, a TENS machine', 'Ibuprofen, naproxen or diclofenac'],
            ['Heavy bleeding', 'Tranexamic acid; the hormonal coil (IUS); the pill, patch or progestogen-only pill', 'Tranexamic acid; hormone medicine such as the combined pill'],
            ['Procedures', 'Uterine artery embolisation', 'Uterine artery embolisation; removing fibroids (myomectomy); endometrial ablation'],
            ['Last resort', 'Hysterectomy, the only cure', 'Hysterectomy'],
          ],
        },
      },
      {
        h2: 'Weight gain and a swollen belly',
        paras: [
          'Questions about adenomyosis and weight gain or "belly fat" are common. An enlarged womb is one of the common signs of adenomyosis, and fibroids can add to it, so the lower tummy can look or feel swollen. That is not the same as gaining fat. If your belly has changed shape, mention it to your doctor along with your period symptoms.',
        ],
      },
      {
        h2: 'Getting the right diagnosis',
        paras: [
          'Because the symptoms overlap, a clear record helps: how heavy your bleeding is, how many days it lasts, where the pain is and on which days. Our PBAC calculator scores how heavy a period is, and a pain diary shows the pattern. Both make a scan or referral easier to ask for.',
        ],
      },
    ],
    faq: [
      { q: 'What is the difference between adenomyosis and fibroids?', a: 'Fibroids are separate non-cancerous growths in or around the womb. Adenomyosis is the womb lining growing into the muscle wall itself. Both can cause heavy, painful periods.' },
      { q: 'Is a leiomyoma the same as a fibroid?', a: 'Yes. Leiomyoma is the medical name for a fibroid.' },
      { q: 'Can you get pregnant with adenomyosis?', a: 'Yes, but it may be harder. In an IVF analysis, people with adenomyosis had a 28% lower chance of clinical pregnancy. Many treatments for it prevent pregnancy, so tell your doctor if you are planning one.' },
      { q: 'Can you have adenomyosis and fibroids at the same time?', a: 'Yes. Up to half of people with adenomyosis also have fibroids, which is one reason they get confused.' },
      { q: 'Are fibroids cancer?', a: 'No. The NHS describes fibroids as non-cancerous growths.' },
    ],
    sources: [
      { label: 'NHS: Adenomyosis', url: 'https://www.nhs.uk/conditions/adenomyosis/' },
      { label: 'NHS: Fibroids', url: 'https://www.nhs.uk/conditions/fibroids/' },
      { label: 'Struble J et al. Adenomyosis: diagnosis and management. Am Fam Physician, 2022', url: 'https://www.aafp.org/pubs/afp/issues/2022/0100/p33.html' },
      { label: 'World Health Organization: Endometriosis fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/endometriosis' },
    ],
    related: ['period-blood-clots', 'pcos-vs-endometriosis', 'endometriosis-quiz'],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** Resolves a slug from either the feature list or the guide list into a card. */
export function pcosCard(slug: string): { slug: string; name: string; short: string } | null {
  const f = FEATURES.find((x) => x.slug === slug) ?? GUIDES.find((x) => x.slug === slug);
  return f ? { slug: f.slug, name: f.name, short: f.short } : null;
}
