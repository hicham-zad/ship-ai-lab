import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, figure } from './shared';

// Wave 4 (7 November 2026): topics where sober-tracker.com has pages and we had none. Each page answers the
// question in its first lines with checked numbers, shows the timeline as a table and a chart, and cites
// primary or clinical sources for every figure (theirs often cite none). Sources were read 7 November 2026.

export const WAVE4_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ Alcohol withdrawal timeline */
  {
    slug: 'alcohol-withdrawal-timeline',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Alcohol Withdrawal Timeline: Hour by Hour, Day by Day',
    metaDescription:
      'Withdrawal usually starts 6 to 24 hours after the last drink and peaks at 24 to 72. The hour-by-hour timeline, danger signs, and when to get medical help.',
    h1: 'Alcohol withdrawal timeline: what happens hour by hour and day by day',
    dek: 'If you drink every day and want to stop, the first three days matter most. Here is when symptoms usually start, when they peak, which signs are an emergency, and what can linger for weeks.',
    quickAnswer:
      'Alcohol withdrawal symptoms usually begin 6 to 24 hours after the last drink [[aafpAws]], sometimes within 8 hours and sometimes days later, and tend to peak between 24 and 72 hours [[medline]]. Withdrawal seizures can occur 24 to 72 hours after the last drink [[aafpAws]]. Delirium tremens, the most dangerous form, usually starts 48 to 96 hours after the last drink but can appear 7 to 10 days later, and it is a medical emergency [[medlineDT]]. Sleep changes, mood swings and fatigue can last for months [[medline]]. Not everyone who stops has withdrawal, but anyone who has been drinking heavily every day should talk to a doctor before stopping.',
    keywords: [
      'alcohol withdrawal timeline',
      'alcohol withdrawal symptoms',
      'how long does alcohol withdrawal last',
      'alcohol withdrawal day by day',
      'when does alcohol withdrawal start',
      'alcohol withdrawal symptoms timeline',
      'alcohol detox timeline',
      'stages of alcohol withdrawal',
      'delirium tremens',
      'what are the DTs',
    ],
    heroAlt: 'A clock face beside a three-day calendar strip, with the second and third days marked as the peak',
    sections: [
      {
        id: 'timeline',
        h2: 'The alcohol withdrawal timeline at a glance',
        blocks: [
          { t: 'callout', kind: 'safety', title: 'Read this first if you drink every day', x: SAFETY_WITHDRAWAL },
          {
            t: 'table',
            caption: 'Typical timing from MedlinePlus [[medline]] [[medlineDT]] and a clinical review in American Family Physician [[aafpAws]]. Times are counted from the last drink and vary from person to person.',
            head: ['Time since last drink', 'What can happen', 'What to do'],
            rows: [
              ['6 to 24 hours', 'First symptoms: anxiety, shakiness, irritability, poor sleep [[aafpAws]] [[medline]]', 'Stay with someone if you can. Have your doctor’s number ready.'],
              ['24 to 72 hours', 'Symptoms are usually at their worst [[medline]]. Withdrawal seizures can occur in this window [[aafpAws]]', 'A seizure, fever, severe confusion or hallucinations mean calling emergency services.'],
              ['48 to 96 hours', 'Usual window for delirium tremens, a medical emergency [[medlineDT]]', 'Sudden confusion, fever or seeing things that are not there: emergency care now.'],
              ['Up to 7 to 10 days', 'Delirium tremens can still start this late [[medlineDT]]', 'Do not assume you are out of danger after day 3 if you were a heavy daily drinker.'],
              ['Weeks', 'Milder symptoms can go on for weeks [[medline]]', 'Keep sleep, food and support steady.'],
              ['Months', 'Sleep changes, mood swings and fatigue can last for months [[medline]]', 'Normal in recovery. Tell your doctor if they get worse, not better.'],
            ],
          },
          figure(
            'alcohol-withdrawal-timeline-chart',
            'A timeline of alcohol withdrawal: first symptoms 6 to 24 hours after the last drink, peak and seizure risk at 24 to 72 hours, delirium tremens window at 48 to 96 hours',
            'The first three days carry the most risk',
            'Timing from MedlinePlus and American Family Physician. Illustrative bands, not a prediction.',
          ),
        ],
      },
      {
        id: 'symptoms',
        h2: 'Common symptoms, and the ones that are an emergency',
        blocks: [
          { t: 'h3', x: 'Common symptoms' },
          {
            t: 'p',
            x: 'MedlinePlus lists anxiety or nervousness, depression, fatigue, irritability, jumpiness or shakiness, mood swings, nightmares and not thinking clearly as common symptoms [[medline]]. They are unpleasant, and for many people with mild to moderate symptoms they can be treated without a hospital stay, under a doctor’s care [[medline]].',
          },
          { t: 'h3', x: 'Call emergency services for any of these' },
          {
            t: 'ul',
            items: [
              '**A seizure.** Withdrawal seizures can happen 24 to 72 hours after the last drink [[aafpAws]].',
              '**Fever, severe confusion or hallucinations.** These are signs of delirium tremens [[medline]].',
              '**An irregular heartbeat** [[medline]].',
            ],
          },
          {
            t: 'p',
            x: 'Delirium tremens occurs most often in people who have had alcohol withdrawal before, and it commonly affects people who have been drinking for more than 10 years [[medlineDT]]. If either applies to you, plan a medically supervised stop rather than going it alone.',
          },
        ],
      },
      {
        id: 'delirium-tremens',
        h2: 'What is delirium tremens (DTs)?',
        blocks: [
          {
            t: 'p',
            x: 'Delirium tremens, often called the DTs, is the severe form of alcohol withdrawal. MedlinePlus describes agitation, sudden severe confusion, fever, hallucinations and seizures, and calls it a medical emergency that can be life-threatening [[medlineDT]]. It is rare compared with ordinary withdrawal, and it is the reason the first days matter so much.',
          },
          {
            t: 'ul',
            items: [
              '**When:** usually 48 to 96 hours after the last drink, though it can start 7 to 10 days later [[medlineDT]].',
              '**Who is most at risk:** people who have had alcohol withdrawal before, and people who have been drinking for more than 10 years. A head injury, infection or illness can also trigger it in someone who drinks heavily [[medlineDT]].',
              '**What to do:** call 911 or your local emergency number. Do not wait to see whether it passes [[medlineDT]].',
            ],
          },
          {
            t: 'p',
            x: 'The practical lesson: if you drink heavily every day, the plan for stopping should include a doctor and another person who knows what to watch for, not just willpower.',
          },
        ],
      },
      {
        id: 'how-long',
        h2: 'How long does alcohol withdrawal last?',
        blocks: [
          {
            t: 'p',
            x: 'For most people the worst is over within a few days: symptoms usually peak by 24 to 72 hours [[medline]]. Two things can stretch that. Milder symptoms can carry on for weeks [[medline]], and delirium tremens can begin as late as 7 to 10 days after the last drink [[medlineDT]]. Then there is the long tail: sleep changes, fast mood shifts and tiredness can last for months [[medline]]. Some people call this stretch post-acute withdrawal. Whatever you call it, it fades with time, and it is not a sign the effort is failing.',
          },
          {
            t: 'p',
            x: 'For what each day feels like after the first week, see [what happens when you stop drinking](/sobergirl/what-happens-when-you-stop-drinking-alcohol), [3 days sober](/sobergirl/3-days-sober) and [1 week sober](/sobergirl/1-week-sober). For broken sleep in particular, see [sleep after quitting alcohol](/sobergirl/sleep-after-quitting-alcohol).',
          },
        ],
      },
      {
        id: 'who',
        h2: 'Who gets withdrawal, and who does not',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Occasional or light drinkers** usually notice little more than a few restless nights when they stop.',
              '**Daily or heavy drinkers** are the people withdrawal is most likely to affect, and the longer and heavier the drinking, the higher the risk of the severe forms [[medlineDT]].',
              '**People who have been through withdrawal before** are most at risk of delirium tremens [[medlineDT]].',
            ],
          },
          {
            t: 'p',
            x: 'If you are not sure where you fall, the [3-question drinking quiz](/sobergirl/drinking-problem-quiz) is a quick screen, and [how much alcohol is too much for a woman](/sobergirl/how-much-alcohol-is-too-much-for-women) shows the daily and weekly lines. Neither replaces a conversation with a doctor.',
          },
        ],
      },
      {
        id: 'plan',
        h2: 'A safer way to stop',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Talk to a doctor first** if you drink every day. Mild to moderate withdrawal can often be managed as an outpatient; moderate to severe withdrawal may need a hospital or treatment facility where you are watched closely [[medline]].',
              '**Pick your start day** so the first 72 hours fall on days you can rest and have someone around.',
              '**Tell one person** what to look out for: seizures, fever, confusion or hallucinations.',
              '**Keep food, water and sleep simple.** Small meals and an early night beat a perfect plan.',
              '**Count the hours, then the days.** Seeing the number go up helps on the hard nights.',
            ],
          },
          {
            t: 'p',
            x: 'In the US, the SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7. In an emergency, call 911 or your local emergency number.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'When does alcohol withdrawal start?', a: 'Usually 6 to 24 hours after the last drink, sometimes within 8 hours. It can also start days later.' },
      { q: 'How long does alcohol withdrawal last?', a: 'Symptoms usually peak at 24 to 72 hours. Milder symptoms can last for weeks, and sleep changes, mood swings and fatigue can last for months.' },
      { q: 'What is the most dangerous day of alcohol withdrawal?', a: 'Days 2 to 4 carry the most risk. Withdrawal seizures can occur 24 to 72 hours after the last drink, and delirium tremens usually starts 48 to 96 hours after it, though it can begin as late as 7 to 10 days.' },
      { q: 'What are delirium tremens?', a: 'The severe form of alcohol withdrawal, with agitation, sudden severe confusion, fever, hallucinations and seizures. It usually starts 48 to 96 hours after the last drink, can begin 7 to 10 days later, and is a medical emergency: call 911.' },
      { q: 'Can I detox from alcohol at home?', a: 'Mild to moderate withdrawal can often be managed as an outpatient under a doctor’s care. Moderate to severe withdrawal, past delirium tremens or more than 10 years of heavy drinking are reasons for medical supervision. Speak to a doctor before you stop.' },
      { q: 'What are the first signs of alcohol withdrawal?', a: 'Anxiety, shakiness, irritability, poor sleep and trouble thinking clearly are among the common early signs.' },
      { q: 'When is alcohol withdrawal an emergency?', a: 'A seizure, fever, severe confusion, hallucinations or an irregular heartbeat. Call 911 or your local emergency number.' },
    ],
    related: ['alcohol-shakes', 'what-happens-when-you-stop-drinking-alcohol', '24-hours-sober', '3-days-sober', 'sleep-after-quitting-alcohol', 'how-to-quit-drinking-on-your-own', 'delirium-tremens', 'alcoholic-ketoacidosis', 'alcohol-poisoning-symptoms', 'how-to-taper-off-alcohol', 'paws-alcohol'],
    shots: [
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle and a 10-minute timer', title: 'Craving SOS', caption: 'A guided breath and a 10-minute timer for the hard evenings. Not a medical tool. Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Count the days', caption: 'Hours become days on the counter. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ How long does alcohol stay in your system */
  {
    slug: 'how-long-does-alcohol-stay-in-your-system',
    kicker: 'Explainer',
    sources: [],
    metaTitle: 'How Long Does Alcohol Stay in Your System? Blood, Urine',
    metaDescription:
      'Blood alcohol falls about 0.015% an hour, so 0.08% takes about 5 hours to clear. Urine EtG tests detect alcohol for 1 to 5 days, PEth blood tests weeks.',
    h1: 'How long does alcohol stay in your system?',
    dek: 'There are two different questions here: how long until you are sober, and how long a test can still find alcohol. The answers range from hours to weeks.',
    quickAnswer:
      'Your body clears alcohol from the blood at an average of about 0.015% blood alcohol concentration (BAC) an hour, and between 0.010% and 0.025% an hour in most people [[jonesElim]]. So a BAC of 0.08% takes about 5 hours to reach zero on average, and anywhere from about 3 to 8 hours. Tests can find traces for longer: breath and blood tests detect the last several hours, urine EtS up to about 36 hours, urine EtG 2 to 5 days [[leickly]], and the blood test PEth up to 60 days or longer after long-term heavy drinking [[reisfield]]. Women reach a higher BAC than men from the same drinks, because alcohol sits in body water and women have less of it pound for pound [[niaaaWomen]].',
    keywords: [
      'how long does alcohol stay in your system',
      'how long does alcohol stay in your blood',
      'how long does alcohol stay in your urine',
      'how long does alcohol stay in your body',
      'etg test how long',
      'peth test how long',
      'how long does it take to sober up',
      'how long does alcohol stay in your breath',
    ],
    heroAlt: 'An hourglass beside a falling line and three test tubes labelled breath, urine and blood',
    sections: [
      {
        id: 'answer',
        h2: 'How long alcohol stays in your system, by test',
        blocks: [
          {
            t: 'table',
            caption: 'Detection windows from published reviews [[leickly]] [[reisfield]]. Windows depend on how much you drank, the test and its cutoff.',
            head: ['Test', 'What it measures', 'Usual detection window'],
            rows: [
              ['Breath (breathalyzer)', 'Alcohol itself', 'The last several hours [[leickly]]'],
              ['Blood alcohol', 'Alcohol itself', 'The last several hours [[leickly]]'],
              ['Urine EtS', 'A breakdown product of alcohol', 'Up to about 36 hours [[leickly]]'],
              ['Urine EtG', 'A breakdown product of alcohol', '2 to 5 days [[leickly]]; 1 to 3 days at common cutoffs, up to 5 days after very heavy drinking with a low cutoff [[reisfield]]'],
              ['Blood PEth', 'A marker that builds up in red blood cells', 'The past 1 to 7 days [[leickly]]; 60 days or longer after long-term heavy drinking [[reisfield]]'],
            ],
          },
          figure(
            'how-long-does-alcohol-stay-in-your-system-tests',
            'Bar chart of detection windows: breath and blood alcohol hours, urine EtS up to 36 hours, urine EtG 1 to 5 days, blood PEth up to 60 days or more after heavy drinking',
            'From hours to weeks, depending on the test',
            'Detection windows from published reviews. They vary with dose and cutoff.',
          ),
        ],
      },
      {
        id: 'sober',
        h2: 'How long until you are sober: the blood alcohol math',
        blocks: [
          {
            t: 'p',
            x: 'Once you stop drinking, the liver removes alcohol at a fairly steady rate. A forensic review puts the average at 0.15 grams per liter of blood an hour, which is 0.015% BAC an hour, with most people between 0.010% and 0.025% [[jonesElim]]. Divide your peak BAC by that rate and you have the hours until it reaches zero:',
          },
          {
            t: 'table',
            caption: 'Our arithmetic from the elimination rates in Jones (2016) [[jonesElim]]. Counted from the peak, after drinking has stopped. Rounded.',
            head: ['Peak BAC', 'Average (0.015% an hour)', 'Fast (0.025% an hour)', 'Slow (0.010% an hour)'],
            rows: [
              ['0.05%', 'about 3 hours', 'about 2 hours', 'about 5 hours'],
              ['0.08% (US driving limit)', 'about 5 hours', 'about 3 hours', 'about 8 hours'],
              ['0.10%', 'about 7 hours', 'about 4 hours', 'about 10 hours'],
              ['0.15%', 'about 10 hours', 'about 6 hours', 'about 15 hours'],
              ['0.20%', 'about 13 hours', 'about 8 hours', 'about 20 hours'],
            ],
          },
          {
            t: 'p',
            x: 'Two practical points follow. After a heavy evening that peaks at 0.15%, you can still be over the driving limit the next morning. And the clock starts when you stop drinking, not when you start. Chronic heavy drinkers clear alcohol faster, about 0.022% an hour on average in people going through detox, because the liver adapts [[jonesElim]]. That is a sign of how much the liver has been working, not a benefit.',
          },
        ],
      },
      {
        id: 'women',
        h2: 'Why the same drinks hit women harder',
        blocks: [
          {
            t: 'p',
            x: 'Alcohol spreads mainly through body water, and pound for pound women have less water in their bodies than men, so after the same drinks a woman’s blood alcohol concentration tends to be higher [[niaaaWomen]]. A higher peak means more hours to clear it at the same rate [[jonesElim]]. If you are trying to work out whether you are safe to drive, assume the slow column, or do not drive.',
          },
        ],
      },
      {
        id: 'speed',
        h2: 'Can you get alcohol out of your system faster?',
        blocks: [
          {
            t: 'p',
            x: 'Not in any useful way. The rate is set by the liver’s enzymes [[jonesElim]], so coffee, a cold shower, water or a big meal after drinking may make you feel more awake but do not bring your BAC down faster. The only reliable fix is time. Eating before and while you drink slows how quickly alcohol reaches your blood, which lowers the peak, but it does not speed up removal.',
          },
          {
            t: 'p',
            x: 'If you are being tested because you are in treatment or a monitoring program, be aware that EtG tests are sensitive enough that the cutoff matters: higher cutoffs shorten the window to 1 to 3 days [[reisfield]]. Ask the program which cutoff it uses rather than guessing.',
          },
        ],
      },
      {
        id: 'longer',
        h2: 'What stays longer than the alcohol',
        blocks: [
          {
            t: 'p',
            x: 'Liver blood tests are not alcohol tests, but they do reflect recent drinking. GGT usually returns to normal within 2 to 3 weeks of stopping, and red blood cell size (MCV) takes 2 to 4 months [[niemela]]. If you are planning a blood test to see what a break has done, see [liver recovery after quitting alcohol](/sobergirl/liver-recovery-after-quitting-alcohol).',
          },
          { t: 'callout', kind: 'safety', title: 'If you drink every day', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      { q: 'How long does alcohol stay in your blood?', a: 'Until your liver clears it, at about 0.015% BAC an hour on average. A BAC of 0.08% takes about 5 hours to reach zero, and 3 to 8 hours depending on the person. Blood tests for alcohol itself detect the last several hours.' },
      { q: 'How long does alcohol stay in your urine?', a: 'Alcohol itself only for hours, but its breakdown products last longer: EtS up to about 36 hours and EtG 2 to 5 days, or 1 to 3 days at common test cutoffs.' },
      { q: 'How long does it take to sober up from one drink?', a: 'It depends on the BAC that drink produces, which depends on your size, sex and whether you have eaten. As a rough guide the liver clears about 0.015% BAC an hour; women reach a higher BAC from the same drink.' },
      { q: 'How long can a PEth test detect alcohol?', a: 'A PEth blood test usually reflects the past 1 to 7 days of drinking, and up to 60 days or longer after long-term heavy drinking.' },
      { q: 'Does coffee or water help you sober up faster?', a: 'No. They can make you feel more alert, but the liver clears alcohol at its own rate. Only time lowers your blood alcohol.' },
      { q: 'Can I drive the morning after drinking?', a: 'Not always. A peak of 0.15% can take about 10 hours to clear on average and up to about 15 hours. If you drank heavily, assume you may still be over the limit.' },
    ],
    related: ['how-much-alcohol-is-too-much-for-women', 'liver-recovery-after-quitting-alcohol', 'alcohol-withdrawal-timeline', 'hangxiety', 'drinking-problem-quiz', 'alcohol-flush-reaction', 'alcohol-poisoning-symptoms'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Hours, then days', caption: 'The counter starts from your last drink. Example data.' },
      { file: 'milestones', alt: 'Sober Girl milestones screen with badges from 1 day to 365 days', title: 'First milestones', caption: 'Badges from day 1 to day 365. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Liver recovery and blood tests */
  {
    slug: 'liver-recovery-after-quitting-alcohol',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Liver Recovery After Quitting Alcohol: Blood Test Timeline',
    metaDescription:
      'After you quit, GGT usually normalizes in 2 to 3 weeks and MCV in 2 to 4 months. A week-by-week liver blood test timeline, and when to see a doctor.',
    h1: 'Liver recovery after quitting alcohol: what your blood tests show, week by week',
    dek: 'Liver tests change on different clocks once you stop drinking. Here is what each marker means, when it usually returns to normal, and how to measure your own before and after.',
    quickAnswer:
      'After you stop drinking, a raised GGT, the liver test people most often watch, usually returns to normal within 2 to 3 weeks [[niemela]]. In a small study of men in alcohol detox, AST fell clearly within the first 10 days, while GGT fell on average but not significantly [[kethawath]]. In healthy moderate drinkers, GGT was lower after one month without alcohol and rose again when they drank [[munsterman]]. Red blood cell size (MCV), another sign of heavy drinking on a blood count, takes 2 to 4 months [[niemela]]. Alcohol-related fatty liver can reverse with abstinence [[liver]]. To see your own change, compare a test from before you stop with one 3 to 4 weeks later.',
    keywords: [
      'liver recovery after quitting alcohol',
      'liver recovery timeline after quitting alcohol',
      'blood test results after quitting alcohol',
      'how long for liver enzymes to return to normal after quitting alcohol',
      'ggt after quitting alcohol',
      'how long does it take for your liver to heal after quitting alcohol',
      'can your liver heal after drinking',
      'liver enzymes after stopping drinking',
    ],
    heroAlt: 'A blood test tube beside a calendar of ticked days and a falling line',
    sections: [
      {
        id: 'timeline',
        h2: 'Liver blood tests after quitting: the timeline',
        blocks: [
          {
            t: 'p',
            x: 'No single study measures every day, but a review of alcohol biomarkers and a handful of studies give a clear outline. Times are counted from your last drink.',
          },
          {
            t: 'table',
            caption: 'Studies of specific groups, not a promise for your own results. Sources read 7 November 2026.',
            head: ['Time without alcohol', 'What the evidence shows', 'Strength of evidence'],
            rows: [
              ['Days 1 to 7', 'Withdrawal, if any, peaks at 24 to 72 hours [[medline]]. Too early for meaningful liver test changes.', 'Clinical guidance'],
              ['Day 10', 'In 25 men in inpatient detox, AST fell clearly by day 10; GGT fell on average but not significantly [[kethawath]].', 'Small study'],
              ['Weeks 2 to 3', 'A raised GGT usually returns to normal in this window [[niemela]].', 'Review'],
              ['1 month', 'In healthy moderate drinkers, GGT was lower after a month without alcohol and rose again when they drank [[munsterman]]. Insulin resistance, blood pressure and weight also fell in another one-month study [[bmj]].', 'Studies'],
              ['2 to 4 months', 'Red blood cell size (MCV) returns to normal [[niemela]].', 'Review'],
              ['Longer', 'Alcohol-related fatty liver can reverse; in advanced disease, abstinence can stabilize it [[liver]].', 'Review'],
            ],
          },
          figure(
            'liver-recovery-after-quitting-alcohol-markers',
            'Timeline bars for liver blood tests after quitting alcohol: AST falling in the first 10 days, GGT normal in 2 to 3 weeks, MCV normal in 2 to 4 months',
            'Each marker has its own clock',
            'From a review of alcohol biomarkers and a small detox study. Illustrative.',
          ),
        ],
      },
      {
        id: 'markers',
        h2: 'What each liver test means',
        blocks: [
          {
            t: 'ul',
            items: [
              '**GGT (gamma-glutamyl transferase).** The liver test most people watch when they stop drinking. It is not specific to alcohol: fatty liver linked to overweight is the most common other reason for raised GGT and ALT [[niemela]].',
              '**ALT and AST.** Enzymes released when liver cells are damaged. AST fell clearly within 10 days in the small detox study [[kethawath]].',
              '**MCV (mean corpuscular volume).** Not a liver test but a measure of red blood cell size on a full blood count. Long-term heavy drinking raises it, and it takes 2 to 4 months to settle after stopping [[niemela]].',
            ],
          },
          {
            t: 'p',
            x: 'What counts as normal depends on the lab. Compare results from the same lab, and read them against the reference range printed on your report.',
          },
        ],
      },
      {
        id: 'heal',
        h2: 'Can your liver heal after drinking?',
        blocks: [
          {
            t: 'p',
            x: 'Often, yes, at least in part. Alcohol-related fatty liver, the earliest stage, can reverse when drinking stops, while in more advanced liver disease abstinence can stabilize the damage rather than undo it [[liver]]. Normal blood tests are encouraging but do not prove the liver itself is healthy, and some damage does not show on routine blood tests at all. If you have drunk heavily for years, ask your doctor whether you need more than blood work.',
          },
          {
            t: 'p',
            x: 'You may see claims that fatty liver always clears in a set number of weeks. We did not find a reliable timeline for that, so we do not give one.',
          },
        ],
      },
      {
        id: 'not-dropping',
        h2: 'Why your numbers might not drop',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Another cause.** Fatty liver linked to overweight raises GGT and ALT too [[niemela]], and those will only partly fall without alcohol.',
              '**Too early.** MCV needs 2 to 4 months [[niemela]]. A blood count at two weeks tells you little about it.',
              '**Advanced disease.** Abstinence can stabilize advanced liver disease without returning tests to normal [[liver]].',
              '**Different labs.** Results from two labs are only roughly comparable.',
            ],
          },
          {
            t: 'p',
            x: 'If your tests are still raised after a month without alcohol, see your doctor. It is not a reason to panic, but it is a reason to find the cause.',
          },
        ],
      },
      {
        id: 'measure',
        h2: 'How to measure your own before and after',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Before you stop:** ask your doctor for liver tests (GGT, ALT, AST) and a full blood count with MCV. Saying you are taking a break and want a baseline is enough.',
              '**After 3 to 4 weeks:** repeat the liver tests, at the same lab if you can.',
              '**After 3 months:** repeat the blood count if your MCV was raised [[niemela]].',
              '**Log your weight and sleep alongside.** They help explain what the lab numbers show.',
            ],
          },
          {
            t: 'p',
            x: 'For what a full month changes beyond the liver, see [30 days sober](/sobergirl/30-days-sober) and [30 days no alcohol: before and after](/sobergirl/30-days-no-alcohol-before-and-after).',
          },
          { t: 'callout', kind: 'safety', title: 'Heavy drinkers: speak to a doctor before stopping', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      { q: 'How long does it take for liver enzymes to return to normal after quitting alcohol?', a: 'A raised GGT usually returns to normal within 2 to 3 weeks. AST fell clearly within 10 days in a small detox study. Red blood cell size (MCV) takes 2 to 4 months.' },
      { q: 'Can your liver heal after years of drinking?', a: 'Often in part. Alcohol-related fatty liver can reverse when drinking stops, while advanced liver disease can be stabilized rather than undone. Your doctor can tell you which applies to you.' },
      { q: 'Will my liver tests be normal after 30 days sober?', a: 'Often, if alcohol was the only reason they were raised. GGT usually normalizes in 2 to 3 weeks and was lower after a month in healthy moderate drinkers. MCV can still be raised at 30 days.' },
      { q: 'Why is my GGT still high after quitting alcohol?', a: 'GGT is not specific to alcohol. Fatty liver linked to overweight is the most common other cause. It may also be too early, or there may be another liver problem worth checking with a doctor.' },
      { q: 'What blood tests show heavy drinking?', a: 'GGT, AST, ALT and MCV are routine tests that rise with heavy drinking, though none is specific to alcohol. Specialized tests such as PEth detect recent drinking more directly.' },
      { q: 'When should I get my liver tested after quitting?', a: 'Once before you stop and again after 3 to 4 weeks, ideally at the same lab. Recheck MCV after about 3 months if it was raised.' },
    ],
    related: ['how-long-does-alcohol-stay-in-your-system', '30-days-sober', '30-days-no-alcohol-before-and-after', 'alcohol-withdrawal-timeline', 'what-happens-when-you-stop-drinking-alcohol', 'alcoholic-ketoacidosis', 'does-alcohol-cause-cancer', 'alcohol-and-gout'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Know when to retest', caption: 'The counter tells you when you reach 3 to 4 weeks. Example data.' },
      { file: 'journal', alt: 'Sober Girl private journal screen with a short entry', title: 'Log the results', caption: 'Keep your test results and notes in a private journal (Plus). Example data.' },
    ],
  },
];
