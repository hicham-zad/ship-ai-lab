import type { Article } from '../articles';
import { figure } from './shared';

// "Sober meaning" and "sobriety meaning" (free Keyword Planner, US, 20 October 2026: 27,100, 12,100 and 9,900 a month; GSC:
// we already show at position 2 for "sober meaning" on the guides hub). One page for the whole definition cluster.
// Senses come from Wiktionary, which is the only dictionary we could read; the recovery wording is kept to what our sources say.

export const SOBER_MEANING_ARTICLES: Article[] = [
  {
    slug: 'sober-meaning',
    updated: '2026-11-07',
    kicker: 'Explainer',
    sources: [],
    metaTitle: 'Sober Meaning: What Sober and Sobriety Mean (Definition)',
    metaDescription:
      'What does sober mean? The dictionary senses, what sobriety means in recovery, how it differs from sober curious, and how to decide what counts for you.',
    h1: 'Sober meaning: what sober and sobriety mean',
    dek: 'Sober has more than one meaning, and the one you need depends on whether you mean tonight, a streak or a way of living. Here are the senses, where the word comes from, and how to set your own line.',
    quickAnswer:
      'Sober most often means not drunk or intoxicated, and in recovery it means not drinking alcohol, with sobriety as the state or stretch of time spent that way. A dictionary lists several senses: not drunk, not under the influence of any recreational drug, not given to excessive drinking, and serious or self-controlled [[wiktionarySober]]. The word comes from Latin sobrius, built from "without" and "intoxicated" [[wiktionarySober]]. No official body fixes what counts: NIAAA’s recovery definitions cover remission from alcohol use disorder and ending heavy drinking, and do not define sober [[niaaaRecovery]]. So the practical meaning is the line you choose and keep.',
    keywords: ['sober meaning', 'what does sober mean', 'sober definition', 'define sober', 'sobriety meaning', 'define sobriety', 'what is sober', 'what does it mean to be sober', 'being sober meaning', 'what is sobriety'],
    heroAlt: 'A dictionary-style card reading sober with three short meanings beside a small sprouting tree',
    sections: [
      {
        id: 'senses',
        h2: 'The meanings of sober',
        blocks: [
          {
            t: 'table',
            caption: 'Senses as listed in Wiktionary, a community dictionary [[wiktionarySober]]. Other dictionaries order and word these differently.',
            head: ['Sense', 'What it means', 'Example'],
            rows: [
              ['Not intoxicated', 'Not drunk right now [[wiktionarySober]]', 'They were sober enough to drive.'],
              ['Free of drugs', 'Not under the influence of any recreational drug [[wiktionarySober]]', 'Sam has been sober since March.'],
              ['Not given to excess', 'Not given to excessive drinking of alcohol [[wiktionarySober]]', 'A sober, steady person.'],
              ['Serious or self-controlled', 'Moderate, realistic or serious, not playful or passionate [[wiktionarySober]]', 'A sober assessment of the risks.'],
            ],
          },
          {
            t: 'p',
            x: 'The first sense is a state at one moment: you are sober until you drink and again once the alcohol has left your system. The second and third are closer to what people mean when they say they are sober in recovery: not drinking, as an ongoing choice. The fourth has nothing to do with alcohol, which is why you see the word in phrases like a sober assessment.',
          },
          figure(
            'sober-meaning-senses',
            'Three cards showing the main senses of sober: not drunk right now, not drinking as a choice, and serious or self-controlled',
            'The three senses people usually mean',
            'Senses summarised from Wiktionary. Example illustration.',
          ),
        ],
      },
      {
        id: 'sobriety',
        h2: 'Sobriety meaning: the state, and the streak',
        blocks: [
          {
            t: 'p',
            x: 'Sobriety is the noun for being sober. The word comes from Latin sobrius, which is built from se-, "without", and ebrius, "intoxicated" [[wiktionarySober]]. In everyday use it has two jobs. It names a state ("I value my sobriety") and it names a length of time ("two years of sobriety").',
          },
          {
            t: 'p',
            x: 'That second use is why sober dates matter. In Alcoholics Anonymous, members count from the first full day without a drink [[coinWiki]], and twelve-step groups often mark 24 hours, then 30, 60 and 90 days and each year [[coinWiki]]. If you want your own date, our guide to [how to count sober days](/sobergirl/how-to-count-sober-days) covers the edge cases, and the [sobriety calculator](/sobergirl/sobriety-calculator) turns a date into days.',
          },
        ],
      },
      {
        id: 'research',
        h2: 'What researchers call it',
        blocks: [
          {
            t: 'p',
            x: 'The research definitions skip the word. NIAAA’s describe recovery as a process of pursuing both remission from alcohol use disorder and cessation from heavy drinking, and they divide time into initial (up to 3 months), early (3 months to 1 year), sustained (1 to 5 years) and stable (more than 5 years) stages [[niaaaRecovery]]. The page does not define sober, sobriety or abstinence. Its one comment on the subject is a footnote that abstinence is considered the safest course, especially in certain subgroups [[niaaaRecovery]].',
          },
          {
            t: 'p',
            x: 'That gap is worth knowing. When two people say they are sober, they may mean different things: no alcohol at all, no alcohol and no other drugs, or a lot less than before. None of them is wrong, and none is official.',
          },
        ],
      },
      {
        id: 'related',
        h2: 'Sober, sober curious and alcohol-free',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Sober:** in recovery usage, not drinking alcohol, often counted as an unbroken streak.',
              '**Sober girl:** a woman who does not drink, whether for a night, a challenge like Dry January or for good. It is mostly used as a proud self-description on social media, the way "sober curious" is. It is also the name of our app.',
              '**Sober curious:** questioning your drinking and trying time without alcohol without committing to quit for good. The phrase was popularised by Ruby Warrington’s 2018 book [[warrington]]. See [sober curious](/sobergirl/sober-curious).',
              '**Alcohol-free days:** days you choose not to drink, inside a pattern that may still include drinking. See [alcohol-free days](/sobergirl/alcohol-free-days).',
              '**Non-alcoholic drinks:** in the US, a beer labelled non-alcoholic may contain just under 0.5% alcohol by volume, and only "alcohol free" means none [[ttbBeer]]. Whether they fit your sober line is your call. See [non-alcoholic beer](/sobergirl/non-alcoholic-beer).',
            ],
          },
        ],
      },
      {
        id: 'yours',
        h2: 'Today’s focus: write your own definition',
        blocks: [
          {
            t: 'p',
            x: 'The most useful version of this question is a personal one. Write down in two sentences what sober means for you: what you will not drink, what you are unsure about (non-alcoholic beer, a sip at a toast) and what you will do if you slip. A line you wrote on a calm day is easier to keep on a hard one. Our guide to a [lapse versus a relapse](/sobergirl/lapse-vs-relapse) covers the slip.',
          },
          {
            t: 'p',
            x: 'In Sober Girl you can keep your reason where the Craving SOS shows it, next to a day counter and money saved. Your data stays on your device.',
          },
          { t: 'counter' },
          { t: 'cta', title: 'Keep your definition and your count together', x: 'Day counter, money saved, a reason you can read back and a Craving SOS with a 10-minute timer. Free to start.' },
        ],
      },
    ],
    faqs: [
      { q: 'What does sober mean?', a: 'Most often, not drunk or intoxicated. In recovery it means not drinking alcohol, and sobriety is the state or the length of time spent that way. A dictionary also lists "not given to excessive drinking" and "serious or self-controlled".' },
      { q: 'What is the definition of sobriety?', a: 'Sobriety is the state of being sober, and in everyday use also the length of time someone has stayed that way, as in two years of sobriety. The word comes from Latin sobrius, meaning without intoxication.' },
      { q: 'What does sober girl mean?', a: 'A sober girl is a woman who does not drink alcohol, for a night, a challenge or for good. It is mostly a proud self-description on social media rather than a formal term. Sober Girl is also the name of our private sobriety tracker for women.' },
      { q: 'Does sober mean no alcohol at all?', a: 'In recovery usage it usually does. Older and broader dictionary senses also include "not given to excessive drinking". No official body defines it, so what counts is the line you set for yourself.' },
      { q: 'Is sober the same as abstinent?', a: 'People often use them interchangeably. NIAAA’s research definitions do not define either, and note that abstinence is considered the safest course, especially in certain subgroups.' },
      { q: 'What is the difference between sober and sober curious?', a: 'Sober means not drinking. Sober curious means questioning your drinking and trying time without alcohol without committing to quit for good, a phrase popularised by Ruby Warrington’s 2018 book.' },
    ],
    related: ['how-to-count-sober-days', 'sober-curious', 'sobriety-calculator', 'alcohol-free-days', 'lapse-vs-relapse', 'california-sober'],
    shots: [
      { file: 'home', alt: 'Sober Girl home screen with a day counter, money saved and a daily check-in', title: 'Count your own definition', caption: 'Days, hours and money saved. Example data.' },
      { file: 'sos', alt: 'Sober Girl craving SOS with a breathing circle, a 10-minute timer and a reason', title: 'Your reason, one tap away', caption: 'A guided breath, a timer and your own reason. Example data.' },
    ],
  },
];
