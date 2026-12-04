// One page per app feature, in English (/examen-civique/<slug>) and French (/fr/examen-civique/<slug>).
// Slugs are localised on purpose: people search in their own language. Facts come from the app's own
// rules (examen-civique/src/config/exam.ts) and the public landing copy; update both if the exam changes.

export type Lang = 'fr' | 'en';
export type ShotName = 'answers' | 'mock-exam' | 'score' | 'progress';

export const EXAMEN_BASE = 'https://shipailab.com';
export const FEATURES_UPDATED = '2026-10-16';
export const FEATURES_UPDATED_LABEL: Record<Lang, string> = { fr: '16 octobre 2026', en: '16 October 2026' };

export interface Feature {
  id: string;
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: [string, string];
  lede: string;
  shot: ShotName;
  shotAlt: string;
  shotCaption: string;
  answer: string;
  facts: [string, string][];
  sections: { h2: string; paras: string[] }[];
  stepsH2: string;
  steps: { t: string; d: string }[];
  usesH2: string;
  uses: { t: string; d: string }[];
  limitsH2: string;
  limits: string[];
  faq: [string, string][];
  related: string[];
}

export const FEATURE_IDS = ['practice', 'mock-exam', 'scenarios', 'languages', 'score-by-topic', 'mistakes', 'readiness'] as const;

