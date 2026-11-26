import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, figure } from './shared';

// Wave 7 (7 November 2026). Targets from the DataForSEO pull of the same day (US, monthly):
// delirium tremens 49,500; acamprosate 33,100; antabuse 18,100; hangover cure 12,100.
// These are the high-volume gaps left after the competitor review. Each page opens with a real-life
// moment, answers in the first lines, then shows the evidence. We state no figure we could not read:
// no mortality percentage for delirium tremens (the MedlinePlus and AAFP pages give none).

export const WAVE7_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ Delirium tremens */
  {
    slug: 'delirium-tremens',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Delirium Tremens (DTs): Symptoms, Timeline and Treatment',
    metaDescription:
      'Delirium tremens is a medical emergency: confusion, hallucinations, fever and seizures, often 48 to 96 hours after the last drink. Signs, risks, treatment.',
    h1: 'Delirium tremens: what the DTs are, when they start, and why they need a hospital',
    dek: 'It is the severe end of alcohol withdrawal, and the part that most people have never been told about. Here is what it looks like, who is at risk, and what to do.',
    quickAnswer:
      'Delirium tremens (the DTs) is the most severe form of alcohol withdrawal: sudden confusion, hallucinations, fever, a racing heart and body tremors. It usually starts 48 to 96 hours after the last drink, and sometimes 7 to 10 days after [[medlineDT]]. It is a medical emergency that needs a hospital stay, and it can be life-threatening [[medlineDT]]. It is most common after months or years of heavy daily drinking, especially in people who have had withdrawal before [[medlineDT]]. If you drink heavily every day, do not stop suddenly on your own; talk to a doctor first.',
    keywords: [
      'delirium tremens',
      'delirium tremens symptoms',
      'dts alcohol',
      'what are the dts',
      'delirium tremens timeline',
      'delirium tremens treatment',
      'alcohol withdrawal delirium',
    ],
    heroAlt: 'A bedside clock showing late night beside a glass of water, with a warning triangle and a phone ready to call for help',
    sections: [
      {
        id: 'what',
        h2: 'What are delirium tremens?',
        blocks: [
          {
            t: 'p',
            x: 'Imagine someone who has had a drink every day for years decides to stop, cold, on a Sunday. Monday is shaky and sweaty. By Wednesday night they are sure there are people in the corner of the room, they do not know what day it is, and their heart is pounding. That is not a bad hangover. That is what doctors call delirium tremens.',
          },
          {
            t: 'p',
            x: 'MedlinePlus describes delirium tremens as a severe form of alcohol withdrawal with sudden and severe changes in mental function or the nervous system [[medlineDT]]. The American Family Physician review puts it in stages: mild withdrawal (anxiety, tremor, trouble sleeping), moderate (sweating, higher blood pressure, mild confusion), and stage 3, delirium tremens, with disorientation, impaired attention, hallucinations and seizures [[aafpAws]].',
          },
          {
            t: 'p',
            x: 'It does not come out of nowhere. The earlier stages can progress quickly when withdrawal is untreated or undertreated, which is why a mild start is not a reason to relax if you were drinking heavily [[aafpAws]]. For the full hour-by-hour picture, see the [alcohol withdrawal timeline](/sobergirl/alcohol-withdrawal-timeline).',
          },
        ],
      },
      {
        id: 'timeline',
        h2: 'When do the DTs start?',
        blocks: [
          {
            t: 'table',
            caption: 'Typical timing after the last drink. Everyone is different, so treat these as ranges, not a schedule.',
            head: ['What', 'When it usually happens', 'Source'],
            rows: [
              ['First withdrawal symptoms (shakes, sweating, nausea)', '6 to 24 hours', 'AAFP [[aafpAws]]'],
              ['Seizures', 'Most common 12 to 48 hours; can happen without other symptoms', 'MedlinePlus [[medlineDT]]'],
              ['Delirium tremens', 'Most often 48 to 96 hours; can be 7 to 10 days', 'MedlinePlus [[medlineDT]]'],
            ],
          },
          figure(
            'delirium-tremens-signs',
            'Three cards: delirium tremens usually starts 48 to 96 hours after the last drink; confusion, hallucinations, fever or a seizure mean call 911; treatment needs a hospital stay',
            'The DTs in three lines',
            'Timing and treatment from MedlinePlus and American Family Physician. Not medical advice.',
          ),
          {
            t: 'p',
            x: 'The timing catches people out. The shakes of day one can ease, and then the most dangerous part arrives days later. Up to a third of people with withdrawal who have a related seizure go on to develop delirium tremens [[aafpAws]], so a seizure on its own is itself a reason to get help.',
          },
        ],
      },
      {
        id: 'signs',
        h2: 'Symptoms of delirium tremens',
        blocks: [
          {
            t: 'p',
            x: 'Symptoms can get worse quickly. MedlinePlus lists these [[medlineDT]]:',
          },
          {
            t: 'ul',
            items: [
              'Sudden, severe confusion (delirium) and changes in mental function',
              'Seeing or feeling things that are not really there (hallucinations)',
              'Fever, heavy sweating, rapid breathing and a rapid or irregular heartbeat',
              'Body tremors, agitation, restlessness, excitement or fear',
              'Sensitivity to light, sound and touch',
              'Seizures, most often in the first 12 to 48 hours',
              'Deep sleep that lasts for a day or longer',
            ],
          },
          {
            t: 'p',
            x: 'One detail is worth knowing if you are looking after someone: the hallucinations are mostly visual, and they are distressing but not dangerous in themselves. The risks come from the seizures, the fever and the heart rhythm [[aafpAws]].',
          },
        ],
      },
      {
        id: 'risk',
        h2: 'Who is at risk?',
        blocks: [
          {
            t: 'p',
            x: 'MedlinePlus says delirium tremens is especially common in people who drink about 4 to 5 pints of wine, 7 to 8 pints of beer or a pint of liquor every day for several months, and in people who have used alcohol for more than 10 years. It most often happens in people with a history of alcohol withdrawal, and not eating enough while drinking adds to the risk. A head injury, infection or illness can trigger it too [[medlineDT]].',
          },
          {
            t: 'p',
            x: 'The American Family Physician review lists the risk factors as sustained heavy drinking, age over 30, more days since the last drink, and a previous episode of delirium tremens [[aafpAws]]. A past episode matters most: if you have had the DTs or a withdrawal seizure before, plan any change in your drinking with a doctor.',
          },
          { t: 'callout', kind: 'safety', title: 'Do not stop suddenly if you drink every day', x: SAFETY_WITHDRAWAL },
        ],
      },
      {
        id: 'treatment',
        h2: 'How are the DTs treated?',
        blocks: [
          {
            t: 'p',
            x: 'The goals are to save the person’s life, relieve symptoms and prevent complications. A hospital stay is needed. The team checks vital signs and blood tests such as electrolyte levels, and gives medicines to keep the person calm and sedated until the DTs pass and to treat seizures, anxiety or tremors [[medlineDT]].',
          },
          {
            t: 'p',
            x: 'Benzodiazepines are the standard medicines for withdrawal: they reduce symptoms and can prevent withdrawal seizures [[aafpAws]]. Mild and moderate withdrawal can sometimes be managed as an outpatient, but severe symptoms, a high risk of complications, or serious psychiatric or medical problems call for inpatient care [[aafpAws]]. If you go to a hospital for any other reason, tell the staff you have been drinking heavily so they can watch for withdrawal [[medlineDT]].',
          },
          {
            t: 'p',
            x: 'After recovery, long-term treatment starts: a period with no alcohol, counseling and support groups [[medlineDT]]. [Medicines that help you stay stopped](/sobergirl/naltrexone-for-alcohol) are part of that conversation too.',
          },
        ],
      },
      {
        id: 'next',
        h2: 'If you want to stop drinking safely',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Tell a doctor how much you really drink,** and whether you have had shakes, seizures or hallucinations when you went without. They can plan a safe taper or supervised withdrawal.',
              '**Do not do it alone in the first days** if you drink every day. Ask someone to be with you or to check in often.',
              '**Know the emergency signs:** seizure, fever, severe confusion or hallucinations. Call 911 or your local emergency number [[medlineDT]].',
              '**Find treatment:** NIAAA explains how to find and get help for alcohol problems [[niaaaTreatment]].',
              '**Track your days after you are through withdrawal.** The Sober Girl app counts your days and has a craving timer for the hard moments.',
            ],
          },
        ],
      },
      {
        id: 'vs',
        h2: 'Delirium tremens vs ordinary alcohol withdrawal',
        blocks: [
          {
            t: 'p',
            x: 'Most withdrawal is not delirium tremens, and most people who go through it do not reach the DTs. The difference is how far it goes. The American Family Physician review sorts alcohol withdrawal into three stages, and the DTs sit at the top [[aafpAws]].',
          },
          {
            t: 'table',
            caption: 'Stages of alcohol withdrawal syndrome, from the American Family Physician review [[aafpAws]].',
            head: ['Stage', 'What it looks like'],
            rows: [
              ['1 (mild)', 'Anxiety, tremor, insomnia, headache, palpitations, stomach upset'],
              ['2 (moderate)', 'Mild symptoms plus sweating, higher blood pressure, fast breathing and heart rate, confusion, mild fever'],
              ['3 (delirium tremens)', 'Moderate symptoms plus disorientation, impaired attention, visual or auditory hallucinations, seizures'],
            ],
          },
          {
            t: 'p',
            x: 'The point of the table is that progression can be fast. Going from stage 1 or 2 to stage 3 can happen quickly without treatment [[aafpAws]]. A mild first day does not guarantee a mild third day. If you are not sure which stage you or someone else is in, treat the uncertainty as a reason to call a doctor.',
          },
        ],
      },
      {
        id: 'diagnosis',
        h2: 'How doctors check for it',
        blocks: [
          {
            t: 'p',
            x: 'Delirium tremens is a medical emergency, so a health care provider starts with a physical exam. MedlinePlus lists the signs they look for: heavy sweating, an increased startle reflex, an irregular heartbeat, problems with eye muscle movement, rapid breathing, a rapid heart rate and rapid muscle tremors [[medlineDT]].',
          },
          {
            t: 'p',
            x: 'Tests that may follow include blood magnesium and phosphate levels, a comprehensive metabolic panel, an electrocardiogram (ECG), an electroencephalogram (EEG) and a toxicology screen to check for other drugs [[medlineDT]]. In the American Family Physician review, clinicians also use a validated scoring tool such as the CIWA-Ar to rate how severe withdrawal is [[aafpAws]].',
          },
        ],
      },
      {
        id: 'complications',
        h2: 'Complications and what can linger',
        blocks: [
          {
            t: 'p',
            x: 'The risks go beyond the delirium itself. MedlinePlus lists injury from falls during seizures, injury to yourself or others caused by an altered mental state, an irregular heartbeat that may be life-threatening, and seizures [[medlineDT]]. Heavy drinking can also leave other conditions that need treatment on their own, including heart muscle disease, liver disease, nerve and brain damage, and Wernicke-Korsakoff syndrome, a serious brain disease caused by a lack of vitamin B1 [[medlineDT]].',
          },
          {
            t: 'p',
            x: 'Recovery does not always end when the delirium does. Some symptoms linked to alcohol withdrawal can last a year or more, including mood swings, tiredness and trouble sleeping [[medlineDT]]. That is worth knowing in advance: a rough first few months is common, and it is a reason to keep support in place rather than a sign that something has gone wrong. Our pages on [sleep after quitting alcohol](/sobergirl/sleep-after-quitting-alcohol) and the [first month of sobriety](/sobergirl/30-days-sober) cover what to expect.',
          },
        ],
      },
      {
        id: 'prevent',
        h2: 'How to lower your risk',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Get prompt treatment for withdrawal symptoms.** MedlinePlus lists this as the main way to prevent the DTs, along with avoiding or reducing alcohol [[medlineDT]].',
              '**Plan a taper or medical detox** rather than stopping cold if you drink heavily every day. A doctor can decide whether you can be managed as an outpatient or need a hospital [[aafpAws]].',
              '**Eat.** MedlinePlus notes the DTs are more likely when someone drinks heavily and does not eat enough [[medlineDT]].',
              '**Tell any hospital team** about heavy drinking, even if you are there for something unrelated, so they can watch for withdrawal [[medlineDT]].',
              '**Know your history.** A past DTs episode or withdrawal seizure raises the risk, so share it with your doctor [[aafpAws]].',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'What are the first signs of delirium tremens?', a: 'Sudden confusion, seeing or feeling things that are not there, fever, heavy sweating, a racing heart and body tremors, usually 48 to 96 hours after the last drink. If you see these, call emergency services.' },
      { q: 'How long after the last drink can the DTs start?', a: 'Most often 48 to 96 hours after the last drink, but MedlinePlus says they can start 7 to 10 days after. Seizures are most common earlier, in the first 12 to 48 hours.' },
      { q: 'Can you die from delirium tremens?', a: 'Yes, it can be life-threatening and is a medical emergency. It is associated with an increased risk of death, which is why it needs hospital treatment.' },
      { q: 'Can you get the DTs without drinking every day?', a: 'The risk is highest after months or years of heavy daily drinking and in people who have had withdrawal before. If you drink heavily and are unsure, ask a doctor before cutting down sharply.' },
      { q: 'Can delirium tremens be treated at home?', a: 'No. Delirium tremens needs a hospital stay with monitoring and sedating medicines. Only mild or moderate withdrawal can sometimes be managed as an outpatient, and only under medical care.' },
      { q: 'What is the difference between alcohol withdrawal and delirium tremens?', a: 'Withdrawal ranges from mild (anxiety, tremor, insomnia) to moderate (sweating, higher blood pressure). Delirium tremens is stage 3: disorientation, hallucinations and sometimes seizures, and it needs hospital care.' },
      { q: 'How long do symptoms last after the DTs?', a: 'The delirium is treated in hospital until it passes, but MedlinePlus says some withdrawal-related symptoms, such as mood swings, tiredness and sleeplessness, can last a year or more.' },
      { q: 'Do seizures mean you will get the DTs?', a: 'Not always, but the American Family Physician review says up to a third of people with withdrawal who have a related seizure go on to develop delirium tremens, so a seizure is a reason to get emergency help.' },
    ],
    related: ['alcohol-withdrawal-timeline', 'alcohol-shakes', 'how-to-quit-drinking-on-your-own', 'naltrexone-for-alcohol', 'what-happens-when-you-stop-drinking-alcohol', 'sleep-after-quitting-alcohol', '30-days-sober', 'alcohol-poisoning-symptoms', 'alcoholic-ketoacidosis', 'how-to-taper-off-alcohol'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Count the days after withdrawal', caption: 'Once you are through the first week with medical support, the counter keeps your days. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle and a 10-minute timer', title: 'A timer for the hard moments', caption: 'A 10-minute craving timer. It is not a substitute for medical care. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Acamprosate */
  {
    slug: 'acamprosate-for-alcohol',
    kicker: 'Medicines',
    sources: [],
    metaTitle: 'Acamprosate (Campral) for Alcohol: How It Works, Evidence',
    metaDescription:
      'Acamprosate helps people who have stopped drinking avoid starting again. How it works, side effects, and what a 118-trial review found next to naltrexone.',
    h1: 'Acamprosate for alcohol: what it does, what it does not, and how well it works',
    dek: 'It is a pill for after you stop drinking, not a pill that stops you drinking. That one difference explains most of what people get wrong about it.',
    quickAnswer:
      'Acamprosate (the brand name Campral is the one people search for) is a prescription medicine used with counseling and support to help people who have already stopped drinking heavily avoid drinking again [[medAcamprosate]]. It is a delayed-release tablet taken three times a day, and it works only while you take it. Unlike disulfiram it does not make you ill if you drink [[medAcamprosate]]. In a 2023 review of 118 trials, about 11 people needed to take acamprosate for one more person to avoid returning to any drinking [[mcpheeters]]. It is non-addictive and one of three medicines approved in the US for alcohol use disorder [[niaaaTreatment]].',
    keywords: [
      'acamprosate',
      'campral',
      'acamprosate for alcohol',
      'acamprosate side effects',
      'does acamprosate work',
      'acamprosate vs naltrexone',
      'acamprosate calcium',
      'medication to stop drinking',
    ],
    heroAlt: 'A weekly pill organizer with three compartments a day beside a calendar and a glass of water',
    sections: [
      {
        id: 'what',
        h2: 'What is acamprosate?',
        blocks: [
          {
            t: 'p',
            x: 'Picture week three. The shakes are long gone, the hardest nights are behind you, and yet a flat, restless feeling follows you around the house at 6 p.m. That quiet, uncomfortable stretch is what acamprosate is aimed at. It is meant for the weeks and months after you stop, when the urge to drink has less to do with withdrawal and more to do with how the brain settles back down.',
          },
          {
            t: 'p',
            x: 'MedlinePlus says it is used along with counseling and social support to help people who have stopped drinking large amounts of alcohol avoid drinking again. It belongs to a class described as GABA agonist and glutamate antagonist medicines and works by balancing chemicals in the brain [[medAcamprosate]]. NIAAA groups it with naltrexone and disulfiram as the three medicines approved in the US for alcohol use disorder, and none of them is addictive [[niaaaTreatment]].',
          },
        ],
      },
      {
        id: 'use',
        h2: 'How you take it, and what to know first',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Three times a day,** at around the same times, as a delayed-release tablet. Swallow it whole; do not split, chew or crush it [[medAcamprosate]].',
              '**Start after you have stopped drinking.** It is for staying stopped, not for stopping.',
              '**It helps only while you take it,** so keep taking it even if you feel fine, and do not stop without talking to your doctor [[medAcamprosate]].',
              '**If you drink while on it, keep taking it** and tell your doctor. Acamprosate does not cause an unpleasant reaction with alcohol [[medAcamprosate]].',
              '**Tell your doctor about kidney disease and about any depression or thoughts of harming yourself.** MedlinePlus says acamprosate does not reduce, and may increase, the risk of self-harm, and depression can appear even if you do not go back to drinking [[medAcamprosate]]. In the US, call or text 988 if you are in crisis [[lifeline988]].',
              '**It can affect thinking and coordination,** so do not drive until you know how it affects you [[medAcamprosate]].',
            ],
          },
        ],
      },
      {
        id: 'evidence',
        h2: 'Does acamprosate work?',
        blocks: [
          {
            t: 'p',
            x: 'It works for some people, modestly. The 2023 JAMA review pooled 118 trials with 20,976 participants. To prevent one person from returning to any drinking, the number needed to treat was 11 for acamprosate and 18 for oral naltrexone at 50 mg a day. For return to heavy drinking, the number was 11 for oral naltrexone [[mcpheeters]]. The earlier JAMA review of 122 trials found acamprosate at 12 and oral naltrexone at 20 for any drinking, with no significant difference between the two [[jonasMeds]].',
          },
          figure(
            'acamprosate-for-alcohol-nnt',
            'Bar chart of the number needed to treat: acamprosate 11 and oral naltrexone 18 to prevent any return to drinking, oral naltrexone 11 to prevent heavy drinking',
            'About 1 in 11 gets the extra benefit',
            'Numbers needed to treat versus placebo, McPheeters et al., JAMA 2023. Lower is better. Wide uncertainty for acamprosate.',
          ),
          {
            t: 'p',
            x: 'Read that number carefully. A number needed to treat of 11 means that for every 11 people who take acamprosate, one more avoids a return to drinking than would have with a placebo. It does not mean 1 in 11 people benefit overall, and the confidence interval for acamprosate is wide (1 to 32) [[mcpheeters]]. Few people get a medicine at all: in the US, only 1.6% of adults with alcohol use disorder reported using one in the past year [[hanMaud]].',
          },
        ],
      },
      {
        id: 'side',
        h2: 'Side effects',
        blocks: [
          {
            t: 'p',
            x: 'In the 2023 review, acamprosate caused more stomach and bowel trouble than placebo, mainly diarrhea (risk ratio 1.58) [[mcpheeters]]. Naltrexone was linked to more nausea and vomiting in the same review [[mcpheeters]]. Your doctor can tell you what else to watch for with your health history.',
          },
        ],
      },
      {
        id: 'compare',
        h2: 'Acamprosate, naltrexone or Antabuse?',
        blocks: [
          {
            t: 'table',
            caption: 'A plain-language comparison. Your doctor can tell you which, if any, fits you.',
            head: ['', 'Acamprosate', 'Naltrexone', 'Disulfiram (Antabuse)'],
            rows: [
              ['What it does', 'Helps you stay stopped after you quit [[medAcamprosate]]', 'Reduces the urge to drink [[niaaaTreatment]]', 'Makes drinking cause unpleasant symptoms [[medDisulfiram]]'],
              ['Reaction if you drink', 'None [[medAcamprosate]]', 'No deterrent reaction; it works on urges [[niaaaTreatment]]', 'Flushing, nausea, headache and more [[medDisulfiram]]'],
              ['How often', 'Three times a day [[medAcamprosate]]', 'Daily pill or monthly injection [[niaaaTreatment]]', 'Once a day [[medDisulfiram]]'],
            ],
          },
          {
            t: 'p',
            x: 'Full detail is on the pages about [naltrexone, acamprosate and Antabuse together](/sobergirl/naltrexone-for-alcohol) and about [Antabuse (disulfiram)](/sobergirl/antabuse). Ask your own doctor, or an addiction specialist, how to start; NIAAA explains how to find treatment [[niaaaTreatment]].',
          },
        ],
      },
      {
        id: 'who',
        h2: 'Who acamprosate suits',
        blocks: [
          {
            t: 'p',
            x: 'The label use is narrow and clear: people who have already stopped drinking large amounts and want help staying stopped, alongside counseling and social support [[medAcamprosate]]. It is not a withdrawal treatment, so it is not what a doctor reaches for in the first days. It is something you ask about once the acute phase is behind you, or discuss before you plan to stop so it can start at the right time.',
          },
          {
            t: 'p',
            x: 'That also explains why many people never hear about it. Only 1.6% of US adults with alcohol use disorder reported using any medication for it in the past year [[hanMaud]]. If you have been white-knuckling it, a conversation about [medicines that help](/sobergirl/naltrexone-for-alcohol) is a reasonable next step, and our guide on [white knuckling sobriety](/sobergirl/white-knuckling-sobriety) covers the willpower-only approach.',
          },
        ],
      },
      {
        id: 'sidefull',
        h2: 'Side effects in full, and what is serious',
        blocks: [
          {
            t: 'p',
            x: 'MedlinePlus lists these as common effects to mention to your doctor if they are severe or do not go away: diarrhea, gas, upset stomach, nausea, loss of appetite, dry mouth, dizziness, itching, weakness, anxiety, trouble sleeping and sweating [[medAcamprosate]].',
          },
          {
            t: 'p',
            x: 'Call your doctor right away for the uncommon serious ones: burning, tingling or numbness in the hands, feet, arms or legs, or a rash [[medAcamprosate]]. Also call right away for symptoms of depression, such as sadness, hopelessness, loss of interest, trouble concentrating, sleep and appetite changes, or any thoughts of harming yourself. MedlinePlus asks you to make sure your family knows which symptoms are serious, in case you cannot ask for help yourself [[medAcamprosate]].',
          },
        ],
      },
      {
        id: 'missed',
        h2: 'Missed doses, food and everyday questions',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Missed a dose?** Take it as soon as you remember. If it is almost time for the next one, skip the missed dose. Never double up [[medAcamprosate]].',
              '**With food?** Either way is fine, and you should continue your normal diet unless your doctor says otherwise [[medAcamprosate]].',
              '**Overdose or emergency?** In the US, call the poison control helpline at 1-800-222-1222, and call emergency services if someone has collapsed, had a seizure or cannot be woken [[medAcamprosate]].',
              '**Storage:** keep it tightly closed at room temperature, away from heat and moisture and out of reach of children [[medAcamprosate]].',
            ],
          },
        ],
      },
      {
        id: 'ask',
        h2: 'Questions to bring to your doctor',
        blocks: [
          {
            t: 'ol',
            items: [
              'Is acamprosate, naltrexone or disulfiram the best fit given my health, other medicines and goals?',
              'How soon after my last drink should I start, and for how long should I take it?',
              'Do I have kidney disease or a history of depression that changes the plan?',
              'What should I do if I drink while taking it?',
              'What counseling or support should I pair it with? The label use assumes counseling and social support [[medAcamprosate]].',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'What is acamprosate used for?', a: 'It is used with counseling and social support to help people who have already stopped drinking heavily avoid drinking again.' },
      { q: 'Does acamprosate make you sick if you drink?', a: 'No. Unlike disulfiram (Antabuse), it does not cause an unpleasant reaction with alcohol. If you drink while taking it, keep taking it and tell your doctor.' },
      { q: 'Is acamprosate addictive?', a: 'No. NIAAA lists acamprosate, naltrexone and disulfiram as the three US-approved medicines for alcohol use disorder, and none of them is addictive.' },
      { q: 'How well does acamprosate work?', a: 'In a 2023 review of 118 trials, about 11 people needed to take it for one more person to avoid returning to any drinking, with no clear difference from naltrexone in an earlier review.' },
      { q: 'What are the side effects of acamprosate?', a: 'The most common in trials was diarrhea. MedlinePlus also warns it can affect thinking and coordination and can bring on depression, so tell your doctor about any low mood.' },
      { q: 'What should I do if I miss a dose of acamprosate?', a: 'Take it as soon as you remember. If it is almost time for your next dose, skip the missed one and carry on. Do not take a double dose.' },
      { q: 'Can I take acamprosate with food?', a: 'Yes, with or without food. MedlinePlus says to continue your normal diet unless your doctor tells you otherwise.' },
      { q: 'What are the serious side effects of acamprosate?', a: 'Uncommon serious effects include burning, tingling or numbness in the hands or feet and a rash. Symptoms of depression or thoughts of self-harm need a call to your doctor right away.' },
    ],
    related: ['naltrexone-for-alcohol', 'antabuse', 'how-to-quit-drinking-on-your-own', 'alcohol-withdrawal-timeline', 'aa-alternatives', 'white-knuckling-sobriety', 'high-functioning-alcoholic', 'gabapentin-for-alcohol', 'sinclair-method', 'paws-alcohol'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Track the days you stay stopped', caption: 'A medicine helps; the daily check-in keeps the habit visible. Example data.' },
      { file: 'journal', alt: 'Sober Girl journal screen with a mood check-in and a short note', title: 'Notice mood changes early', caption: 'Logging mood makes a dip easier to spot and to mention to your doctor. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Antabuse / disulfiram */
  {
    slug: 'antabuse',
    kicker: 'Medicines',
    sources: [],
    metaTitle: 'Antabuse (Disulfiram): How It Works, Reaction, Risks',
    metaDescription:
      'Antabuse makes alcohol cause flushing, nausea and a pounding headache within about 10 minutes. How disulfiram works, hidden alcohol, risks, who it suits.',
    h1: 'Antabuse (disulfiram): how it works, what the reaction feels like, and the risks',
    dek: 'It is the oldest of the three medicines for alcohol use disorder and the only one built to make drinking unpleasant. That makes the details matter.',
    quickAnswer:
      'Antabuse is the brand name for disulfiram, a once-a-day tablet that causes unpleasant effects if you drink even small amounts of alcohol: flushing, headache, nausea, vomiting, chest pain, weakness, blurred vision, sweating and anxiety [[medDisulfiram]]. The effects begin about 10 minutes after alcohol enters the body and last an hour or more [[medDisulfiram]]. It does not cure alcohol use disorder; it discourages drinking [[medDisulfiram]]. A reaction can happen for up to 2 weeks after your last tablet, and it must never be given without the person’s full knowledge [[medDisulfiram]].',
    keywords: [
      'antabuse',
      'disulfiram',
      'antabuse reaction',
      'antabuse side effects',
      'how does antabuse work',
      'what happens if you drink on antabuse',
      'antabuse and alcohol',
      'antabuse vs naltrexone',
    ],
    heroAlt: 'A single tablet in a blister pack beside a wine glass with a red line through it',
    sections: [
      {
        id: 'what',
        h2: 'What is Antabuse?',
        blocks: [
          {
            t: 'p',
            x: 'Some people stop drinking and want a backstop for the night they might not trust themselves. Antabuse is designed for exactly that: take a tablet in the morning, and if you do drink later, you will regret it within minutes. It does not touch cravings. It raises the cost of giving in.',
          },
          {
            t: 'p',
            x: 'MedlinePlus describes disulfiram as a medicine for chronic alcohol use in a class called alcohol deterrents. It causes unpleasant effects when even small amounts of alcohol are consumed, and it is not a cure, but it discourages drinking [[medDisulfiram]]. NIAAA lists it as one of three US-approved medicines, alongside naltrexone and acamprosate, and calls all three non-addictive [[niaaaTreatment]].',
          },
        ],
      },
      {
        id: 'reaction',
        h2: 'What happens if you drink on Antabuse?',
        blocks: [
          {
            t: 'p',
            x: 'The reaction can include flushing of the face, headache, nausea, vomiting, chest pain, weakness, blurred vision, mental confusion, sweating, choking, trouble breathing and anxiety. It starts about 10 minutes after alcohol enters your body and lasts an hour or more [[medDisulfiram]].',
          },
          figure(
            'antabuse-reaction',
            'Three cards: about 10 minutes after alcohol the reaction starts; it lasts an hour or more; it can occur for up to 2 weeks after the last tablet',
            'The Antabuse reaction on a clock',
            'Timing from the MedlinePlus disulfiram page. A severe reaction needs emergency care. Not medical advice.',
          ),
          {
            t: 'p',
            x: 'Two timing rules matter. You should not take the first tablet until at least 12 hours after your last drink, and the reaction can still occur for up to 2 weeks after you stop taking it [[medDisulfiram]]. If a reaction feels severe, treat it as an emergency and call 911.',
          },
        ],
      },
      {
        id: 'hidden',
        h2: 'Alcohol hides in more places than you expect',
        blocks: [
          {
            t: 'p',
            x: 'MedlinePlus tells people on disulfiram to avoid all alcoholic drinks, including wine and beer, and medicines that contain alcohol such as cough syrup, plus sauces, vinegars and foods and drinks made with alcohol. That applies during treatment, in the 12 hours before the first dose, and for several weeks after stopping [[medDisulfiram]].',
          },
          {
            t: 'ul',
            items: [
              '**Check labels** on mouthwash, cough and cold syrups and cooking sauces.',
              '**Ask before you try low-alcohol drinks.** Read our pages on [kombucha](/sobergirl/does-kombucha-have-alcohol), [non-alcoholic beer](/sobergirl/non-alcoholic-beer) and [non-alcoholic wine](/sobergirl/non-alcoholic-wine) for what is really in them.',
              '**Tell every doctor and dentist** that you take disulfiram. Some medicines should not be combined with it [[medDisulfiram]].',
            ],
          },
        ],
      },
      {
        id: 'risks',
        h2: 'Side effects and who should not take it',
        blocks: [
          {
            t: 'p',
            x: 'Common effects listed by MedlinePlus include a skin rash or acne, mild headache, drowsiness, tiredness, impotence, and a metallic or garlic-like taste. Call your doctor right away for signs that could mean liver trouble: unusual tiredness, loss of appetite, lower abdominal pain, vomiting, yellow skin or eyes, dark urine or clay-colored stools [[medDisulfiram]].',
          },
          {
            t: 'p',
            x: 'Tell your doctor if you have severe heart disease, in which case you will probably be told not to take it, or if you have diabetes, thyroid disease, epilepsy, brain damage, or kidney or liver disease, and if you are pregnant or breast-feeding [[medDisulfiram]]. It must never be given to someone who is intoxicated or without their full knowledge [[medDisulfiram]].',
          },
        ],
      },
      {
        id: 'evidence',
        h2: 'How does it compare with the other medicines?',
        blocks: [
          {
            t: 'p',
            x: 'Antabuse works through consequences, so it only helps if you take it. The 2023 JAMA review calculated numbers needed to treat only for medicines with at least moderate strength of evidence, and it reported them for acamprosate (11) and oral naltrexone (18) rather than for disulfiram [[mcpheeters]]. That does not mean disulfiram never works; it means the reviewed evidence is stronger for the other two, and that results can depend on whether someone else supervises the dose. Your doctor can weigh that for you.',
          },
          {
            t: 'p',
            x: 'See [acamprosate](/sobergirl/acamprosate-for-alcohol) and [naltrexone](/sobergirl/naltrexone-for-alcohol) for the other two, and the [guide to quitting on your own](/sobergirl/how-to-quit-drinking-on-your-own) for the steps around any medicine. Only a few people use one at all: 1.6% of US adults with alcohol use disorder in the past year [[hanMaud]].',
          },
        ],
      },
      {
        id: 'take',
        h2: 'How Antabuse is taken',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Once a day, by mouth,** exactly as prescribed. Do not take more or less, or more often [[medDisulfiram]].',
              '**Swallowing trouble?** MedlinePlus says the tablets can be crushed and mixed into water, coffee, tea, milk, a soft drink or fruit juice [[medDisulfiram]]. Take it only with your own knowledge and consent, never hidden.',
              '**Missed a dose?** Take it when you remember, unless the next dose is almost due, and never double up [[medDisulfiram]].',
              '**Do not stop on your own.** Talk to your doctor first, since the reaction can continue for up to 2 weeks after the last tablet [[medDisulfiram]].',
              '**Wait at least 12 hours after your last drink** before the first dose [[medDisulfiram]].',
            ],
          },
        ],
      },
      {
        id: 'prosandcons',
        h2: 'Pros, cons and who it tends to suit',
        blocks: [
          {
            t: 'table',
            caption: 'A balanced summary from the MedlinePlus label and the NIAAA and JAMA reviews. Your doctor can tell you what fits.',
            head: ['', 'In its favour', 'Against'],
            rows: [
              ['How it works', 'Gives a clear, immediate consequence for drinking [[medDisulfiram]]', 'Does nothing for cravings, so urges still need a plan [[niaaaTreatment]]'],
              ['Dosing', 'One tablet a day [[medDisulfiram]]', 'Only works if you keep taking it, and the reaction can come on for 2 weeks after stopping [[medDisulfiram]]'],
              ['Safety', 'Non-addictive [[niaaaTreatment]]', 'A strong reaction with alcohol; not for severe heart disease; liver warning signs to watch [[medDisulfiram]]'],
              ['Evidence', 'Used for decades as an alcohol deterrent [[medDisulfiram]]', 'The 2023 JAMA review reported numbers needed to treat for acamprosate and naltrexone, not disulfiram [[mcpheeters]]'],
            ],
          },
          {
            t: 'p',
            x: 'People who tend to consider it are those who have already decided to stop, want a firm backstop, and are willing to avoid every hidden source of alcohol. If cravings are your main problem, [naltrexone](/sobergirl/naltrexone-for-alcohol) or [acamprosate](/sobergirl/acamprosate-for-alcohol) may fit better.',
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
              'Is disulfiram safe with my heart, liver, kidney, thyroid and other conditions, and with my other medicines?',
              'How do I check labels for hidden alcohol, and for how many weeks after stopping should I keep avoiding it?',
              'Who will check in with me while I take it, and what do I do if I feel a reaction?',
              'Would naltrexone or acamprosate suit my cravings better?',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'What happens if you drink on Antabuse?', a: 'You get an unpleasant reaction within about 10 minutes: flushing, headache, nausea, vomiting, chest pain, weakness, sweating and anxiety, lasting an hour or more.' },
      { q: 'How long does Antabuse stay in your system?', a: 'A reaction to alcohol can still happen for up to 2 weeks after your last tablet, so avoid alcohol and alcohol-containing products for several weeks after stopping.' },
      { q: 'Does Antabuse stop cravings?', a: 'No. It does not reduce the urge to drink; it makes drinking unpleasant. Naltrexone and acamprosate are the medicines aimed at urges and early abstinence.' },
      { q: 'Can you take Antabuse without knowing?', a: 'No. MedlinePlus warns that disulfiram must never be given to someone without their full knowledge, and never to someone who is intoxicated.' },
      { q: 'Is Antabuse safe?', a: 'It can cause serious reactions with alcohol and, in some people, liver problems, and it is not suitable for everyone, such as people with severe heart disease. Take it only as prescribed and report signs like yellow skin or dark urine.' },
      { q: 'How soon after drinking can you start Antabuse?', a: 'Not until at least 12 hours after your last drink, according to MedlinePlus. It should never be given to someone who is intoxicated.' },
      { q: 'Can you crush Antabuse tablets?', a: 'MedlinePlus says tablets can be crushed and mixed with water, coffee, tea, milk, a soft drink or juice if you cannot swallow them, but only with the person’s full knowledge.' },
      { q: 'What happens if you miss a dose of Antabuse?', a: 'Take it as soon as you remember unless the next dose is almost due, in which case skip it. Never take a double dose.' },
    ],
    related: ['naltrexone-for-alcohol', 'acamprosate-for-alcohol', 'does-kombucha-have-alcohol', 'non-alcoholic-wine', 'how-to-quit-drinking-on-your-own', 'how-long-does-alcohol-stay-in-your-system', 'gabapentin-for-alcohol'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'See your streak next to your plan', caption: 'A medicine is one piece; the daily check-in is another. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle and a 10-minute timer', title: 'For the craving that still shows up', caption: 'Antabuse does not touch cravings, so a craving timer still has a job. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Hangover cure */
  {
    slug: 'hangover-cure',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Hangover Cure: What the Research Says Actually Works',
    metaDescription:
      'No hangover cure has been proven. What two systematic reviews found, which remedies helped a little, why hangovers get worse the more you have them.',
    h1: 'Hangover cure: what the trials found, and the only thing that reliably works',
    dek: 'You are lying on the bathroom floor at 9 a.m. and a hangover cure is a very appealing idea. Here is what the research says about the ones people sell.',
    quickAnswer:
      'There is no proven hangover cure, and NIAAA says only time helps [[niaaaHangover]]. A systematic review in the BMJ of eight randomized trials found no compelling evidence that any intervention prevents or treats a hangover, and concluded that the most effective way to avoid one is abstinence or moderation [[pittlerHangover]]. A 2017 update found that a few products improved some symptoms, such as tiredness, nausea and stomachache, but none helped every symptom, and the authors called for more research [[jayawardena]]. Hangovers also get worse the more often you have them [[risnita]].',
    keywords: [
      'hangover cure',
      'does a hangover cure work',
      'how to cure a hangover',
      'hangover remedies that work',
      'best hangover cure',
      'hangover cure science',
      'how to get rid of a hangover',
      'hangover prevention',
      'how long does a hangover last',
      'does coffee cure a hangover',
      'hair of the dog',
    ],
    heroAlt: 'A glass of water and a bottle of tablets on a bedside table next to a clock showing morning',
    sections: [
      {
        id: 'answer',
        h2: 'Is there a hangover cure that works?',
        blocks: [
          {
            t: 'p',
            x: 'The morning after, you will try anything: a greasy breakfast, a sports drink, a supplement from the pharmacy shelf, the cure your friend swears by. The honest answer is that nothing has been shown to work reliably.',
          },
          {
            t: 'p',
            x: 'The BMJ review searched the medical literature for trials of any intervention for preventing or treating a hangover. It found eight double-blind randomized trials that tested eight different things, and concluded: no compelling evidence exists that any conventional or complementary intervention is effective. The most effective way to avoid the symptoms is to practise abstinence or moderation [[pittlerHangover]].',
          },
        ],
      },
      {
        id: 'tested',
        h2: 'What was actually tested',
        blocks: [
          {
            t: 'table',
            caption: 'Eight interventions tested in randomized trials, from the BMJ review [[pittlerHangover]].',
            head: ['Tested', 'Beat the comparison on symptoms?'],
            rows: [
              ['Propranolol', 'No'],
              ['Tropisetron', 'No'],
              ['Tolfenamic acid (a painkiller)', 'Yes'],
              ['Fructose or glucose', 'No'],
              ['Borage (gamma linolenic acid)', 'Yes'],
              ['Artichoke', 'No'],
              ['Prickly pear', 'No'],
              ['A yeast-based preparation', 'Yes'],
            ],
          },
          figure(
            'hangover-cure-evidence',
            'Three cards: eight trials tested eight remedies and three beat the comparison; a 2017 update found some products helped some symptoms but none helped all; moderation or abstinence is the reliable way to avoid a hangover',
            'Eight remedies, three small wins',
            'Pittler et al., BMJ 2005; Jayawardena et al. 2017. Small trials, not a recommendation to buy anything.',
          ),
          {
            t: 'p',
            x: 'Three of the eight showed a significant difference [[pittlerHangover]], but they were small trials and none became a standard treatment. The 2017 update, covering 2009 to mid-2016, found six controlled studies. Products including a polysaccharide-rich extract of Acanthopanax senticosus, a red ginseng drink, Korean pear juice and a formula called KSS improved some symptoms, mainly tiredness, nausea and vomiting, and stomachache, but none helped all of them [[jayawardena]].',
          },
        ],
      },
      {
        id: 'worse',
        h2: 'Why hangovers get worse, not better',
        blocks: [
          {
            t: 'p',
            x: 'You might expect a regular drinker to build tolerance to hangovers. The data point the other way. When researchers combined five studies of 924 people, hangover frequency and severity moved together (r = 0.69, and 0.53 after adjusting for sex, age and weekly drinking). The authors call this a reverse tolerance: the more often you have hangovers, the more severe they tend to be [[risnita]].',
          },
          {
            t: 'p',
            x: 'It is an association, not proof that drinking more causes worse hangovers, but it fits what many people notice in their thirties and later. The next-morning cost goes up, not down.',
          },
        ],
      },
      {
        id: 'do',
        h2: 'What to do the morning after',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Give it time.** The trials found no fast fix, so plan for a slow day rather than a cure.',
              '**Be careful with painkillers.** Alcohol plus acetaminophen can be toxic to the liver, and aspirin and ibuprofen can irritate the stomach, so proceed with caution before or after drinking [[niaaaHangover]].',
              '**Rehydrate and rest.** Mild dehydration and disrupted sleep are part of the cause, and the body needs time to clear alcohol by-products and recover [[niaaaHangover]].',
              '**Do not treat the hangover with more alcohol.** It only delays the problem and keeps the pattern going.',
              '**Notice the pattern.** If bad mornings are a regular thing, that is useful information. Our pages on [hangxiety](/sobergirl/hangxiety) and [how much alcohol is too much](/sobergirl/how-much-alcohol-is-too-much-for-women) can help you read it.',
            ],
          },
        ],
      },
      {
        id: 'prevent',
        h2: 'The only reliable prevention',
        blocks: [
          {
            t: 'p',
            x: 'The reviews agree on one thing: drink less, or not at all. If you are trying to, our guide to [mindful drinking](/sobergirl/mindful-drinking) covers cutting back, and [the benefits of quitting](/sobergirl/benefits-of-quitting-alcohol) covers what changes if you stop. The Sober Girl app keeps a count of your days and what you are saving, so the clear mornings add up where you can see them.',
          },
        ],
      },
      {
        id: 'why',
        h2: 'What a hangover is, and what causes it',
        blocks: [
          {
            t: 'p',
            x: 'NIAAA defines a hangover as a set of symptoms that occur as a consequence of drinking too much. Typical ones are fatigue, weakness, thirst, headache, muscle aches, nausea, stomach pain, vertigo, sensitivity to light and sound, anxiety, irritability, sweating and higher blood pressure, and it varies from person to person [[niaaaHangover]].',
          },
          {
            t: 'table',
            caption: 'Factors NIAAA lists as contributing to hangover symptoms [[niaaaHangover]].',
            head: ['Factor', 'What it does'],
            rows: [
              ['Mild dehydration', 'Alcohol suppresses vasopressin, so you lose more fluid; likely behind thirst, fatigue and headache'],
              ['Disrupted sleep', 'You may fall asleep faster, but sleep is fragmented and you wake earlier'],
              ['Stomach irritation', 'Alcohol irritates the stomach lining and increases acid, causing nausea and discomfort'],
              ['Inflammation', 'Alcohol increases inflammation, which adds to the sick, run-down feeling'],
              ['Acetaldehyde', 'A toxic, short-lived by-product of alcohol metabolism that inflames the liver and other organs'],
              ['Mini-withdrawal', 'When the buzz wears off, the brain overcorrects and you can feel more restless and anxious'],
            ],
          },
          {
            t: 'p',
            x: 'Other parts of a drink can add to it. Congeners, compounds made during fermentation, are higher in darker spirits such as bourbon and could worsen symptoms for some people, and people sensitive to sulfites in wine may get a headache [[niaaaHangover]].',
          },
        ],
      },
      {
        id: 'howlong',
        h2: 'How long does a hangover last?',
        blocks: [
          {
            t: 'p',
            x: 'Hangover symptoms peak when your blood alcohol concentration returns to about zero, and they can last 24 hours or longer [[niaaaHangover]]. That is why the worst of it often lands at midday rather than at 7 a.m. For how long alcohol itself stays detectable, see [how long alcohol stays in your system](/sobergirl/how-long-does-alcohol-stay-in-your-system).',
          },
          {
            t: 'p',
            x: 'A hangover is also not just a nuisance. During one, attention, decision-making and muscle coordination can all be impaired, which affects driving, operating machinery and caring for others [[niaaaHangover]]. If you drank enough to have a hangover, you may still be impaired the next day.',
          },
        ],
      },
      {
        id: 'myths',
        h2: 'Hangover myths, checked',
        blocks: [
          {
            t: 'table',
            caption: 'What NIAAA says about common beliefs [[niaaaHangover]].',
            head: ['The belief', 'What the evidence says'],
            rows: [
              ['Coffee or a shower cures a hangover', 'No. There is no cure other than time, and neither speeds the brain’s recovery'],
              ['Beer before liquor, never sicker', 'No. In general, the more you drink, the worse the hangover, whatever the order or type'],
              ['A morning drink (hair of the dog) helps', 'It may mute symptoms briefly but can prolong the malaise'],
              ['Sports drinks or IV fluids fix it', 'Research has not linked electrolyte disruption to hangover severity or shown that added electrolytes help; the body restores balance quickly once alcohol clears'],
              ['Painkillers before bed prevent it', 'Alcohol plus acetaminophen can be toxic to the liver; aspirin and ibuprofen can irritate the stomach'],
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'Is there a proven hangover cure?', a: 'No. A BMJ systematic review of eight randomized trials found no compelling evidence that any intervention works, and a 2017 update found only partial symptom relief from a few products.' },
      { q: 'Do hangover pills and supplements work?', a: 'Trials found small effects from a few, such as tolfenamic acid, borage and a yeast-based preparation, but the trials were small and none is a standard treatment. None helped every symptom.' },
      { q: 'Why do hangovers get worse as you drink more often?', a: 'A pooled analysis of 924 people found hangover frequency and severity rise together, a pattern the authors call reverse tolerance. It shows an association, not a proven cause.' },
      { q: 'What is the best way to avoid a hangover?', a: 'Drink less or not at all. The BMJ review concluded that abstinence or moderation is the most effective way to avoid hangover symptoms.' },
      { q: 'Can I take painkillers for a hangover?', a: 'Be careful. Alcohol and acetaminophen together can be toxic to the liver, and aspirin and ibuprofen can irritate the stomach, so use caution and ask a pharmacist.' },
      { q: 'How long does a hangover last?', a: 'NIAAA says hangover symptoms peak when blood alcohol returns to about zero and can last 24 hours or longer.' },
      { q: 'Does coffee cure a hangover?', a: 'No. NIAAA says coffee and a shower do not cure a hangover, and there is no way to speed up the brain’s recovery. Only time helps.' },
      { q: 'Does hair of the dog work?', a: 'It may mute some symptoms for a while, but it can prolong the hangover and keeps the drinking going. It does not cure it.' },
    ],
    related: ['hangxiety', 'how-much-alcohol-is-too-much-for-women', 'mindful-drinking', 'benefits-of-quitting-alcohol', 'how-long-does-alcohol-stay-in-your-system', 'sleep-after-quitting-alcohol', 'alcohol-poisoning-symptoms', 'alcohol-tolerance'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Clear mornings, counted', caption: 'The days without a hangover add up in one place. Example data.' },
      { file: 'benefits', alt: 'Sober Girl benefits screen showing what changes over time without alcohol', title: 'What changes without alcohol', caption: 'A plain list of what to expect as the days add up. Example data.' },
    ],
  },
];
