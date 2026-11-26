import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL, figure } from './shared';

// Wave 6 (7 November 2026). Targets from the DataForSEO pull of the same day (US, monthly):
// does kombucha have alcohol 6,600; high functioning alcoholic 6,600; holiday heart syndrome 5,400;
// alcohol shakes 2,400 + alcohol tremors 1,600; alcohol and cholesterol 2,400.
// Each page opens with a real-life moment, answers in the first lines, then shows the evidence.
// Sources were read 7 November 2026 (abstracts via Europe PMC where the journal page was blocked).

export const WAVE6_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ Kombucha */
  {
    slug: 'does-kombucha-have-alcohol',
    kicker: 'Explainer',
    sources: [],
    metaTitle: 'Does Kombucha Have Alcohol? How Much, and Is It OK Sober?',
    metaDescription:
      'Yes, a little. Store kombucha must stay under 0.5% alcohol, but labs found 1.1% to 2% in some bottles, and it rises in the fridge. What it means if sober.',
    h1: 'Does kombucha have alcohol? How much, and whether it fits a sober life',
    dek: 'It is the drink a lot of people reach for when they stop drinking. It is also, technically, a fermented drink. Here is what is really in the bottle.',
    quickAnswer:
      'Yes, kombucha contains a small amount of alcohol because it is fermented. In the US, kombucha sold as a soft drink must stay below 0.5% alcohol by volume; at 0.5% or more it is legally an alcohol beverage, including when it gets there by fermenting further in the bottle [[ttbKombucha]]. Lab tests have found more than the label suggests: one study measured 1.12% to 2.00% in commercial samples, and the alcohol rose during 60 days of storage, even in the fridge [[talebi]]. That is still far less than beer at about 5% [[niaaaStandard]]. Whether it fits your sobriety is your call; the evidence on alcohol-free and low-alcohol drinks for people in recovery is limited [[holmes]].',
    keywords: [
      'does kombucha have alcohol',
      'how much alcohol is in kombucha',
      'kombucha alcohol content',
      'can kombucha get you drunk',
      'is kombucha ok for recovering alcoholics',
      'kombucha sober',
      'non alcoholic kombucha',
    ],
    heroAlt: 'A kombucha bottle with a tea leaf label beside a small measuring line marked 0.5%',
    sections: [
      {
        id: 'answer',
        h2: 'How much alcohol is in kombucha?',
        blocks: [
          {
            t: 'p',
            x: 'Picture the first weekend without wine. You want something cold, a little sour, something that feels like a grown-up drink, and kombucha is right there by the checkout. Then you read “contains trace alcohol” on the label and wonder if you just broke your streak.',
          },
          {
            t: 'p',
            x: 'Kombucha is sweetened tea fermented with yeast and bacteria. The yeast makes alcohol, the bacteria turn much of it into acid, and a little is left. Federal rules draw the line at 0.5% alcohol by volume: below it, kombucha is sold as a soft drink; at or above it, it is an alcohol beverage that must carry the government health warning [[ttbKombucha]].',
          },
          {
            t: 'table',
            caption: 'Alcohol by volume. The legal line is from TTB [[ttbKombucha]], the tested range from a lab study of commercial kombucha [[talebi]], and beer from NIAAA [[niaaaStandard]].',
            head: ['Drink', 'Alcohol by volume', 'Source'],
            rows: [
              ['Kombucha sold as a soft drink (legal limit)', 'under 0.5%', 'Federal rule [[ttbKombucha]]'],
              ['Commercial kombucha tested in a lab', '1.12% to 2.00%', 'Lab study, 2017 [[talebi]]'],
              ['Regular beer', 'about 5%', 'NIAAA [[niaaaStandard]]'],
            ],
          },
          figure(
            'does-kombucha-have-alcohol-abv',
            'Bar chart of alcohol by volume: kombucha legal limit 0.5%, tested commercial kombucha 1.12% to 2%, regular beer about 5%',
            'Kombucha is low, but not always as low as the label',
            'Legal limit from TTB, tested range from Talebi et al. 2017, beer from NIAAA.',
          ),
        ],
      },
      {
        id: 'rises',
        h2: 'Why the alcohol can rise after you buy it',
        blocks: [
          {
            t: 'p',
            x: 'Raw kombucha is alive. The yeast keeps working after bottling, which is why the federal rules cover kombucha that crosses 0.5% through continued fermentation in the bottle [[ttbKombucha]]. In the 2017 lab study, the alcohol in tracked samples rose significantly over 60 days, both in a fridge at 4 °C and at room temperature [[talebi]]. Older bottles and bottles left out of the fridge are the ones most likely to have drifted up.',
          },
          {
            t: 'p',
            x: 'Home-brewed kombucha has no label and no testing, so its alcohol is anyone’s guess. If the number matters to you, buy pasteurized or “non-alcoholic” versions with a stated alcohol content and drink them fresh.',
          },
        ],
      },
      {
        id: 'drunk',
        h2: 'Can kombucha get you drunk?',
        blocks: [
          {
            t: 'p',
            x: 'In practice, no. A US standard drink holds 14 grams of alcohol, the amount in 12 ounces of 5% beer [[niaaaStandard]]. By our arithmetic, a 16-ounce bottle of kombucha at 0.5% holds about 1.9 grams, an eighth of a standard drink, and a bottle at the 2% top of the lab range about 7.5 grams, roughly half. At the legal limit you would need seven or eight bottles to match one beer. Alcohol leaves the blood at about 0.015% blood alcohol an hour on average [[jonesElim]], so small amounts spread over a meal do not build up.',
          },
        ],
      },
      {
        id: 'sober',
        h2: 'Is kombucha OK if you are sober?',
        blocks: [
          {
            t: 'p',
            x: 'There is no single answer, and the research does not settle it: a 2026 commentary in Addiction says the evidence on alcohol-free and low-alcohol products for higher-risk groups is limited [[holmes]]. What helps is being honest about why you want it.',
          },
          {
            t: 'ul',
            items: [
              '**If it is a tasty soft drink to you,** many sober people drink it without a second thought.',
              '**If the taste or the ritual pulls you toward a real drink,** that is a reason to skip it, at least early on. The same goes for [non-alcoholic beer](/sobergirl/non-alcoholic-beer) and [non-alcoholic wine](/sobergirl/non-alcoholic-wine).',
              '**If you are tested for alcohol** as part of treatment or monitoring, ask the program before drinking fermented drinks. Some urine tests are sensitive enough that the cutoff matters [[reisfield]].',
              '**If you are on disulfiram (Antabuse),** ask your prescriber first, since disulfiram works by reacting to alcohol [[niaaaTreatment]]. See [medicines that help you quit](/sobergirl/naltrexone-for-alcohol).',
            ],
          },
          {
            t: 'p',
            x: 'Want something with no question mark at all? Sparkling water with lime, iced tea, or one of our [easy mocktails](/sobergirl/easy-mocktails) cover the same evening slot.',
          },
        ],
      },
    ],
    faqs: [
      { q: 'Does kombucha have alcohol?', a: 'Yes, a small amount, because it is fermented. Kombucha sold as a soft drink in the US must be under 0.5% alcohol by volume, but lab tests have found 1.12% to 2.00% in some commercial bottles.' },
      { q: 'Can you get drunk on kombucha?', a: 'Not realistically. A 16-ounce bottle at the 0.5% limit holds about an eighth of a standard drink; even at 2% it is roughly half of one.' },
      { q: 'Does kombucha get more alcoholic in the fridge?', a: 'It can. In a lab study the alcohol in kombucha rose significantly over 60 days, both refrigerated and at room temperature. Fresh bottles are lower.' },
      { q: 'Is kombucha OK for someone in recovery?', a: 'It depends on the person. Some sober people drink it as a soft drink; others find the taste or ritual a trigger. The research on low-alcohol drinks in recovery is limited, so go with what keeps you steady.' },
      { q: 'Can kombucha make you fail an alcohol test?', a: 'Possibly, depending on the test and its cutoff. If you are being tested, ask the program before drinking fermented drinks.' },
    ],
    related: ['non-alcoholic-beer', 'non-alcoholic-wine', 'easy-mocktails', 'how-long-does-alcohol-stay-in-your-system', 'what-to-do-instead-of-drinking', 'antabuse'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Your streak, your rules', caption: 'You decide what counts. The counter keeps going. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle and a 10-minute timer', title: 'If a drink pulls you in', caption: 'A 10-minute timer for the moment a craving shows up. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ High functioning alcoholic */
  {
    slug: 'high-functioning-alcoholic',
    kicker: 'Understanding',
    sources: [],
    metaTitle: 'High Functioning Alcoholic: Signs, 11 Questions, Next Steps',
    metaDescription:
      'Holding it together does not rule out a drinking problem. About 1 in 5 US adults with alcohol dependence fit a functional profile. The 11 questions to ask.',
    h1: 'High functioning alcoholic: signs you are holding it together, and paying for it',
    dek: 'Good job, tidy house, nobody worried. And a bottle most nights that you would rather not count. This page is for that gap between how it looks and how it feels.',
    quickAnswer:
      '“High functioning alcoholic” is not a medical diagnosis, but the pattern is real. In a national US study of adults with alcohol dependence, about 19.5% fell into a functional subtype: typically middle-aged, well-educated, with stable jobs and families [[mossSubtypes]]. Doctors do not ask whether you function; they diagnose alcohol use disorder from 11 questions about the past year, such as drinking more than you meant to, wanting to cut down and not managing it, or carrying on despite problems. Two or three yes answers mean mild, four or five moderate, six or more severe [[niaaaAud]]. You can be successful and still meet that bar, and help works at every level.',
    keywords: [
      'high functioning alcoholic',
      'functioning alcoholic',
      'signs of a high functioning alcoholic',
      'am i a functioning alcoholic',
      'high functioning alcoholic woman',
      'functional alcoholic',
      'high functioning alcoholism',
    ],
    heroAlt: 'A neat desk with a laptop and a planner, and a wine glass half hidden behind the screen',
    sections: [
      {
        id: 'what',
        h2: 'What a high functioning alcoholic looks like',
        blocks: [
          {
            t: 'p',
            x: 'It usually starts as something that does not look like a problem at all: a glass while cooking, another with dinner, the rest of the bottle on the sofa. The work gets done. The kids get to school. Nobody has ever seen you drunk. The only person keeping score is you, at 3 a.m., when you wake up with your heart racing and promise that tonight will be different.',
          },
          {
            t: 'p',
            x: 'Researchers have a name for this profile. When NIAAA scientists sorted 1,484 US adults with alcohol dependence into subtypes, about 19.5% formed a “functional” group: typically middle-aged, well-educated, with stable jobs and families [[mossSubtypes]]. They were not the people anyone imagined when they heard the word alcoholic, which is exactly why the label “high functioning” stuck.',
          },
          figure(
            'high-functioning-alcoholic-subtypes',
            'Bar chart of the five subtypes of alcohol dependence in a US survey: young adult about 31%, young antisocial about 21%, functional 19.5%, intermediate familial about 19%, chronic severe about 9%',
            'Most dependent drinkers are not the stereotype',
            'Subtypes from Moss et al. 2007 (NESARC survey of 1,484 US adults with alcohol dependence).',
          ),
        ],
      },
      {
        id: 'questions',
        h2: 'The 11 questions that matter more than “functioning”',
        blocks: [
          {
            t: 'p',
            x: 'Doctors diagnose alcohol use disorder, a medical condition in which your ability to stop or control drinking is impaired despite the consequences [[niaaaAud]]. They use 11 questions about the past year. NIAAA lists them in plain language [[niaaaAud]]:',
          },
          {
            t: 'ol',
            items: [
              'Have you ended up drinking more, or for longer, than you meant to?',
              'Have you wanted to cut down or stop, or tried, and not managed it?',
              'Have you spent a lot of time drinking, being sick from it or getting over it?',
              'Have you wanted a drink so badly you could not think of anything else?',
              'Has drinking, or being sick from it, got in the way of home, family, work or school?',
              'Have you kept drinking even though it caused trouble with family or friends?',
              'Have you given up or cut back on things you enjoyed so you could drink?',
              'Have you got into situations while or after drinking that raised your chances of getting hurt?',
              'Have you kept drinking even though it made you feel depressed or anxious, worsened another health problem, or after a memory blackout?',
              'Have you needed more to get the effect you want, or found your usual amount does less?',
              'When the alcohol wore off, have you had withdrawal symptoms such as trouble sleeping, shakiness, restlessness, nausea, sweating or a racing heart?',
            ],
          },
          {
            t: 'p',
            x: 'Two or three yes answers point to mild alcohol use disorder, four or five to moderate, and six or more to severe [[niaaaAud]]. Notice how many of these questions can be true while your work reviews are excellent. Functioning is about what other people see. These questions are about what drinking is doing to you.',
          },
        ],
      },
      {
        id: 'signs',
        h2: 'Signs that are easy to explain away',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Rules that keep moving.** Only on weekends, then only after six, then only wine.',
              '**Counting other people’s drinks** so yours look normal.',
              '**Waking at 3 a.m.** with a racing heart or [hangxiety](/sobergirl/hangxiety). Alcohol fragments sleep in the second half of the night [[sleep]].',
              '**A morning tremor or sweats** that settle once you drink. That is withdrawal, one of the 11 questions above [[niaaaAud]]. See [alcohol shakes](/sobergirl/alcohol-shakes).',
              '**Gaps in memory** from the night before [[niaaaBlackouts]].',
              '**Being above the weekly line** without anyone noticing. For women, NIAAA counts 8 or more drinks a week as heavy drinking [[niaaaPatterns]].',
            ],
          },
        ],
      },
      {
        id: 'next',
        h2: 'What to do if this sounds like you',
        blocks: [
          {
            t: 'p',
            x: 'High functioning is often what keeps people from getting help: life has not fallen apart, so it does not feel urgent. Of the 14.1 million US adults with alcohol use disorder in 2019, only 1.6% used a medication for it [[hanMaud]]. You do not need a crisis to change something.',
          },
          {
            t: 'ol',
            items: [
              '**Count for two weeks** without changing anything. Write down every drink. The number is information, not a verdict.',
              '**Try a defined break,** such as a [30-day challenge](/sobergirl/30-day-no-alcohol-challenge). If it is much harder than you expected, that is useful to know.',
              '**Talk to a doctor.** There are nonaddictive medicines that reduce the urge to drink [[niaaaTreatment]]; see [naltrexone and other medicines](/sobergirl/naltrexone-for-alcohol).',
              '**Find your kind of support.** Peer groups, therapy and apps all count. The NIAAA Alcohol Treatment Navigator helps you find evidence-based care [[navigator]].',
            ],
          },
          { t: 'callout', kind: 'safety', title: 'If you drink every day', x: SAFETY_WITHDRAWAL },
          {
            t: 'p',
            x: 'In the US, the SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7 [[samhsa]]. For a faster private check, take the [3-question drinking quiz](/sobergirl/drinking-problem-quiz).',
          },
        ],
      },
    ],
    faqs: [
      { q: 'What is a high functioning alcoholic?', a: 'Someone who meets the criteria for alcohol use disorder while keeping up work, family and appearances. It is not a medical diagnosis. In a US study, about 19.5% of adults with alcohol dependence fit a functional profile: middle-aged, well-educated, with stable jobs and families.' },
      { q: 'How do I know if I am a functioning alcoholic?', a: 'Use the 11 questions doctors use for alcohol use disorder, about the past year: drinking more than intended, failing to cut down, cravings, withdrawal and so on. Two or three yes answers mean mild, four or five moderate, six or more severe.' },
      { q: 'Can a high functioning alcoholic stop on their own?', a: 'Some people cut down or stop without formal treatment, but if you drink heavily every day, talk to a doctor first because withdrawal can be dangerous. Medicines and support make it easier.' },
      { q: 'Is drinking a bottle of wine a night high functioning alcoholism?', a: 'A bottle of wine is about 5 standard drinks, above NIAAA’s heavy drinking line for women of 4 on any day. Whether it is alcohol use disorder depends on the 11 questions, but it is worth taking seriously.' },
      { q: 'Why don’t functional drinkers get help?', a: 'Often because nothing has visibly fallen apart. Treatment is rare in general: in 2019 only 1.6% of US adults with alcohol use disorder used a medication for it.' },
    ],
    related: ['gray-area-drinking', 'drinking-problem-quiz', 'is-a-bottle-of-wine-a-day-too-much', 'how-to-stop-drinking-wine-every-night', 'naltrexone-for-alcohol', 'delirium-tremens', 'acamprosate-for-alcohol', 'alcohol-tolerance'],
    shots: [
      { file: 'journal', alt: 'Sober Girl private journal screen with a short entry', title: 'Private by design', caption: 'A journal nobody else sees (Plus). Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'The number you can see', caption: 'Days and money, counted quietly. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Holiday heart syndrome */
  {
    slug: 'holiday-heart-syndrome',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Holiday Heart Syndrome: Alcohol, AFib and What to Do',
    metaDescription:
      'Holiday heart is an irregular heartbeat, often AFib, after drinking. One drink doubled the odds of an episode in one study. Symptoms, when to call 911.',
    h1: 'Holiday heart syndrome: when a night of drinking throws off your heartbeat',
    dek: 'The party ends, you lie down, and your heart is fluttering, racing, skipping. It has a name, it is more common than people think, and it is worth taking seriously.',
    quickAnswer:
      'Holiday heart syndrome is an irregular heart rhythm, most often atrial fibrillation, brought on by drinking, often after a heavy night. The term comes from a 1978 paper on alcohol-associated rhythm disorders [[ettinger]]. MedlinePlus lists alcohol, especially binge drinking, among the causes of atrial fibrillation [[medAfib]]. In a 2021 study of people with intermittent atrial fibrillation, one drink in the previous 4 hours went with twice the odds of an episode, and two or more with more than three times the odds [[marcusAf]]. In a randomized trial, regular drinkers with atrial fibrillation who cut alcohol had fewer recurrences (53% versus 73%) [[voskoboinik]]. Call 911 for chest pain or pressure [[medAfib]].',
    keywords: [
      'holiday heart syndrome',
      'holiday heart',
      'alcohol and atrial fibrillation',
      'afib after drinking',
      'heart palpitations after drinking',
      'irregular heartbeat after drinking alcohol',
      'can alcohol cause afib',
    ],
    heroAlt: 'A heart outline with an uneven heartbeat line running through it, beside a champagne glass',
    sections: [
      {
        id: 'what',
        h2: 'What is holiday heart syndrome?',
        blocks: [
          {
            t: 'p',
            x: 'It is late on the night of a wedding or a holiday party. You were fine all evening. Then, lying in bed, you feel it: a flutter in your chest, a pulse that will not settle into a rhythm, a racing beat that comes in waves. That is the experience doctors named holiday heart in 1978, in a paper on rhythm disorders linked to alcohol [[ettinger]].',
          },
          {
            t: 'p',
            x: 'The rhythm involved is usually atrial fibrillation (AFib): the upper chambers of the heart quiver instead of beating in step. MedlinePlus lists alcohol use, especially binge drinking, among its causes, and its symptoms include palpitations, a fast or irregular pulse, dizziness, tiredness, shortness of breath and chest pain or pressure [[medAfib]].',
          },
        ],
      },
      {
        id: 'evidence',
        h2: 'How much alcohol does it take?',
        blocks: [
          {
            t: 'p',
            x: 'Less than the name suggests. In a 2021 study, 100 adults with intermittent AFib wore a heart monitor and an alcohol sensor for four weeks and pressed a button for every drink [[marcusAf]]. An AFib episode was linked to twice the odds of having had one drink in the previous 4 hours, and more than three times the odds of two or more drinks [[marcusAf]]. Most participants were men around 64, and the results apply to people who already have AFib, not everyone [[marcusAf]].',
          },
          {
            t: 'table',
            caption: 'Findings from a monitoring study [[marcusAf]] and a randomized trial [[voskoboinik]] in people who already had atrial fibrillation.',
            head: ['What was measured', 'Result', 'Study'],
            rows: [
              ['1 drink in the previous 4 hours', 'About 2 times the odds of an AFib episode', 'Marcus 2021 [[marcusAf]]'],
              ['2 or more drinks in the previous 4 hours', 'About 3.6 times the odds', 'Marcus 2021 [[marcusAf]]'],
              ['AFib came back within 6 months: kept drinking', '73%', 'Voskoboinik 2020 [[voskoboinik]]'],
              ['AFib came back within 6 months: asked to abstain', '53%', 'Voskoboinik 2020 [[voskoboinik]]'],
            ],
          },
          figure(
            'holiday-heart-syndrome-recurrence',
            'Bar chart from a randomized trial: atrial fibrillation came back within 6 months in 73% of regular drinkers who kept drinking and 53% of those asked to abstain',
            'Cutting alcohol meant fewer AFib returns',
            'Voskoboinik et al., NEJM 2020: 140 regular drinkers with atrial fibrillation.',
          ),
        ],
      },
      {
        id: 'stop',
        h2: 'Does stopping drinking help?',
        blocks: [
          {
            t: 'p',
            x: 'The best evidence says yes. In a trial at six Australian hospitals, 140 adults with AFib who drank 10 or more standard drinks a week were randomly assigned to abstain or carry on as usual [[voskoboinik]]. The abstinence group went from about 17 drinks a week to about 2. Over six months, AFib returned in 53% of them versus 73% of those who kept drinking, and it took longer to come back [[voskoboinik]]. The trial was small and mostly men, but it is the clearest test so far.',
          },
          {
            t: 'p',
            x: 'If one bad night has already happened, it is a strong reason to look at your drinking. The holidays are the hardest time to do that, so [sober holidays](/sobergirl/sober-holidays) and [Blackout Wednesday](/sobergirl/blackout-wednesday) have plans for the parties.',
          },
        ],
      },
      {
        id: 'do',
        h2: 'What to do if your heart races after drinking',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Chest pain or pressure: call 911** or your local emergency number right away [[medAfib]].',
              '**Fainting, severe shortness of breath or feeling very unwell:** get emergency care.',
              '**Palpitations that settle:** still contact your doctor. MedlinePlus advises seeing a provider for any AFib symptoms [[medAfib]], and a recording of your rhythm helps.',
              '**If you drink heavily and your heart races when you stop,** that can be withdrawal instead. An irregular heartbeat during withdrawal is a reason to call 911 [[medline]].',
            ],
          },
          {
            t: 'p',
            x: 'For the wider picture of alcohol and the heart, see [alcohol and blood pressure](/sobergirl/alcohol-and-blood-pressure).',
          },
        ],
      },
    ],
    faqs: [
      { q: 'What is holiday heart syndrome?', a: 'An irregular heart rhythm, usually atrial fibrillation, triggered by drinking, often after a heavy night. The term was coined in a 1978 paper on alcohol-associated rhythm disorders.' },
      { q: 'Can one drink cause AFib?', a: 'In people who already have intermittent AFib, a 2021 study found one drink in the previous 4 hours went with about twice the odds of an episode, and two or more drinks with more than three times the odds.' },
      { q: 'How long does holiday heart last?', a: 'It varies, so do not wait it out to find out. Get emergency care for chest pain, fainting or severe breathlessness, and see a doctor about any episode.' },
      { q: 'Does quitting alcohol stop AFib?', a: 'It helps. In a randomized trial, AFib came back in 53% of regular drinkers asked to abstain versus 73% of those who kept drinking over six months.' },
      { q: 'Are heart palpitations after drinking dangerous?', a: 'They can be harmless or a sign of atrial fibrillation. Call 911 for chest pain or pressure; otherwise contact your doctor, especially if it happens more than once.' },
    ],
    related: ['alcohol-and-blood-pressure', 'sober-holidays', 'blackout-wednesday', 'alcohol-withdrawal-timeline', 'benefits-of-quitting-alcohol'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Through the season', caption: 'Count every sober party night. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS screen with a breathing circle and a 10-minute timer', title: 'When the toast comes round', caption: 'Step out for ten minutes. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Alcohol shakes */
  {
    slug: 'alcohol-shakes',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Alcohol Shakes: Why Hands Tremble, and Withdrawal',
    metaDescription:
      'Shaky hands after drinking are often an early sign of alcohol withdrawal, starting 6 to 24 hours after the last drink. How long they last, getting help.',
    h1: 'Alcohol shakes: why your hands tremble after drinking, and what it means',
    dek: 'Your hand shakes as you lift the coffee cup, and a drink makes it stop. That combination is your body telling you something important.',
    quickAnswer:
      'The shakes, a tremor in the hands that shows up after drinking, are one of the early signs of alcohol withdrawal. Withdrawal symptoms usually begin 6 to 24 hours after the last drink, and tremor sits in the first, mild stage alongside anxiety, insomnia, headache and palpitations [[aafpAws]]. Symptoms tend to peak between 24 and 72 hours and can go on for weeks [[medline]]. If a drink in the morning stops the shaking, that is a sign of dependence, not a cure. Shakes with seizures, fever, severe confusion, hallucinations or an irregular heartbeat need emergency care [[medline]]. A tremor that alcohol briefly calms can also be essential tremor, which needs a doctor, not a drink [[mostile]].',
    keywords: [
      'alcohol shakes',
      'alcohol tremors',
      'shaky hands after drinking',
      'how long do alcohol shakes last',
      'hangover shakes',
      'morning shakes alcohol',
      'alcohol withdrawal tremors',
    ],
    heroAlt: 'A coffee cup with ripples in it and small motion lines on either side',
    sections: [
      {
        id: 'why',
        h2: 'Why your hands shake after drinking',
        blocks: [
          {
            t: 'p',
            x: 'It often starts small. A slight tremor when you hold your phone the morning after, put down to a late night. Then it is there most mornings. Then you notice that a drink, or two, makes it go away, and some part of you files that away as useful.',
          },
          {
            t: 'p',
            x: 'Regular heavy drinking slows the brain down, and the brain pushes back to stay balanced. When the alcohol wears off, that push-back is no longer opposed, and the nervous system runs fast: shaky hands, sweating, a racing heart, anxiety, broken sleep. Clinicians list tremor among the first-stage symptoms of alcohol withdrawal, along with anxiety, insomnia, headache, palpitations and stomach upset [[aafpAws]]. MedlinePlus lists jumpiness or shakiness as a common withdrawal symptom [[medline]].',
          },
          {
            t: 'p',
            x: 'If a morning drink stops the shaking, the drink is treating withdrawal. That relief is exactly what keeps the cycle going, and the shakes are one of the 11 questions doctors use to diagnose alcohol use disorder [[niaaaAud]].',
          },
        ],
      },
      {
        id: 'how-long',
        h2: 'How long do alcohol shakes last?',
        blocks: [
          {
            t: 'table',
            caption: 'Timing of withdrawal from a clinical review [[aafpAws]] and MedlinePlus [[medline]] [[medlineDT]]. Counted from the last drink.',
            head: ['Time since last drink', 'What usually happens'],
            rows: [
              ['6 to 24 hours', 'Withdrawal begins; tremor, anxiety and poor sleep are early signs [[aafpAws]]'],
              ['24 to 72 hours', 'Symptoms usually peak [[medline]]; withdrawal seizures are possible [[aafpAws]]'],
              ['48 to 96 hours', 'Usual window for delirium tremens, a medical emergency [[medlineDT]]'],
              ['Weeks', 'Milder symptoms can go on for weeks [[medline]]'],
            ],
          },
          figure(
            'alcohol-shakes-signs',
            'Three cards: shaky hands the morning after heavy drinking usually mean early withdrawal; shaking with seizure, fever, confusion or hallucinations is an emergency; a tremor that a drink briefly calms may be essential tremor',
            'Three kinds of shaking, three different answers',
            'From MedlinePlus, American Family Physician and a review on essential tremor.',
          ),
        ],
      },
      {
        id: 'emergency',
        h2: 'When the shakes are an emergency',
        blocks: [
          {
            t: 'p',
            x: 'Call 911 or your local emergency number if shaking comes with a seizure, a fever, severe confusion, hallucinations or an irregular heartbeat [[medline]]. Those are signs of severe withdrawal or delirium tremens, which is a medical emergency [[medlineDT]]. It is most common in people who have had withdrawal before or who have been drinking for more than 10 years [[medlineDT]].',
          },
          { t: 'callout', kind: 'safety', title: 'Do not stop suddenly if you shake in the mornings', x: SAFETY_WITHDRAWAL },
        ],
      },
      {
        id: 'not-withdrawal',
        h2: 'When it might not be withdrawal',
        blocks: [
          {
            t: 'p',
            x: 'Essential tremor is a movement disorder that causes shaking, often in the hands. Many people with it notice that a drink calms it for a while, which can lead to drinking to steady the hands. A review in Movement Disorders warns that the effect is brief, the tremor rebounds, and the risk of addiction makes alcohol an inappropriate treatment [[mostile]]. If your tremor was there before you drank heavily, or runs in your family, see a doctor. There are proper treatments.',
          },
          {
            t: 'p',
            x: 'A one-off shaky morning after a big night with little sleep and no food is also common. It becomes a pattern worth acting on when it happens most mornings, or when drinking is what fixes it.',
          },
        ],
      },
      {
        id: 'stop',
        h2: 'How to stop the shakes for good',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Tell a doctor about the shakes.** They are the clearest sign that stopping should be planned, often with medicine for the first days.',
              '**Ask about medicines that help after detox.** Naltrexone and acamprosate are nonaddictive [[niaaaTreatment]]; see [naltrexone and other medicines](/sobergirl/naltrexone-for-alcohol).',
              '**Know the timeline** so you are not frightened by it: [the alcohol withdrawal timeline](/sobergirl/alcohol-withdrawal-timeline).',
              '**Expect better sleep to come later than steady hands.** See [sleep after quitting alcohol](/sobergirl/sleep-after-quitting-alcohol).',
            ],
          },
        ],
      },
    ],
    faqs: [
      { q: 'Why do my hands shake after drinking?', a: 'Usually because of early alcohol withdrawal. When alcohol wears off after regular heavy drinking, the nervous system runs fast. Tremor is a first-stage withdrawal symptom and usually starts 6 to 24 hours after the last drink.' },
      { q: 'How long do alcohol shakes last?', a: 'Withdrawal symptoms usually peak at 24 to 72 hours and then ease, though milder symptoms can last for weeks. Severe symptoms need medical care.' },
      { q: 'Are alcohol shakes dangerous?', a: 'The shakes themselves are a warning sign rather than the danger. Shaking with a seizure, fever, severe confusion, hallucinations or an irregular heartbeat is an emergency: call 911.' },
      { q: 'Why does a drink stop the shakes?', a: 'Because it treats the withdrawal for a while. That relief keeps the cycle going, and withdrawal is one of the criteria for alcohol use disorder.' },
      { q: 'Can you get the shakes after one night of drinking?', a: 'A shaky morning after a big night with little sleep or food is common. Shakes most mornings, or shakes that a drink fixes, point to withdrawal.' },
    ],
    related: ['alcohol-withdrawal-timeline', 'high-functioning-alcoholic', 'naltrexone-for-alcohol', '24-hours-sober', 'how-to-quit-drinking-on-your-own', 'delirium-tremens', 'alcoholic-ketoacidosis', 'how-to-taper-off-alcohol'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Hours, then days', caption: 'Count from your last drink. Example data.' },
      { file: 'milestones', alt: 'Sober Girl milestones screen with badges from 1 day to 365 days', title: 'The first week', caption: 'Badges for day 1, day 3 and day 7. Example data.' },
    ],
  },

  /* ------------------------------------------------------------------ Alcohol and cholesterol */
  {
    slug: 'alcohol-and-cholesterol',
    kicker: 'Health',
    sources: [],
    metaTitle: 'Alcohol and Cholesterol: Does Drinking Raise or Lower It?',
    metaDescription:
      'Alcohol nudges HDL up, but heavy drinking raises triglycerides, and genetic studies find drinking less is better for the heart. What a lipid panel shows.',
    h1: 'Alcohol and cholesterol: what drinking does to your lipid panel',
    dek: 'Maybe a doctor once told you red wine was good for your cholesterol. The real picture is more interesting, and less flattering to the wine.',
    quickAnswer:
      'Alcohol raises HDL, the “good” cholesterol, a little: in a meta-analysis of intervention studies, HDL rose by about 0.094 mmol/L (around 3.6 mg/dL by our conversion) on average, more with more alcohol [[brien]]. Moderate drinking did not change triglycerides in those studies [[brien]], but excessive drinking raises triglycerides and limiting alcohol is a standard way to lower them [[medTriglycerides]]. The HDL bump is not a reason to drink: a genetic study of 261,991 people found that those with a gene variant linked to drinking less had a better cardiovascular profile and 10% lower odds of coronary heart disease, at every level of drinking [[holmesMR]].',
    keywords: [
      'alcohol and cholesterol',
      'does alcohol raise cholesterol',
      'does alcohol affect cholesterol',
      'alcohol and triglycerides',
      'does wine raise hdl',
      'cholesterol after quitting alcohol',
      'does drinking alcohol lower cholesterol',
    ],
    heroAlt: 'A blood test tube beside a lipid panel card with HDL and triglyceride rows',
    sections: [
      {
        id: 'answer',
        h2: 'Does alcohol raise cholesterol?',
        blocks: [
          {
            t: 'p',
            x: 'It depends which number you look at. A lipid panel is several numbers, and alcohol pulls them in different directions. For years that let drinking look healthier than it is.',
          },
          {
            t: 'table',
            caption: 'From a meta-analysis of intervention studies [[brien]], MedlinePlus [[medTriglycerides]] and a genetic study [[holmesMR]].',
            head: ['Number', 'What alcohol does', 'Evidence'],
            rows: [
              ['HDL (“good”) cholesterol', 'Goes up a little, more with more alcohol: about 0.094 mmol/L (3.6 mg/dL) on average', 'Intervention studies [[brien]]'],
              ['Triglycerides', 'No change with moderate drinking in those studies; raised by excessive drinking', 'Studies [[brien]] and MedlinePlus [[medTriglycerides]]'],
              ['Heart disease risk', 'Lower in people genetically inclined to drink less, at every level of drinking', 'Genetic study [[holmesMR]]'],
            ],
          },
          figure(
            'alcohol-and-cholesterol-panel',
            'Three cards: HDL goes up a little with alcohol; triglycerides rise with heavy drinking; heart risk is lower in people who drink less',
            'Alcohol moves your numbers in different directions',
            'From Brien et al. BMJ 2011, MedlinePlus and Holmes et al. BMJ 2014.',
          ),
        ],
      },
      {
        id: 'hdl',
        h2: 'The HDL story, and why it misled people',
        blocks: [
          {
            t: 'p',
            x: 'When researchers pooled studies that gave adults without heart disease alcohol and then measured their blood, HDL went up, and it went up more with more alcohol [[brien]]. Higher HDL usually goes with lower heart risk, so this looked like a mechanism for the idea that a glass of wine protects the heart.',
          },
          {
            t: 'p',
            x: 'Genetics offered a fairer test. Some people carry a gene variant that makes alcohol less pleasant, so they drink less for reasons unrelated to their health or wealth. In 261,991 people, carriers drank 17% less, had lower blood pressure, smaller waists and lower body mass index, and had 10% lower odds of coronary heart disease [[holmesMR]]. The benefit held among light and moderate drinkers too, and the authors concluded that drinking less is good for cardiovascular health even for light to moderate drinkers [[holmesMR]]. A slightly higher HDL does not outweigh that. Wine’s reputation does not hold up much better on its own terms; see [is red wine good for you](/sobergirl/is-red-wine-good-for-you).',
          },
        ],
      },
      {
        id: 'triglycerides',
        h2: 'Alcohol and triglycerides',
        blocks: [
          {
            t: 'p',
            x: 'Triglycerides are the most common type of fat in the body [[medTriglycerides]]. In the intervention studies, moderate amounts of alcohol did not change them [[brien]]. Heavier drinking is different: MedlinePlus lists excessive alcohol use as a cause of high triglycerides and limiting alcohol as one of the lifestyle treatments [[medTriglycerides]]. If your panel shows high triglycerides and you drink most days, your doctor is likely to ask about alcohol first.',
          },
        ],
      },
      {
        id: 'after',
        h2: 'What happens to cholesterol when you stop drinking',
        blocks: [
          {
            t: 'ul',
            items: [
              '**HDL may dip slightly,** since alcohol was nudging it up [[brien]]. That is not a sign your heart is worse off [[holmesMR]].',
              '**Triglycerides may come down** if you were drinking heavily [[medTriglycerides]].',
              '**Other heart numbers tend to improve.** In a one-month study, insulin resistance, blood pressure and weight all fell [[bmj]]; see [alcohol and blood pressure](/sobergirl/alcohol-and-blood-pressure).',
            ],
          },
          {
            t: 'p',
            x: 'To see your own change, get a lipid panel before you stop and another after a couple of months, ideally at the same lab and time of day, and fasting if your doctor asks for it. Pair it with liver tests if you like: see [liver recovery after quitting alcohol](/sobergirl/liver-recovery-after-quitting-alcohol).',
          },
          { t: 'callout', kind: 'safety', title: 'If you drink every day', x: SAFETY_WITHDRAWAL },
        ],
      },
    ],
    faqs: [
      { q: 'Does alcohol raise cholesterol?', a: 'It raises HDL, the “good” cholesterol, slightly. Excessive drinking raises triglycerides. Genetic evidence shows that drinking less is better for heart health overall.' },
      { q: 'Does red wine lower cholesterol?', a: 'Alcohol in any drink nudges HDL up a little; results were similar across wine, beer and spirits in intervention studies. That does not translate into a healthier heart for drinkers.' },
      { q: 'Will my cholesterol go down if I quit drinking?', a: 'Triglycerides may fall if you drank heavily. HDL may dip slightly, which is not harmful in itself. Blood pressure, insulin resistance and weight tend to improve.' },
      { q: 'Does alcohol raise triglycerides?', a: 'Excessive drinking does, and limiting alcohol is a standard way to lower them. Moderate amounts did not change triglycerides in intervention studies.' },
      { q: 'Should I stop drinking before a cholesterol test?', a: 'Follow your doctor’s instructions. If you want to see what alcohol is doing to your numbers, compare a test while drinking with one after a couple of months without.' },
    ],
    related: ['alcohol-and-blood-pressure', 'is-red-wine-good-for-you', 'liver-recovery-after-quitting-alcohol', 'benefits-of-quitting-alcohol', '30-days-sober', 'does-alcohol-cause-cancer', 'alcohol-and-diabetes'],
    shots: [
      { file: 'journal', alt: 'Sober Girl private journal screen with a short entry', title: 'Before and after', caption: 'Note your lab numbers next to your sober days (Plus). Example data.' },
      { file: 'home', alt: 'Sober Girl home screen with a sober days counter, money saved and a daily check-in', title: 'Time to retest', caption: 'The counter shows when you reach two months. Example data.' },
    ],
  },
];