const EN: Feature[] = [
  {
    id: 'score-by-topic',
    slug: 'civic-exam-score-by-topic',
    name: 'Score by topic',
    short: 'A result with your percentage, correct answers and a breakdown for each topic.',
    metaTitle: 'French Civic Exam Score by Topic: Find Your Weak Areas',
    metaDescription:
      'See exactly where you lose points on the French civic exam. Every mock exam ends with your score, a Passed or Not passed yet result and a breakdown by topic.',
    keywords: ['civic exam score', 'examen civique résultat', 'civic exam weak topics', 'examen civique score par thème', 'French civic exam pass mark 80%', 'civic exam results breakdown'],
    h1: ['A civic exam score that tells you', 'what to revise next.'],
    lede:
      'A single percentage does not tell you what to study. After each mock exam the app shows your score, whether you passed and how you did on each of the five topics.',
    shot: 'score',
    shotAlt: 'Result screen with 83%, 33 of 40 correct, a Passed badge and a breakdown by topic',
    shotCaption: 'Score, pass status and a breakdown by topic.',
    answer:
      'After each mock exam, Examen Civique Prépa shows your percentage, the number of correct answers out of 40, a pass or fail result against the 80% mark and a breakdown for each of the five topics, so you can see which topic to revise first.',
    facts: [
      ['Pass mark', '80% (32 out of 40)'],
      ['Shown', 'Percentage, number correct, pass status'],
      ['Breakdown', 'Score for each of the 5 topics'],
      ['Saved', 'On your device'],
    ],
    sections: [
      {
        h2: 'From a number to a plan',
        paras: [
          'Suppose you score 75% on a mock exam. That is below the 80% bar, but the useful part is where the lost points are. If four of your errors are in institutions and none in rights and duties, the next evening is obvious. The topic breakdown turns a disappointing number into a to-do list.',
          'Because every mock exam follows the real topic weighting (11, 6, 11, 8 and 4 questions), the breakdown is shown against what each topic is worth. A topic with few questions can swing your score less than one with eleven.',
        ],
      },
      {
        h2: 'What the result screen shows',
        paras: [
          'You see your overall percentage, the number of correct answers out of 40 and a clear result against the 80% pass mark. Below it, each topic is listed with your correct answers out of the questions drawn for it. If time ran out before you finished, that is shown too.',
          'Further down, the screen lists every question you got wrong, showing your answer and the correct one, so you can learn from them straight away.',
        ],
      },
    ],
    stepsH2: 'How to use your score',
    steps: [
      { t: 'Take a mock exam', d: 'Under timed conditions for an honest result.' },
      { t: 'Find your lowest topic', d: 'Look at the topic breakdown, not just the percentage.' },
      { t: 'Practise that topic', d: 'Use the topic practice set until the explanations make sense.' },
      { t: 'Retake and compare', d: 'See whether the weak topic improved.' },
    ],
    usesH2: 'Why it helps',
    uses: [
      { t: 'Targeted revision', d: 'Spend time where it counts rather than re-reading everything.' },
      { t: 'Motivation', d: 'Watching a weak topic improve is encouraging.' },
      { t: 'Knowing when you are ready', d: 'Consistently reaching 32 out of 40 is a good sign.' },
      { t: 'Spotting luck', d: 'A pass with one weak topic is a warning, not a victory.' },
    ],
    limitsH2: 'Limits',
    limits: [
      'Scores are estimates from the app\'s own question bank and do not predict your exact result in the real exam.',
      'Your results are stored on your device only. There is no account, so reinstalling the app removes them.',
      'For official rules on the exam and its results, consult formation-civique.interieur.gouv.fr.',
    ],
    faq: [
      ['What score do I need to pass the civic exam?', '80% correct, which is 32 out of 40 questions.'],
      ['Does the app show my score by topic?', 'Yes. Every mock exam ends with a breakdown for each of the five topics.'],
      ['Can I see my previous results?', 'The app tracks your progress and readiness over time on your device. Each new mock exam updates it.'],
      ['Is the result screen free?', 'Yes. It is part of the one mock exam in the free plan. Unlimited mock exams need full access.'],
      ['Is my data shared?', 'No. There is no account and no tracking. Your results stay on your device.'],
    ],
    related: ['mock-exam', 'readiness', 'mistakes'],
  },
  {
    id: 'readiness',
    slug: 'civic-exam-readiness-score',
    name: 'Readiness score and countdown',
    short: 'A readiness percentage, a daily streak and a countdown to your exam date.',
    metaTitle: 'Civic Exam Readiness Score, Streak & Exam Countdown',
    metaDescription:
      'Know how ready you are for the French civic exam. A readiness score, daily study streak and countdown to your exam date, all stored privately on your phone.',
    keywords: ['civic exam readiness', 'examen civique countdown', 'examen civique planning révision', 'civic exam study streak', 'how ready am I for the civic exam', 'examen civique progress tracker'],
    h1: ['See how ready you are,', 'before the exam date arrives.'],
    lede:
      'The home screen shows one honest number: how much of the question bank you currently answer correctly. Add a study streak and a countdown to your exam date and you have a simple plan.',
    shot: 'progress',
    shotAlt: 'Home screen with a 54% readiness score, a 21-day countdown, a 6-day streak and shortcuts to the mock exam and mistakes',
    shotCaption: 'Readiness score, daily streak and exam countdown.',
    answer:
      'The readiness score in Examen Civique Prépa is the share of the question bank for your goal whose latest answer is correct. The home screen also shows a daily study streak and, if you set your exam date, a countdown in days. Everything is stored on your device.',
    facts: [
      ['Readiness', 'Share of your goal\'s questions whose latest answer is correct'],
      ['Streak', 'Consecutive days you answered at least one question'],
      ['Countdown', 'Days until the exam date you set (optional)'],
      ['Privacy', 'No account; stored on the device'],
    ],
    sections: [
      {
        h2: 'A readiness score you can trust',
        paras: [
          'The readiness percentage is simple on purpose. It is the share of the questions for your goal (multi-year card, resident card or naturalisation) whose most recent answer was correct. If you get a question right, it counts. If you get it wrong later, it stops counting until you get it right again.',
          'Because it uses your latest answer, the score cannot be inflated by repeating easy questions. It rises only when you actually know more of the bank.',
        ],
      },
      {
        h2: 'Streak and countdown',
        paras: [
          'The streak counts consecutive days on which you answered at least one question. Missing a day resets it, so a short session each day is better than one long one at the weekend. If you answered yesterday but not yet today, your streak still stands.',
          'If you enter your exam date the home screen shows how many days are left, so you can decide whether to spread your revision out or focus on weak topics.',
        ],
      },
    ],
    stepsH2: 'How to use it',
    steps: [
      { t: 'Set your goal', d: 'Multi-year card, resident card or naturalisation.' },
      { t: 'Add your exam date', d: 'Optional, but it gives you a countdown.' },
      { t: 'Practise a little every day', d: 'Keep your streak and watch the score rise.' },
      { t: 'Check readiness before a mock exam', d: 'Aim for a steady rise towards the 80% you need.' },
    ],
    usesH2: 'Why it helps',
    uses: [
      { t: 'Staying consistent', d: 'A streak encourages a few questions every day.' },
      { t: 'Judging your timing', d: 'A countdown helps you decide if you need more sessions.' },
      { t: 'Choosing what to study', d: 'Low readiness points to topics to practise.' },
      { t: 'Staying private', d: 'No account is needed and nothing is uploaded.' },
    ],
    limitsH2: 'Limits',
    limits: [
      'Readiness is calculated from the app\'s own questions. It is a guide to your progress, not a forecast of your result.',
      'Your streak and score are stored on your device. Reinstalling the app clears them.',
      'The exam date you enter is only used for the countdown. The app does not book or verify exams.',
    ],
    faq: [
      ['How is the readiness score calculated?', 'It is the share of the questions for your goal whose latest answer is correct.'],
      ['Does missing a day break my streak?', 'Yes, but if you answered yesterday and not yet today, your streak still counts.'],
      ['Do I have to set an exam date?', 'No. It is optional and only used for the countdown.'],
      ['Is my progress backed up?', 'No. It stays on your device, with no account.'],
      ['Does 100% readiness mean I will pass?', 'It means you answer every question in the app correctly right now. The real exam may word things differently, so keep practising mock exams.'],
    ],
    related: ['score-by-topic', 'mistakes', 'mock-exam'],
  },
];

const FR: Feature[] = [
];

export const FEATURES: Record<Lang, Feature[]> = { en: EN, fr: FR };

export const getFeature = (lang: Lang, slug: string) => FEATURES[lang].find((f) => f.slug === slug);
export const getFeatureById = (lang: Lang, id: string) => FEATURES[lang].find((f) => f.id === id);

/** Path of a feature page below the app root, e.g. "/civic-exam-mock-test". */
export const featurePath = (lang: Lang, id: string) => `/${getFeatureById(lang, id)?.slug ?? ''}`;
export const featureUrl = (lang: Lang, id: string) =>
  `${EXAMEN_BASE}${lang === 'fr' ? '/fr' : ''}/examen-civique${featurePath(lang, id)}`;
