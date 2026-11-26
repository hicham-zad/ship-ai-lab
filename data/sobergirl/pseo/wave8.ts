import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, figure } from './shared';

// Wave 8 (7 November 2026). Targets from the DataForSEO pull of the same day (US, monthly):
// alcohol poisoning symptoms 33,100; gabapentin for alcohol 8,100; sinclair method 5,400;
// does alcohol cause cancer 5,400; alcoholic ketoacidosis 5,400.
// Structure follows what the top results answer (symptoms, what to do, myths, who is at risk), built
// from primary sources read the same day: NIAAA, NCI, MedlinePlus, JAMA Internal Medicine, Cochrane.

export const WAVE8_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ Alcohol poisoning symptoms */
  {
    slug: 'alcohol-poisoning-symptoms',
    kicker: 'Safety',
    sources: [],
    metaTitle: 'Alcohol Poisoning Symptoms: Signs, What to Do, Myths',
    metaDescription:
      'Confusion, vomiting, slow breathing and passing out are signs of alcohol poisoning. What to do while you wait for 911, the myths, and who is at risk.',
    h1: 'Alcohol poisoning symptoms: the signs, what to do right now, and what not to do',
    dek: 'It is 1 a.m., your friend has gone quiet on the couch and you cannot tell whether they are sleeping or in trouble. This page is for that moment.',
    quickAnswer:
      'Alcohol poisoning, also called alcohol overdose, happens when so much alcohol is in the blood that the parts of the brain controlling breathing, heart rate and body temperature begin to shut down [[niaaaOverdose]]. The signs are mental confusion or stupor, being unable to wake up, vomiting, seizures, slow breathing (fewer than 8 breaths a minute), irregular breathing (10 seconds or more between breaths), a slow heart rate, clammy skin, pale or bluish skin and a very low body temperature [[niaaaOverdose]]. If you suspect it, call 911 immediately. Do not wait for every symptom to show up, and do not let the person sleep it off. A person who has passed out can die [[niaaaOverdose]].',
    keywords: [
      'alcohol poisoning symptoms',
      'signs of alcohol poisoning',
      'alcohol poisoning',
      'what to do for alcohol poisoning',
      'alcohol overdose symptoms',
      'can you sleep off alcohol poisoning',
      'alcohol poisoning vs drunk',
      'alcohol poisoning treatment',
    ],
    heroAlt: 'A phone showing an emergency call beside a glass of water and a warning triangle on a table',
    sections: [
      {
        id: 'signs',
        h2: 'Signs of alcohol poisoning',
        blocks: [
          {
            t: 'p',
            x: 'The honest difficulty is that early alcohol poisoning looks a lot like being very drunk. NIAAA lists these as the critical signs of an alcohol overdose [[niaaaOverdose]]:',
          },
          {
            t: 'ul',
            items: [
              '**Mental confusion or stupor,** and difficulty staying conscious or inability to wake up',
              '**Vomiting**',
              '**Seizures**',
              '**Slow breathing:** fewer than 8 breaths a minute',
              '**Irregular breathing:** 10 seconds or more between breaths',
              '**A slow heart rate**',
              '**Clammy skin,** and skin that is pale or bluish',
              '**Dulled responses,** such as no gag reflex, which is what normally prevents choking',
              '**Extremely low body temperature**',
            ],
          },
          {
            t: 'p',
            x: 'You do not need all of them. NIAAA says not to wait for the person to have all the symptoms, and to be aware that a person who has passed out can die [[niaaaOverdose]]. One of these signs is enough to call.',
          },
        ],
      },
      {
        id: 'act',
        h2: 'What to do right now',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Call 911** (or your local emergency number) straight away if you suspect an overdose [[niaaaOverdose]].',
              '**Stay with the person.** Do not leave an intoxicated person alone, because they can be hurt in a fall or choke [[niaaaOverdose]].',
              '**Tell the responders what you know:** the type and amount of alcohol, any other drugs, and health details such as medications, allergies and existing conditions [[niaaaOverdose]].',
              '**Keep them on the ground** in a sitting or partly upright position, not in a chair [[niaaaOverdose]].',
              '**If they are vomiting,** have them lean forward so they do not choke [[niaaaOverdose]].',
              '**If they are unconscious or lying down,** roll them onto one side with an ear toward the ground to prevent choking [[niaaaOverdose]].',
            ],
          },
          figure(
            'alcohol-poisoning-symptoms-act',
            'Three cards: call 911 as soon as you suspect alcohol poisoning; stay with the person and roll them onto their side if they are unconscious; cold showers, coffee and walking do not help',
            'Alcohol poisoning in three lines',
            'From the NIAAA fact sheet Understanding the Dangers of Alcohol Overdose. Not medical advice.',
          ),
        ],
      },
      {
        id: 'myths',
        h2: 'What does not work',
        blocks: [
          {
            t: 'table',
            caption: 'Common reactions, and what NIAAA says [[niaaaOverdose]].',
            head: ['What people try', 'Why it fails'],
            rows: [
              ['Let them sleep it off', 'Blood alcohol can keep rising while they are asleep or unconscious, and they can choke on vomit without a gag reflex'],
              ['A cold shower', 'It does not reverse alcohol overdose and could make things worse'],
              ['Hot coffee', 'It does not reverse the effects of alcohol and could make things worse'],
              ['Walking them around', 'It does not reverse the effects either, and a person who may pass out can fall'],
              ['Waiting to see if more symptoms appear', 'A person who has passed out can die, so call as soon as you suspect it'],
            ],
          },
          {
            t: 'p',
            x: 'The phrase NIAAA uses is blunt: do not play doctor [[niaaaOverdose]]. Leave treatment to the emergency responders and keep the person safe until they arrive.',
          },
        ],
      },
      {
        id: 'why',
        h2: 'Why it gets worse after someone stops drinking',
        blocks: [
          {
            t: 'p',
            x: 'This is the part that surprises people. Blood alcohol concentration (BAC) can keep rising even after a person stops drinking or is unconscious, because the alcohol still in the stomach and intestine continues to enter the bloodstream [[niaaaOverdose]]. A person who looks stable at midnight can be in more danger at 1 a.m.',
          },
          {
            t: 'p',
            x: 'At very high levels, alcohol also hinders the brain signals that control automatic responses, including the gag reflex. With no gag reflex, a person who passes out can choke on their own vomit and die from lack of oxygen, and even a person who survives can have long-lasting brain damage [[niaaaOverdose]].',
          },
        ],
      },
      {
        id: 'drunk',
        h2: 'Drunk or poisoned? How to tell the difference',
        blocks: [
          {
            t: 'table',
            caption: 'How the effects change as blood alcohol rises, from NIAAA [[niaaaOverdose]].',
            head: ['Stage', 'What you may see'],
            rows: [
              ['Small rise in BAC', 'Poorer coordination, feeling sick, clouded judgment; more risk of falls, crashes, violence and unintended sex'],
              ['High BAC', 'Blackouts (gaps in memory), passing out and, at the extreme, death'],
              ['Alcohol overdose', 'Confusion, cannot stay conscious, vomiting, seizures, slow or irregular breathing, slow heart rate, clammy or bluish skin, very low body temperature'],
            ],
          },
          {
            t: 'p',
            x: 'Two quick checks from the NIAAA list: can you wake them, and are they breathing normally? If the person cannot be woken, is breathing slowly or irregularly, or has blue or pale skin, treat it as an emergency. If you are unsure, call anyway.',
          },
        ],
      },
      {
        id: 'risk',
        h2: 'Who is at risk, and what raises it',
        blocks: [
          {
            t: 'p',
            x: 'Anyone who drinks too much too quickly can be in danger, especially people who binge drink or drink at high intensity. NIAAA defines binge drinking as bringing BAC to 0.08% or higher, which for a typical adult is five or more drinks (male) or four or more (female) in about two hours, and high-intensity drinking as two or more times those thresholds. Teenagers and young adults are at particular risk [[niaaaOverdose]].',
          },
          {
            t: 'p',
            x: 'The point where impairment becomes danger varies from person to person. NIAAA lists age, tolerance, sex, speed of drinking, medications and how much food you have eaten as factors [[niaaaOverdose]]. A US standard drink is 14 grams of pure alcohol [[niaaaStandard]]; for sizes, see [how much alcohol is too much](/sobergirl/how-much-alcohol-is-too-much-for-women).',
          },
          {
            t: 'callout',
            kind: 'safety',
            title: 'Alcohol plus other drugs',
            x: 'Taking alcohol with opioids or sedative-hypnotics such as sleep aids (zolpidem, eszopiclone) and benzodiazepines (diazepam, alprazolam) raises the risk of overdose, and even over-the-counter antihistamines with alcohol can be dangerous. Alcohol with opioid pain relievers or heroin is a very dangerous mix, since both suppress the brain areas that control breathing, and an overdose can happen even with moderate amounts of alcohol [[niaaaOverdose]].',
          },
        ],
      },
      {
        id: 'after',
        h2: 'After an emergency, and if you are worried about your own drinking',
        blocks: [
          {
            t: 'p',
            x: 'An episode like this is a loud signal, whether it was your friend or you. If it was you, it is worth asking honestly how often you drink to this point. Our guides on [blackouts and Blackout Wednesday](/sobergirl/blackout-wednesday), [the first day without alcohol](/sobergirl/24-hours-sober) and [gray area drinking](/sobergirl/gray-area-drinking) can help you decide what comes next.',
          },
          {
            t: 'p',
            x: 'If you drink heavily every day, do not stop suddenly on your own, because withdrawal can be dangerous too. See the [alcohol withdrawal timeline](/sobergirl/alcohol-withdrawal-timeline) and [delirium tremens](/sobergirl/delirium-tremens).',
          },
        ],
      },
    ],
    faqs: [
      { q: 'What are the signs of alcohol poisoning?', a: 'Confusion or stupor, being unable to wake up, vomiting, seizures, slow breathing (fewer than 8 breaths a minute), irregular breathing, a slow heart rate, clammy pale or bluish skin and a very low body temperature.' },
      { q: 'Can you sleep off alcohol poisoning?', a: 'No. Blood alcohol can keep rising while someone sleeps or is unconscious, and without a gag reflex they can choke on vomit. NIAAA says it is dangerous to assume an unconscious person will be fine.' },
      { q: 'Is alcohol poisoning the same as alcohol overdose?', a: 'Yes. NIAAA says an alcohol overdose is sometimes referred to as alcohol poisoning: so much alcohol in the blood that brain areas controlling breathing, heart rate and temperature start to shut down.' },
      { q: 'What should you do if someone is unconscious from drinking?', a: 'Call 911, stay with them, and roll them onto one side with an ear toward the ground so they do not choke. Give responders the details about the alcohol, other drugs and any health conditions.' },
      { q: 'Do cold showers, coffee or walking help?', a: 'No. NIAAA says cold showers, hot coffee and walking do not reverse the effects of alcohol overdose and could actually make things worse.' },
      { q: 'Can mixing alcohol with medicines cause poisoning at moderate amounts?', a: 'Yes. Combining alcohol with opioids, sleep aids or anti-anxiety medicines, and even some antihistamines, can intensify effects and produce an overdose with even moderate amounts of alcohol.' },
      { q: 'Can blood alcohol keep rising after someone stops drinking?', a: 'Yes. Alcohol still in the stomach and intestine continues to enter the bloodstream, so BAC can keep rising when a person stops drinking or passes out.' },
      { q: 'Who is most at risk of alcohol poisoning?', a: 'Anyone who drinks too much too quickly, especially binge and high-intensity drinkers, and teenagers and young adults. Age, tolerance, sex, speed of drinking, medicines and food all matter.' },
    ],
    related: ['blackout-wednesday', 'how-much-alcohol-is-too-much-for-women', 'alcohol-withdrawal-timeline', 'delirium-tremens', 'how-long-does-alcohol-stay-in-your-system', 'gray-area-drinking', 'alcohol-tolerance', 'alcohol-and-diabetes'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'A private place to track your days', caption: 'If a night went too far, a fresh count starts without judgment. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle and a 10-minute timer', title: 'For the moment before the next drink', caption: 'A 10-minute craving timer. It is not a substitute for emergency care. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Gabapentin for alcohol */
  {
    slug: 'gabapentin-for-alcohol',
    kicker: 'Medicines',
    sources: [],
    metaTitle: 'Gabapentin for Alcohol Use Disorder: Evidence and Risks',
    metaDescription:
      'Gabapentin is used off-label for alcohol use disorder. What the JAMA trial found (27% vs 9% no heavy drinking), who it may help, side effects, misuse risk.',
    h1: 'Gabapentin for alcohol use disorder: what the trials show, who it may help, and the risks',
    dek: 'It is not an approved alcohol medicine, yet doctors prescribe it for drinking more than you might think. Here is what the evidence supports and where it stops.',
    quickAnswer:
      'Gabapentin is used off-label for alcohol use disorder; it is not approved for it. Its approved uses are seizures, nerve pain after shingles and, in an extended-release form, restless legs syndrome [[medGabapentin]]. In a 2020 randomized trial, 27% of adults on gabapentin had no heavy drinking days over 16 weeks versus 9% on placebo, and 18% versus 4% stayed totally abstinent. The benefit was concentrated in people with more withdrawal symptoms before treatment [[anton2020]]. A 2019 Cleveland Clinic review says it should be a second-line option, prescribed only after screening for opioid or other prescription drug misuse [[modestoLowe]].',
    keywords: [
      'gabapentin for alcohol',
      'gabapentin for alcohol use disorder',
      'gabapentin alcohol cravings',
      'gabapentin alcohol withdrawal',
      'does gabapentin help with drinking',
      'gabapentin vs naltrexone',
      'neurontin for alcohol',
      'gabapentin and alcohol side effects',
    ],
    heroAlt: 'A pill bottle and a capsule beside a calendar with sixteen weeks marked and a glass of water',
    sections: [
      {
        id: 'what',
        h2: 'What is gabapentin, and why is it used for alcohol?',
        blocks: [
          {
            t: 'p',
            x: 'Picture the second week after stopping. The worst withdrawal has eased, but sleep is poor, you feel on edge and the evening urge is loud. A doctor who knows a bit about addiction might suggest gabapentin for that stretch, even though it is not on the short list of medicines approved for alcohol.',
          },
          {
            t: 'p',
            x: 'MedlinePlus lists gabapentin as an anticonvulsant used with other medicines for certain seizures in epilepsy, to relieve postherpetic neuralgia (nerve pain after shingles), and, as extended-release tablets, for restless legs syndrome [[medGabapentin]]. Alcohol is not on that list. A Cleveland Clinic review describes it as used off-label for alcohol-related withdrawal, cravings, anxiety and insomnia [[modestoLowe]].',
          },
          {
            t: 'p',
            x: 'The three medicines approved in the US for alcohol use disorder are [naltrexone, acamprosate and disulfiram](/sobergirl/naltrexone-for-alcohol) [[niaaaTreatment]]. Gabapentin sits outside that group, which is why the way it is used and the strength of the evidence both look different.',
          },
        ],
      },
      {
        id: 'evidence',
        h2: 'Does gabapentin work for alcohol? The trial evidence',
        blocks: [
          {
            t: 'p',
            x: 'The best-known test is a double-blind trial in JAMA Internal Medicine in 2020. It enrolled treatment-seeking adults with alcohol use disorder who also met recent withdrawal criteria, and randomized 96 of them to gabapentin (up to 1,200 mg a day) or placebo for 16 weeks, alongside nine short medical management visits. Ninety were evaluable [[anton2020]].',
          },
          {
            t: 'table',
            caption: 'Results of the 2020 JAMA Internal Medicine trial in 90 evaluable adults [[anton2020]].',
            head: ['Outcome over 16 weeks', 'Gabapentin', 'Placebo', 'Number needed to treat'],
            rows: [
              ['No heavy drinking days', '27% (12 of 44)', '9% (4 of 46)', '5.4'],
              ['Total abstinence', '18% (8 of 44)', '4% (2 of 46)', '6.2'],
              ['No heavy drinking days, high-withdrawal group', 'better than placebo', '', '3.1'],
              ['Total abstinence, high-withdrawal group', 'better than placebo', '', '2.7'],
            ],
          },
          figure(
            'gabapentin-for-alcohol-trial',
            'Bar chart of a 2020 trial: no heavy drinking days in 27% on gabapentin versus 9% on placebo, and total abstinence in 18% versus 4%',
            'Gabapentin beat placebo, in a small trial',
            'Anton et al., JAMA Internal Medicine 2020. 90 evaluable adults, 16 weeks.',
          ),
          {
            t: 'p',
            x: 'Two cautions. The trial was small, and the people were mostly white men in an academic outpatient setting [[anton2020]], so it may not predict how you would respond. And the benefit was not even: within the group with low withdrawal symptoms before treatment, there were no significant differences [[anton2020]]. That is why the main message from the trial is about who may benefit, not that gabapentin helps everyone who drinks.',
          },
        ],
      },
      {
        id: 'who',
        h2: 'Who might it suit, and where does it fit?',
        blocks: [
          {
            t: 'p',
            x: 'The 2019 review calls gabapentin well tolerated, with efficacy for mild alcohol withdrawal and early abstinence, but says it should be prescribed only as a second-line alternative to standard therapies [[modestoLowe]]. The 2020 trial points the same way: the people who gained most had more withdrawal symptoms [[anton2020]].',
          },
          {
            t: 'ul',
            items: [
              '**Someone who cannot take naltrexone or acamprosate,** or who has not responded to them, for reasons a doctor can explain. See [naltrexone](/sobergirl/naltrexone-for-alcohol) and [acamprosate](/sobergirl/acamprosate-for-alcohol).',
              '**Someone with prominent early-abstinence symptoms** such as poor sleep, anxiety and restlessness, where the trial results were strongest [[anton2020]] [[modestoLowe]].',
              '**Someone with no history of misusing opioids or other prescription drugs,** since screening for that is advised before prescribing [[modestoLowe]].',
            ],
          },
          {
            t: 'p',
            x: 'Do not use it to manage heavy daily drinking withdrawal on your own. Withdrawal can be dangerous and needs a doctor; see [delirium tremens](/sobergirl/delirium-tremens) for why.',
          },
        ],
      },
      {
        id: 'compare',
        h2: 'Gabapentin vs naltrexone and acamprosate',
        blocks: [
          {
            t: 'table',
            caption: 'These come from different studies with different designs, so treat the numbers as context, not a head-to-head.',
            head: ['', 'Gabapentin', 'Acamprosate', 'Naltrexone (oral, 50 mg)'],
            rows: [
              ['Approved for alcohol use disorder in the US?', 'No (off-label) [[medGabapentin]]', 'Yes [[niaaaTreatment]]', 'Yes [[niaaaTreatment]]'],
              ['Review of many trials?', 'Review and one main trial [[modestoLowe]] [[anton2020]]', '118-trial review, NNT 11 for any drinking [[mcpheeters]]', '118-trial review, NNT 18 for any drinking, 11 for heavy drinking [[mcpheeters]]'],
              ['Where it sits', 'Second-line, per a review [[modestoLowe]]', 'Approved medicine [[niaaaTreatment]]', 'Approved medicine [[niaaaTreatment]]'],
            ],
          },
          {
            t: 'p',
            x: 'The 2023 JAMA review of 118 trials reported numbers needed to treat for acamprosate and oral naltrexone, medicines with at least moderate strength of evidence [[mcpheeters]]. Gabapentin rests on a smaller evidence base, which is part of why guidance puts it behind them.',
          },
        ],
      },
      {
        id: 'risks',
        h2: 'Side effects and misuse risk',
        blocks: [
          {
            t: 'p',
            x: 'MedlinePlus says gabapentin may make you drowsy or dizzy, slow your thinking and cause loss of coordination, so you should not drive until you know how it affects you. It adds that alcohol can add to the drowsiness [[medGabapentin]]. That matters for a medicine used by people who may still drink: the combination can be sedating.',
          },
          {
            t: 'p',
            x: 'MedlinePlus also warns that mental health can change in unexpected ways, including thoughts of suicide, in people taking gabapentin [[medGabapentin]]. Report any new low mood or self-harm thoughts right away; in the US you can call or text 988 [[lifeline988]].',
          },
          {
            t: 'p',
            x: 'The misuse concern is real. The Cleveland Clinic review notes the drug can be misused and recommends screening for opioid or other prescription drug misuse first [[modestoLowe]]. If you have a history of that, tell your doctor and weigh the alternatives.',
          },
        ],
      },
      {
        id: 'ask',
        h2: 'Questions to ask your doctor',
        blocks: [
          {
            t: 'ol',
            items: [
              'Would naltrexone or acamprosate be a better first choice for me?',
              'Do my withdrawal symptoms or sleep problems make gabapentin more likely to help?',
              'What dose, for how long, and how will you stop it?',
              'How does it interact with other medicines I take, and what if I drink while on it?',
              'Given my history, is there any misuse risk I should discuss?',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'Is gabapentin approved for alcohol use disorder?', a: 'No. The FDA-approved alcohol medicines are naltrexone, acamprosate and disulfiram. Gabapentin is used off-label for alcohol, and is approved for seizures, nerve pain after shingles and restless legs syndrome.' },
      { q: 'Does gabapentin reduce alcohol cravings?', a: 'In a 2020 trial, more people on gabapentin had no heavy drinking days (27% vs 9%) and total abstinence (18% vs 4%). The review calls it useful for early abstinence symptoms, but it is second-line.' },
      { q: 'Does gabapentin help with alcohol withdrawal?', a: 'A review says it has shown efficacy for mild alcohol withdrawal and early abstinence. Severe withdrawal needs a doctor and often hospital care, and should not be self-treated.' },
      { q: 'Who benefits most from gabapentin for alcohol?', a: 'In the JAMA trial, people with more withdrawal symptoms before treatment gained the most; there was no significant difference in the low-withdrawal group.' },
      { q: 'Is gabapentin better than naltrexone for alcohol?', a: 'There is no head-to-head proof. Naltrexone and acamprosate have stronger evidence from a 118-trial review and are approved medicines; a review calls gabapentin second-line.' },
      { q: 'Can you drink on gabapentin?', a: 'It is not advisable. MedlinePlus says alcohol can add to the drowsiness gabapentin causes, and the combination can affect coordination and thinking.' },
      { q: 'Can gabapentin be misused?', a: 'Yes. The Cleveland Clinic review notes a misuse potential, especially in people with opioid or other prescription drug misuse, and advises screening before prescribing.' },
      { q: 'How long is gabapentin taken for alcohol in trials?', a: 'The JAMA trial ran 16 weeks at up to 1,200 mg a day with short medical visits. Your own plan, dose and duration should come from your doctor.' },
    ],
    related: ['naltrexone-for-alcohol', 'acamprosate-for-alcohol', 'antabuse', 'how-to-quit-drinking-on-your-own', 'alcohol-withdrawal-timeline', 'sleep-after-quitting-alcohol'],
    shots: [
      { file: 'journal', alt: 'Sober Girl journal screen with a mood check-in and a short note', title: 'Track sleep and mood changes', caption: 'Logging how you feel helps you and your doctor judge whether a medicine is helping. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'See your progress', caption: 'A medicine is one piece; the daily count is another. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Sinclair method */
  {
    slug: 'sinclair-method',
    kicker: 'Medicines',
    sources: [],
    metaTitle: 'Sinclair Method: Does Naltrexone Before Drinking Work?',
    metaDescription:
      'The Sinclair Method takes naltrexone before you drink to cut back. What trials found (27% vs 3%), how it differs from the label, who it suits, the risks.',
    h1: 'The Sinclair Method: how taking naltrexone before you drink is meant to work, and what the evidence says',
    dek: 'Most alcohol treatment asks you to stop first. This one starts with a tablet and a drink. Whether it works depends on what you want and how you use it.',
    quickAnswer:
      'The Sinclair Method (TSM) is a way of using naltrexone only when you are going to drink, rather than every day, to reduce drinking over time instead of stopping at once. Descriptions of the method usually say to take the tablet about an hour before the first drink. It is off-label: MedlinePlus describes naltrexone as a once-a-day medicine for people who have stopped drinking [[medNaltrexone]]. Trial evidence for taking it only as needed is mixed: in one trial, 27% of people on naltrexone with coping-skills therapy had no relapse to heavy drinking versus 3% on placebo [[heinala]], while another found targeted naltrexone helped men but called for additional strategies [[kranzler2009]]. Talk to a doctor before trying it.',
    keywords: [
      'sinclair method',
      'the sinclair method',
      'sinclair method naltrexone',
      'does the sinclair method work',
      'targeted naltrexone',
      'naltrexone before drinking',
      'sinclair method success rate',
      'sinclair method side effects',
    ],
    heroAlt: 'A naltrexone tablet beside a clock showing one hour before a wine glass, with a calendar behind',
    sections: [
      {
        id: 'what',
        h2: 'What is the Sinclair Method?',
        blocks: [
          {
            t: 'p',
            x: 'Imagine you are not ready to quit. You still want a drink on Friday, but you want it to stop running your week. The Sinclair Method is aimed at that person. Instead of taking naltrexone daily and abstaining, you take it shortly before you plan to drink, and keep drinking as you normally would. The idea behind it is that naltrexone blunts alcohol’s rewarding effect, so over months the link between drinking and reward weakens and drinking declines.',
          },
          {
            t: 'p',
            x: 'It is named after the researcher who developed the idea, John D. Sinclair, who is also an author on one of the trials below [[heinala]]. In practice, descriptions commonly say to take naltrexone about an hour before drinking, and to take it before every drinking occasion, because the effect depends on the timing. Those timing details come from how the method is usually described rather than from the trials we cite, so ask your own clinician for dosing.',
          },
        ],
      },
      {
        id: 'label',
        h2: 'How it differs from standard naltrexone use',
        blocks: [
          {
            t: 'table',
            caption: 'MedlinePlus describes the labeled use [[medNaltrexone]]; the Sinclair Method as commonly described.',
            head: ['', 'Standard naltrexone', 'The Sinclair Method'],
            rows: [
              ['Who it is for', 'People who have stopped drinking [[medNaltrexone]]', 'People who still drink and want to cut down'],
              ['When you take it', 'Once a day, around the same time [[medNaltrexone]]', 'Before drinking, as needed'],
              ['Goal', 'Reduce cravings and help control dependence [[medNaltrexone]]', 'Reduce drinking over time'],
              ['Status', 'Labeled use', 'Off-label; ask a doctor'],
            ],
          },
          {
            t: 'p',
            x: 'That gap is why a doctor’s involvement matters. MedlinePlus tells people to continue naltrexone even if they feel well and not to stop without talking to a doctor [[medNaltrexone]], and the targeted approach does neither of those things the same way.',
          },
        ],
      },
      {
        id: 'evidence',
        h2: 'What the trials found',
        blocks: [
          {
            t: 'p',
            x: 'Few trials test the targeted approach directly, and their results are mixed. Here are the main ones.',
          },
          {
            t: 'table',
            caption: 'Key studies on targeted or as-needed naltrexone, and the large review of naltrexone in general.',
            head: ['Study', 'Who and what', 'Result'],
            rows: [
              ['Heinälä et al., 2001 [[heinala]]', '121 non-abstinent outpatients; daily naltrexone for 12 weeks, then only when craving for 20 weeks', 'With coping-skills therapy, 27% had no relapse to heavy drinking over 32 weeks vs 3% on placebo. No benefit over placebo with supportive therapy alone'],
              ['Kranzler et al., 2009 [[kranzler2009]]', '163 people aiming to cut down; daily or targeted naltrexone for 12 weeks', 'Targeted naltrexone reduced drinking in men; authors say more strategies or better medicines are needed'],
              ['Cochrane review, 2010 [[rosnerCochrane]]', '50 trials, 7,793 people, mostly daily naltrexone', 'Heavy-drinking risk fell to 83% of placebo (RR 0.83); effect on return to any drinking (RR 0.96) not significant'],
            ],
          },
          figure(
            'sinclair-method-evidence',
            'Bar chart from a 2001 trial: 27% of people on naltrexone with coping-skills therapy had no relapse to heavy drinking over 32 weeks versus 3% on placebo',
            'The strongest result came with coping skills',
            'Heinälä et al., J Clin Psychopharmacol 2001, 121 outpatients. Targeted medication in weeks 13 to 32.',
          ),
          {
            t: 'p',
            x: 'Three things stand out. First, naltrexone did best when it came with coping-skills therapy, and showed no advantage over placebo with supportive therapy alone [[heinala]]. Second, the effect in the largest review is on heavy drinking, not on stopping entirely [[rosnerCochrane]]. Third, even the authors of the targeted trial in problem drinkers say the effect was modest and men benefited most [[kranzler2009]]. You will see high success figures on websites promoting the method; those usually define success differently from these trials, so compare them with the numbers above.',
          },
        ],
      },
      {
        id: 'safety',
        h2: 'Safety: what to know before you try it',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Opioids.** Naltrexone blocks opioid medicines and street opioids. Taking higher doses to overcome the block can cause serious injury, coma or death, and you should tell any doctor who prescribes for you that you take or took naltrexone [[medNaltrexone]]. If you use opioids or may need an opioid painkiller, discuss this first.',
              '**Liver.** Tell your doctor about kidney or liver disease. Pain in the upper right abdomen, dark urine, light-colored stools or yellow skin or eyes need a call to your doctor right away [[medNaltrexone]].',
              '**Mood.** Naltrexone does not reduce the risk of self-harm. Report new low mood or thoughts of suicide to a doctor immediately; in the US call or text 988 [[medNaltrexone]] [[lifeline988]].',
              '**Common side effects** include nausea, vomiting, stomach pain, headache, dizziness, anxiety and trouble sleeping [[medNaltrexone]]. In the Cochrane review, nausea and daytime sleepiness were the main ones [[rosnerCochrane]].',
              '**Dependence.** If you drink heavily every day, do not suddenly cut back on your own; withdrawal can be dangerous. See [delirium tremens](/sobergirl/delirium-tremens).',
            ],
          },
        ],
      },
      {
        id: 'who',
        h2: 'Who might it suit, and who should look elsewhere',
        blocks: [
          {
            t: 'p',
            x: 'It may suit someone whose goal is to drink less rather than to stop, who has no opioid use, is willing to take a tablet before every drinking occasion, and has a clinician who will prescribe and monitor it. It is a poor fit if you want to be fully sober, since the daily labeled use and a recovery-first plan are built for that, if you drink so heavily that you are physically dependent, or if you cannot reliably take it beforehand.',
          },
          {
            t: 'p',
            x: 'If your goal is to stop, our guides to [naltrexone, acamprosate and Antabuse](/sobergirl/naltrexone-for-alcohol), [acamprosate](/sobergirl/acamprosate-for-alcohol) and [quitting on your own](/sobergirl/how-to-quit-drinking-on-your-own) are the better next reads. If you want to cut back without medication, see [mindful drinking](/sobergirl/mindful-drinking) and [moderation management](/sobergirl/moderation-management).',
          },
        ],
      },
    ],
    faqs: [
      { q: 'What is the Sinclair Method?', a: 'A way of using naltrexone only when you plan to drink, usually described as taking it about an hour beforehand, to reduce drinking over time rather than stop at once. It is an off-label use.' },
      { q: 'Does the Sinclair Method work?', a: 'Evidence is mixed. One trial found 27% of people on targeted naltrexone with coping-skills therapy had no relapse to heavy drinking vs 3% on placebo; another found it helped men but needed extra strategies.' },
      { q: 'Is the Sinclair Method approved?', a: 'The labeled use of naltrexone is daily dosing for people who have stopped drinking. Taking it only before drinking is off-label, so it needs a doctor’s agreement.' },
      { q: 'Can you take naltrexone only when you drink?', a: 'Some trials tested taking it only when craving or in high-risk situations, but the labeled use is once a day. Ask your doctor, and do not change the dosing on your own.' },
      { q: 'What are the side effects of naltrexone?', a: 'Nausea, vomiting, stomach pain, headache, dizziness, anxiety and sleep trouble are common. Liver warning signs and low mood need a call to your doctor right away.' },
      { q: 'Can you use the Sinclair Method if you take opioids?', a: 'No. Naltrexone blocks opioids, and taking higher doses to overcome the block can cause serious injury, coma or death. Tell your doctor about any opioid medicine you use.' },
      { q: 'Does the Sinclair Method help you quit drinking completely?', a: 'It is designed to reduce drinking, not to stop it. The large Cochrane review found a clear effect on heavy drinking but not a significant one on return to any drinking.' },
      { q: 'Is the Sinclair Method safe if I drink heavily every day?', a: 'Not on your own. Daily heavy drinkers can have dangerous withdrawal if they stop or cut back suddenly, so plan any change with a doctor.' },
    ],
    related: ['naltrexone-for-alcohol', 'acamprosate-for-alcohol', 'antabuse', 'mindful-drinking', 'moderation-management', 'how-to-quit-drinking-on-your-own'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Track drinking days, not just streaks', caption: 'Seeing your own pattern helps whichever route you choose. Example data.' },
      { file: 'journal', alt: 'Sober Girl journal screen with a mood check-in and a short note', title: 'Note how you feel on a plan', caption: 'A short log helps you and your doctor see what is working. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Does alcohol cause cancer */
  {
    slug: 'does-alcohol-cause-cancer',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Does Alcohol Cause Cancer? Types, Risk by Drinks a Day',
    metaDescription:
      'Yes. Alcohol is a Group 1 carcinogen linked to at least six cancers. Risk by drinks a day for women and men, how it works, and what happens when you quit.',
    h1: 'Does alcohol cause cancer? The cancers it is linked to, and how much risk each drink adds',
    dek: 'The glass of wine with dinner is the drink most people assume is harmless. The evidence on cancer is more specific than that, and more useful than a scare.',
    quickAnswer:
      'Yes. Alcohol is classified as a Group 1 carcinogen by the International Agency for Research on Cancer, with sufficient evidence that it causes cancers of the mouth, throat, voice box, esophagus and liver, and it is also linked to breast and colorectal cancers [[nciAlcohol]]. Alcohol caused about 5% of US cancer cases (nearly 100,000) and about 4% of cancer deaths (nearly 25,000) in 2019 [[nciAlcohol]]. Risk rises with how much you drink, and even light drinkers have some added risk: women who have one drink a day have a higher breast cancer risk than those who drink less than one a week [[nciAlcohol]]. It may take years for risk to fall after you stop, but it is never too late [[nciAlcohol]].',
    keywords: [
      'does alcohol cause cancer',
      'alcohol and cancer',
      'alcohol cancer risk',
      'alcohol and breast cancer',
      'how much alcohol increases cancer risk',
      'is any amount of alcohol safe',
      'alcohol carcinogen',
      'does quitting alcohol reduce cancer risk',
    ],
    heroAlt: 'A wine glass beside a simple chart with a rising line and a small ribbon',
    sections: [
      {
        id: 'answer',
        h2: 'Does alcohol cause cancer?',
        blocks: [
          {
            t: 'p',
            x: 'Most people have never seen alcohol on a cancer-risk list, because the message on labels and in ads goes the other way. The scientific position is clear. The National Cancer Institute (NCI) says there is strong scientific evidence that drinking alcohol can cause cancer. The International Agency for Research on Cancer classified alcohol as a Group 1 carcinogen in 1987, and the US National Toxicology Program has listed alcoholic beverages as a known human carcinogen since 2000 [[nciAlcohol]].',
          },
          {
            t: 'p',
            x: 'In numbers, alcohol was responsible for about 5% of the 1.8 million cancers diagnosed in the US in 2019, nearly 100,000 cases, and about 4% of the 600,000 cancer deaths, nearly 25,000 [[nciAlcohol]]. A US standard drink is 14 grams of pure alcohol, the amount in a 12 oz beer, a 5 oz glass of wine or a 1.5 oz shot [[nciAlcohol]].',
          },
        ],
      },
      {
        id: 'types',
        h2: 'Which cancers are linked to alcohol?',
        blocks: [
          {
            t: 'table',
            caption: 'How much more likely each cancer is in drinkers than in non-drinkers (relative risk), from NCI [[nciAlcohol]].',
            head: ['Cancer', 'Light drinkers', 'Moderate drinkers', 'Heavy drinkers'],
            rows: [
              ['Mouth and throat', '1.1 times as likely', '', '5 times as likely'],
              ['Voice box (larynx)', '0.9 times', '', '2.6 times'],
              ['Esophagus (squamous cell)', '1.3 times', '', '5 times'],
              ['Liver', '', '', '2 times'],
              ['Breast', '1.04 times', '1.23 times', '1.6 times'],
              ['Colorectal', '', '1.2 to 1.5 times (moderate to heavy)', ''],
            ],
          },
          {
            t: 'p',
            x: 'NCI also says some evidence links alcohol to melanoma and to cancers of the pancreas, prostate and stomach. For bladder, ovarian and uterine cancers, no association has been found or the evidence is inconsistent, and some studies find lower risk of kidney and thyroid cancers and non-Hodgkin lymphoma in drinkers, although far fewer cases are involved than those caused by alcohol [[nciAlcohol]].',
          },
          {
            t: 'p',
            x: 'Relative risk alone can mislead. NCI explains that for a rare cancer, even a large relative risk may be a small change in actual chance, while for a common cancer like breast cancer a small relative risk can mean a large absolute risk [[nciAlcohol]]. The absolute numbers below show what that looks like.',
          },
        ],
      },
      {
        id: 'absolute',
        h2: 'How much risk does each drink add? Absolute numbers',
        blocks: [
          {
            t: 'p',
            x: 'The Surgeon General’s advisory, using Australian data recalculated for US drinks, gives the number of people out of 100 who will develop an alcohol-related cancer at different drinking levels, as reported by NCI [[nciAlcohol]]:',
          },
          {
            t: 'table',
            caption: 'Alcohol-related cancers per 100 people, by drinks per day, from the Surgeon General’s advisory as reported by NCI [[nciAlcohol]].',
            head: ['Drinking level', 'Women (per 100)', 'Men (per 100)'],
            rows: [
              ['Less than 1 drink a week', 'about 17', '10'],
              ['1 drink a day', 'about 19 (up 2)', '11 (up 1)'],
              ['2 drinks a day', 'about 22 (up 5)', '13 (up 3)'],
            ],
          },
          figure(
            'does-alcohol-cause-cancer-absolute',
            'Bar chart of alcohol-related cancers per 100 people: women about 17 at under one drink a week, 19 at one a day and 22 at two a day; men 10, 11 and 13',
            'Each daily drink adds a few cases per 100',
            'Surgeon General’s advisory as reported by the National Cancer Institute. Absolute risk, US standard drinks.',
          ),
          {
            t: 'p',
            x: 'So one drink a day raises a woman’s absolute risk of an alcohol-related cancer by about 2 in 100 and two drinks a day by about 5 in 100, and a man’s by about 1 and 3 in 100 [[nciAlcohol]]. Across millions of drinkers those small steps add up, and they come on top of any other risks you carry.',
          },
        ],
      },
      {
        id: 'how',
        h2: 'How does alcohol cause cancer?',
        blocks: [
          {
            t: 'p',
            x: 'NCI describes several routes researchers have proposed [[nciAlcohol]]:',
          },
          {
            t: 'ul',
            items: [
              '**Acetaldehyde.** The body breaks alcohol down into acetaldehyde, a toxic chemical and probable human carcinogen that can damage DNA and proteins.',
              '**Oxidative damage.** Alcohol generates reactive oxygen species that can damage DNA, proteins and fats.',
              '**Nutrients.** Alcohol impairs the body’s ability to break down and absorb nutrients linked to lower cancer risk, including folate and vitamins A, C, D and E.',
              '**Easier absorption of other carcinogens,** such as chemicals from cigarette smoke, in the mouth and throat.',
              '**Higher estrogen,** which at high levels can cause breast cancer.',
            ],
          },
          {
            t: 'p',
            x: 'Alcohol and tobacco together are worse than either alone. For oral and throat cancers the harms are multiplicative, greater than adding the two together [[nciAlcohol]]. Genes matter too. Many people of East Asian descent carry a variant that lets acetaldehyde build up, causing flushing and palpitations; most of them drink little and so have a low risk, but those who drink despite it face a higher risk [[nciAlcohol]]. See [alcohol flush reaction](/sobergirl/alcohol-flush-reaction).',
          },
        ],
      },
      {
        id: 'quit',
        h2: 'Does quitting or cutting down lower the risk?',
        blocks: [
          {
            t: 'p',
            x: 'NCI says it may take years for the risks of cancer to return to those of never drinkers, but it is never too late to stop drinking and reduce the risks [[nciAlcohol]]. The risk climbs with amount, so even partial cuts help: the table above shows that going from two drinks a day to one lowers the figure for women from about 22 to about 19 per 100, and from 13 to 11 for men [[nciAlcohol]].',
          },
          {
            t: 'p',
            x: 'This is why NCI notes that a recent Surgeon General’s advisory called for reconsidering the US drinking limits because of cancer risk at or below the guideline levels [[nciAlcohol]]. The Dietary Guidelines still say that people who do not drink should not start for any reason, and that those who drink should keep to two drinks or fewer a day for men and one or fewer for women [[nciAlcohol]].',
          },
          {
            t: 'p',
            x: 'If you want to act on this, [the benefits of quitting alcohol](/sobergirl/benefits-of-quitting-alcohol), [how much alcohol is too much](/sobergirl/how-much-alcohol-is-too-much-for-women), [alcohol and weight](/sobergirl/alcohol-weight-loss-calculator) and [mindful drinking](/sobergirl/mindful-drinking) cover the practical steps. If you are having cancer treatment, check with your health care team about alcohol [[nciAlcohol]]; a doctor can also tell you how this fits your own history.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Does alcohol cause cancer?', a: 'Yes. Alcohol is an IARC Group 1 carcinogen and a known human carcinogen in the US. It is linked to cancers of the mouth, throat, voice box, esophagus, liver, breast and colon and rectum.' },
      { q: 'Is any amount of alcohol safe for cancer risk?', a: 'Risk rises with amount, but even light drinkers have some added risk for certain cancers; for example, women who have one drink a day have a higher breast cancer risk than those who drink less than one a week.' },
      { q: 'How many cancers does alcohol cause each year?', a: 'About 5% of US cancer cases (nearly 100,000) and about 4% of cancer deaths (nearly 25,000) in 2019 were attributed to alcohol, according to the National Cancer Institute.' },
      { q: 'How does alcohol raise cancer risk?', a: 'Mainly by breaking down into acetaldehyde, which damages DNA, and through oxidative damage, lower nutrient absorption, easier entry of other carcinogens and higher estrogen.' },
      { q: 'What counts as one drink when measuring cancer risk?', a: 'A US standard drink holds 14 grams of pure alcohol: a 12 oz beer, an 8 to 10 oz malt liquor, a 5 oz glass of wine or a 1.5 oz shot of 80-proof liquor, according to NCI.' },
      { q: 'Does quitting alcohol reduce cancer risk?', a: 'It may take years for risk to return to that of never drinkers, but NCI says it is never too late to stop drinking and reduce the risks.' },
      { q: 'Is drinking and smoking worse than either alone?', a: 'Yes. For cancers of the mouth, throat, voice box and esophagus, the combined harm is multiplicative, greater than the sum of the two.' },
      { q: 'How much does one drink a day raise the risk?', a: 'About 2 extra alcohol-related cancers per 100 women and 1 per 100 men compared with drinking less than one a week; two a day adds about 5 per 100 women and 3 per 100 men.' },
    ],
    related: ['benefits-of-quitting-alcohol', 'how-much-alcohol-is-too-much-for-women', 'alcohol-flush-reaction', 'alcohol-weight-loss-calculator', 'mindful-drinking', 'alcohol-and-blood-pressure', 'alcohol-and-gout', 'alcohol-and-diabetes'],
    shots: [
      { file: 'benefits', alt: 'Sober Girl benefits screen showing what changes over time without alcohol', title: 'What changes without alcohol', caption: 'A plain list of what to expect as the days add up. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Count the days you cut back', caption: 'Fewer drinks and more days off both help. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Alcoholic ketoacidosis */
  {
    slug: 'alcoholic-ketoacidosis',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Alcoholic Ketoacidosis: Symptoms, Causes, Treatment',
    metaDescription:
      'Alcoholic ketoacidosis is an emergency after heavy drinking with little food: vomiting, belly pain, fast breathing. Symptoms, causes, hospital treatment.',
    h1: 'Alcoholic ketoacidosis: the emergency that follows heavy drinking and not eating',
    dek: 'It is less well known than withdrawal or alcohol poisoning, and it is often missed. This is what it is, who gets it, and why it needs a hospital.',
    quickAnswer:
      'Alcoholic ketoacidosis is a buildup of ketones, which are acids the body makes when it breaks down fat for energy, in the blood because of alcohol use. It is caused by very heavy drinking and most often happens in a malnourished person who drinks large amounts of alcohol every day [[medAka]]. Symptoms include nausea and vomiting, abdominal pain, deep and rapid breathing, agitation or confusion, fatigue and signs of dehydration [[medAka]]. It can be life-threatening and needs emergency medical care, usually in a hospital and often in intensive care [[medAka]]. In one multi-center review of emergency visits, it complicated 11% to 26% of alcohol-related visits depending on the definition, and was often not diagnosed [[sidlak]].',
    keywords: [
      'alcoholic ketoacidosis',
      'alcoholic ketoacidosis symptoms',
      'alcoholic ketoacidosis treatment',
      'alcoholic ketoacidosis causes',
      'AKA alcohol',
      'ketoacidosis from alcohol',
      'alcoholic ketoacidosis vs diabetic ketoacidosis',
      'can alcohol cause ketoacidosis',
    ],
    heroAlt: 'A hospital IV bag and drip beside a glass and an empty plate, with a warning triangle',
    sections: [
      {
        id: 'what',
        h2: 'What is alcoholic ketoacidosis?',
        blocks: [
          {
            t: 'p',
            x: 'A typical story goes like this: several days of heavy drinking, almost no food, then vomiting that will not stop and abdominal pain that gets worse. The person cannot keep anything down, breathing becomes deep and fast, and they end up in the emergency room. That sequence is how alcoholic ketoacidosis (AKA) often presents.',
          },
          {
            t: 'p',
            x: 'MedlinePlus defines it as a buildup of ketones in the blood due to alcohol use. Ketones are a type of acid that form when the body breaks down fat for energy, and the condition is an acute form of metabolic acidosis, too much acid in the body fluids [[medAka]]. It is caused by alcohol, not by diabetes or diet, so the cause is what separates it from other forms of ketoacidosis.',
          },
        ],
      },
      {
        id: 'causes',
        h2: 'Causes and who is at risk',
        blocks: [
          {
            t: 'p',
            x: 'AKA is caused by very heavy alcohol use. It most often occurs in a malnourished person who drinks large amounts of alcohol every day [[medAka]]. The two ingredients that matter are heavy drinking and not eating, and the second is easy to miss: people who are drinking heavily often eat little. That is also why preventing it comes down to limiting how much you drink [[medAka]].',
          },
          {
            t: 'p',
            x: 'It sits among the other serious alcohol emergencies we cover: [alcohol poisoning](/sobergirl/alcohol-poisoning-symptoms), where breathing slows, and [delirium tremens](/sobergirl/delirium-tremens), a severe form of withdrawal. Treatment of AKA includes medicines to prevent alcohol withdrawal [[medAka]], a sign of how closely these problems are linked.',
          },
        ],
      },
      {
        id: 'symptoms',
        h2: 'Symptoms of alcoholic ketoacidosis',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Nausea and vomiting,** and loss of appetite',
              '**Abdominal pain**',
              '**Deep, labored, rapid breathing**',
              '**Agitation or confusion,** and a changed level of alertness that may lead to coma',
              '**Fatigue and slow movements**',
              '**Dehydration signs:** dizziness, lightheadedness and thirst',
            ],
          },
          {
            t: 'p',
            x: 'These are the symptoms MedlinePlus lists [[medAka]]. None is specific to AKA, which is why it is easy to mistake for something else. If you or someone else has these symptoms after heavy drinking, seek emergency medical help [[medAka]].',
          },
          {
            t: 'table',
            caption: 'Three alcohol emergencies that can look alike. Only a clinician can tell them apart.',
            head: ['', 'Alcoholic ketoacidosis', 'Alcohol poisoning', 'Delirium tremens'],
            rows: [
              ['When', 'After days of heavy drinking with little food [[medAka]]', 'Too much alcohol too fast; BAC keeps rising [[niaaaOverdose]]', 'Usually 48 to 96 hours after the last drink [[medlineDT]]'],
              ['Typical signs', 'Vomiting, abdominal pain, deep fast breathing [[medAka]]', 'Slow breathing, cannot wake, vomiting, bluish skin [[niaaaOverdose]]', 'Confusion, hallucinations, fever, tremors [[medlineDT]]'],
              ['What to do', 'Emergency care [[medAka]]', 'Call 911 [[niaaaOverdose]]', 'Emergency care, hospital stay [[medlineDT]]'],
            ],
          },
          figure(
            'alcoholic-ketoacidosis-signs',
            'Three cards: alcoholic ketoacidosis follows very heavy drinking with little food; symptoms include vomiting, abdominal pain and deep fast breathing; it needs emergency hospital care',
            'Alcoholic ketoacidosis in three lines',
            'From MedlinePlus (reviewed May 2025) and a 2026 emergency department chart review. Not medical advice.',
          ),
        ],
      },
      {
        id: 'diagnosis',
        h2: 'How doctors diagnose it',
        blocks: [
          {
            t: 'p',
            x: 'MedlinePlus lists the usual tests: arterial blood gases to measure acid and oxygen levels, a blood alcohol level, blood chemistries and liver function tests, a complete blood count, a clotting test (prothrombin time), a toxicology study to look for other poisons, and urine ketones [[medAka]].',
          },
          {
            t: 'p',
            x: 'It is under-recognized. In a 2026 multi-center chart review of 905 emergency visits with alcohol-related complaints, 26% had an elevated anion gap, a marker of acidosis, and using a stricter definition (ketones in the urine plus acidosis) 11% had AKA. The author concludes AKA complicates 11% to 26% of alcohol-related emergency visits and that the diagnosis was infrequent [[sidlak]]. If you go to a hospital after a binge with little food, say so; it helps staff look for it.',
          },
        ],
      },
      {
        id: 'treatment',
        h2: 'How is it treated?',
        blocks: [
          {
            t: 'p',
            x: 'Treatment usually means intravenous fluids (a salt and sugar solution), frequent blood tests, and vitamin supplements for malnutrition. People are usually admitted to hospital, often to the intensive care unit. Alcohol use is stopped to help recovery, and medicines may be given to prevent alcohol withdrawal symptoms [[medAka]].',
          },
          {
            t: 'p',
            x: 'Prompt medical attention improves the overall outlook, and how severe the drinking is and whether there is liver disease or other problems also affect it [[medAka]]. Complications can include coma and seizures, gastrointestinal bleeding, an inflamed pancreas (pancreatitis) and pneumonia, and the condition can be life-threatening [[medAka]].',
          },
        ],
      },
      {
        id: 'prevent',
        h2: 'Preventing it, and what to do after',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Limit how much you drink.** MedlinePlus says this is how to prevent it [[medAka]].',
              '**Do not drink heavily on an empty stomach for days.** Malnutrition is part of the picture [[medAka]].',
              '**Do not stop suddenly on your own** if you drink heavily every day; plan with a doctor, since withdrawal can be dangerous too [[medline]].',
              '**Ask about support.** After an emergency like this, [medicines that help you cut down or stop](/sobergirl/naltrexone-for-alcohol) and the guide to [quitting on your own](/sobergirl/how-to-quit-drinking-on-your-own) are the next step.',
            ],
          },
          { t: 'callout', kind: 'safety', title: 'If you drink heavily every day', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      { q: 'What is alcoholic ketoacidosis?', a: 'A buildup of ketones, acids the body makes when it breaks down fat for energy, in the blood caused by very heavy alcohol use, usually in a malnourished person who drinks large amounts every day.' },
      { q: 'What are the symptoms of alcoholic ketoacidosis?', a: 'Nausea and vomiting, abdominal pain, deep and rapid breathing, agitation or confusion, fatigue, loss of appetite and signs of dehydration such as dizziness and thirst.' },
      { q: 'Is alcoholic ketoacidosis an emergency?', a: 'Yes. It can be life-threatening. If you or someone else has symptoms after heavy drinking, seek emergency medical help.' },
      { q: 'How is alcoholic ketoacidosis treated?', a: 'In hospital, often intensive care, with intravenous salt and sugar fluids, frequent blood tests, vitamins, and medicines to prevent alcohol withdrawal symptoms. Alcohol is stopped to help recovery.' },
      { q: 'Is alcoholic ketoacidosis the same as diabetic ketoacidosis?', a: 'No. Alcoholic ketoacidosis is caused by very heavy drinking, often with little food, not by diabetes. Doctors use blood and urine tests, including ketones and blood gases, to find the cause.' },
      { q: 'How common is alcoholic ketoacidosis?', a: 'A 2026 multi-center review found it complicated 11% to 26% of alcohol-related emergency visits, depending on how strictly it was defined, and that it was often not diagnosed.' },
      { q: 'Who is most at risk of alcoholic ketoacidosis?', a: 'People who drink very heavily and daily, especially those who are malnourished or eat little while drinking.' },
      { q: 'How can you prevent alcoholic ketoacidosis?', a: 'Limiting how much you drink prevents it. If you drink heavily every day, talk to a doctor about stopping safely rather than stopping suddenly on your own.' },
    ],
    related: ['alcohol-poisoning-symptoms', 'delirium-tremens', 'alcohol-withdrawal-timeline', 'how-to-quit-drinking-on-your-own', 'liver-recovery-after-quitting-alcohol', 'alcohol-shakes'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Track your days once you are safe', caption: 'After medical care, a daily count helps keep your next steps in view. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle and a 10-minute timer', title: 'A timer for hard moments', caption: 'A 10-minute craving timer. It is not a substitute for medical care. Example data.' },
    ],
  },
];
