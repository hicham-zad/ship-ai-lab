import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, figure } from './shared';

// Wave 9 (7 November 2026). Targets from the DataForSEO pull of the same day (US, monthly):
// alcohol and diabetes 3,600 + alcohol and blood sugar 1,300; paws symptoms 2,400 + paws alcohol 1,300;
// alcohol tolerance 1,900; how to taper off alcohol 1,000; alcohol and gout 1,000.
// House rule for these pages: honest, safety-first, no fear-selling and no pressure toward the app.
// Where a topic can hurt someone (tapering, diabetes), the page sends them to a clinician first and
// reports what published guidance says rather than inventing a plan.

export const WAVE9_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ Alcohol and diabetes */
  {
    slug: 'alcohol-and-diabetes',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Alcohol and Diabetes: Low Blood Sugar Risk, Safe Limits',
    metaDescription:
      'Alcohol can cause low blood sugar for hours after your last drink and interacts with diabetes medicines. Limits, safety steps and when to check glucose.',
    h1: 'Alcohol and diabetes: what it does to your blood sugar, and how to lower the risk',
    dek: 'Many people with diabetes can drink in moderation, and many cannot safely drink at all. The difference is in the details your care team knows about you.',
    quickAnswer:
      'Alcohol can cause low blood sugar, because while your liver is breaking down alcohol it stops releasing glucose, and the risk lasts for hours after your last drink [[medDiabetesAlcohol]]. It can also affect diabetes medicines and, in sweet drinks, raise blood sugar [[medDiabetesAlcohol]]. MedlinePlus says many people with diabetes can drink in moderation, defined as no more than 1 drink a day for women and 2 for men, but only if your diabetes is well controlled, you understand the risks and your provider agrees it is safe. If you have nerve, eye or kidney damage, your provider may advise no alcohol at all [[medDiabetesAlcohol]].',
    keywords: [
      'alcohol and diabetes',
      'can diabetics drink alcohol',
      'alcohol and blood sugar',
      'does alcohol raise blood sugar',
      'alcohol low blood sugar',
      'diabetes and drinking safely',
      'alcohol and insulin',
      'how much alcohol can a diabetic drink',
    ],
    heroAlt: 'A glucose meter and a glass of water on a table beside a small plate of food and a clock',
    sections: [
      {
        id: 'sugar',
        h2: 'What alcohol does to blood sugar',
        blocks: [
          {
            t: 'p',
            x: 'The risk is not what most people expect. You might think a drink spikes your sugar. For many people with diabetes the bigger danger is the opposite. Your liver normally releases glucose into the bloodstream as needed to keep blood sugar steady. While it is busy breaking down alcohol, it stops releasing glucose, so blood sugar can drop quickly [[medDiabetesAlcohol]].',
          },
          {
            t: 'ul',
            items: [
              '**Low blood sugar (hypoglycemia).** If you take insulin or certain diabetes medicines it can be seriously low, and drinking without food greatly increases the risk. The more drinks at one time, the higher the risk [[medDiabetesAlcohol]].',
              '**It lasts.** The risk for low blood sugar remains for hours after the last drink [[medDiabetesAlcohol]], which is why a low can hit overnight.',
              '**High blood sugar (hyperglycemia).** Beer and sweetened mixed drinks are high in carbohydrates, and alcohol can interfere with some diabetes medicines, which can push sugar up or down depending on the drug and the amount [[medDiabetesAlcohol]].',
              '**Calories and the liver.** Alcohol is calorie-dense. Calories from alcohol are stored in the liver as fat, and liver fat makes liver cells more insulin resistant, which can raise blood sugar over time [[medDiabetesAlcohol]].',
            ],
          },
          figure(
            'alcohol-and-diabetes-low-sugar',
            'Three cards: alcohol makes the liver stop releasing glucose so blood sugar can drop; the low-sugar risk lasts for hours after the last drink; drink only with food and check your glucose before bed',
            'Why a drink can drop your sugar',
            'From MedlinePlus, Diabetes and alcohol. Not medical advice.',
          ),
        ],
      },
      {
        id: 'mistaken',
        h2: 'The danger of being mistaken for drunk',
        blocks: [
          {
            t: 'p',
            x: 'Symptoms of low blood sugar are very similar to those of alcohol intoxication. If you pass out, the people around you may simply assume you are drunk. Being intoxicated also makes it harder for you to recognize the warning signs of a low [[medDiabetesAlcohol]].',
          },
          {
            t: 'p',
            x: 'MedlinePlus lists the signs of low blood sugar to watch for: double or blurry vision, a fast or pounding heartbeat, feeling cranky or aggressive, nervousness, headache, hunger, shaking, sweating, tingling or numbness, tiredness, trouble sleeping and unclear thinking [[medDiabetesAlcohol]]. Compare those with the signs in our guide to [alcohol poisoning](/sobergirl/alcohol-poisoning-symptoms), and carry visible medical ID that says you have diabetes, since the symptoms look alike [[medDiabetesAlcohol]].',
          },
        ],
      },
      {
        id: 'limits',
        h2: 'How much is safe?',
        blocks: [
          {
            t: 'p',
            x: 'There is no number that is safe for everyone with diabetes. MedlinePlus says that to drink safely you should be sure your diabetes is in good control, you understand how alcohol may affect you and what to do to prevent problems, and your provider agrees it is safe. Anyone who chooses to drink should keep it to moderation: no more than 1 drink a day for women and 2 for men [[medDiabetesAlcohol]].',
          },
          {
            t: 'table',
            caption: 'What counts as one drink [[medDiabetesAlcohol]].',
            head: ['Drink', 'One serving'],
            rows: [
              ['Beer (5% alcohol)', '12 oz (360 mL)'],
              ['Wine (12% alcohol)', '5 oz (150 mL)'],
              ['Liquor (80 proof, 40% alcohol)', '1.5 oz (45 mL) shot'],
            ],
          },
          {
            t: 'p',
            x: 'If you have diabetes complications such as nerve, eye or kidney damage, your provider may recommend no alcohol, since drinking may worsen them [[medDiabetesAlcohol]]. For the wider picture on limits, see [how much alcohol is too much](/sobergirl/how-much-alcohol-is-too-much-for-women).',
          },
        ],
      },
      {
        id: 'steps',
        h2: 'If you choose to drink: safety steps',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Never on an empty stomach or when your glucose is low.** Drink with a meal or a carbohydrate-rich snack, and never skip a meal or have alcohol in place of one [[medDiabetesAlcohol]].',
              '**Drink slowly,** and mix liquor with water, club soda, diet tonic water or diet soda [[medDiabetesAlcohol]].',
              '**Check your glucose** before you start, while you drink, a few hours after, and for up to the next 24 hours. Make sure it is at a safe level before you go to sleep [[medDiabetesAlcohol]].',
              '**Carry a fast sugar source,** such as glucose tablets [[medDiabetesAlcohol]].',
              '**Skip exercise** after drinking, since it raises the risk of a low [[medDiabetesAlcohol]].',
              '**Do not drink alone.** Drink with someone who knows you have diabetes and what to do if you show signs of a low [[medDiabetesAlcohol]].',
              '**Ask about carb counting.** If you count carbohydrates, ask your provider how to account for alcohol [[medDiabetesAlcohol]].',
            ],
          },
        ],
      },
      {
        id: 'quit',
        h2: 'If you want to cut back or stop',
        blocks: [
          {
            t: 'p',
            x: 'Some people with diabetes decide drinking is not worth the extra risk, and that is a reasonable call. Let your provider know if your drinking habits change, and talk to them if you or someone with diabetes has an alcohol problem [[medDiabetesAlcohol]]. If you drink heavily every day, do not stop suddenly on your own; see [how to taper off alcohol safely](/sobergirl/how-to-taper-off-alcohol). Our guides on [the benefits of quitting alcohol](/sobergirl/benefits-of-quitting-alcohol), [alcohol and weight](/sobergirl/alcohol-weight-loss-calculator) and [mindful drinking](/sobergirl/mindful-drinking) cover the rest.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Can people with diabetes drink alcohol?', a: 'Many can in moderation, but only if their diabetes is well controlled, they understand the risks and their provider agrees. Anyone with nerve, eye or kidney damage may be advised not to drink.' },
      { q: 'Does alcohol raise or lower blood sugar?', a: 'Either. Alcohol can drop blood sugar because the liver stops releasing glucose while it breaks alcohol down, and sweet drinks or certain medicine interactions can raise it.' },
      { q: 'How long after drinking can blood sugar drop?', a: 'The low-blood-sugar risk remains for hours after your last drink, so check your glucose a few hours later and for up to the next 24 hours, and before you sleep.' },
      { q: 'How much alcohol can someone with diabetes drink?', a: 'MedlinePlus says if you choose to drink, keep it to no more than 1 drink a day for women and 2 for men, with food, and only if your provider says it is safe for you.' },
      { q: 'Can alcohol interfere with diabetes medicine?', a: 'Yes. Alcohol can interfere with some diabetes medicines and raise the risk of low or high blood sugar, depending on the drug and how much you drink. Ask your provider about yours.' },
      { q: 'Why is low blood sugar mistaken for being drunk?', a: 'The symptoms are very similar, so people may assume a person who passes out is intoxicated. Carry medical ID saying you have diabetes.' },
      { q: 'Should I drink on an empty stomach if I have diabetes?', a: 'No. Do not drink on an empty stomach or when your glucose is low. Have alcohol with a meal or carbohydrate-rich snack and never in place of a meal.' },
      { q: 'What should I do before bed after drinking?', a: 'Check your blood glucose and make sure it is at a safe level before you go to sleep, because the low-sugar risk can continue for hours.' },
    ],
    related: ['alcohol-and-weight', 'how-much-alcohol-is-too-much-for-women', 'alcohol-poisoning-symptoms', 'how-to-taper-off-alcohol', 'benefits-of-quitting-alcohol', 'alcohol-weight-loss-calculator'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'A calm way to track your days', caption: 'A private count of days off. It does not replace your diabetes care plan. Example data.' },
      { file: 'benefits', alt: 'Sober Girl benefits screen showing what changes over time without alcohol', title: 'What changes over time', caption: 'A plain list of documented changes as the days add up. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ PAWS */
  {
    slug: 'paws-alcohol',
    kicker: 'Understanding',
    sources: [],
    metaTitle: 'PAWS Alcohol: Protracted Withdrawal Symptoms and Timeline',
    metaDescription:
      'Post-acute withdrawal (PAWS) after alcohol: anxiety, poor sleep, low mood, cravings. What a review of 102 studies found on how long it lasts, what helps.',
    h1: 'PAWS after alcohol: why you can feel off for weeks after the worst has passed',
    dek: 'The shakes are gone, the first week is behind you, and you still feel flat, wired, or awake at 3 a.m. You are not imagining it, and it usually eases.',
    quickAnswer:
      'PAWS (post-acute withdrawal syndrome) is the name people use for symptoms that linger after acute alcohol withdrawal ends. Researchers call it protracted alcohol withdrawal: symptoms such as craving, poor sleep and low mood that can persist for weeks, months or even years after drinking stops [[gallusPaw]]. In a review of 102 studies, average craving scores fell from 24.2 at the start to 18.8 after one week, 10.3 after one month and 9.7 after three months [[gallusPaw]]. MedlinePlus says mood swings, tiredness and sleeplessness linked to withdrawal can last a year or more [[medlineDT]]. If your mood drops low or you think about harming yourself, contact a doctor or call or text 988 in the US [[lifeline988]].',
    keywords: [
      'paws alcohol',
      'paws symptoms',
      'post acute withdrawal syndrome alcohol',
      'protracted alcohol withdrawal',
      'how long does paws last',
      'alcohol withdrawal months later',
      'paws timeline',
      'why do i feel bad after quitting alcohol',
    ],
    heroAlt: 'A calm bedside scene at night with a clock, a notebook and a mug, and a faint line rising gently over weeks',
    sections: [
      {
        id: 'what',
        h2: 'What is PAWS?',
        blocks: [
          {
            t: 'p',
            x: 'Week three. You have stopped drinking, the sweats and tremors are long gone, and yet you feel irritable, anxious, flat, or you cannot sleep. A lot of people assume that means something has gone wrong, or that they are failing at sobriety. It usually means the brain is still settling.',
          },
          {
            t: 'p',
            x: 'A systematic review in Current Neuropharmacology describes alcohol withdrawal as having phases: acute, early and protracted. Protracted alcohol withdrawal has symptoms that may persist for several weeks, months or even years after drinking stops [[gallusPaw]]. The review focuses on craving, sleep disorders and anhedonia (loss of pleasure) [[gallusPaw]], and other trials describe the same picture as anxiety, irritability, mood instability, insomnia and cravings [[wangPaws]].',
          },
          {
            t: 'p',
            x: 'A note on wording: "PAWS" is the term most people search for and use online, while the research literature uses "protracted alcohol withdrawal." They point to the same experience. The research on it is real but still limited, which is why this page sticks to what studies have measured.',
          },
        ],
      },
      {
        id: 'symptoms',
        h2: 'PAWS symptoms',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Craving,** which comes in waves and tends to fade over the first months',
              '**Sleep problems,** such as trouble falling or staying asleep and unrefreshing sleep',
              '**Anxiety and irritability**',
              '**Mood swings or low mood,** and reduced pleasure in everyday things',
              '**Tiredness** that does not match how much you did',
            ],
          },
          {
            t: 'p',
            x: 'MedlinePlus lists the same long-lasting group among the symptoms linked to alcohol withdrawal: emotional mood swings, feeling tired and sleeplessness, which may last a year or more [[medlineDT]]. That is the outer end, not the typical course for everyone.',
          },
        ],
      },
      {
        id: 'timeline',
        h2: 'How long does it last? What the data show',
        blocks: [
          {
            t: 'p',
            x: 'The best numbers come from the 2023 review, which pooled 102 publications (70 randomized trials and 32 cohort studies) and tracked craving on the Obsessive Compulsive Drinking Scale. Craving dropped sharply in the first month and then flattened [[gallusPaw]].',
          },
          {
            t: 'table',
            caption: 'Average craving score (Obsessive Compulsive Drinking Scale) over time, from the 2023 systematic review [[gallusPaw]]. Lower is better.',
            head: ['When', 'Everyone', 'Treated with medicine', 'Not treated'],
            rows: [
              ['At the start', '24.2', '23.9', '25.3'],
              ['After 1 week', '18.8', '18.8', '13.9'],
              ['After 1 month', '10.3', '8.7', '13.2'],
              ['After 3 months', '9.7', '8.8', '11.4'],
            ],
          },
          figure(
            'paws-alcohol-craving',
            'Bar chart of average craving scores: 24.2 at the start, 18.8 after one week, 10.3 after one month and 9.7 after three months',
            'Craving falls fastest in the first month',
            'Gallus et al., Current Neuropharmacology 2023, 102 studies. Obsessive Compulsive Drinking Scale.',
          ),
          {
            t: 'p',
            x: 'Two honest caveats. First, sleep did not follow the same curve: in four studies using the Epworth Sleepiness Scale, scores stayed about the same from baseline (7.3) to three months (7.1) [[gallusPaw]]. Sleep may be the slowest symptom to settle. Second, the review found that drug treatment may speed up symptom reduction in the first three weeks [[gallusPaw]], but these averages come from different studies, which is why treated people did not always look better at every time point, and they hide wide differences between people.',
          },
        ],
      },
      {
        id: 'help',
        h2: 'What helps',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Keep a routine.** Regular sleep and wake times, meals and movement give a recovering brain predictable signals. Our guide to [sleep after quitting alcohol](/sobergirl/sleep-after-quitting-alcohol) covers the sleep side.',
              '**Ride out cravings.** They peak and pass. [Urge surfing](/sobergirl/urge-surfing) and [how to stop alcohol cravings](/sobergirl/how-to-stop-alcohol-cravings) give practical steps.',
              '**Ask about medicines.** The review suggests drug treatment may reduce symptoms faster [[gallusPaw]], and [naltrexone, acamprosate and Antabuse](/sobergirl/naltrexone-for-alcohol) are the approved options [[niaaaTreatment]]. [Acamprosate](/sobergirl/acamprosate-for-alcohol) is aimed at exactly this early-abstinence stretch.',
              '**Track how you feel.** A short daily note on mood, sleep and craving shows a trend you cannot see day to day, and gives your doctor something concrete.',
              '**Lean on people.** Friends, a counselor or a support group make a rough patch shorter. See [AA alternatives](/sobergirl/aa-alternatives).',
            ],
          },
        ],
      },
      {
        id: 'doctor',
        h2: 'When to talk to a doctor',
        blocks: [
          {
            t: 'p',
            x: 'See a doctor if low mood, anxiety or sleeplessness is making daily life hard, if symptoms are getting worse rather than better, or if you are tempted to drink to cope. Depression can appear even if you do not go back to drinking [[medAcamprosate]], and medicines and therapy can help. If you have thoughts of harming yourself, get help right away: in the US, call or text 988 [[lifeline988]].',
          },
          { t: 'callout', kind: 'safety', title: 'If you drink heavily every day', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      { q: 'What is PAWS from alcohol?', a: 'The term people use for symptoms that linger after acute withdrawal, such as craving, poor sleep, anxiety, irritability and low mood. Researchers call it protracted alcohol withdrawal.' },
      { q: 'How long does PAWS last after quitting alcohol?', a: 'It varies. In a 102-study review, craving scores fell by about half within a month and stayed low at three months, but MedlinePlus says mood swings, tiredness and sleeplessness can last a year or more for some people.' },
      { q: 'What are the symptoms of protracted alcohol withdrawal?', a: 'Craving, sleep problems, anxiety, irritability, mood swings or low mood, reduced enjoyment, and tiredness.' },
      { q: 'Does sleep improve as fast as cravings?', a: 'Not necessarily. In four studies, sleepiness scores stayed about the same from baseline to three months, so sleep may be one of the slower symptoms to settle.' },
      { q: 'Is PAWS dangerous?', a: 'The symptoms themselves are not like acute withdrawal, but low mood can become serious. See a doctor if mood drops or you think about harming yourself, and in the US call or text 988.' },
      { q: 'Can medicine help with PAWS?', a: 'The 2023 review suggests drug treatment may speed up symptom reduction in the first three weeks. Ask your doctor about naltrexone, acamprosate and other options.' },
      { q: 'Why do I feel worse weeks after I quit?', a: 'The brain adapts to alcohol and takes time to rebalance. Many people notice anxiety, low mood and poor sleep for weeks. It tends to ease, but tell a doctor if it does not.' },
      { q: 'Is PAWS a reason to start drinking again?', a: 'No. Drinking brings back the cycle. Use routine, support, a craving plan and, if needed, medicine, and talk to a doctor if you are struggling.' },
    ],
    related: ['sleep-after-quitting-alcohol', 'how-to-stop-alcohol-cravings', 'acamprosate-for-alcohol', 'naltrexone-for-alcohol', 'alcohol-withdrawal-timeline', 'urge-surfing'],
    shots: [
      { file: 'journal', alt: 'Sober Girl journal screen with a mood check-in and a short note', title: 'Log mood, sleep and craving', caption: 'A short daily note shows the trend, not the bad day. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle and a 10-minute timer', title: 'A timer for the urge', caption: 'A 10-minute craving timer. It does not replace medical care. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Alcohol tolerance */
  {
    slug: 'alcohol-tolerance',
    kicker: 'Understanding',
    sources: [],
    metaTitle: 'Alcohol Tolerance: Signs, Why It Matters, What It Means',
    metaDescription:
      'Needing more drinks for the same effect is tolerance, a diagnostic sign of alcohol use disorder. What it means, why it is not protection, what to do next.',
    h1: 'Alcohol tolerance: what it means when it takes more to feel the same',
    dek: 'Some people are proud of a high tolerance. Doctors treat it as a warning light. Here is the difference, and what to do if you recognize yourself.',
    quickAnswer:
      'Alcohol tolerance is needing markedly more alcohol to feel the effect you want, or feeling markedly less effect from the same amount [[aafpOutpatient2021]]. It is one of the 11 criteria doctors use to diagnose alcohol use disorder, alongside withdrawal, craving and drinking more than intended [[aafpOutpatient2021]]. A high tolerance does not make you safe. NIAAA lists tolerance among the factors that decide when drinking becomes dangerous, but it does not stop alcohol from causing harm, including an overdose [[niaaaOverdose]]. If you notice you need more than you used to, that is a reason to take a closer look, not a sign you can handle it.',
    keywords: [
      'alcohol tolerance',
      'what is alcohol tolerance',
      'high alcohol tolerance',
      'signs of alcohol tolerance',
      'building tolerance to alcohol',
      'is high alcohol tolerance bad',
      'alcohol tolerance and alcoholism',
      'how to lower alcohol tolerance',
    ],
    heroAlt: 'A row of glasses growing in number beside a meter with a rising marker and a small question mark',
    sections: [
      {
        id: 'what',
        h2: 'What is alcohol tolerance?',
        blocks: [
          {
            t: 'p',
            x: 'You used to be done after two glasses. Now two feels like nothing, and you are on your fourth before you notice anything. Friends say you can hold your drink. That drift is tolerance, and it tends to sneak up.',
          },
          {
            t: 'p',
            x: 'The American Family Physician review uses the clinical definition: tolerance is a need for markedly increased amounts of alcohol to achieve intoxication or the desired effect, or a markedly diminished effect with continued use of the same amount [[aafpOutpatient2021]]. In plain words, the same drinks stop doing what they did.',
          },
        ],
      },
      {
        id: 'sign',
        h2: 'Why tolerance is a warning sign, not a skill',
        blocks: [
          {
            t: 'p',
            x: 'Tolerance is one of the 11 symptoms in the diagnostic criteria for alcohol use disorder, along with withdrawal, craving, trying and failing to cut down, drinking more or longer than planned, and continuing to drink despite problems [[aafpOutpatient2021]]. and NIAAA’s fact sheet on alcohol use disorder explains how the criteria are used [[niaaaAud]]. See [the 11 questions doctors use](/sobergirl/high-functioning-alcoholic) and the [free 3-question AUDIT-C screen](/sobergirl/drinking-problem-quiz).',
          },
          {
            t: 'table',
            caption: 'What tolerance feels like, and what it does not change.',
            head: ['What you notice', 'What is still happening in your body'],
            rows: [
              ['It takes more drinks to feel buzzed', 'Alcohol is still reaching your blood, liver and brain in the same amounts [[niaaaOverdose]]'],
              ['You seem to handle it better than friends', 'The risk of overdose, injury and long-term harm is not removed; tolerance is only one factor among age, sex, speed of drinking, medicines and food [[niaaaOverdose]]'],
              ['You feel fine until you drink a lot', 'Blood alcohol can still climb to dangerous levels, and it can keep rising after you stop [[niaaaOverdose]]'],
            ],
          },
          figure(
            'alcohol-tolerance-signs',
            'Three cards: tolerance means needing more alcohol for the same effect; it is one of 11 diagnostic criteria for alcohol use disorder; it does not protect you from overdose or long-term harm',
            'Tolerance in three lines',
            'From the American Family Physician review (2021) and the NIAAA overdose fact sheet. Not medical advice.',
          ),
        ],
      },
      {
        id: 'danger',
        h2: 'High tolerance and overdose: the false comfort',
        blocks: [
          {
            t: 'p',
            x: 'NIAAA names age, sensitivity to alcohol (tolerance), sex, speed of drinking, medications and food as the factors that decide where impairment becomes danger [[niaaaOverdose]]. Tolerance can change how drunk you feel. NIAAA explains that at high blood alcohol levels the brain areas that control breathing, heart rate and temperature start to shut down [[niaaaOverdose]], and a person who does not feel very drunk can still reach those levels. See the signs in [alcohol poisoning symptoms](/sobergirl/alcohol-poisoning-symptoms).',
          },
          {
            t: 'p',
            x: 'Hangovers tell a related story. In a pooled analysis of 924 people, those who had hangovers more often had more severe ones, a pattern the authors call reverse tolerance [[risnita]]. So tolerance to the buzz does not mean tolerance to the next morning. Our [hangover page](/sobergirl/hangover-cure) has the details.',
          },
        ],
      },
      {
        id: 'withdrawal',
        h2: 'Tolerance and withdrawal go together',
        blocks: [
          {
            t: 'p',
            x: 'The body that adapts to needing more alcohol also adapts to expecting it. That is why withdrawal can follow when drinking stops or drops sharply, and why tolerance and withdrawal are both on the diagnostic list [[aafpOutpatient2021]]. If you have built a high tolerance through heavy daily drinking, do not stop suddenly on your own. Read [how to taper off alcohol safely](/sobergirl/how-to-taper-off-alcohol) and the [alcohol withdrawal timeline](/sobergirl/alcohol-withdrawal-timeline).',
          },
        ],
      },
      {
        id: 'next',
        h2: 'What to do if you recognize it',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Count honestly.** Note how many drinks it takes now compared with a year ago. A simple drinking diary is enough.',
              '**Check the other signs.** Use the [AUDIT-C screen](/sobergirl/drinking-problem-quiz) and the 11 criteria. Several yes answers are a reason to talk to a doctor [[niaaaAud]].',
              '**Cut back with a plan,** or stop with medical advice if you drink heavily every day. See [mindful drinking](/sobergirl/mindful-drinking), [moderation management](/sobergirl/moderation-management) and [medicines that help](/sobergirl/naltrexone-for-alcohol).',
              '**Tell someone.** A friend, a doctor or a counselor makes the next step easier.',
              '**Track your days.** A private counter, like the one in the Sober Girl app, shows progress without any pressure.',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'What is alcohol tolerance?', a: 'Needing markedly more alcohol to feel the effect you want, or feeling markedly less effect from the same amount.' },
      { q: 'Is high alcohol tolerance a sign of alcoholism?', a: 'Tolerance is one of 11 diagnostic criteria for alcohol use disorder, but one sign alone is not a diagnosis. It is a reason to look at the other signs and talk to a doctor.' },
      { q: 'Does high tolerance protect you from harm?', a: 'No. It can change how drunk you feel, but not whether alcohol can harm you, and you can still reach dangerous blood alcohol levels.' },
      { q: 'Can a high tolerance cause an overdose?', a: 'Yes, tolerance is only one factor in overdose risk, and people who feel little effect can keep drinking to dangerous levels. Know the signs of alcohol poisoning.' },
      { q: 'What are the signs of alcohol tolerance?', a: 'Needing more drinks than before to feel the same, feeling little effect from usual amounts, and being told you hold your drink well.' },
      { q: 'Does tolerance mean withdrawal is likely?', a: 'Tolerance and withdrawal often go together in heavy drinking. If you drink heavily every day, do not stop suddenly on your own; plan with a doctor.' },
      { q: 'Do hangovers get easier with tolerance?', a: 'No. A pooled analysis of 924 people found hangovers were more severe in people who had them more often, called reverse tolerance.' },
      { q: 'What should I do if I notice my tolerance rising?', a: 'Track your drinks, check yourself against the 11 criteria and the AUDIT-C, and talk to a doctor or counselor about cutting back or stopping safely.' },
    ],
    related: ['drinking-problem-quiz', 'high-functioning-alcoholic', 'alcohol-poisoning-symptoms', 'how-to-taper-off-alcohol', 'hangover-cure', 'mindful-drinking'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'See your own pattern', caption: 'A private count of days and savings makes drift visible. Example data.' },
      { file: 'journal', alt: 'Sober Girl journal screen with a mood check-in and a short note', title: 'A short daily note', caption: 'Writing it down is the first step to spotting a trend. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ How to taper off alcohol */
  {
    slug: 'how-to-taper-off-alcohol',
    kicker: 'Safety',
    sources: [],
    metaTitle: 'How to Taper Off Alcohol Safely: Who Can, Who Should Not',
    metaDescription:
      'Tapering off alcohol can be risky. Who should not do it alone, what NHS guidance says about cutting down gradually, warning signs to call for help.',
    h1: 'How to taper off alcohol: who can do it at home, who should not, and what published guidance says',
    dek: 'Stopping suddenly can be dangerous if you drink heavily, and cutting down gradually is how many people do it. The safe version starts with one honest question.',
    quickAnswer:
      'Whether you can taper at home depends on how dependent you are, and a doctor should decide that, not an article. NHS guidance says a person is at risk of withdrawal and needs a plan if they drink over 15 UK units a day (about 8 to 9 US standard drinks, by our arithmetic), have had withdrawal symptoms before, or drink soon after waking to relieve shakes or sweats [[nhsBorders]]. Anyone who has had seizures or hallucinations when stopping should get professional help before cutting down at home [[nhsSussex]]. Mild to moderate withdrawal without other risk factors can often be managed as an outpatient with a doctor [[aafpOutpatient2021]]. Call an ambulance for a seizure, confusion, hallucinations, double vision or unsteadiness [[nhsSussex]].',
    keywords: [
      'how to taper off alcohol',
      'taper off alcohol',
      'how to cut down alcohol safely',
      'tapering alcohol schedule',
      'how to stop drinking safely at home',
      'alcohol detox at home',
      'cut back drinking gradually',
      'can i stop drinking cold turkey',
    ],
    heroAlt: 'A measuring jug and a notebook with a downward line beside a phone showing a call-for-help button',
    sections: [
      {
        id: 'first',
        h2: 'Before you taper: is it safe for you?',
        blocks: [
          {
            t: 'p',
            x: 'Picture someone who has had a bottle of wine most nights for years and decides, on a Sunday, that they are done. By Tuesday their hands are shaking and they are sweating through the sheets. This page exists so the plan comes before the Sunday.',
          },
          {
            t: 'p',
            x: 'Withdrawal can be serious. An NHS hospital leaflet says it can cause confusion, hallucinations and seizures, and can be fatal if left untreated [[nhsSussex]]. See [delirium tremens](/sobergirl/delirium-tremens) for what the severe end looks like.',
          },
          {
            t: 'table',
            caption: 'The three screening questions from NHS Borders. If you answer yes to any, plan carefully, and involve a doctor [[nhsBorders]].',
            head: ['Question', 'Why it matters'],
            rows: [
              ['Do you drink over 15 UK units a day? (about ½ bottle of spirits, 1½ bottles of wine, 6 pints of regular beer, or 3 cans of super lager)', 'Heavy daily drinking raises the risk of withdrawal'],
              ['Have you had withdrawal symptoms before when you cut back or stopped?', 'Past withdrawal predicts more; symptoms can take a few days to start'],
              ['Do you drink soon after waking to relieve shakes or sweats?', 'That is a sign your body is already withdrawing between drinks'],
            ],
          },
          {
            t: 'p',
            x: 'NHS Borders adds that it is not advisable to stop drinking abruptly at this level, and that intake should be gradually reduced to decrease the risk of serious harm [[nhsBorders]]. For scale: a UK unit is 8 grams of alcohol, so 15 units is 120 grams, a little over 8 US standard drinks of 14 grams each [[niaaaStandard]] (our arithmetic).',
          },
        ],
      },
      {
        id: 'who',
        h2: 'Who should not taper at home',
        blocks: [
          {
            t: 'ul',
            items: [
              '**If you have had seizures or hallucinations when you tried to stop before.** The Sussex NHS leaflet says to get professional help from an alcohol support team before trying to cut down at home, because you need extra help [[nhsSussex]].',
              '**If you have severe symptoms or other risk factors.** The American Family Physician review says only mild to moderate withdrawal without additional risk factors should be treated as an outpatient when possible, while severe or complicated withdrawal needs the emergency department and inpatient care [[aafpOutpatient2021]].',
              '**If you have serious psychiatric or medical conditions,** such as suicidal thoughts, the American Family Physician review says inpatient treatment is advised [[aafpAws]].',
              '**If you cannot reduce without symptoms.** If you are in withdrawal at your usual intake, you may have underestimated how much you drink; NHS Borders advises noting that and getting support [[nhsBorders]].',
            ],
          },
        ],
      },
      {
        id: 'guidance',
        h2: 'What NHS guidance says about cutting down gradually',
        blocks: [
          {
            t: 'p',
            x: 'We are not giving you a schedule. We are reporting what two NHS patient leaflets say, so you can bring it to a clinician. They differ, which is the point: the right pace is individual.',
          },
          {
            t: 'table',
            caption: 'Two published approaches. Neither is a prescription for you.',
            head: ['', 'University Hospitals Sussex [[nhsSussex]]', 'NHS Borders [[nhsBorders]]'],
            rows: [
              ['Start', 'Keep a drinking diary, measure drinks, aim for a stable planned daily intake for one week', 'Work out your typical daily intake; hold it for about 3 days and watch for shakes and sweating'],
              ['Reduction', 'Then cut down about 10% every four days; if withdrawal symptoms appear, go back up to the level where you had none and hold for a week, then try 10% a week', 'Set your own pace; eight days is typical, for example about three-quarters of your intake by day 2 and about half by day 4'],
              ['Peak', 'Not stated', 'Withdrawal often peaks on day 2 or 3; use extra support then'],
              ['If it gets worse', 'Seek help; call an ambulance for red-flag signs', 'If things are getting worse by day 5, contact a local alcohol service or call 111'],
            ],
          },
          figure(
            'how-to-taper-off-alcohol-guidance',
            'Three cards: check whether you are at risk of withdrawal before you start; reduce gradually and slow down or go back up if symptoms appear; call an ambulance for a seizure, confusion or hallucinations',
            'Taper guidance in three lines',
            'From NHS leaflets (University Hospitals Sussex, NHS Borders). Not medical advice, and not a schedule for you.',
          ),
        ],
      },
      {
        id: 'practical',
        h2: 'Practical steps from the same leaflets',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Measure and write it down.** Use the same size glass or a measuring cup, and note each day’s intake. Be honest with yourself and others [[nhsBorders]].',
              '**Pick one drink.** It is usually easier to detox with a single type of drink [[nhsBorders]]. Switching to a lower-strength drink, adding water or a mixer and alternating with soft drinks also helps [[nhsSussex]].',
              '**Space your drinks** out through the day [[nhsSussex]], and many people find midday drinks easier to cut first while keeping early and late doses steady [[nhsBorders]].',
              '**Eat well and drink water.** Good nutrition matters, especially thiamine (vitamin B1) from bread, rice, fish and meat, and take any prescribed thiamine or multivitamins as directed [[nhsBorders]] [[nhsSussex]].',
              '**Tell someone,** have food and necessities in the house, and arrange a safe place to stay. Ask a trusted adult to help measure and monitor [[nhsBorders]] [[nhsSussex]].',
              '**Be patient with sleep.** It may take time to improve; keep a routine [[nhsBorders]]. See [sleep after quitting alcohol](/sobergirl/sleep-after-quitting-alcohol).',
            ],
          },
        ],
      },
      {
        id: 'warning',
        h2: 'Warning signs: call for urgent help',
        blocks: [
          {
            t: 'p',
            x: 'The Sussex leaflet says to call an ambulance if you have a seizure, become confused, start to see or hear things that do not exist, develop double vision or become unsteady on your feet, and to tell anyone you live with so they can call if you cannot [[nhsSussex]]. NHS Borders adds that seizures can happen even if you have never had one, and to call 111 for urgent advice [[nhsBorders]]. In the US, call 911.',
          },
          { t: 'callout', kind: 'safety', title: 'Do not do this alone if you drink every day', x: SAFETY_WITHDRAWAL },
        ],
      },
      {
        id: 'medical',
        h2: 'What a doctor can add',
        blocks: [
          {
            t: 'p',
            x: 'A clinician can assess your risk with a validated scale and decide whether you can be treated as an outpatient or need hospital care. Benzodiazepines are first-line for moderate to severe withdrawal, with carbamazepine or gabapentin as options for milder cases, and outpatients should be checked daily for up to five days after the last drink [[aafpOutpatient2021]]. They can also prescribe thiamine and start longer-term treatment: primary care physicians should offer to start treatment for alcohol use disorder, including medicines [[aafpOutpatient2021]]. See [medicines that help you stay stopped](/sobergirl/naltrexone-for-alcohol).',
          },
          {
            t: 'p',
            x: 'If your goal is to cut down rather than stop, [mindful drinking](/sobergirl/mindful-drinking), [moderation management](/sobergirl/moderation-management) and the [Sinclair Method](/sobergirl/sinclair-method) are covered separately. A private tracker such as the Sober Girl app can log your daily drinks while you reduce, but it is a diary, not medical care.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Can I taper off alcohol at home?', a: 'Only some people can, and a doctor should decide. Anyone who drinks heavily every day, has had withdrawal before or drinks soon after waking should plan with a clinician rather than going it alone.' },
      { q: 'Is it dangerous to stop drinking suddenly?', a: 'It can be. Withdrawal can cause seizures, confusion and hallucinations and can be fatal if untreated, so heavy daily drinkers should not stop abruptly without medical advice.' },
      { q: 'How fast should I cut down?', a: 'There is no single answer. One NHS leaflet describes cutting about 10% every four days, another an eight-day example; both stress going at a pace that does not cause symptoms. Ask a clinician for yours.' },
      { q: 'What if I get withdrawal symptoms while tapering?', a: 'One NHS leaflet says it means you are cutting down too quickly, to go back to the level where you had no symptoms and hold it, and to seek help if symptoms are severe.' },
      { q: 'When should I call an ambulance while cutting down?', a: 'For a seizure, confusion, seeing or hearing things that are not there, double vision or being unsteady on your feet. In the US, call 911.' },
      { q: 'Do I need vitamins when I taper?', a: 'NHS guidance stresses good nutrition and thiamine (vitamin B1). Take any prescribed thiamine or multivitamins as directed and ask your doctor.' },
      { q: 'Is tapering better than going cold turkey?', a: 'For heavy daily drinkers, gradual reduction or medically supervised withdrawal is generally advised over stopping suddenly on your own. A doctor can tell you which fits.' },
      { q: 'What medicines help after I stop?', a: 'Naltrexone, acamprosate and disulfiram are approved to help people stay stopped, and a doctor can prescribe them alongside counseling.' },
    ],
    related: ['alcohol-withdrawal-timeline', 'delirium-tremens', 'alcohol-shakes', 'how-to-quit-drinking-on-your-own', 'naltrexone-for-alcohol', 'mindful-drinking'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'A private log while you cut down', caption: 'Use it as a diary. It is not a substitute for medical care. Example data.' },
      { file: 'journal', alt: 'Sober Girl journal screen with a mood check-in and a short note', title: 'Note how you feel each day', caption: 'Logging symptoms helps you and a clinician spot a problem early. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Alcohol and gout */
  {
    slug: 'alcohol-and-gout',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Alcohol and Gout: Beer, Wine, Spirits and Attack Risk',
    metaDescription:
      'Alcohol raises gout risk, most for beer, and even moderate drinking raised next-day attack risk in one study. What two large studies found, and what to do.',
    h1: 'Alcohol and gout: how much raises the risk, and whether wine is really different',
    dek: 'Beer has the reputation. Wine is thought to be the safe one. Two large studies tested both ideas, and the answer is more nuanced than either.',
    quickAnswer:
      'Alcohol raises the risk of gout. In a 12-year study of 47,150 men, gout risk rose with daily alcohol intake, from 1.32 times higher at 10 to 15 grams a day to 2.53 times higher at 50 grams or more, compared with not drinking. Beer showed the strongest link, spirits a smaller one, and wine no significant link [[choiGout]]. For people who already have gout, a separate study of 724 people found the risk of an attack in the next 24 hours was 36% higher after more than 1 to 2 drinks and 51% higher after more than 2 to 4 drinks than after none, with wine, beer and liquor each linked to attacks [[neogiGout]].',
    keywords: [
      'alcohol and gout',
      'does alcohol cause gout',
      'beer and gout',
      'wine and gout',
      'can i drink alcohol with gout',
      'alcohol gout flare',
      'what alcohol is safe for gout',
      'does alcohol trigger gout attacks',
    ],
    heroAlt: 'A beer glass and a wine glass beside a foot-shaped icon with a small warning mark and a calendar',
    sections: [
      {
        id: 'risk',
        h2: 'Does alcohol cause gout?',
        blocks: [
          {
            t: 'p',
            x: 'The link between drinking and gout is old. The Lancet study that tested it properly followed 47,150 men with no history of gout for 12 years and confirmed 730 new cases. Compared with men who did not drink, the risk rose steadily with daily alcohol intake [[choiGout]].',
          },
          {
            t: 'table',
            caption: 'Risk of gout compared with not drinking, by grams of alcohol per day (a US standard drink is 14 g [[niaaaStandard]]). From a study of 47,150 men [[choiGout]].',
            head: ['Alcohol per day', 'Relative risk of gout'],
            rows: [
              ['10 to 14.9 g (about 1 drink)', '1.32'],
              ['15 to 29.9 g (about 1 to 2 drinks)', '1.49'],
              ['30 to 49.9 g (about 2 to 3.5 drinks)', '1.96'],
              ['50 g or more (about 3.5 drinks or more)', '2.53'],
            ],
          },
          figure(
            'alcohol-and-gout-dose',
            'Bar chart of gout risk compared with not drinking: 1.32 times at 10 to 15 grams of alcohol a day, 1.49 at 15 to 30 grams, 1.96 at 30 to 50 grams and 2.53 at 50 grams or more',
            'More alcohol, more gout risk',
            'Choi et al., The Lancet 2004, 47,150 men followed for 12 years. Relative risk versus non-drinkers.',
          ),
          {
            t: 'p',
            x: 'The drink-equivalents in the table are our conversion from grams. The study itself reported grams per day. The lowest band’s confidence interval just touches 1, so that one could be chance. It was also done in men, so it cannot tell you exactly what applies to women.',
          },
        ],
      },
      {
        id: 'type',
        h2: 'Beer, spirits or wine: does the type matter?',
        blocks: [
          {
            t: 'p',
            x: 'For developing gout in the first place, it did. In the same study beer showed the strongest independent association (a 1.49 times higher risk for each 12-oz serving a day), spirits were also significantly linked (1.15 times per drink or shot a day), and wine was not (1.04 times per 4-oz serving a day, a difference that could be chance) [[choiGout]].',
          },
          {
            t: 'p',
            x: 'But "wine is safe" is not the whole story once you have gout. A later study of recurrent attacks found that wine, beer and liquor were each associated with an increased risk of an attack [[neogiGout]]. In other words, wine may be less likely to cause gout in the first place, but that does not make it safe for someone who already has it.',
          },
        ],
      },
      {
        id: 'attacks',
        h2: 'Drinking and the next gout attack',
        blocks: [
          {
            t: 'p',
            x: 'The second study followed 724 people with gout (78% men, average age 54) who had at least one attack during a year. It compared the 24 hours before each attack with other days. There was a clear dose-response: the more alcohol in the prior 24 hours, the higher the risk of an attack [[neogiGout]].',
          },
          {
            t: 'table',
            caption: 'Risk of a gout attack in the next 24 hours versus no alcohol in the prior 24 hours [[neogiGout]].',
            head: ['Drinks in the prior 24 hours', 'Attack risk versus none'],
            rows: [
              ['More than 1 up to 2', '1.36 times higher'],
              ['More than 2 up to 4', '1.51 times higher'],
            ],
          },
          {
            t: 'p',
            x: 'The authors conclude that episodic alcohol use, whatever the type, was associated with a higher risk of recurrent attacks, including potentially at moderate amounts [[neogiGout]]. Those are associations in people who reported their own drinking, but the pattern is consistent across both studies.',
          },
        ],
      },
      {
        id: 'do',
        h2: 'What to do if you have gout, or are at risk',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Cut down, especially beer and spirits.** The relationship is dose-related, so each step down matters [[choiGout]] [[neogiGout]].',
              '**Do not assume wine is safe** if you have had gout attacks [[neogiGout]].',
              '**Notice your own triggers.** A short log of what you drank before each flare helps you and your doctor see your pattern.',
              '**Talk to your doctor** about gout treatment and about alcohol. We are not giving treatment advice here.',
              '**Consider a break.** A month off shows what changes. See [the benefits of quitting alcohol](/sobergirl/benefits-of-quitting-alcohol), [how much alcohol is too much](/sobergirl/how-much-alcohol-is-too-much-for-women) and [mindful drinking](/sobergirl/mindful-drinking).',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'Does alcohol cause gout?', a: 'It raises the risk. In a 12-year study of 47,150 men, gout risk rose with daily intake, from 1.32 times at 10 to 15 grams a day to 2.53 times at 50 grams or more, compared with not drinking.' },
      { q: 'Which alcohol is worst for gout?', a: 'In the large prospective study, beer had the strongest link, spirits a smaller one, and wine none that was statistically significant for developing gout.' },
      { q: 'Is wine safe if I have gout?', a: 'Not necessarily. A study of recurrent attacks found wine, beer and liquor were each associated with a higher risk of an attack in the next 24 hours.' },
      { q: 'How much alcohol triggers a gout attack?', a: 'In one study, attack risk was 36% higher after more than 1 to 2 drinks and 51% higher after more than 2 to 4 drinks than after no alcohol in the prior 24 hours.' },
      { q: 'Can moderate drinking trigger gout?', a: 'Possibly. The authors of the attack study said even moderate amounts may raise the risk of a recurrent attack.' },
      { q: 'Does cutting down alcohol help gout?', a: 'The relationship is dose-related, so drinking less lowers the risk in these studies. Ask your doctor how alcohol fits with your gout treatment.' },
      { q: 'Do these studies apply to women?', a: 'The large prospective study was in men. The attack study included 22% women. Talk to your doctor about your own risk.' },
      { q: 'Should I stop drinking completely with gout?', a: 'That is a decision for you and your doctor. The studies show risk rises with amount, so less is better and a break can show how your body responds.' },
    ],
    related: ['benefits-of-quitting-alcohol', 'how-much-alcohol-is-too-much-for-women', 'mindful-drinking', 'does-alcohol-cause-cancer', 'alcohol-and-diabetes', 'alcohol-and-weight'],
    shots: [
      { file: 'journal', alt: 'Sober Girl journal screen with a mood check-in and a short note', title: 'Log what you drank and how you felt', caption: 'A short log makes your own triggers easy to spot. Example data.' },
      { file: 'benefits', alt: 'Sober Girl benefits screen showing what changes over time without alcohol', title: 'What changes over time', caption: 'A plain list of documented changes as the days add up. Example data.' },
    ],
  },
];
