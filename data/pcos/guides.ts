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
    related: ['lh-fsh-ratio-calculator',],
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
    related: ['homa-ir-calculator',],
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
    related: ['do-i-have-pcos-quiz', 'free-androgen-index-calculator',],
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
    related: ['ferriman-gallwey-score', 'free-androgen-index-calculator', 'homa-ir-calculator', 'lh-fsh-ratio-calculator', 'is-pcos-genetic'],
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
    related: [ 'do-i-have-pcos-quiz'],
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
    related: ['endometriosis-quiz', 'do-i-have-pcos-quiz',],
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
    related: ['do-i-have-pcos-quiz', 'homa-ir-calculator'],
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
    related: ['ferriman-gallwey-score', 'free-androgen-index-calculator', 'do-i-have-pcos-quiz', 'is-pcos-genetic'],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** Resolves a slug from either the feature list or the guide list into a card. */
export function pcosCard(slug: string): { slug: string; name: string; short: string } | null {
  const f = FEATURES.find((x) => x.slug === slug) ?? GUIDES.find((x) => x.slug === slug);
  return f ? { slug: f.slug, name: f.name, short: f.short } : null;
}
