import type { Article } from '../articles';
import { SAFETY_WITHDRAWAL } from './shared';

// Drinking problem quiz (plan docs/sobergirl-seo-plan-2026-10.md, section F). The questions and thresholds are the
// US Veterans Affairs AUDIT-C as reproduced by Delaney et al. 2014; read on 22 October 2026. No result is stored or sent.
// "Am I drinking too much" stays with gray-area-drinking, which already owns it; this page targets the quiz and test queries.

export const QUIZ_ARTICLES: Article[] = [
  {
    slug: 'drinking-problem-quiz',
    kicker: 'Free tool',
    sources: [],
    metaTitle: 'Drinking Problem Quiz: Free 3-Question AUDIT-C Screen',
    metaDescription:
      'Take the 3-question AUDIT-C alcohol screen used in clinics. See your score out of 12, what the cut-offs of 3 for women and 4 for men mean, and next steps.',
    h1: 'Drinking problem quiz: the 3-question AUDIT-C screening',
    dek: 'Three questions about the past year, scored out of 12. It is a screen, not a diagnosis, and it runs in your browser without saving anything.',
    quickAnswer:
      'The AUDIT-C is a three-question alcohol screen scored from 0 to 12. A score of 3 or more for women, or 4 or more for men, is treated as a positive screen [[delaney]]. A positive screen does not mean you have a disorder. It means your drinking is worth talking about with a doctor or another health professional. The quiz below uses the US Veterans Affairs wording, and nothing you enter is stored or sent anywhere.',
    keywords: ['drinking problem quiz', 'am i an alcoholic quiz', 'alcohol quiz', 'audit-c quiz', 'alcohol screening test', 'do i have a drinking problem quiz', 'alcohol use quiz'],
    heroAlt: 'A card with three quiz questions, each with a row of answer circles and one circle filled in',
    sections: [
      {
        id: 'quiz',
        h2: 'Take the 3-question check',
        blocks: [
          { t: 'p', x: 'Answer about the last 12 months. Choose the answer that is closest, even if it is not exact. Your score appears when you finish.' },
          { t: 'quiz' },
        ],
      },
      {
        id: 'what',
        h2: 'What the AUDIT-C is',
        blocks: [
          {
            t: 'p',
            x: 'The AUDIT-C is a short screening questionnaire for unhealthy alcohol use, used in primary care and other clinics. It asks how often you drink, how much you usually have, and how often you have six or more drinks on one occasion. The version above is the wording used in US Veterans Affairs outpatient care [[delaney]].',
          },
          {
            t: 'table',
            caption: 'Scoring from the VA version of the AUDIT-C [[delaney]]. Each answer is worth 0 to 4 points, and the three are added together.',
            head: ['Question', 'Answers and points'],
            rows: [
              ['How often you drank', 'Never 0, monthly or less 1, 2 to 4 times a month 2, 2 to 3 times a week 3, 4 or more times a week 4'],
              ['Drinks on a typical day', '1 or 2: 0, 3 or 4: 1, 5 or 6: 2, 7 to 9: 3, 10 or more: 4'],
              ['Six or more drinks on one occasion', 'Never 0, less than monthly 1, monthly 2, weekly 3, daily or almost daily 4'],
            ],
          },
          {
            t: 'p',
            x: 'A “drink” here is a standard drink. In the US that is 14 grams of pure alcohol, such as a 12-ounce beer, a 5-ounce glass of wine or a 1.5-ounce shot of spirits [[niaaaStandard]]. If your glasses are large, count them as more than one.',
          },
        ],
      },
      {
        id: 'score',
        h2: 'What your score means',
        blocks: [
          {
            t: 'ul',
            items: [
              '**3 or more for a woman, or 4 or more for a man** is a positive screen [[delaney]]. It means the pattern you described is worth a conversation with a doctor or another health professional.',
              '**Below the line** means your answers do not reach the screening threshold. It does not prove everything is fine, because the quiz is short and covers one year.',
              '**A first answer of “never”** scores 0, and the other two questions are skipped.',
            ],
          },
          {
            t: 'p',
            x: 'The line is lower for women because the same amount of alcohol tends to have a stronger effect on a woman’s body. NIAAA’s own definitions follow the same pattern: it counts 4 or more drinks in about two hours as binge drinking for a woman, and 5 or more for a man [[niaaaPatterns]].',
          },
        ],
      },
      {
        id: 'limits',
        h2: 'What a screening quiz cannot tell you',
        blocks: [
          {
            t: 'p',
            x: 'No three-question quiz can diagnose anything. Research on the AUDIT-C looks at how often the total score and the actual answers disagree, for instance a negative screen in someone who reports risky drinking on a single question [[delaney]]. Validation work in primary care treats it as a screen that can miss some people and flag others who are fine [[bradleyAuditC]]. It also relies on you reporting honestly and remembering the past year accurately.',
          },
          {
            t: 'p',
            x: 'It does not ask about the effects of drinking on your life, such as missing work, relationships, or whether you have tried to stop. If those are on your mind, treat them as a reason to talk to someone regardless of your score.',
          },
        ],
      },
      {
        id: 'next',
        h2: 'What to do with the result',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Write the score and the date down.** A number you can compare in a month is more useful than a feeling.',
              '**If it is a positive screen, book a conversation.** A doctor can ask follow-up questions and talk about options. NIAAA’s Alcohol Treatment Navigator can help you find care [[navigator]]. The SAMHSA National Helpline is free, confidential and open 24/7 at 1-800-662-4357 [[samhsa]].',
              '**If you are under the line but unsure, count for 30 days.** Tick each alcohol-free day. Our guide to [alcohol-free days](/sobergirl/alcohol-free-days) shows how, and a [30-day no alcohol challenge](/sobergirl/30-day-no-alcohol-challenge) gives you a structure.',
              '**Do not stop suddenly if you drink heavily or daily.** Talk to a doctor first.',
            ],
          },
          {
            t: 'p',
            x: 'If you are not sure whether your drinking is a problem, our guide to [gray area drinking](/sobergirl/gray-area-drinking) covers the space in between. To check your weekly numbers against official limits, see [how much alcohol is too much for a woman](/sobergirl/how-much-alcohol-is-too-much-for-women). If you decide to quit, [how to quit drinking on your own](/sobergirl/how-to-quit-drinking-on-your-own) covers the safe steps.',
          },
          { t: 'cta', title: 'Count your alcohol-free days', x: 'Day counter, money saved, daily check-in and a Craving SOS with a 10-minute timer. Free to start, and no account needed.' },
        ],
      },
      {
        id: 'safety',
        h2: 'A note on safety',
        blocks: [{ t: 'callout', kind: 'safety', title: 'If you drink heavily or every day, do not stop suddenly on your own', x: SAFETY_WITHDRAWAL }],
      },
    ],
    faqs: [
      { q: 'Can a quiz tell me if I am an alcoholic?', a: 'No. The AUDIT-C is a screening tool, not a diagnosis. A positive screen means your drinking is worth discussing with a doctor or another health professional, who can ask follow-up questions.' },
      { q: 'What score on the AUDIT-C is a problem?', a: 'A score of 3 or more for women, or 4 or more for men, out of 12, is treated as a positive screen. It signals a conversation is worthwhile, not that you have a disorder.' },
      { q: 'Is my quiz result saved?', a: 'No. The quiz runs in your browser, and nothing you enter or your score is stored or sent anywhere. If you reload the page, it starts again.' },
      { q: 'Why is the cut-off lower for women?', a: 'Because the same amount of alcohol tends to have a stronger effect on a woman’s body. NIAAA’s binge-drinking definitions follow the same pattern, 4 drinks for a woman and 5 for a man.' },
      { q: 'What is the difference between this quiz and gray area drinking?', a: 'The quiz gives you a score on a standard screen. Gray area drinking describes the space between light drinking and a serious problem, and our guide to it covers what that means and what to do.' },
    ],
    related: ['gray-area-drinking', 'alcohol-free-days', 'how-much-alcohol-is-too-much-for-women', 'how-to-quit-drinking-on-your-own', 'sobriety-calculator', 'alcohol-tolerance'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a day counter, money saved and a daily check-in', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' },
      { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' },
    ],
  },
];
