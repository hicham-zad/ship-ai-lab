import type { Article } from '../articles';
import { figure } from './shared';

// Second batch from the 2026-10-10 keyword research. Body, label and evidence pages. Each states what the
// sources support and what they do not, because these are health topics and the searcher is often worried.

const page = (a: Omit<Article, 'sources' | 'kicker'> & { kicker?: string }): Article => ({ kicker: 'Explainer', sources: [], ...a });

export const GOLDEN2_ARTICLES: Article[] = [
  /* ================================================================ non-alcoholic wine */
  page({
    slug: 'non-alcoholic-wine',
    updated: '2026-12-31',
    metaTitle: 'Non-Alcoholic Wine: How Much Alcohol Is Really in It?',
    metaDescription:
      'Non-alcoholic does not always mean zero alcohol. What US wine labels mean, what to check on the bottle, and whether NA wine fits early sobriety.',
    h1: 'Non-alcoholic wine: what the label means, and whether it fits early sobriety',
    dek: 'It looks like wine, pours like wine and costs like wine. Here is what the words on the bottle promise, what they do not, and what research says about people who are cutting down or quitting.',
    quickAnswer:
      'Non-alcoholic wine is a drink made to resemble wine with little or no alcohol. The US label rules are clearest for beer: TTB says “non-alcoholic” may be used only with the statement “contains less than 0.5 percent (or .5%) alcohol by volume” next to it, and “alcohol free” only on products with no alcohol [[ttbBeer]]. For wine, FDA guidance says it does not object to “non-alcoholic” on dealcoholized wine, meaning less than 0.5% alcohol by volume, and that “alcohol-free” may be used only when there is no detectable alcohol [[fdaWine]]. Whether it suits early sobriety is unsettled: a 2026 commentary says no/lo drinks may help people cutting down, and may carry a real risk of relapse for people recovering from alcohol use disorder [[holmes]].',
    keywords: ['non alcoholic wine', 'alcohol free wine', 'is non alcoholic wine alcohol free', 'non alcoholic wine early sobriety', 'non alcoholic wine label', 'zero alcohol wine'],
    heroAlt:
      'Non-alcoholic wine label meaning: alcohol free means 0%, non-alcoholic means under 0.5% under the beer rule, and wine under 7% follows FDA food labels',
    heroImage: 'non-alcoholic-wine-label-meaning',
    heroTitle: 'Non-alcoholic wine: what the label means',
    sections: [
      {
        id: 'what',
        h2: 'What non-alcoholic wine is',
        blocks: [
          {
            t: 'p',
            x: 'Researchers describe non-alcoholic beverages as drinks that emulate characteristics of their alcoholic counterparts while containing little or no alcohol [[acuff]]. “Non-alcoholic wine” is one of those: a drink built to look and taste enough like wine to take its place at a table. The important phrase is “little or no”. The two are not the same thing, and the label words are what separate them.',
          },
        ],
      },
      {
        id: 'label',
        h2: 'What the label words mean in the US',
        blocks: [
          {
            t: 'table',
            caption: 'Beer rules are from TTB’s malt beverage page. Wine wording is from FDA’s compliance policy guide on dealcoholized wine, which covers wine under 7% alcohol by volume.',
            head: ['Label wording', 'What the rule says', 'Applies to'],
            rows: [
              ['“Non-alcoholic”', 'May be used only with the statement “contains less than 0.5 percent (or .5%) alcohol by volume” immediately adjacent [[ttbBeer]]', 'Malt beverages (beer)'],
              ['“Alcohol free”', 'May be used only on products containing no alcohol [[ttbBeer]]', 'Malt beverages (beer)'],
              ['“Low alcohol” or “reduced alcohol”', 'May be used only on products containing less than 2.5% alcohol by volume [[ttbBeer]]', 'Malt beverages (beer)'],
              ['“Non-alcoholic”', 'Allowed as an extra claim on dealcoholized wine; FDA treats less than 0.5% alcohol by volume as “non-alcoholic” [[fdaWine]]', 'Wine'],
              ['“Alcohol-free”', 'May be used only when the product contains no detectable alcohol [[fdaWine]]', 'Wine'],
              ['“Dealcoholized” or “alcohol-removed”', 'Should be followed by “contains less than 0.5 percent alcohol by volume” [[fdaWine]]', 'Wine'],
              ['Wine under 7% alcohol by volume', 'The labeling provisions of the Federal Alcohol Administration Act do not apply, and FDA food labeling and packaging requirements apply instead [[ttbWine7]]', 'Wine'],
              ['Health warning statement', 'Required on wines containing at least 0.5% alcohol by volume that are intended for human consumption [[ttbWine7]]', 'Wine'],
            ],
          },
          {
            t: 'p',
            x: 'In plain terms: a beer labelled “non-alcoholic” can still contain up to just under 0.5% alcohol, and only “alcohol free” promises none [[ttbBeer]]. Wine works the same way under FDA guidance: “non-alcoholic” is not the same as “alcohol-free”, and FDA says so directly [[fdaWine]]. If any alcohol matters to you, look for “alcohol-free” and read the percentage on the bottle.',
          },
          figure(
            'non-alcoholic-wine-card',
            'Card showing three US label terms for beer: non-alcoholic means less than 0.5 percent alcohol by volume with a statement, alcohol free means no alcohol, low alcohol means under 2.5 percent',
            'What “non-alcoholic” and “alcohol free” mean on a US beer label',
            'TTB rules for malt beverages. Wine under 7% follows FDA food labeling rules.',
          ),
        ],
      },
      {
        id: 'evidence',
        h2: 'What research says about no-alcohol drinks and recovery',
        blocks: [
          {
            t: 'p',
            x: 'The evidence is new and thin, and it points two ways. A 2026 commentary in Addiction argues that no/lo drinks may be useful for people who drink at higher-risk levels but do not have severe alcohol use disorder, and may carry significant risk of relapse for people recovering from it. The authors say experimental and longitudinal studies are still needed [[holmes]].',
          },
          {
            t: 'p',
            x: 'One follow-up study of 198 Japanese men treated for alcohol dependence found one-year abstinence was higher among non-users of non-alcoholic beer than users (51.2% against 15.3%), and the authors urged caution about non-alcoholic beer as a potential threat to abstinence [[yokoyama]]. It was observational and men only, so it shows an association, not that the drink caused the relapse.',
          },
          {
            t: 'p',
            x: 'A content analysis of 153 posts on a recovery forum found most were positive or neutral about these drinks (86.8%), and also noted warnings that some contain low amounts of alcohol (9.8% of posts) and cases of being served alcohol by mistake after ordering one (6.5%) [[acuff]]. It describes what people say, not what happens to them.',
          },
          {
            t: 'p',
            x: 'The honest summary: for some people a drink in a wine glass keeps the ritual without the alcohol. For others the taste, the glass and the label are a cue. Research cannot yet tell you which group you are in.',
          },
        ],
      },
      {
        id: 'checklist',
        h2: 'Before you buy: a short checklist',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Read the percentage, not just the name.** “Non-alcoholic” and “0.0%” are different promises.',
              '**Decide what your count means.** Whether a drink under 0.5% breaks your streak is a personal rule. Settle it before the first bottle, not after.',
              '**Notice the cue.** If pouring it into a wine glass makes you want the real thing, that is information.',
              '**Be careful when ordering out.** Some recovery-forum posters report being served alcohol by mistake [[acuff]]. Ask, and look at the bottle.',
              '**If you are recovering from alcohol use disorder, ask your clinician.** The evidence above is a reason to ask, not a rule.',
            ],
          },
        ],
      },
      {
        id: 'count',
        h2: 'Does it break your sober count?',
        blocks: [
          {
            t: 'p',
            x: 'There is no official answer. Some people count only alcohol-free days and treat anything under 0.5% as fine; others keep a stricter line and use only drinks labelled “alcohol free”. In Sober Girl you choose your own sober date and what it means to you, and the app counts from the date you set. See our [guide to counting sober days](/sobergirl/sobriety-calculator) and what to do instead of drinking.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Is non-alcoholic wine really alcohol-free?', a: 'Not necessarily. Under TTB’s beer rules, “non-alcoholic” means less than 0.5% alcohol by volume with a statement beside it, and only “alcohol free” means none. FDA guidance draws the same line for dealcoholized wine, so check the label and the stated percentage.' },
      { q: 'Can I drink non-alcoholic wine in early sobriety?', a: 'The evidence is unsettled. A 2026 commentary says no/lo drinks may carry a real risk of relapse for people recovering from alcohol use disorder, and may help some people who are cutting down. Ask your clinician if you are in recovery.' },
      { q: 'Does non-alcoholic wine break sobriety?', a: 'That is a personal rule. Some people accept drinks under 0.5% alcohol by volume; others use only drinks labelled alcohol free. Decide before you start and keep to it.' },
      { q: 'Is non-alcoholic wine safe in pregnancy?', a: 'We did not find a source on this that we could cite. Ask your doctor or midwife, and note that non-alcoholic does not mean zero alcohol.' },
      { q: 'What is the difference between non-alcoholic and alcohol free?', a: 'On US beer and dealcoholized wine labels, non-alcoholic allows up to just under 0.5% alcohol by volume, while alcohol free means no alcohol.' },
    ],
    related: ['best-app-to-quit-drinking', 'non-alcoholic-beer', 'easy-mocktails'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a check-in', title: 'Count the days you choose', caption: 'You set the sober date and what it means. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS with a breathing circle and a 10-minute timer', title: 'For the glass-in-hand moment', caption: 'A guided breath and a 10-minute timer. Example data.' },
    ],
  }),

  /* ================================================================ flush reaction */
  page({
    slug: 'alcohol-flush-reaction',
    metaTitle: 'Red Face When Drinking: The Alcohol Flush Reaction Explained',
    metaDescription:
      'Why your face goes red when you drink: the alcohol flush reaction, the ALDH2 enzyme behind it, who gets it, and its link to esophageal cancer risk.',
    h1: 'Red face when you drink: the alcohol flush reaction explained',
    dek: 'A hot, red face after a drink is not just embarrassing. In many people it is a sign of how the body handles alcohol, and it carries a documented health risk.',
    quickAnswer:
      'A red, hot face after a drink is the alcohol flush reaction (also called the alcohol flushing response), and it is predominantly caused by an inherited deficiency in the enzyme ALDH2 [[brooks]]. About 36% of East Asians (Japanese, Chinese and Koreans) show it, with nausea and a fast heartbeat, and an estimated 540 million people worldwide are ALDH2-deficient [[brooks]]. The review links the deficiency with a much higher risk of esophageal cancer from alcohol, and says doctors should counsel those patients to limit drinking [[brooks]]. Facial redness can also relate to skin conditions such as rosacea [[liuChen]].',
    keywords: ['red face alcohol', 'red face from drinking', 'alcohol flush reaction', 'asian flush', 'alcohol flushing', 'why does my face go red when i drink'],
    heroAlt:
      'Alcohol flush reaction explained: alcohol breaks down to acetaldehyde, which builds up and reddens the face when the ALDH2 enzyme is weak, then to acetate. About 36% of East Asians flush, 540 million people are ALDH2-deficient, with a higher esophageal cancer risk if they drink',
    heroImage: 'alcohol-flush-reaction-red-face-explained',
    heroTitle: 'Why your face goes red when you drink',
    sections: [
      {
        id: 'what',
        h2: 'What causes the alcohol flush reaction',
        blocks: [
          {
            t: 'p',
            x: 'The body breaks alcohol down in two main steps. Ethanol is first metabolised mainly by alcohol dehydrogenase into acetaldehyde, which the review describes as a mutagen and an animal carcinogen that causes DNA damage. Acetaldehyde is then broken down to acetate, mainly by the enzyme ALDH2 [[brooks]].',
          },
          {
            t: 'p',
            x: 'In East Asian populations there are two main variants of the ALDH2 gene. The common one makes a working enzyme. The other, ALDH2*2, makes an inactive one. People with two copies have no detectable ALDH2 activity, and people with one copy have far less than half of normal activity, a reduction the review puts at more than 100-fold in heterozygotes [[brooks]]. When acetaldehyde cannot be cleared quickly, it builds up. Facial flushing, nausea and a racing heart follow [[brooks]].',
          },
          figure(
            'alcohol-flush-reaction-card',
            'Diagram of alcohol breaking down to acetaldehyde then acetate, with the ALDH2 step marked and facts about flushing prevalence',
            'The alcohol flush reaction and the ALDH2 enzyme',
            'Acetaldehyde builds up when the ALDH2 step is slow. Facts from Brooks et al. 2009.',
            1200,
            560,
          ),
        ],
      },
      {
        id: 'who',
        h2: 'Who gets it',
        blocks: [
          {
            t: 'p',
            x: 'The review estimates that about 36% of East Asians show the characteristic response, and that there are at least 540 million ALDH2-deficient people worldwide, roughly 8% of the population [[brooks]]. It is often called “Asian flush” or “Asian glow”, though the review notes many people with the deficiency now live in Western countries [[brooks]]. Not everyone who flushes has the deficiency, and we did not find a source that covers every other cause.',
          },
        ],
      },
      {
        id: 'why',
        h2: 'Why it matters beyond the blush',
        blocks: [
          {
            t: 'p',
            x: 'The review’s central point is that the flushing response is an unrecognised risk factor. ALDH2 deficiency contributes both to the flushing and to an elevated risk of squamous cell esophageal cancer from alcohol [[brooks]]. It argues that knowing about the flush lets doctors identify affected patients simply and cheaply, and that those patients should be counselled to limit alcohol consumption to reduce the risk [[brooks]].',
          },
          {
            t: 'p',
            x: 'In plain terms: the review treats a flush as a signal to limit drinking, not a quirk to push through. That is its recommendation to clinicians, and we cannot give you a personal risk figure.',
          },
        ],
      },
      {
        id: 'other',
        h2: 'Other reasons your face goes red',
        blocks: [
          {
            t: 'p',
            x: 'A 2023 dermatology review proposes that alcohol increases microvascular permeability in the skin, which may directly cause flushing [[liuChen]]. It also notes that whether alcohol aggravates rosacea “remains controversial”, though two epidemiological studies linked higher intake with a higher risk [[liuChen]]. If your redness is persistent rather than a response to drinks, it is worth asking a doctor or dermatologist. See our page on alcohol face for what the skin research supports.',
          },
        ],
      },
      {
        id: 'do',
        h2: 'What to do if you flush',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Take it as information.** A strong flush after a small amount is a reason to talk to a doctor about your drinking, not to drink through it.',
              '**Mention it to your clinician** if you drink regularly and flush. The review says doctors can use the response to identify risk [[brooks]].',
              '**Do not rely on flushing as a limit.** Not flushing does not mean your drinking is safe.',
              '**Track your days.** If you are cutting back, a daily count shows the pattern. See our [sobriety counter](/sobergirl/sobriety-calculator).',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'What is alcohol flush syndrome, and why do I get red cheeks when I drink?',
        a: 'Alcohol flush syndrome is another name for the alcohol flushing response: a red, warm face and cheeks after a drink, often with nausea or a fast heartbeat. It is commonly caused by an inherited ALDH2 enzyme deficiency. Rosacea can also cause facial redness, so if it happens without alcohol, ask a doctor.',
      },
      { q: 'Why does my face turn red when I drink alcohol?', a: 'Often because of an inherited deficiency in the ALDH2 enzyme, which lets acetaldehyde build up. This is the alcohol flushing response, which also causes nausea and a fast heartbeat.' },
      { q: 'What is Asian flush?', a: 'A common name for the alcohol flushing response, seen in about 36% of East Asians in one review. It is predominantly due to an inherited ALDH2 deficiency.' },
      { q: 'Is alcohol flush dangerous?', a: 'A review links ALDH2 deficiency with a much higher risk of esophageal cancer from alcohol and recommends doctors counsel patients to limit drinking. It is not just a cosmetic effect.' },
      { q: 'Can you build tolerance to alcohol flush?', a: 'The review does not discuss building tolerance. Its recommendation is that affected people limit alcohol to reduce cancer risk. Ask your doctor.' },
      { q: 'Can rosacea cause a red face with alcohol?', a: 'Alcohol is associated with rosacea in cohort studies, though a 2023 review calls the link controversial. If redness is persistent, ask a doctor or dermatologist.' },
    ],
    related: ['non-alcoholic-beer', 'non-alcoholic-wine', 'easy-mocktails'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter and daily check-in', title: 'Count your alcohol-free days', caption: 'A daily count shows the pattern. Example data.' },
      { file: 'benefits', alt: 'Sober Girl screen listing the app features', title: 'What the app tracks', caption: 'Days, money saved, craving SOS and a private journal. Example data.' },
    ],
  }),
];
