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
    id: 'practice',
    slug: 'civic-exam-practice-questions',
    name: 'Practice questions',
    short: 'Topic-by-topic multiple-choice questions with an explanation after every answer.',
    metaTitle: 'French Civic Exam Practice Questions by Topic (QCM)',
    metaDescription:
      'Practise the French civic exam topic by topic: 392 multiple-choice questions with an explanation after each answer, in French, English or Arabic. Free to start.',
    keywords: ['French civic exam practice questions', 'examen civique QCM', 'examen civique practice test', 'civic exam questions and answers', 'examen civique 2026 questions', 'civic exam France practice'],
    h1: ['Practise the French civic exam', 'one topic at a time.'],
    lede:
      'Pick a topic, answer multiple-choice questions and read a short explanation after each one. The questions come from the Ministry of the Interior\'s public lists, so you practise what the exam is built on.',
    shot: 'answers',
    shotAlt: 'Examen Civique Prep question screen with a rights and duties question in French and English, the correct answer in green and its explanation',
    shotCaption: 'Every question is bilingual and followed by a short explanation.',
    answer:
      'Examen Civique Prépa has 392 practice questions split across the five civic exam topics: 368 knowledge questions from the Ministry of the Interior\'s public lists and 24 scenario questions written by the app\'s authors. You answer topic by topic, and each answer is followed by an explanation.',
    facts: [
      ['Questions', '392 (368 knowledge + 24 scenarios)'],
      ['Topics', '5 official civic exam topics'],
      ['Languages', 'French, English, Arabic'],
      ['Free plan', '10 questions per topic and 1 mock exam'],
    ],
    sections: [
      {
        h2: 'The five topics, one practice set each',
        paras: [
          'The civic exam covers five areas: the principles and values of the Republic, the institutional and political system, rights and duties, history, geography and culture, and living in French society. The app gives each its own practice set, so you can spend extra time on the area that worries you instead of working through one long list.',
          'You choose your goal when you set the app up: multi-year residence card (CSP), resident card (CR) or naturalisation. The first two use the questions that match that level, and naturalisation opens the whole bank.',
        ],
      },
      {
        h2: 'Why explanations matter',
        paras: [
          'Memorising an answer letter teaches you nothing the next time the question is worded differently. After every answer the app shows whether you were right and gives a short explanation of why, so you understand the rule or the fact behind it. The explanation is in your language and, if you wish, with the original French text shown beneath.',
          'Practice order is built to help you learn rather than just count: questions you have never seen come first, then the ones you got wrong before, then the ones you already got right.',
        ],
      },
    ],
    stepsH2: 'How to practise with the app',
    steps: [
      { t: 'Choose your goal and language', d: 'Multi-year card, resident card or naturalisation, then French, English or Arabic.' },
      { t: 'Open a topic', d: 'Start with the topic you know least. The app continues where you left off.' },
      { t: 'Answer, then read the explanation', d: 'You see at once whether you were right, with a short reason.' },
      { t: 'Come back to your weak spots', d: 'Wrong answers are queued to come back, so nothing slips through.' },
    ],
    usesH2: 'Who this is for',
    uses: [
      { t: 'First-time candidates', d: 'Get a feel for how civic exam questions are worded before the day.' },
      { t: 'People revising a single topic', d: 'Drill institutions or rights and duties without the other three.' },
      { t: 'Learners still improving their French', d: 'Read the question in your language and compare with the French original.' },
      { t: 'Commuters', d: 'Questions are short, so a few minutes between stops is enough.' },
    ],
    limitsH2: 'What to keep in mind',
    limits: [
      'The app is independent and not affiliated with the French State or the Ministry of the Interior. It does not guarantee you will pass.',
      'The real exam scenario questions are not public. The app\'s 24 scenarios follow their format but are written by the app\'s authors.',
      'For official information, rely on formation-civique.interieur.gouv.fr and the decree of 10 October 2025.',
    ],
    faq: [
      ['How many practice questions are there?', 'There are 392: 368 knowledge questions from the Ministry of the Interior\'s public lists and 24 scenario questions written by the app\'s authors.'],
      ['Can I practise only one topic?', 'Yes. Each of the five topics has its own practice set.'],
      ['Is there an explanation after every answer?', 'Yes. After each answer you see whether you were right and a short explanation.'],
      ['How much is free?', 'The free plan includes 10 questions per topic and one mock exam. Full access is a single one-time purchase with no subscription.'],
      ['Does it need an internet connection?', 'No. The questions and your progress are stored on the device, so you can practise offline.'],
    ],
    related: ['mock-exam', 'mistakes', 'languages'],
  },
  {
    id: 'mock-exam',
    slug: 'civic-exam-mock-test',
    name: 'Mock exams',
    short: '40 questions in 45 minutes with the 80% pass mark and a result by topic.',
    metaTitle: 'French Civic Exam Mock Test: 40 Questions, 45 Minutes',
    metaDescription:
      'Take a timed French civic exam mock test: 40 questions in 45 minutes, the 80% pass mark and a score by topic. In French, English or Arabic. One free mock exam.',
    keywords: ['French civic exam mock test', 'examen civique blanc', 'examen civique simulation', 'civic exam practice test 40 questions', 'examen civique 45 minutes', 'examen civique mock exam online'],
    h1: ['A civic exam mock test with', 'the real timing and pass mark.'],
    lede:
      'Sit a 40-question exam against a 45-minute clock, with the same 80% pass mark as the real one. When the timer ends you get your score and a breakdown by topic.',
    shot: 'mock-exam',
    shotAlt: 'Mock exam screen showing question 1 of 40, a 45-minute timer and four answer choices',
    shotCaption: '40 questions, a 45-minute timer and four choices per question.',
    answer:
      'A mock exam in Examen Civique Prépa has 40 multiple-choice questions to answer in 45 minutes, with an 80% pass mark (32 correct out of 40). It follows the topic split of the real exam and includes 12 scenario questions. At the end you see your score and a breakdown by topic.',
    facts: [
      ['Questions', '40 multiple-choice'],
      ['Time limit', '45 minutes'],
      ['Pass mark', '80% (32 out of 40)'],
      ['Split by topic', '11 principles, 6 institutions, 11 rights and duties, 8 history and geography, 4 daily life'],
      ['Scenario questions', '12 of the 40'],
    ],
    sections: [
      {
        h2: 'Built to match the exam format',
        paras: [
          'Each mock exam draws 40 questions with the same weighting as the official exam: 11 on the principles and values of the Republic, 6 on institutions, 11 on rights and duties, 8 on history, geography and culture and 4 on living in French society. Twelve of the 40 are scenario questions, six from principles and values and six from rights and duties, in line with the decree of 10 October 2025.',
          'A new set is drawn each time, so repeating the mock exam does not mean repeating the same paper. If a topic does not have enough questions for your level, the gap is filled from other topics so you always get 40.',
        ],
      },
      {
        h2: 'Practising under time pressure',
        paras: [
          'A visible countdown starts at 45:00. When it reaches zero the exam is submitted automatically with the answers you have given, which is exactly how the pressure feels on the day. Practising this way teaches pacing: about a minute per question, with a little spare to check the scenarios.',
          'The result screen shows your percentage, the number correct out of 40 and whether you passed. Below that, a score by topic shows where you lost points, so your next practice session has a clear target.',
        ],
      },
    ],
    stepsH2: 'How to use mock exams well',
    steps: [
      { t: 'Learn the topics first', d: 'Do a few practice sessions so the mock exam measures what you know rather than what you have never seen.' },
      { t: 'Start the mock exam in one sitting', d: 'Find 45 quiet minutes. The timer runs until you submit or it ends.' },
      { t: 'Read your topic breakdown', d: 'Note which topics fell below 80%.' },
      { t: 'Go back to practice and retake', d: 'Revise the weak topics, then take another mock exam and compare.' },
    ],
    usesH2: 'When a mock exam helps most',
    uses: [
      { t: 'A week before the exam', d: 'Check you can reach 32 out of 40 under time pressure.' },
      { t: 'After finishing your revision', d: 'Find the gaps that practice sets hid.' },
      { t: 'To build exam nerves tolerance', d: 'A realistic timer gets you used to deciding quickly.' },
      { t: 'For tracking improvement', d: 'Compare scores across several mock exams.' },
    ],
    limitsH2: 'Limits',
    limits: [
      'A mock exam estimates readiness. It cannot reproduce the exact questions or the exam centre conditions.',
      'The scenario questions are written by the app\'s authors because the real ones are not public.',
      'Passing mock exams does not guarantee passing the real one. Check official details with your prefecture.',
    ],
    faq: [
      ['How many questions are in the civic exam?', 'The real exam has 40 multiple-choice questions to answer in 45 minutes, and you need 80% correct, which is 32 out of 40. The app\'s mock exam uses the same numbers.'],
      ['How many scenario questions are included?', 'Twelve of the 40: six on principles and values of the Republic and six on rights and duties.'],
      ['Is the mock exam free?', 'The free plan includes one mock exam. Unlimited mock exams are part of full access, which is a one-time purchase.'],
      ['What happens when time runs out?', 'The exam is submitted automatically with the answers you have given.'],
      ['Can I take it in English or Arabic?', 'Yes. Questions and explanations are available in French, English and Arabic, with the French original shown if you want it.'],
    ],
    related: ['score-by-topic', 'scenarios', 'practice'],
  },
  {
    id: 'scenarios',
    slug: 'civic-exam-scenario-questions',
    name: 'Scenario questions',
    short: 'Situational questions (mises en situation) that follow the format of the real exam.',
    metaTitle: 'French Civic Exam Scenario Questions (Mises en Situation)',
    metaDescription:
      'Practise the French civic exam\'s scenario questions (mises en situation): 24 situational questions on values and duties, explained in 3 languages.',
    keywords: ['examen civique mises en situation', 'civic exam scenario questions', 'examen civique situational questions', 'mise en situation examen civique exemples', 'French civic exam scenarios'],
    h1: ['Practise the civic exam\'s', 'scenario questions.'],
    lede:
      'Twelve of the 40 exam questions describe a situation and ask what you should do or which principle applies. The app has 24 scenarios in the same format, with an explanation for each.',
    shot: 'mock-exam',
    shotAlt: 'Mock exam screen with a scenario-style question and four answer choices',
    shotCaption: 'Scenario questions appear inside mock exams and practice sets.',
    answer:
      'Scenario questions (mises en situation) describe a short everyday situation and ask which behaviour or principle is correct. In the French civic exam 12 of the 40 questions are scenarios, six on the principles and values of the Republic and six on rights and duties. Examen Civique Prépa includes 24 scenarios written in the same style.',
    facts: [
      ['In the exam', '12 of 40 questions'],
      ['Topics covered', 'Principles and values of the Republic; rights and duties'],
      ['In the app', '24 scenario questions written by the app\'s authors'],
      ['Official scenarios', 'Not public, so the app\'s are original'],
    ],
    sections: [
      {
        h2: 'What a scenario question looks like',
        paras: [
          'Instead of asking you to recall a date or a definition, a scenario puts you in a short, concrete situation: at work, at school, in a public service or among neighbours. You choose the response that matches the values of the Republic or the rights and duties that apply.',
          'These questions test whether you can apply what you have learned, not just repeat it. That is why they carry real weight in the exam, and why they are worth practising separately from the knowledge questions.',
        ],
      },
      {
        h2: 'Why the app\'s scenarios are original',
        paras: [
          'The exam\'s scenario questions are not published. Rather than guess at them, Examen Civique Prépa\'s authors wrote 24 original scenarios that follow the general format: a short situation, four answers and one that fits the principle in question. They are covered by the same explanations as the other questions, so you learn the reasoning, not just the answer.',
          'The knowledge questions, by contrast, come from the lists published by the Ministry of the Interior. The app labels the difference so you know which is which.',
        ],
      },
    ],
    stepsH2: 'How to approach a scenario question',
    steps: [
      { t: 'Read the situation twice', d: 'Identify who is involved and what the question really asks.' },
      { t: 'Link it to a principle', d: 'Is it about secularism, equality, a right or a duty?' },
      { t: 'Remove clearly wrong answers', d: 'Eliminate options that go against the principle.' },
      { t: 'Read the explanation', d: 'It states the principle behind the correct answer.' },
    ],
    usesH2: 'Good to know',
    uses: [
      { t: 'They are mixed into mock exams', d: 'You will meet 12 of them in each 40-question mock exam.' },
      { t: 'They reward understanding', d: 'Learn the reasoning behind each principle, not the exact words.' },
      { t: 'They suit non-native speakers', d: 'Read the situation in your language and check the French original.' },
      { t: 'They are fast to revise', d: 'Each one is short, so a handful per day adds up.' },
    ],
    limitsH2: 'Limits',
    limits: [
      'The app\'s scenarios are modelled on the exam\'s format only. The real scenarios are not public and will differ.',
      'Scenario answers depend on French law and republican values, so always check official sources if you are unsure.',
      'This is exam practice, not legal advice.',
    ],
    faq: [
      ['What is a mise en situation?', 'A short description of a situation followed by a question about the right behaviour or principle. In the civic exam, 12 of the 40 questions are mises en situation.'],
      ['Are these the real exam scenarios?', 'No. The real ones are not public. The 24 scenarios in the app are original and follow the same format.'],
      ['Which topics do scenarios cover?', 'In the exam, the principles and values of the Republic and rights and duties.'],
      ['Are scenarios included in the free plan?', 'Scenarios appear within the questions and mock exam available on the free plan, subject to its limits. Full access unlocks all of them.'],
      ['Are there explanations?', 'Yes, every scenario has a short explanation of the principle behind the answer.'],
    ],
    related: ['mock-exam', 'practice', 'languages'],
  },
  {
    id: 'languages',
    slug: 'civic-exam-in-english-arabic',
    name: 'French, English and Arabic',
    short: 'Questions, answers and explanations in three languages with the French original on request.',
    metaTitle: 'French Civic Exam in English & Arabic: Practice Questions',
    metaDescription:
      'Practise for the French civic exam in English or Arabic. Questions, answers and explanations in 3 languages, right-to-left Arabic, French original on request.',
    keywords: ['French civic exam in English', 'examen civique in Arabic', 'examen civique en anglais', 'examen civique en arabe', 'civic exam France English practice', 'اختبار المواطنة الفرنسي'],
    h1: ['Prepare for the French civic exam', 'in English or Arabic.'],
    lede:
      'The real exam is in French, but you can learn the content in the language you understand best. Questions, answers and explanations are available in French, English and Arabic.',
    shot: 'answers',
    shotAlt: 'Question screen showing a question in English with the original French text shown beneath and an explanation',
    shotCaption: 'Your language on top, the French original underneath.',
    answer:
      'Examen Civique Prépa offers questions, answers and explanations in French, English and Arabic, with a right-to-left interface for Arabic. You can keep the original French text visible under each question, because the real exam is taken in French.',
    facts: [
      ['Languages', 'French, English, Arabic'],
      ['Arabic', 'Right-to-left interface'],
      ['French original', 'Can be shown under each question and explanation'],
      ['Exam language', 'French'],
    ],
    sections: [
      {
        h2: 'Understand first, then learn the French',
        paras: [
          'It is hard to learn the principles of the Republic and how institutions work if you are also decoding every word. The app lets you read each question and its explanation in English or Arabic, so you can concentrate on the concept. When the concept is clear, the French original is one glance away.',
          'The Arabic version is a full right-to-left interface, not an English screen with Arabic text pasted in. Numbers, buttons and layout follow the reading direction.',
        ],
      },
      {
        h2: 'Keeping the French in view',
        paras: [
          'The real exam is in French, so translating alone is not enough. With the French original option switched on, the French question and explanation appear beneath your language. Over a few sessions you start to recognise the French terms for ideas you already understand, such as laïcité, devoirs or collectivités territoriales.',
          'You can switch the app language at any time, so you can start in Arabic or English and move towards French as your confidence grows.',
        ],
      },
    ],
    stepsH2: 'How to learn with two languages',
    steps: [
      { t: 'Choose your language in settings', d: 'French, English or Arabic. The right-to-left layout switches on for Arabic.' },
      { t: 'Turn on the French original', d: 'Keep the exam wording in front of you.' },
      { t: 'Answer in your language', d: 'Focus on the idea. Then read the French line.' },
      { t: 'Move towards French', d: 'Switch the app to French when you are ready for exam conditions.' },
    ],
    usesH2: 'Who benefits',
    uses: [
      { t: 'Arabic speakers', d: 'A proper right-to-left experience for the whole app.' },
      { t: 'English speakers', d: 'Clear explanations in English with the French exam terms beside them.' },
      { t: 'Families preparing together', d: 'Each person can use their own language on their own phone.' },
      { t: 'People improving their French', d: 'Use the French original as a vocabulary aid.' },
    ],
    limitsH2: 'Limits',
    limits: [
      'Translations help you learn. The exam itself is in French, so practise reading the French wording too.',
      'The app is not affiliated with the French State. For official information, consult formation-civique.interieur.gouv.fr.',
      'Language level for residence or naturalisation may be assessed separately. Check what applies to you with your prefecture.',
    ],
    faq: [
      ['Can I practise for the French civic exam in English?', 'Yes. Questions, answers and explanations are available in English, with the French original shown on request.'],
      ['Is there an Arabic version?', 'Yes, with a full right-to-left interface.'],
      ['Is the real exam in English or Arabic?', 'No. The real civic exam is in French. The app helps you learn the content in your language and see the French wording.'],
      ['Can I switch language later?', 'Yes, at any time in settings.'],
      ['Are all three languages free?', 'Yes. Explanations in three languages are part of the free plan; the free plan limits questions, not languages.'],
    ],
    related: ['practice', 'scenarios', 'readiness'],
  },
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
    id: 'mistakes',
    slug: 'civic-exam-mistakes-review',
    name: 'Mistakes review',
    short: 'Questions you got wrong are saved and come back until you answer them correctly.',
    metaTitle: 'Civic Exam Mistakes Review: Retry Questions You Got Wrong',
    metaDescription:
      'The app saves every French civic exam question you get wrong and lets you retry them all in one go. Answer correctly and a mistake clears. Part of full access.',
    keywords: ['civic exam mistakes review', 'examen civique erreurs', 'retry wrong answers civic exam', 'spaced repetition civic exam', 'examen civique réviser ses erreurs', 'learn from mistakes quiz app'],
    h1: ['Turn the questions you get wrong', 'into the ones you know.'],
    lede:
      'Every wrong answer goes on a list. Retry them one by one or all at once, and each one clears from the list as soon as you answer it correctly.',
    shot: 'progress',
    shotAlt: 'Home screen with a 54% readiness score, a 21-day countdown, a 6-day streak and shortcuts to the mock exam and mistakes',
    shotCaption: 'The home screen links straight to your mistakes.',
    answer:
      'Examen Civique Prépa keeps a list of every question you answered wrong, newest first. You can retry them all at once, and a question leaves the list when you answer it correctly. Practice sets also put questions you got wrong before the ones you already know. Mistakes review is part of full access.',
    facts: [
      ['List order', 'Most recent mistakes first'],
      ['A mistake clears when', 'You answer that question correctly'],
      ['Practice order', 'Unseen, then previously wrong, then previously right'],
      ['Plan', 'Part of full access (one-time purchase)'],
    ],
    sections: [
      {
        h2: 'Why revisiting mistakes works',
        paras: [
          'Most of the learning happens when you are corrected. If you answer a question wrong and never see it again, the correction is wasted. The mistakes list makes sure you do see it again: the question waits there until you can answer it correctly.',
          'A mistake is cleared only by a correct answer, so the list shrinks as you learn. If you get something wrong again later, it goes back on the list.',
        ],
      },
      {
        h2: 'Two ways to revise',
        paras: [
          'Open Mistakes from the home screen to see the questions you got wrong, with the most recent first, and retry them all with one button that shows how many there are. This is ideal the evening after a mock exam.',
          'Alongside that, topic practice orders questions so that unseen questions come first, then the ones you got wrong before and finally the ones you already got right. You keep meeting your weak spots without having to manage a list.',
        ],
      },
    ],
    stepsH2: 'How to use the mistakes list',
    steps: [
      { t: 'Practise or take a mock exam', d: 'Wrong answers are saved automatically.' },
      { t: 'Open Mistakes', d: 'You see the number of questions waiting.' },
      { t: 'Retry them all', d: 'Read each explanation, then answer again.' },
      { t: 'Watch the list shrink', d: 'Correct answers clear a mistake. Repeat until it is empty.' },
    ],
    usesH2: 'When it is most useful',
    uses: [
      { t: 'The evening after a mock exam', d: 'Fix the exact questions that cost you points.' },
      { t: 'The week before the exam', d: 'Use your list as a short, personal revision set.' },
      { t: 'During short breaks', d: 'Retry a handful of mistakes in a few minutes.' },
      { t: 'To check real progress', d: 'An empty list means you have answered everything you missed.' },
    ],
    limitsH2: 'Limits',
    limits: [
      'The mistakes list is stored on your device. Without an account there is no sync, and reinstalling the app clears it.',
      'Mistakes review requires full access, a one-time purchase with no subscription. The free plan has limited questions and one mock exam.',
      'Clearing the list does not guarantee you will pass; it shows you have answered those questions correctly in the app.',
    ],
    faq: [
      ['How does the app know which questions I got wrong?', 'Every answer is recorded on your device. A wrong answer adds the question to the mistakes list.'],
      ['When does a question leave the list?', 'When you answer it correctly.'],
      ['Is it a subscription feature?', 'No. It is part of full access, a single one-time purchase.'],
      ['Can I retry them all at once?', 'Yes, there is a button to retry all of your mistakes together.'],
      ['Does it work offline?', 'Yes. Everything is stored on the device.'],
    ],
    related: ['practice', 'score-by-topic', 'readiness'],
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
  {
    id: 'practice',
    slug: 'qcm-examen-civique',
    name: 'Questions d\'entraînement',
    short: 'Des QCM thème par thème avec une explication après chaque réponse.',
    metaTitle: 'QCM Examen Civique : s\'entraîner thème par thème',
    metaDescription:
      'Entraînez-vous à l\'examen civique thème par thème : 392 QCM avec une explication après chaque réponse, en français, anglais ou arabe. Gratuit pour commencer.',
    keywords: ['QCM examen civique', 'examen civique questions réponses', 'examen civique 2026 QCM', 'entraînement examen civique', 'examen civique test gratuit', 'questions examen civique naturalisation'],
    h1: ['Entraînez-vous à l\'examen civique', 'un thème à la fois.'],
    lede:
      'Choisissez un thème, répondez aux QCM et lisez une courte explication après chaque réponse. Les questions viennent des listes publiques du ministère de l\'Intérieur : vous vous entraînez sur ce que l\'examen utilise.',
    shot: 'answers',
    shotAlt: 'Écran de question d\'Examen Civique Prépa : une question sur les droits et devoirs en français et en anglais, la bonne réponse en vert et son explication',
    shotCaption: 'Chaque question est bilingue et suivie d\'une courte explication.',
    answer:
      'Examen Civique Prépa propose 392 questions d\'entraînement réparties dans les cinq thèmes de l\'examen civique : 368 questions de connaissances issues des listes publiques du ministère de l\'Intérieur et 24 mises en situation rédigées par les auteurs de l\'application. Vous répondez thème par thème, avec une explication après chaque réponse.',
    facts: [
      ['Questions', '392 (368 connaissances + 24 mises en situation)'],
      ['Thèmes', '5 thèmes de l\'examen civique'],
      ['Langues', 'Français, anglais, arabe'],
      ['Version gratuite', '10 questions par thème et 1 examen blanc'],
    ],
    sections: [
      {
        h2: 'Cinq thèmes, un parcours pour chacun',
        paras: [
          'L\'examen civique couvre cinq domaines : les principes et valeurs de la République, le système institutionnel et politique, les droits et devoirs, l\'histoire, la géographie et la culture, et la vie dans la société française. L\'application propose un parcours par thème, pour passer plus de temps sur ce qui vous inquiète au lieu de parcourir une longue liste.',
          'Vous choisissez votre objectif à la première ouverture : carte de séjour pluriannuelle (CSP), carte de résident (CR) ou naturalisation. Les deux premiers utilisent les questions de leur niveau, la naturalisation ouvre toute la banque.',
        ],
      },
      {
        h2: 'Pourquoi l\'explication compte',
        paras: [
          'Retenir la lettre d\'une réponse ne sert à rien quand la question est formulée autrement. Après chaque réponse, l\'application indique si vous aviez raison et explique pourquoi, pour que vous compreniez la règle ou le fait. L\'explication est dans votre langue, avec si vous le souhaitez le texte français d\'origine en dessous.',
          'L\'ordre des questions aide à apprendre : d\'abord celles que vous n\'avez jamais vues, puis celles que vous avez ratées, enfin celles que vous connaissez déjà.',
        ],
      },
    ],
    stepsH2: 'Comment s\'entraîner avec l\'application',
    steps: [
      { t: 'Choisissez votre objectif et votre langue', d: 'Carte pluriannuelle, carte de résident ou naturalisation, puis français, anglais ou arabe.' },
      { t: 'Ouvrez un thème', d: 'Commencez par celui que vous connaissez le moins. L\'application reprend là où vous vous étiez arrêté.' },
      { t: 'Répondez, puis lisez l\'explication', d: 'Vous voyez tout de suite si vous aviez raison, avec une courte raison.' },
      { t: 'Revenez sur vos points faibles', d: 'Les mauvaises réponses reviennent, pour que rien ne vous échappe.' },
    ],
    usesH2: 'Pour qui',
    uses: [
      { t: 'Premiers candidats', d: 'Familiarisez-vous avec la formulation des questions avant le jour J.' },
      { t: 'Révision d\'un seul thème', d: 'Travaillez les institutions ou les droits et devoirs sans les trois autres.' },
      { t: 'Personnes qui progressent en français', d: 'Lisez la question dans votre langue et comparez avec le français.' },
      { t: 'Trajets quotidiens', d: 'Les questions sont courtes : quelques minutes suffisent.' },
    ],
    limitsH2: 'À savoir',
    limits: [
      'L\'application est indépendante et non affiliée à l\'État français ni au ministère de l\'Intérieur. Elle ne garantit pas la réussite.',
      'Les mises en situation de l\'examen ne sont pas publiques. Les 24 de l\'application suivent leur format mais sont rédigées par ses auteurs.',
      'Pour l\'information officielle, consultez formation-civique.interieur.gouv.fr et l\'arrêté du 10 octobre 2025.',
    ],
    faq: [
      ['Combien y a-t-il de questions d\'entraînement ?', 'Il y en a 392 : 368 questions de connaissances issues des listes publiques du ministère de l\'Intérieur et 24 mises en situation rédigées par les auteurs de l\'application.'],
      ['Peut-on s\'entraîner sur un seul thème ?', 'Oui. Chacun des cinq thèmes a son propre parcours.'],
      ['Y a-t-il une explication après chaque réponse ?', 'Oui. Après chaque réponse, vous voyez si vous aviez raison et une courte explication.'],
      ['Qu\'est-ce qui est gratuit ?', 'La version gratuite comprend 10 questions par thème et un examen blanc. L\'accès complet est un achat unique, sans abonnement.'],
      ['Faut-il une connexion Internet ?', 'Non. Les questions et votre progression sont enregistrées sur l\'appareil : vous pouvez vous entraîner hors ligne.'],
    ],
    related: ['mock-exam', 'mistakes', 'languages'],
  },
  {
    id: 'mock-exam',
    slug: 'examen-civique-blanc',
    name: 'Examens blancs',
    short: '40 questions en 45 minutes, seuil de 80 % et résultat par thème.',
    metaTitle: 'Examen Civique Blanc : 40 Questions en 45 Minutes',
    metaDescription:
      'Passez un examen civique blanc chronométré : 40 questions en 45 minutes, seuil de 80 % et score par thème. En français, anglais ou arabe. Gratuit.',
    keywords: ['examen civique blanc', 'examen civique simulation', 'simulateur examen civique', 'examen civique 40 questions 45 minutes', 'test examen civique en ligne', 'examen civique blanc gratuit'],
    h1: ['Un examen civique blanc avec', 'la durée et le seuil du vrai.'],
    lede:
      'Passez un examen de 40 questions face à un chronomètre de 45 minutes, avec le même seuil de réussite de 80 % que l\'examen réel. À la fin, vous obtenez votre score et un détail par thème.',
    shot: 'mock-exam',
    shotAlt: 'Écran d\'examen blanc : question 1 sur 40, chronomètre de 45 minutes et quatre choix de réponse',
    shotCaption: '40 questions, un chronomètre de 45 minutes, quatre choix par question.',
    answer:
      'Un examen blanc d\'Examen Civique Prépa comporte 40 QCM à traiter en 45 minutes, avec un seuil de réussite de 80 % (32 bonnes réponses sur 40). Il reprend la répartition par thème de l\'examen réel et inclut 12 mises en situation. À la fin, vous voyez votre score et le détail par thème.',
    facts: [
      ['Questions', '40 QCM'],
      ['Durée', '45 minutes'],
      ['Seuil de réussite', '80 % (32 sur 40)'],
      ['Répartition', '11 principes, 6 institutions, 11 droits et devoirs, 8 histoire-géographie, 4 vie quotidienne'],
      ['Mises en situation', '12 sur 40'],
    ],
    sections: [
      {
        h2: 'Calé sur le format de l\'examen',
        paras: [
          'Chaque examen blanc tire 40 questions avec la même pondération que l\'examen officiel : 11 sur les principes et valeurs de la République, 6 sur les institutions, 11 sur les droits et devoirs, 8 sur l\'histoire, la géographie et la culture, et 4 sur la vie dans la société française. Douze des 40 sont des mises en situation, six sur les principes et six sur les droits et devoirs, conformément à l\'arrêté du 10 octobre 2025.',
          'Un nouveau jeu est tiré à chaque fois : refaire l\'examen blanc ne veut pas dire refaire le même sujet. Si un thème manque de questions pour votre niveau, elles sont complétées à partir des autres thèmes pour que vous ayez toujours 40 questions.',
        ],
      },
      {
        h2: 'S\'entraîner sous la contrainte du temps',
        paras: [
          'Un compte à rebours visible démarre à 45:00. À zéro, l\'examen est rendu automatiquement avec les réponses données, comme le jour de l\'examen. On apprend ainsi à gérer son temps : environ une minute par question, avec une petite marge pour les mises en situation.',
          'L\'écran de résultat affiche votre pourcentage, le nombre de bonnes réponses sur 40 et votre réussite ou non. En dessous, le score par thème montre où vous avez perdu des points : votre prochaine séance a un objectif clair.',
        ],
      },
    ],
    stepsH2: 'Bien utiliser les examens blancs',
    steps: [
      { t: 'Apprenez d\'abord les thèmes', d: 'Faites quelques séances d\'entraînement pour que l\'examen blanc mesure ce que vous savez.' },
      { t: 'Passez l\'examen d\'une traite', d: 'Prévoyez 45 minutes au calme. Le chronomètre tourne jusqu\'à la fin.' },
      { t: 'Lisez le détail par thème', d: 'Repérez les thèmes sous 80 %.' },
      { t: 'Retournez réviser, puis recommencez', d: 'Travaillez les thèmes faibles, puis refaites un examen blanc et comparez.' },
    ],
    usesH2: 'Quand c\'est le plus utile',
    uses: [
      { t: 'Une semaine avant l\'examen', d: 'Vérifiez que vous atteignez 32 sur 40 sous contrainte de temps.' },
      { t: 'Après vos révisions', d: 'Repérez les lacunes que les séries d\'entraînement cachaient.' },
      { t: 'Pour gérer le stress', d: 'Un chronomètre réaliste vous habitue à décider vite.' },
      { t: 'Pour suivre vos progrès', d: 'Comparez vos scores sur plusieurs examens blancs.' },
    ],
    limitsH2: 'Limites',
    limits: [
      'Un examen blanc estime votre préparation. Il ne reproduit ni les questions exactes ni les conditions du centre d\'examen.',
      'Les mises en situation sont rédigées par les auteurs de l\'application, car celles de l\'examen ne sont pas publiques.',
      'Réussir les examens blancs ne garantit pas de réussir le vrai. Vérifiez les détails officiels auprès de votre préfecture.',
    ],
    faq: [
      ['Combien de questions comporte l\'examen civique ?', 'L\'examen réel comporte 40 QCM à traiter en 45 minutes, et il faut 80 % de bonnes réponses, soit 32 sur 40. L\'examen blanc de l\'application reprend ces chiffres.'],
      ['Combien de mises en situation y a-t-il ?', 'Douze sur 40 : six sur les principes et valeurs de la République et six sur les droits et devoirs.'],
      ['L\'examen blanc est-il gratuit ?', 'La version gratuite comprend un examen blanc. Les examens blancs illimités font partie de l\'accès complet, un achat unique.'],
      ['Que se passe-t-il quand le temps est écoulé ?', 'L\'examen est rendu automatiquement avec les réponses déjà données.'],
      ['Peut-on le passer en anglais ou en arabe ?', 'Oui. Questions et explications existent en français, anglais et arabe, avec le texte français d\'origine si vous le souhaitez.'],
    ],
    related: ['score-by-topic', 'scenarios', 'practice'],
  },
  {
    id: 'scenarios',
    slug: 'mises-en-situation-examen-civique',
    name: 'Mises en situation',
    short: 'Des questions de situation qui suivent le format de l\'examen réel.',
    metaTitle: 'Mises en Situation Examen Civique : S\'entraîner',
    metaDescription:
      'Entraînez-vous aux mises en situation de l\'examen civique : 24 questions de situation sur les valeurs et les droits et devoirs, avec explications en 3 langues.',
    keywords: ['mises en situation examen civique', 'mise en situation examen civique exemples', 'examen civique questions de situation', 'examen civique exemples de questions', 'examen civique valeurs de la République situations'],
    h1: ['Entraînez-vous aux mises en situation', 'de l\'examen civique.'],
    lede:
      'Douze des 40 questions de l\'examen décrivent une situation et demandent quelle conduite ou quel principe s\'applique. L\'application propose 24 mises en situation dans le même format, avec une explication pour chacune.',
    shot: 'mock-exam',
    shotAlt: 'Écran d\'examen blanc avec une question de type mise en situation et quatre choix de réponse',
    shotCaption: 'Les mises en situation apparaissent dans les examens blancs et les séries.',
    answer:
      'Les mises en situation décrivent une courte situation de la vie courante et demandent quel comportement ou quel principe est le bon. À l\'examen civique, 12 des 40 questions sont des mises en situation, six sur les principes et valeurs de la République et six sur les droits et devoirs. Examen Civique Prépa en propose 24, rédigées dans le même style.',
    facts: [
      ['À l\'examen', '12 questions sur 40'],
      ['Thèmes', 'Principes et valeurs de la République ; droits et devoirs'],
      ['Dans l\'application', '24 mises en situation rédigées par ses auteurs'],
      ['Sujets officiels', 'Non publics : celles de l\'application sont originales'],
    ],
    sections: [
      {
        h2: 'À quoi ressemble une mise en situation',
        paras: [
          'Au lieu de demander une date ou une définition, une mise en situation vous place dans un cas concret : au travail, à l\'école, dans un service public ou entre voisins. Vous choisissez la réponse qui correspond aux valeurs de la République ou aux droits et devoirs qui s\'appliquent.',
          'Ces questions vérifient que vous savez appliquer ce que vous avez appris, pas seulement le répéter. Elles pèsent lourd à l\'examen, et valent la peine d\'être travaillées à part des questions de connaissances.',
        ],
      },
      {
        h2: 'Pourquoi celles de l\'application sont originales',
        paras: [
          'Les mises en situation de l\'examen ne sont pas publiées. Plutôt que de les deviner, les auteurs d\'Examen Civique Prépa ont rédigé 24 mises en situation originales qui suivent le format général : une courte situation, quatre réponses, une seule conforme au principe visé. Elles ont les mêmes explications que les autres questions : vous apprenez le raisonnement, pas seulement la réponse.',
          'Les questions de connaissances, elles, viennent des listes publiées par le ministère de l\'Intérieur. L\'application distingue clairement les deux.',
        ],
      },
    ],
    stepsH2: 'Comment aborder une mise en situation',
    steps: [
      { t: 'Lisez la situation deux fois', d: 'Repérez qui est concerné et ce que la question demande vraiment.' },
      { t: 'Reliez-la à un principe', d: 'S\'agit-il de laïcité, d\'égalité, d\'un droit ou d\'un devoir ?' },
      { t: 'Écartez les réponses clairement fausses', d: 'Éliminez celles qui vont contre le principe.' },
      { t: 'Lisez l\'explication', d: 'Elle indique le principe derrière la bonne réponse.' },
    ],
    usesH2: 'Bon à savoir',
    uses: [
      { t: 'Elles sont mélangées aux examens blancs', d: 'Vous en croisez 12 dans chaque examen blanc de 40 questions.' },
      { t: 'Elles récompensent la compréhension', d: 'Retenez le raisonnement derrière chaque principe, pas les mots exacts.' },
      { t: 'Elles conviennent aux non-francophones', d: 'Lisez la situation dans votre langue et vérifiez le français.' },
      { t: 'Elles se révisent vite', d: 'Chacune est courte : quelques-unes par jour suffisent.' },
    ],
    limitsH2: 'Limites',
    limits: [
      'Les mises en situation de l\'application ne suivent que le format de l\'examen. Les vraies ne sont pas publiques et seront différentes.',
      'Les réponses reposent sur le droit français et les valeurs républicaines : en cas de doute, vérifiez les sources officielles.',
      'Il s\'agit d\'un entraînement, pas d\'un conseil juridique.',
    ],
    faq: [
      ['Qu\'est-ce qu\'une mise en situation ?', 'Une courte description d\'une situation suivie d\'une question sur le bon comportement ou le bon principe. À l\'examen civique, 12 des 40 questions sont des mises en situation.'],
      ['Ce sont les vraies mises en situation de l\'examen ?', 'Non. Les vraies ne sont pas publiques. Les 24 de l\'application sont originales et suivent le même format.'],
      ['Quels thèmes couvrent-elles ?', 'À l\'examen, les principes et valeurs de la République et les droits et devoirs.'],
      ['Sont-elles dans la version gratuite ?', 'Elles apparaissent dans les questions et l\'examen blanc de la version gratuite, dans ses limites. L\'accès complet les débloque toutes.'],
      ['Y a-t-il des explications ?', 'Oui, chaque mise en situation a une courte explication du principe derrière la réponse.'],
    ],
    related: ['mock-exam', 'practice', 'languages'],
  },
  {
    id: 'languages',
    slug: 'examen-civique-en-anglais-arabe',
    name: 'Français, anglais et arabe',
    short: 'Questions, réponses et explications en trois langues, avec le français d\'origine en option.',
    metaTitle: 'Examen Civique en Anglais et en Arabe : Entraînement',
    metaDescription:
      'Préparez l\'examen civique en anglais ou en arabe : questions, réponses et explications en trois langues, arabe de droite à gauche, français d\'origine en option.',
    keywords: ['examen civique en anglais', 'examen civique en arabe', 'examen civique traduit', 'préparer examen civique en anglais', 'examen civique traduction arabe', 'اختبار المواطنة الفرنسي'],
    h1: ['Préparez l\'examen civique', 'en anglais ou en arabe.'],
    lede:
      'L\'examen réel est en français, mais vous pouvez apprendre le contenu dans la langue que vous comprenez le mieux. Questions, réponses et explications existent en français, anglais et arabe.',
    shot: 'answers',
    shotAlt: 'Écran de question en anglais avec le texte français d\'origine affiché en dessous et une explication',
    shotCaption: 'Votre langue au-dessus, le français d\'origine en dessous.',
    answer:
      'Examen Civique Prépa propose questions, réponses et explications en français, anglais et arabe, avec une interface de droite à gauche pour l\'arabe. Vous pouvez garder le texte français d\'origine sous chaque question, car l\'examen réel se passe en français.',
    facts: [
      ['Langues', 'Français, anglais, arabe'],
      ['Arabe', 'Interface de droite à gauche'],
      ['Français d\'origine', 'Affichable sous chaque question et explication'],
      ['Langue de l\'examen', 'Français'],
    ],
    sections: [
      {
        h2: 'Comprendre d\'abord, apprendre le français ensuite',
        paras: [
          'Il est difficile d\'apprendre les principes de la République et le fonctionnement des institutions si l\'on déchiffre chaque mot. L\'application vous laisse lire chaque question et son explication en anglais ou en arabe pour vous concentrer sur l\'idée. Quand elle est claire, le français d\'origine est à un regard.',
          'La version arabe est une vraie interface de droite à gauche, pas un écran anglais avec du texte arabe collé dessus : chiffres, boutons et mise en page suivent le sens de lecture.',
        ],
      },
      {
        h2: 'Garder le français sous les yeux',
        paras: [
          'L\'examen réel est en français : traduire ne suffit pas. Avec l\'option « français d\'origine », la question et l\'explication en français s\'affichent sous votre langue. En quelques séances, vous reconnaissez les mots français de notions que vous comprenez déjà, comme laïcité, devoirs ou collectivités territoriales.',
          'Vous pouvez changer de langue à tout moment : commencez en arabe ou en anglais, puis passez au français quand vous êtes prêt.',
        ],
      },
    ],
    stepsH2: 'Apprendre avec deux langues',
    steps: [
      { t: 'Choisissez votre langue dans les réglages', d: 'Français, anglais ou arabe. La mise en page de droite à gauche s\'active pour l\'arabe.' },
      { t: 'Activez le français d\'origine', d: 'Gardez la formulation de l\'examen sous les yeux.' },
      { t: 'Répondez dans votre langue', d: 'Concentrez-vous sur l\'idée, puis lisez la ligne française.' },
      { t: 'Passez au français', d: 'Basculez l\'application en français quand vous voulez vous mettre en conditions.' },
    ],
    usesH2: 'Pour qui',
    uses: [
      { t: 'Arabophones', d: 'Une vraie expérience de droite à gauche dans toute l\'application.' },
      { t: 'Anglophones', d: 'Des explications claires en anglais avec les termes français à côté.' },
      { t: 'Familles qui préparent ensemble', d: 'Chacun utilise sa langue sur son propre téléphone.' },
      { t: 'Personnes qui progressent en français', d: 'Utilisez le français d\'origine comme aide de vocabulaire.' },
    ],
    limitsH2: 'Limites',
    limits: [
      'Les traductions aident à apprendre. L\'examen est en français : entraînez-vous aussi à lire la formulation française.',
      'L\'application n\'est pas affiliée à l\'État français. Pour l\'information officielle, consultez formation-civique.interieur.gouv.fr.',
      'Le niveau de langue pour le titre de séjour ou la naturalisation peut être évalué séparément. Vérifiez auprès de votre préfecture.',
    ],
    faq: [
      ['Peut-on s\'entraîner à l\'examen civique en anglais ?', 'Oui. Questions, réponses et explications existent en anglais, avec le français d\'origine en option.'],
      ['Existe-t-il une version arabe ?', 'Oui, avec une interface complète de droite à gauche.'],
      ['L\'examen réel est-il en anglais ou en arabe ?', 'Non. L\'examen civique réel est en français. L\'application vous aide à apprendre le contenu dans votre langue et à voir la formulation française.'],
      ['Peut-on changer de langue plus tard ?', 'Oui, à tout moment dans les réglages.'],
      ['Les trois langues sont-elles gratuites ?', 'Oui. Les explications en trois langues font partie de la version gratuite ; elle limite les questions, pas les langues.'],
    ],
    related: ['practice', 'scenarios', 'readiness'],
  },
  {
    id: 'score-by-topic',
    slug: 'score-par-theme-examen-civique',
    name: 'Score par thème',
    short: 'Un résultat avec votre pourcentage, vos bonnes réponses et le détail par thème.',
    metaTitle: 'Score Examen Civique par Thème : Repérez vos Lacunes',
    metaDescription:
      'Voyez où vous perdez des points à l\'examen civique. Chaque examen blanc se termine par votre score, un résultat Réussi ou non et le détail par thème.',
    keywords: ['score examen civique', 'résultat examen civique', 'examen civique seuil 80 %', 'examen civique points faibles', 'examen civique score par thème', 'examen civique combien de points pour réussir'],
    h1: ['Un score d\'examen civique qui dit', 'quoi réviser ensuite.'],
    lede:
      'Un simple pourcentage ne dit pas quoi étudier. Après chaque examen blanc, l\'application affiche votre score, votre réussite ou non et votre résultat sur chacun des cinq thèmes.',
    shot: 'score',
    shotAlt: 'Écran de résultat avec 83 %, 33 réponses justes sur 40, le badge Réussi et le détail par thème',
    shotCaption: 'Score, réussite et détail par thème.',
    answer:
      'Après chaque examen blanc, Examen Civique Prépa affiche votre pourcentage, le nombre de bonnes réponses sur 40, votre réussite ou non par rapport au seuil de 80 % et le détail pour chacun des cinq thèmes, pour voir quel thème réviser en premier.',
    facts: [
      ['Seuil de réussite', '80 % (32 sur 40)'],
      ['Affiché', 'Pourcentage, bonnes réponses, réussite'],
      ['Détail', 'Score pour chacun des 5 thèmes'],
      ['Enregistré', 'Sur votre appareil'],
    ],
    sections: [
      {
        h2: 'D\'un chiffre à un plan',
        paras: [
          'Imaginons 75 % à un examen blanc : sous les 80 %, mais le plus utile est de savoir où sont les points perdus. Si quatre erreurs sont en institutions et aucune en droits et devoirs, la prochaine soirée est évidente. Le détail par thème transforme un chiffre décevant en liste de choses à faire.',
          'Comme chaque examen blanc suit la pondération réelle (11, 6, 11, 8 et 4 questions), le détail est donné par rapport à ce que vaut chaque thème. Un thème de 4 questions pèse moins sur votre score qu\'un thème de 11.',
        ],
      },
      {
        h2: 'Ce que montre l\'écran de résultat',
        paras: [
          'Vous voyez votre pourcentage global, le nombre de bonnes réponses sur 40 et un résultat clair par rapport au seuil de 80 %. En dessous, chaque thème est listé avec vos bonnes réponses sur les questions tirées. Si le temps s\'est écoulé avant la fin, c\'est indiqué aussi.',
          'Plus bas, l\'écran liste chaque question ratée avec votre réponse et la bonne, pour apprendre de vos erreurs tout de suite.',
        ],
      },
    ],
    stepsH2: 'Utiliser votre score',
    steps: [
      { t: 'Passez un examen blanc', d: 'En conditions chronométrées pour un résultat honnête.' },
      { t: 'Repérez votre thème le plus faible', d: 'Regardez le détail par thème, pas seulement le pourcentage.' },
      { t: 'Entraînez-vous sur ce thème', d: 'Utilisez la série du thème jusqu\'à ce que les explications aient du sens.' },
      { t: 'Recommencez et comparez', d: 'Voyez si le thème faible a progressé.' },
    ],
    usesH2: 'Pourquoi c\'est utile',
    uses: [
      { t: 'Révision ciblée', d: 'Passez du temps là où ça compte plutôt que tout relire.' },
      { t: 'Motivation', d: 'Voir un thème faible progresser encourage.' },
      { t: 'Savoir quand vous êtes prêt', d: 'Atteindre régulièrement 32 sur 40 est bon signe.' },
      { t: 'Repérer la chance', d: 'Une réussite avec un thème faible est un avertissement, pas une victoire.' },
    ],
    limitsH2: 'Limites',
    limits: [
      'Les scores sont des estimations tirées de la banque de questions de l\'application et ne prédisent pas votre résultat exact à l\'examen réel.',
      'Vos résultats sont enregistrés uniquement sur votre appareil. Sans compte, réinstaller l\'application les supprime.',
      'Pour les règles officielles de l\'examen et des résultats, consultez formation-civique.interieur.gouv.fr.',
    ],
    faq: [
      ['Quel score faut-il pour réussir l\'examen civique ?', '80 % de bonnes réponses, soit 32 questions sur 40.'],
      ['L\'application montre-t-elle mon score par thème ?', 'Oui. Chaque examen blanc se termine par le détail pour chacun des cinq thèmes.'],
      ['Puis-je revoir mes résultats précédents ?', 'L\'application suit votre progression et votre préparation sur votre appareil. Chaque nouvel examen blanc les met à jour.'],
      ['L\'écran de résultat est-il gratuit ?', 'Oui, il fait partie de l\'examen blanc de la version gratuite. Les examens blancs illimités demandent l\'accès complet.'],
      ['Mes données sont-elles partagées ?', 'Non. Pas de compte, pas de suivi. Vos résultats restent sur votre appareil.'],
    ],
    related: ['mock-exam', 'readiness', 'mistakes'],
  },
  {
    id: 'mistakes',
    slug: 'reviser-erreurs-examen-civique',
    name: 'Révision des erreurs',
    short: 'Les questions ratées sont gardées et reviennent jusqu\'à une bonne réponse.',
    metaTitle:
      'Réviser ses Erreurs à l\'Examen Civique : Refaire les Ratées',
    metaDescription:
      'L\'application garde chaque question d\'examen civique ratée et permet de toutes les refaire d\'un coup. Une bonne réponse efface l\'erreur. Accès complet.',
    keywords: ['réviser ses erreurs examen civique', 'examen civique erreurs', 'refaire les questions ratées examen civique', 'révision espacée examen civique', 'application examen civique erreurs'],
    h1: ['Transformez les questions ratées', 'en questions acquises.'],
    lede:
      'Chaque mauvaise réponse est ajoutée à une liste. Refaites-les une par une ou toutes d\'un coup : chacune disparaît de la liste dès que vous y répondez correctement.',
    shot: 'progress',
    shotAlt: 'Écran d\'accueil avec un score de préparation de 54 %, un compte à rebours de 21 jours, une série de 6 jours et les accès à l\'examen blanc et aux erreurs',
    shotCaption: 'L\'accueil renvoie directement vers vos erreurs.',
    answer:
      'Examen Civique Prépa garde la liste de chaque question à laquelle vous avez mal répondu, la plus récente en premier. Vous pouvez toutes les refaire d\'un coup, et une question quitte la liste dès que vous y répondez correctement. Les séries d\'entraînement placent aussi les questions ratées avant celles que vous connaissez. La révision des erreurs fait partie de l\'accès complet.',
    facts: [
      ['Ordre de la liste', 'Erreurs les plus récentes d\'abord'],
      ['Une erreur disparaît quand', 'Vous répondez correctement à la question'],
      ['Ordre d\'entraînement', 'Jamais vues, puis déjà ratées, puis déjà réussies'],
      ['Formule', 'Incluse dans l\'accès complet (achat unique)'],
    ],
    sections: [
      {
        h2: 'Pourquoi revoir ses erreurs fonctionne',
        paras: [
          'On apprend surtout quand on est corrigé. Si vous ratez une question et ne la revoyez jamais, la correction est perdue. La liste d\'erreurs garantit que vous la reverrez : la question attend jusqu\'à ce que vous y répondiez correctement.',
          'Une erreur ne disparaît qu\'avec une bonne réponse : la liste diminue à mesure que vous apprenez. Si vous vous trompez de nouveau plus tard, elle y revient.',
        ],
      },
      {
        h2: 'Deux façons de réviser',
        paras: [
          'Ouvrez Erreurs depuis l\'accueil pour voir les questions ratées, les plus récentes en premier, et refaites-les toutes avec un seul bouton qui affiche leur nombre. Idéal le soir d\'un examen blanc.',
          'Par ailleurs, l\'entraînement par thème classe les questions : d\'abord celles que vous n\'avez jamais vues, puis celles ratées, enfin celles déjà réussies. Vous recroisez vos points faibles sans gérer de liste.',
        ],
      },
    ],
    stepsH2: 'Utiliser la liste d\'erreurs',
    steps: [
      { t: 'Entraînez-vous ou passez un examen blanc', d: 'Les mauvaises réponses sont enregistrées automatiquement.' },
      { t: 'Ouvrez Erreurs', d: 'Vous voyez le nombre de questions en attente.' },
      { t: 'Refaites-les toutes', d: 'Lisez chaque explication, puis répondez de nouveau.' },
      { t: 'Regardez la liste diminuer', d: 'Une bonne réponse efface l\'erreur. Répétez jusqu\'à ce qu\'elle soit vide.' },
    ],
    usesH2: 'Quand c\'est le plus utile',
    uses: [
      { t: 'Le soir d\'un examen blanc', d: 'Corrigez les questions exactes qui vous ont coûté des points.' },
      { t: 'La semaine avant l\'examen', d: 'Utilisez votre liste comme une courte série de révision personnelle.' },
      { t: 'Pendant les petites pauses', d: 'Refaites quelques erreurs en quelques minutes.' },
      { t: 'Pour mesurer de vrais progrès', d: 'Une liste vide : vous avez répondu juste à tout ce que vous aviez raté.' },
    ],
    limitsH2: 'Limites',
    limits: [
      'La liste d\'erreurs est enregistrée sur votre appareil. Sans compte, pas de synchronisation, et réinstaller l\'application l\'efface.',
      'La révision des erreurs demande l\'accès complet, un achat unique sans abonnement. La version gratuite a des questions limitées et un examen blanc.',
      'Vider la liste ne garantit pas la réussite : cela montre que vous avez répondu correctement à ces questions dans l\'application.',
    ],
    faq: [
      ['Comment l\'application sait-elle quelles questions j\'ai ratées ?', 'Chaque réponse est enregistrée sur votre appareil. Une mauvaise réponse ajoute la question à la liste d\'erreurs.'],
      ['Quand une question quitte-t-elle la liste ?', 'Quand vous y répondez correctement.'],
      ['Est-ce une fonction d\'abonnement ?', 'Non. Elle fait partie de l\'accès complet, un achat unique.'],
      ['Peut-on tout refaire d\'un coup ?', 'Oui, un bouton permet de refaire toutes vos erreurs ensemble.'],
      ['Fonctionne-t-elle hors ligne ?', 'Oui. Tout est enregistré sur l\'appareil.'],
    ],
    related: ['practice', 'score-by-topic', 'readiness'],
  },
  {
    id: 'readiness',
    slug: 'score-de-preparation-examen-civique',
    name: 'Score de préparation et compte à rebours',
    short: 'Un pourcentage de préparation, une série de jours et un compte à rebours jusqu\'à l\'examen.',
    metaTitle: 'Score de Préparation Examen Civique et Compte à Rebours',
    metaDescription:
      'Sachez où vous en êtes pour l\'examen civique : score de préparation, série de jours et compte à rebours jusqu\'à l\'examen, enregistrés sur votre téléphone.',
    keywords: ['préparation examen civique', 'planning révision examen civique', 'compte à rebours examen civique', 'suivre sa progression examen civique', 'suis-je prêt examen civique', 'examen civique série de jours'],
    h1: ['Voyez où vous en êtes,', 'avant le jour de l\'examen.'],
    lede:
      'L\'accueil affiche un chiffre honnête : la part de la banque de questions à laquelle vous répondez correctement aujourd\'hui. Ajoutez une série de jours et un compte à rebours jusqu\'à la date de l\'examen : vous avez un plan simple.',
    shot: 'progress',
    shotAlt: 'Écran d\'accueil avec un score de préparation de 54 %, un compte à rebours de 21 jours, une série de 6 jours et les accès à l\'examen blanc et aux erreurs',
    shotCaption: 'Score de préparation, série de jours et compte à rebours.',
    answer:
      'Le score de préparation d\'Examen Civique Prépa est la part de la banque de questions de votre objectif dont la dernière réponse est correcte. L\'accueil affiche aussi une série de jours d\'étude et, si vous indiquez la date de l\'examen, un compte à rebours en jours. Tout est enregistré sur votre appareil.',
    facts: [
      ['Préparation', 'Part des questions de votre objectif dont la dernière réponse est juste'],
      ['Série', 'Jours consécutifs avec au moins une question répondue'],
      ['Compte à rebours', 'Jours jusqu\'à la date d\'examen indiquée (facultatif)'],
      ['Confidentialité', 'Pas de compte ; enregistré sur l\'appareil'],
    ],
    sections: [
      {
        h2: 'Un score de préparation fiable',
        paras: [
          'Le pourcentage de préparation est volontairement simple : c\'est la part des questions de votre objectif (carte pluriannuelle, carte de résident ou naturalisation) dont la dernière réponse était correcte. Si vous répondez juste, elle compte. Si vous vous trompez plus tard, elle ne compte plus jusqu\'à ce que vous répondiez juste.',
          'Comme il s\'appuie sur votre dernière réponse, le score ne peut pas être gonflé en répétant des questions faciles. Il monte uniquement quand vous connaissez davantage de la banque.',
        ],
      },
      {
        h2: 'Série de jours et compte à rebours',
        paras: [
          'La série compte les jours consécutifs où vous avez répondu à au moins une question. Rater un jour la remet à zéro : une courte séance quotidienne vaut mieux qu\'une longue le week-end. Si vous avez répondu hier mais pas encore aujourd\'hui, la série tient toujours.',
          'Si vous indiquez la date de l\'examen, l\'accueil affiche le nombre de jours restants, pour décider d\'étaler vos révisions ou de vous concentrer sur vos thèmes faibles.',
        ],
      },
    ],
    stepsH2: 'Comment l\'utiliser',
    steps: [
      { t: 'Choisissez votre objectif', d: 'Carte pluriannuelle, carte de résident ou naturalisation.' },
      { t: 'Ajoutez la date de l\'examen', d: 'Facultatif, mais cela donne un compte à rebours.' },
      { t: 'Entraînez-vous un peu chaque jour', d: 'Gardez votre série et regardez le score monter.' },
      { t: 'Vérifiez la préparation avant un examen blanc', d: 'Visez une hausse régulière vers les 80 % nécessaires.' },
    ],
    usesH2: 'Pourquoi c\'est utile',
    uses: [
      { t: 'Rester régulier', d: 'Une série encourage quelques questions chaque jour.' },
      { t: 'Juger son calendrier', d: 'Un compte à rebours aide à décider s\'il faut plus de séances.' },
      { t: 'Choisir quoi étudier', d: 'Une faible préparation désigne les thèmes à travailler.' },
      { t: 'Rester discret', d: 'Aucun compte n\'est nécessaire et rien n\'est envoyé.' },
    ],
    limitsH2: 'Limites',
    limits: [
      'La préparation est calculée à partir des questions de l\'application. C\'est un repère de progression, pas une prévision de résultat.',
      'Votre série et votre score sont enregistrés sur votre appareil. Réinstaller l\'application les efface.',
      'La date d\'examen saisie ne sert qu\'au compte à rebours. L\'application ne réserve ni ne vérifie aucun examen.',
    ],
    faq: [
      ['Comment le score de préparation est-il calculé ?', 'C\'est la part des questions de votre objectif dont la dernière réponse est correcte.'],
      ['Rater un jour casse-t-il ma série ?', 'Oui, mais si vous avez répondu hier et pas encore aujourd\'hui, votre série compte toujours.'],
      ['Faut-il indiquer une date d\'examen ?', 'Non. C\'est facultatif et ne sert qu\'au compte à rebours.'],
      ['Ma progression est-elle sauvegardée ?', 'Non. Elle reste sur votre appareil, sans compte.'],
      ['100 % de préparation veut-il dire que je réussirai ?', 'Cela veut dire que vous répondez juste à toutes les questions de l\'application maintenant. L\'examen réel peut formuler autrement : continuez les examens blancs.'],
    ],
    related: ['score-by-topic', 'mistakes', 'mock-exam'],
  },
];

export const FEATURES: Record<Lang, Feature[]> = { en: EN, fr: FR };

export const getFeature = (lang: Lang, slug: string) => FEATURES[lang].find((f) => f.slug === slug);
export const getFeatureById = (lang: Lang, id: string) => FEATURES[lang].find((f) => f.id === id);

/** Path of a feature page below the app root, e.g. "/civic-exam-mock-test". */
export const featurePath = (lang: Lang, id: string) => `/${getFeatureById(lang, id)?.slug ?? ''}`;
export const featureUrl = (lang: Lang, id: string) =>
  `${EXAMEN_BASE}${lang === 'fr' ? '/fr' : ''}/examen-civique${featurePath(lang, id)}`;
