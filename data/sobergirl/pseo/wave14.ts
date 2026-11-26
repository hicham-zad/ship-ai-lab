import type { Article, Shot } from '../articles';
import { SAFETY_WITHDRAWAL, webpFigure } from './shared';

// Wave 14 (2026-11-13). Golden pages from docs/sobergirl-golden-pages-2026-11-12.md (DataForSEO keyword suggestions +
// live mobile SERPs, 12 Nov 2026). Sobriety tattoo ideas skipped on purpose (user call).
//   emotional-sobriety      ~10.7k cluster, KD 0. SERP: YouTube, small rehab blogs, AA Cleveland. Gaps: nobody gives a
//                           short daily practice, ties it to relapse research, or says plainly what Bill W.'s letter is.
//   recovery-quotes         5.4k head + variants, KD 0. SERP: rehab-centre lists, Pinterest, Goodreads. Gaps: almost
//                           no attributions are sourced; nothing groups lines by the moment you need them.
//   sobriety-symbols        3.4k, KD 0. SERP: rehab blogs, a clinic, Pinterest. Gaps: the AA circle/triangle history is
//                           told from memory; none separates sourced meanings from popular readings.
//   alcohol-alternatives    4.4k head + ~6k substitutes, KD 1. SERP: Hello Sunday Morning (#16), Monument, brand blogs.
//                           Gaps: no swap-by-moment table, no label rules, no caution on kava/THC/look-alike drinks.
//   reasons-to-stay-sober   "stay sober" 5.4k, KD 17. SERP: Loosid 20-reason list, rehab blogs. Gaps: reasons are not
//                           matched to the moment, no decision matrix, no "write your own" method.
//   sober-buddy             1.6k, KD 5. SERP: Sober Sidekick #1, Reddit, Facebook. Gaps: buddy vs sponsor vs companion,
//                           what to agree, online safety, a neutral app table.
// App facts checked against the app source (src/i18n/strings/en.ts) on 13 Nov 2026: reason shown on the SOS screen,
// craving triggers, slip keeps half the tree, journal/mood insights/cards/weekly recap are Plus.

const SHOT_SOS: Shot = { file: 'sos', alt: 'Sober Girl Craving SOS screen with a breathing circle, a 10-minute timer and the user’s own reason', title: 'Craving SOS', caption: 'A breathing circle, a 10-minute timer and your own reason. Example data.' };
const SHOT_JOURNAL: Shot = { file: 'journal', alt: 'Sober Girl journal screen with a one-line daily note and a mood', title: 'A line a day', caption: 'One line and a mood a day. Part of Sober Girl Plus. Example data.' };
const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter, a daily check-in and money saved', title: 'Days and money saved', caption: 'Your count, today’s check-in and the money you have kept. Example data.' };
const SHOT_SHARE: Shot = { file: 'share', alt: 'Sober Girl shareable milestone card for 30 days', title: 'A card for each milestone', caption: 'A milestone card you can keep or send. Part of Sober Girl Plus. Example data.' };
const SHOT_TREE: Shot = { file: 'tree', alt: 'Sober Girl tree screen showing the tree growing with the day count', title: 'A tree that grows', caption: 'The tree grows through named stages as your days add up. Example data.' };

export const WAVE14_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ Emotional sobriety */
  {
    slug: 'emotional-sobriety',
    kicker: 'Recovery',
    sources: [],
    metaTitle: 'Emotional Sobriety: What It Means and How to Practice It',
    metaDescription:
      'Emotional sobriety means handling feelings without a drink or a new escape. Where Bill W. got the idea, the signs, and a five-minute daily practice.',
    h1: 'Emotional sobriety: what it means and how to practice it',
    dek: 'Not drinking is the first part. Emotional sobriety is the next one: feeling a hard feeling without reaching for something to make it stop. Here is the idea in plain words, where it came from, and a short daily practice.',
    quickAnswer:
      'Emotional sobriety is the ability to feel a strong emotion, name it and ride it out without drinking or swapping in another escape. The phrase comes from Bill W., AA’s co-founder, whose letter on it to a friend with recurring depression was printed in the AA Grapevine in January 1958 [[grapevine1958]]. Therapist Tian Dayton describes the opposite as managing stress with outside “mood managers” such as food, work, shopping or alcohol [[daytonEmotional]]. It matters because negative emotional states are linked with the highest rate of relapse in Marlatt’s research [[larimer]].',
    keywords: ['emotional sobriety', 'what is emotional sobriety', 'emotional sobriety aa', 'emotional sobriety definition', 'bill w emotional sobriety', 'emotional sobriety book', 'dry drunk vs emotional sobriety'],
    heroAlt: 'What is emotional sobriety: feeling a hard feeling, naming it and riding it out without a drink or a new escape. A table compares physical sobriety (not drinking, counted in days, starts on day one) with emotional sobriety (not needing anything to get through a feeling, shows in one hard hour, grows over months and years)',
    heroImage: 'what-is-emotional-sobriety',
    heroTitle: 'What is emotional sobriety?',
    sections: [
      {
        id: 'meaning',
        h2: 'What emotional sobriety means',
        blocks: [
          {
            t: 'p',
            x: 'Physical sobriety is about the glass. Emotional sobriety is about what happens inside you when the glass is not there. A bad day still lands. The difference is that you can let a feeling rise, give it a name, and let it pass without needing to numb it.',
          },
          {
            t: 'p',
            x: 'Tian Dayton’s book Emotional Sobriety: From Relationship Trauma to Resilience and Balance (Health Communications, 2007) treats it as a skill you build. Her publisher sums up the missing piece as reaching for outside “mood managers” such as food, sex, work, shopping, gambling, drugs and alcohol instead of healthier ways to soothe yourself, and describes “emotional literacy” as turning feelings into words so you can think about them [[daytonEmotional]].',
          },
          {
            t: 'table',
            caption: 'Our plain-English summary, not a clinical definition.',
            head: ['Physical sobriety', 'Emotional sobriety'],
            rows: [
              ['Not drinking', 'Not needing a drink, or anything else, to get through a feeling'],
              ['Counted in days', 'Shows up in how you handle one hard hour'],
              ['Starts on day one', 'Grows slowly, often over months and years'],
              ['Other people can see it', 'Mostly only you can see it'],
            ],
          },
        ],
      },
      {
        id: 'origin',
        h2: 'Where the idea came from: Bill W.’s 1958 letter',
        blocks: [
          {
            t: 'p',
            x: 'In January 1958 the AA Grapevine printed “The Next Frontier: Emotional Sobriety” by Bill W. The editors explain that it was the substance of a letter Bill had written several years earlier to a close friend who also had “troublesome depressions”, and that both men were by then “in the clear” [[grapevine1958]].',
          },
          {
            t: 'p',
            x: 'That is the useful part for anyone in early recovery. Stopping drinking did not settle everything, even for the man who co-founded AA. Years into his own sobriety he was still working out how to live with low moods, and he wrote about it openly. The full letter is behind a Grapevine subscription, so we do not quote it here.',
          },
        ],
      },
      {
        id: 'dry',
        h2: 'Emotional sobriety vs a “dry drunk”',
        blocks: [
          {
            t: 'p',
            x: '“Dry drunk” is recovery slang for someone who has stopped drinking but still lives with the same restlessness, resentment or all-or-nothing moods. It is not a diagnosis. Dayton’s book sets emotional sobriety up as its opposite: sober and settled, rather than sober and still at war with yourself [[daytonEmotional]].',
          },
          webpFigure(
            'emotional-sobriety-vs-dry-drunk',
            'Two columns comparing a dry drunk (not drinking, still white-knuckling, moods swing hard, new escapes like scrolling or shopping, blames others) with emotional sobriety (not drinking, feelings named, moods come and go, small kind habits, owns her part)',
            'Dry drunk vs emotional sobriety',
            'Both columns are sober. The difference is what happens with the feelings.',
          ),
          {
            t: 'p',
            x: 'If the left column sounds familiar, you are not failing. It often describes the stretch after the [pink cloud](/sobergirl/pink-cloud-sobriety), when the early lift fades and everyday feelings come back at full volume. It is also what [white-knuckling](/sobergirl/white-knuckling-sobriety) tends to look like after a few months of pure willpower.',
          },
        ],
      },
      {
        id: 'signs',
        h2: 'Signs your emotional sobriety needs work',
        blocks: [
          { t: 'p', x: 'These are common patterns, not a test. If several fit, they point to where to practise, nothing more.' },
          {
            t: 'ul',
            items: [
              'A small thing, like a late reply or a comment at work, ruins your whole day.',
              'You swap one escape for another: scrolling until 2 am, sugar, shopping, overwork.',
              'You feel either fine or terrible, with little in between.',
              'You avoid hard conversations, then explode about something unrelated.',
              'You keep score of what other people owe you.',
              'Cravings show up after an argument, not at your usual drinking hour.',
            ],
          },
          {
            t: 'p',
            x: 'The last one matters most. In Marlatt’s relapse-prevention research, negative emotional states such as anger, anxiety, depression, frustration and boredom were linked with the highest rate of relapse. Together with conflict with other people, they set off more than half of the relapse episodes analysed [[larimer]].',
          },
        ],
      },
      {
        id: 'practice',
        h2: 'How to practise emotional sobriety: five minutes a day',
        blocks: [
          { t: 'p', x: 'You build it the way you built your day count: one small repetition at a time. This routine takes about five minutes, once a day or whenever a feeling hits hard.' },
          {
            t: 'ol',
            items: [
              '**Name it.** Pick one word for what you feel: angry, lonely, ashamed, flat, scared. Putting feelings into words is the “emotional literacy” Dayton writes about [[daytonEmotional]].',
              '**Rate it.** Give it a number from 1 to 10. Strong feelings rarely stay at the same number for long, and watching the number fall teaches you that they pass.',
              '**Find the need.** Ask whether you are hungry, angry, lonely or tired. Many people in recovery use these four as a quick check before deciding anything.',
              '**Do one kind thing.** Eat, rest, text someone, walk round the block. Small and specific beats big and vague.',
              '**Write one line.** A sentence about what happened and what helped. After a few weeks the lines show patterns your memory smooths over.',
            ],
          },
          webpFigure(
            'emotional-sobriety-daily-practice',
            'Five cards for a five-minute emotional sobriety practice: name the feeling, rate it from 1 to 10, check hungry angry lonely or tired, do one kind thing, write one line',
            'A five-minute emotional sobriety practice',
            'Name it, rate it, find the need, do one kind thing, write one line.',
          ),
          {
            t: 'callout',
            kind: 'safety',
            title: 'When it is more than a bad week',
            x: 'If low mood, anxiety or numbness stays with you most days, talk to a doctor or therapist. In the US, the SAMHSA National Helpline is free and open 24/7 on 1-800-662-4357 [[samhsa]]. If you are in crisis, call or text 988 [[lifeline988]].',
          },
        ],
      },
      {
        id: 'craving',
        h2: 'When a feeling turns into a craving',
        blocks: [
          {
            t: 'p',
            x: 'Feelings and cravings often arrive together. Treat the craving as its own wave: it rises, peaks and falls. NIAAA suggests riding it out, distracting yourself and reminding yourself why you changed [[niaaaUrges]]. Our guides to [urge surfing](/sobergirl/urge-surfing) and [stopping cravings](/sobergirl/how-to-stop-alcohol-cravings) go step by step.',
          },
          {
            t: 'p',
            x: 'Once the craving has passed, come back to the feeling that started it. The craving was loud, but the feeling underneath is the part emotional sobriety works on, and it will be there again next week unless you look at it.',
          },
        ],
      },
      {
        id: 'track',
        h2: 'Track your feelings, not just your days',
        blocks: [
          {
            t: 'p',
            x: 'Sober Girl, which we make, counts your days and grows a tree as you go. When a craving hits, the free SOS screen runs a breathing circle and a 10-minute timer and shows you the reason you wrote when you started. Afterwards you can note what set the craving off (stress, being out, boredom, feeling low, celebrating or routine), and over time the app shows which comes up most and when.',
          },
          {
            t: 'p',
            x: 'With Sober Girl Plus, the journal lets you write a line with a mood whenever you like, and each entry opens a blossom on your tree in that mood’s colour. A few weeks of entries show whether your hard days cluster around certain people, places or times. There is no account, and your journal stays on your phone.',
          },
          { t: 'cta', title: 'Count days, notice feelings', x: 'A private day counter, a craving SOS that shows your own reason, and a one-line journal.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is emotional sobriety in simple terms?', a: 'Being able to feel a strong emotion, name it and let it pass without drinking or using something else to escape it.' },
      { q: 'Who came up with emotional sobriety?', a: 'AA co-founder Bill W. used the phrase in a letter to a friend who had depression. The AA Grapevine printed it in January 1958 as “The Next Frontier: Emotional Sobriety”.' },
      { q: 'What is the difference between sobriety and emotional sobriety?', a: 'Sobriety usually means not drinking. Emotional sobriety is about how you handle feelings once you are not drinking.' },
      { q: 'What book is about emotional sobriety?', a: 'The best-known is Tian Dayton’s Emotional Sobriety: From Relationship Trauma to Resilience and Balance, published by Health Communications in 2007.' },
      { q: 'How long does emotional sobriety take?', a: 'There is no set timeline. It builds with practice, often over months and years, and it is uneven: steady for weeks, then shaken by one hard event.' },
      { q: 'Is being a dry drunk the same as lacking emotional sobriety?', a: '“Dry drunk” is slang, not a diagnosis, but people use it for the same gap: sober from alcohol, still unsettled inside.' },
    ],
    related: ['white-knuckling-sobriety', 'pink-cloud-sobriety', 'urge-surfing', 'sober-journal-prompts', 'lapse-vs-relapse', 'reasons-to-stay-sober'],
    shots: [SHOT_SOS, SHOT_JOURNAL],
  },

  /* ------------------------------------------------------------------ Recovery quotes */
  {
    slug: 'recovery-quotes',
    kicker: 'Quotes',
    sources: [],
    metaTitle: 'Recovery Quotes: Inspirational Lines, Checked and Sourced',
    metaDescription:
      'Inspirational recovery quotes with real sources: the Serenity Prayer, the Big Book, Anne Lamott and Brené Brown, plus new lines for cravings and slips.',
    h1: 'Recovery quotes: inspirational lines, with real sources',
    dek: 'Most recovery quote lists copy each other, and many credit the wrong person. These are lines we could trace to a source, plus original ones written for the hard moments of early recovery.',
    quickAnswer:
      'The best-known recovery quote is the Serenity Prayer: “God grant me the serenity to accept the things I cannot change, courage to change the things I can, and the wisdom to know the difference”, the form Reinhold Niebuhr’s widow said he preferred [[wqNiebuhr]]. AA’s Big Book adds “We claim spiritual progress rather than spiritual perfection” [[aaBigBook5]]. Below are more lines traced to a source, then original lines for day one, cravings, a slip and milestones. We only put a name on a quote when we could check it.',
    keywords: ['recovery quotes', 'inspirational recovery quotes', 'motivational recovery quotes', 'quotes about recovery', 'recovery sayings and quotes', 'addiction recovery quotes', 'recovery quote of the day'],
    heroAlt: 'Four recovery quotes with sources: progress rather than perfection from the AA Big Book page 60, fall down seven times get up eight (Japanese proverb), Anne Lamott on unplugging for a few minutes, and Laozi on a journey of a thousand miles',
    heroImage: 'recovery-quotes-with-sources',
    heroTitle: 'Recovery quotes, with real sources',
    sections: [
      {
        id: 'sourced',
        h2: 'Recovery quotes with a source you can check',
        blocks: [
          { t: 'p', x: 'Each line below was checked against the source named in the last column on 13 November 2026. Where a quote exists in more than one wording, we use the wording the source gives.' },
          {
            t: 'table',
            head: ['Quote', 'Who', 'Where it comes from'],
            rows: [
              ['“God grant me the serenity to accept the things I cannot change, courage to change the things I can, and the wisdom to know the difference.”', 'Reinhold Niebuhr', 'The Serenity Prayer, in the form his widow said he preferred [[wqNiebuhr]]'],
              ['“We claim spiritual progress rather than spiritual perfection.”', 'Alcoholics Anonymous', 'The Big Book, chapter 5, page 60 [[aaBigBook5]]'],
              ['“Lighthouses don’t go running all over an island looking for boats to save; they just stand there shining.”', 'Anne Lamott', 'Bird by Bird [[wqLamott]]'],
              ['“Almost everything will work again if you unplug it for a few minutes, including you.”', 'Anne Lamott', 'Facebook post, 8 April 2015 [[wqLamott]]'],
              ['“…the most subversive, revolutionary thing I could do was to show up for my life and not be ashamed.”', 'Anne Lamott', 'Operating Instructions [[wqLamott]]'],
              ['“Shame hates to have words wrapped around it. If we talk about it, it loses its grip on us.”', 'Brené Brown', 'University of Houston, as collected on Wikiquote [[wqBrown]]'],
              ['“A journey of a thousand miles starts with a single step.”', 'Laozi', 'Tao Te Ching, chapter 64; literally “a thousand li” [[wqLaozi]]'],
              ['“Fall down seven times, get up eight.”', 'Japanese proverb', 'Nana korobi ya oki [[wqJapanese]]'],
            ],
          },
          {
            t: 'p',
            x: 'Lamott’s lighthouse line is a good one for anyone who feels she has to fix everyone else before she can rest. Brown’s line about shame fits the morning after a slip, when the urge is to hide and say nothing. The proverb is the shortest answer we know to “I have tried before”.',
          },
        ],
      },
      {
        id: 'sayings',
        h2: 'Short recovery sayings people use every day',
        blocks: [
          { t: 'p', x: 'These short sayings are slogans rather than quotes from one person, so they need no name attached. They are popular because they fit on a sticky note and still work at 11 pm.' },
          {
            t: 'ul',
            items: [
              '**One day at a time.** Only today has to be sober.',
              '**First things first.** Not drinking comes before the to-do list.',
              '**Easy does it.** Slow is still forward.',
              '**Progress, not perfection.** A short form of the Big Book line above.',
              '**This too shall pass.** True of cravings, moods and bad weeks.',
              '**Play the tape forward.** Picture the whole night and the next morning, not just the first drink.',
            ],
          },
        ],
      },
      {
        id: 'day-one',
        h2: 'Recovery quotes for day one',
        blocks: [
          { t: 'p', x: 'Original lines from the Sober Girl team, written for the first morning. Use them freely, no credit needed.' },
          {
            t: 'ul',
            items: [
              '“Day one is not a confession. It is a decision.”',
              '“I do not have to see the whole year. I only have to see tonight.”',
              '“Starting again still counts as starting.”',
              '“Today I choose the version of me who wakes up clear.”',
              '“The bravest thing I did this week was tell the truth about it.”',
            ],
          },
        ],
      },
      {
        id: 'cravings',
        h2: 'Recovery quotes for a craving',
        blocks: [
          {
            t: 'ul',
            items: [
              '“This feeling has a beginning, a middle and an end. I am in the middle.”',
              '“A craving is loud. It is not in charge.”',
              '“Ten minutes. Then I decide again.”',
              '“I have outlasted every craving so far.”',
              '“Wanting it is not the same as needing it.”',
            ],
          },
          { t: 'p', x: 'If you are in a craving right now, read one of these on a slow breath out, then go to [what to do in the next ten minutes](/sobergirl/how-to-stop-alcohol-cravings).' },
          webpFigure(
            'recovery-quotes-craving-card',
            'Square quote card in sage green reading: A craving is loud. It is not in charge.',
            'A craving is loud. It is not in charge.',
            'Save it as a phone wallpaper for the evening hour.',
            1080,
            1080,
          ),
        ],
      },
      {
        id: 'slip',
        h2: 'Recovery quotes for after a slip',
        blocks: [
          { t: 'p', x: 'A slip is when the harsh voice is loudest. These lines answer it.' },
          {
            t: 'ul',
            items: [
              '“One night does not erase the mornings I earned.”',
              '“I am not back at the start. I am back at the decision.”',
              '“I can tell the truth about last night and still be kind to myself.”',
              '“The lesson is in what happened before the drink.”',
            ],
          },
          {
            t: 'p',
            x: 'Researchers call the spiral after a slip the abstinence violation effect: guilt and a sense of failure that make the next drink more likely [[larimer]]. Our guide to [lapse vs relapse](/sobergirl/lapse-vs-relapse) explains how to stop one drink turning into many.',
          },
          webpFigure(
            'recovery-quotes-slip-card',
            'Square quote card in plum reading: I am not back at the start. I am back at the decision.',
            'I am not back at the start.',
            'For the morning after a slip.',
            1080,
            1080,
          ),
        ],
      },
      {
        id: 'milestones',
        h2: 'Recovery quotes for milestones',
        blocks: [
          {
            t: 'ul',
            items: [
              '“Thirty mornings in a row I kept a promise to myself.”',
              '“I did not get here by being strong every day. I got here by not giving up on the weak ones.”',
              '“A year ago this was a hope. Today it is a habit.”',
              '“I am proud of who I am becoming, and gentle with who I was.”',
            ],
          },
          { t: 'p', x: 'For messages to send someone else, see [sobriety anniversary messages](/sobergirl/sobriety-anniversary-messages). For short and funny lines, see [sobriety quotes](/sobergirl/sobriety-quotes).' },
          webpFigure(
            'recovery-quotes-milestone-card',
            'Square quote card in blush pink reading: A year ago this was a hope. Today it is a habit.',
            'A year ago this was a hope.',
            'For a one-year milestone.',
            1080,
            1080,
          ),
        ],
      },
      {
        id: 'check',
        h2: 'How to check a quote before you share it',
        blocks: [
          { t: 'p', x: 'Quote lists copy each other, so one wrong name spreads fast. Before you post a line with a famous name on it:' },
          {
            t: 'ol',
            items: [
              'Search the exact words on Wikiquote, which keeps sourced quotes apart from disputed and misattributed ones.',
              'Check Quote Investigator, which traces the earliest evidence for popular sayings and flags lines credited to the wrong person [[quoteInvestigator]].',
              'If you cannot find a book, speech or interview behind it, share it without a name, or write “unknown”.',
            ],
          },
        ],
      },
      {
        id: 'own',
        h2: 'The quote that works best is your own',
        blocks: [
          { t: 'p', x: 'A line someone else wrote can lift a normal day. On a bad night, the words that work are usually yours: the reason you decided to stop, in your own voice.' },
          {
            t: 'p',
            x: 'Sober Girl, which we make, asks for that reason in a sentence or two when you start, and shows it back to you on the SOS screen when a craving hits, next to a breathing circle and a 10-minute timer. Both are free. With Sober Girl Plus you can also turn each milestone into a card to keep or share.',
          },
          { t: 'cta', title: 'Keep your own words close', x: 'Write your reason once. See it again at the moment you need it.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is a good recovery quote?', a: 'The most used is the Serenity Prayer. For a short one, try the Japanese proverb “Fall down seven times, get up eight”, or a line written in your own words about why you stopped.' },
      { q: 'What is the full Serenity Prayer?', a: 'The commonly quoted form is “God grant me the serenity to accept the things I cannot change, courage to change the things I can, and the wisdom to know the difference.” It is credited to Reinhold Niebuhr.' },
      { q: 'Who said “progress, not perfection”?', a: 'It is a short form of a line in AA’s Big Book: “We claim spiritual progress rather than spiritual perfection” (chapter 5, page 60).' },
      { q: 'How can I check who said a quote?', a: 'Search the exact words on Wikiquote and Quote Investigator. If neither shows a book, speech or interview, share the line without a name.' },
      { q: 'What is a good quote for one year sober?', a: 'Try “A year ago this was a hope. Today it is a habit,” or see our sobriety anniversary messages for lines to send someone else.' },
    ],
    related: ['sobriety-quotes', 'sobriety-anniversary-messages', 'lapse-vs-relapse', 'how-to-stop-alcohol-cravings', 'emotional-sobriety'],
    shots: [SHOT_SOS, SHOT_SHARE],
  },

  /* ------------------------------------------------------------------ Sobriety symbols */
  {
    slug: 'sobriety-symbols',
    kicker: 'Meaning',
    sources: [],
    metaTitle: 'Sobriety Symbols: Meanings, AA Triangle History and Ideas',
    metaDescription:
      'What sobriety symbols mean: the AA circle and triangle and why AA stopped using it, the Serenity Prayer, chips, butterfly, lotus, semicolon and more.',
    h1: 'Sobriety symbols: what they mean and where they came from',
    dek: 'From the circle and triangle to a butterfly on a bracelet, here is what the common sobriety symbols mean, which meanings have a real source, and which are just popular readings.',
    quickAnswer:
      'The best-known sobriety symbol is a triangle inside a circle. At AA’s 20th-anniversary convention in St. Louis, Bill W. said the circle “stands for the whole world of A.A.” and the triangle for its “Three Legacies of Recovery, Unity and Service” [[box459Symbol]]. AA registered it as a mark in 1955 and gave up its legal protection in 1993 [[box459Symbol]], and AA World Services has phased out its own official use of it [[aaSymbolSmf113]]. Other symbols, such as the butterfly, lotus and phoenix, have popular meanings but no official source.',
    keywords: ['sobriety symbol', 'symbol for sobriety', 'symbol of sobriety', 'aa symbol meaning', 'circle and triangle meaning', 'recovery symbols', 'sobriety symbol tattoo'],
    heroAlt: 'The AA sobriety symbol, a triangle inside a circle, with its sides labelled Recovery, Unity and Service. The circle stands for the whole world of AA; adopted in 1955; AA gave up the legal mark in 1993',
    heroImage: 'aa-circle-and-triangle-meaning',
    heroTitle: 'The AA circle and triangle: what it means',
    sections: [
      {
        id: 'chart',
        h2: 'Common sobriety symbols at a glance',
        blocks: [
          webpFigure(
            'sobriety-symbols-meanings',
            'Eight sobriety symbols drawn as icons with their meanings: circle and triangle (recovery, unity, service), chip (time sober), butterfly (change), lotus (growing out of mud), phoenix (rising again), semicolon (the story goes on), sobriety date, and a tree (slow growth)',
            'Sobriety symbols and what they mean',
            'Only the circle and triangle has a meaning set out by AA itself. The rest are popular readings.',
          ),
          {
            t: 'table',
            caption: 'Meanings marked “popular reading” are widely repeated, but we found no official source for them.',
            head: ['Symbol', 'What people use it to mean', 'Where the meaning comes from'],
            rows: [
              ['Circle and triangle', 'The whole world of AA; Recovery, Unity and Service', 'Bill W., as quoted by AA [[box459Symbol]]'],
              ['Serenity Prayer', 'Accept what you cannot change, change what you can', 'Reinhold Niebuhr [[wqNiebuhr]]'],
              ['Chip or medallion', 'Time sober: 24 hours, 30 days, a year', 'Group custom; AA itself does not make them [[aaChipsFaq]]'],
              ['Butterfly', 'Change: an old shape left behind', 'Popular reading'],
              ['Lotus', 'Growing clean out of muddy water', 'Popular reading, borrowed from Buddhist art'],
              ['Phoenix', 'Rising again after burning down', 'Popular reading, from myth'],
              ['Semicolon', 'A sentence that could have ended but goes on', 'Used by Project Semicolon, a mental health nonprofit [[projectSemicolon]]'],
              ['Sobriety date', 'The day you started, often in Roman numerals', 'Personal'],
              ['Tree or seedling', 'Slow growth you can see', 'Popular reading; the symbol Sober Girl uses'],
            ],
          },
        ],
      },
      {
        id: 'aa',
        h2: 'The AA circle and triangle: what it means and why AA dropped it',
        blocks: [
          {
            t: 'p',
            x: 'A triangle inside a circle was accepted as AA’s symbol at the International Convention celebrating AA’s 20th anniversary, in St. Louis. Bill W. told members that the circle stood for the whole world of AA and the triangle for AA’s Three Legacies of Recovery, Unity and Service [[box459Symbol]].',
          },
          {
            t: 'table',
            caption: 'From AA’s own Box 4-5-9 newsletter (August–September 1993) and aa.org.',
            head: ['When', 'What happened'],
            rows: [
              ['1955', 'Registered as an official AA mark [[box459Symbol]]'],
              ['1986', 'AA World Services starts asking outside businesses (novelty makers, publishers, treatment centres) to stop using it, in line with AA’s Sixth Tradition of not lending its name to outside enterprises [[box459Symbol]]'],
              ['1986 to 1993', 'About 170 unauthorised users are contacted; only two lawsuits are filed, both settled early [[box459Symbol]]'],
              ['1993', 'AA “lets go” of the circle and triangle as a legal mark [[box459Symbol]]'],
              ['Since then', 'AA World Services phases out its own official use of the symbol, so it does not look tied to outside goods and services [[aaSymbolSmf113]]'],
            ],
          },
          webpFigure(
            'aa-circle-triangle-history',
            'Timeline of the AA circle and triangle: accepted as the symbol at the 20th-anniversary convention and registered in 1955, enforcement against outside users from 1986, legal protection given up in 1993, official use phased out since',
            'The AA circle and triangle, 1955 to today',
            'From AA’s Box 4-5-9 newsletter, August–September 1993, and aa.org.',
          ),
          {
            t: 'p',
            x: 'So the symbol on chips, rings and tattoos today is no longer AA’s official logo, and AA does not endorse the products that carry it. It still means what Bill W. said it meant, and many members wear it for exactly that reason.',
          },
        ],
      },
      {
        id: 'prayer',
        h2: 'The Serenity Prayer as a symbol',
        blocks: [
          {
            t: 'p',
            x: 'The Serenity Prayer turns up on coins, wall art and phone lock screens. Wikiquote gives the form Reinhold Niebuhr preferred, as declared by his widow, and the form most people quote, which begins “God grant me the serenity to accept the things I cannot change” [[wqNiebuhr]]. People who are not religious often keep just the middle of it: change what you can, accept what you cannot.',
          },
        ],
      },
      {
        id: 'chips',
        h2: 'Chips and medallions',
        blocks: [
          {
            t: 'p',
            x: 'A sobriety chip is the most personal symbol because it marks your own time. AA’s General Service Office does not make or sell chips; groups and members buy them from outside suppliers [[aaChipsFaq]], which is why colours vary from group to group. Our [sobriety chip colour guide](/sobergirl/sobriety-chips) has the common colours and a free digital chip maker, and [sobriety gifts](/sobergirl/sobriety-gifts) helps if you are buying for someone.',
          },
        ],
      },
      {
        id: 'popular',
        h2: 'Butterfly, lotus, phoenix and other popular symbols',
        blocks: [
          { t: 'p', x: 'These symbols have no official meaning in recovery. They caught on because the pictures fit the experience.' },
          {
            t: 'ul',
            items: [
              '**Butterfly.** A caterpillar becomes something that can fly. Many women choose it because early sobriety can feel like the cocoon stage: hidden, slow and uncomfortable.',
              '**Lotus.** The flower roots in mud and opens clean above the water, a fit for anyone who feels her past is messy.',
              '**Phoenix.** The bird that burns and rises from its own ashes. Popular after a hard rock bottom.',
              '**Semicolon.** Used by Project Semicolon, a mental health nonprofit [[projectSemicolon]]. It is not a sobriety symbol as such, but many people in recovery wear it because the two struggles often overlap.',
              '**Unalome.** A spiral that straightens into a line, often read as a messy path becoming clear. It comes from Buddhist art, so some people prefer not to use it casually.',
              '**Anchor or compass.** Staying steady, and finding your direction again.',
            ],
          },
        ],
      },
      {
        id: 'choose',
        h2: 'How to choose a symbol that means something to you',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Start from your reason, not from a picture.** If you stopped for your children, a symbol of them may hold more than any triangle.',
              '**Pick something you will still like in five years.** Dates and simple shapes age well.',
              '**Check where it comes from.** Religious and cultural symbols mean a lot to other people too.',
              '**Try it small first.** A pendant or a phone wallpaper is an easy test before a tattoo.',
              '**Let it be private if you like.** A symbol only you understand still works.',
            ],
          },
          { t: 'p', x: 'Some people save a tattoo for a milestone such as one year, so the date itself becomes part of the design.' },
        ],
      },
      {
        id: 'tree',
        h2: 'Why Sober Girl uses a tree',
        blocks: [
          {
            t: 'p',
            x: 'Sober Girl, which we make, uses a tree as its symbol. It starts as a sprout on day one and grows through named stages: Seedling on day 3, Sapling on day 7, Flowering tree at 90 days and Ancient tree at a year. A daily check-in waters it. If you slip, the count starts again from today, but the tree keeps half of its growth, because a slip does not erase what you built.',
          },
          { t: 'cta', title: 'Grow your own tree', x: 'A free day counter with a tree that grows as your days add up. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is the symbol for sobriety?', a: 'The best-known is a triangle inside a circle, AA’s former official symbol. Chips, the Serenity Prayer and the butterfly are also widely used.' },
      { q: 'What does the triangle in a circle mean?', a: 'Bill W. said the circle stands for the whole world of AA and the triangle for AA’s Three Legacies of Recovery, Unity and Service.' },
      { q: 'Does AA still use the circle and triangle?', a: 'Not officially. AA gave up its legal protection of the symbol in 1993 and phased out its own official use, but members still use it freely.' },
      { q: 'What does a butterfly mean in recovery?', a: 'It is a popular symbol of change: leaving an old shape behind and becoming something new. It has no official recovery meaning.' },
      { q: 'Is the semicolon a sobriety symbol?', a: 'It is better known as a mental health symbol, used by Project Semicolon. Some people in recovery wear it because the two often overlap.' },
    ],
    related: ['sobriety-chips', 'sobriety-gifts', 'aa-apps', 'aa-alternatives', 'sobriety-milestones', 'recovery-quotes'],
    shots: [SHOT_TREE, SHOT_SHARE],
  },

  /* ------------------------------------------------------------------ Alcohol alternatives */
  {
    slug: 'alcohol-alternatives',
    kicker: 'Drinks',
    sources: [],
    metaTitle: 'Alcohol Alternatives: What to Drink Instead, by Occasion',
    metaDescription:
      'The best alcohol alternatives for each moment you used to drink, how to read “non-alcoholic” vs “alcohol-free” labels, and swaps to skip early on.',
    h1: 'Alcohol alternatives: what to drink instead, moment by moment',
    dek: 'The drink was rarely about the alcohol alone. It was the fizz at 6 pm, the glass with dinner, something in your hand at a party. Here are swaps for each of those moments, what the labels really mean, and the swaps worth skipping in early sobriety.',
    quickAnswer:
      'The best alcohol alternatives match the moment you used to drink: sparkling water with lime for the after-work glass, a non-alcoholic wine or beer with dinner, a mocktail at a party, herbal tea at bedtime. On US beer labels, “non-alcoholic” can still mean up to 0.5% alcohol; only “alcohol free” means none [[ecfrMalt]]. Kombucha can reach 0.5% or more [[ttbKombucha]], and kava has been linked to rare but serious liver injury [[nccihKava]]. If you are newly sober, drinks that taste like your old drink can be a trigger, so start with ones that do not.',
    keywords: ['alcohol alternatives', 'alternatives to alcohol', 'alcohol substitute', 'alcohol replacement drinks', 'what to drink instead of alcohol', 'best alcohol alternatives', 'non alcoholic alternatives to alcohol'],
    heroAlt: 'Six alcohol alternatives: sparkling water with lime, a mocktail, alcohol-free 0.0% beer, iced tea or a shrub, herbal tea as a nightcap, and kombucha with a caution that it can reach 0.5% alcohol',
    heroImage: 'alcohol-alternatives-what-to-drink-instead',
    heroTitle: 'Alcohol alternatives: what to drink instead',
    sections: [
      {
        id: 'swaps',
        h2: 'Alcohol alternatives for every drinking moment',
        blocks: [
          { t: 'p', x: 'Start with when you drank, not what you drank. Each moment had a different job: winding down, celebrating, fitting in, filling time. A good swap does the same job.' },
          {
            t: 'table',
            caption: 'Our suggestions. Choose caffeine-free options after mid-afternoon if sleep is a problem.',
            head: ['When you used to drink', 'What the drink did', 'Try instead'],
            rows: [
              ['After work, around 6 pm', 'Marked the end of the day', 'Sparkling water in your usual glass with lime, cucumber or a splash of juice'],
              ['While cooking', 'Something to sip', 'Iced tea, or a shrub (a vinegar-based fruit syrup) topped with soda'],
              ['With dinner', 'Went with the food', 'Non-alcoholic wine or beer, if they are not a trigger for you'],
              ['Friday night', 'Felt like a reward', 'A proper mocktail in a nice glass; see our [easy mocktails](/sobergirl/easy-mocktails)'],
              ['At a party or a bar', 'Something in your hand', 'Soda water with lime, which looks like any other drink, or a mocktail from the bar'],
              ['Stressed or sad', 'Took the edge off', 'A hot drink and ten minutes outside, then name what you feel'],
              ['A nightcap', 'Helped you switch off', 'Chamomile or another caffeine-free tea, or warm milk'],
              ['A slow weekend afternoon', 'Filled the time', 'Flavoured sparkling water and something to do with your hands'],
            ],
          },
          webpFigure(
            'alcohol-alternatives-by-moment',
            'Six swaps drawn as cards: after work, sparkling water with lime; with dinner, non-alcoholic wine; Friday night, a mocktail; at a party, soda and lime; stressed, a hot drink and a walk; nightcap, chamomile tea',
            'Alcohol alternatives for each drinking moment',
            'Match the swap to the moment, not to the old drink.',
          ),
          { t: 'p', x: 'For things to do rather than drink, see [what to do instead of drinking](/sobergirl/what-to-do-instead-of-drinking).' },
        ],
      },
      {
        id: 'labels',
        h2: '“Non-alcoholic” vs “alcohol-free”: what the label means',
        blocks: [
          {
            t: 'p',
            x: 'On US beer labels the two terms are not the same. “Non-alcoholic” may only be used with the statement “contains less than 0.5 percent alcohol by volume” next to it. “Alcohol free” may only be used on malt beverages that contain no alcohol, and a label may only say 0.0% if it also says alcohol free [[ecfrMalt]].',
          },
          {
            t: 'table',
            caption: 'The rules quoted are for malt beverages (beer). Wine and spirits labels follow different rules.',
            head: ['On the label', 'Alcohol', 'What to know'],
            rows: [
              ['Alcohol free, 0.0%', 'None', 'The only beer label that means zero [[ecfrMalt]]'],
              ['Non-alcoholic', 'Less than 0.5% ABV', 'Small, but not zero'],
              ['Kombucha', 'Varies, and can rise in the bottle', 'At 0.5% or more it counts as an alcohol beverage under federal rules [[ttbKombucha]]; one lab study found 1.12% to 2.00% in commercial samples [[talebi]]'],
              ['Low-alcohol or “light”', 'Varies', 'Still alcohol, so not an alternative if your goal is none'],
            ],
          },
          webpFigure(
            'non-alcoholic-vs-alcohol-free-labels',
            'Three label cards: alcohol free 0.0 percent means no alcohol; non-alcoholic means less than 0.5 percent; kombucha can reach 0.5 percent or more and then counts as alcohol',
            'Non-alcoholic vs alcohol-free',
            'US malt beverage labelling rules, 27 CFR 7.65, and TTB guidance on kombucha.',
          ),
        ],
      },
      {
        id: 'kinds',
        h2: 'The main kinds of alcohol alternatives',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Sparkling water and sodas.** Cheap, everywhere, and they give you the fizz. Add fruit, herbs or a splash of juice.',
              '**Non-alcoholic beer and wine.** The closest to the taste of the real thing; see [non-alcoholic beer](/sobergirl/non-alcoholic-beer) and [non-alcoholic wine](/sobergirl/non-alcoholic-wine).',
              '**Non-alcoholic spirits.** Made to be mixed. Pricey per bottle, and they taste of botanicals more than of alcohol.',
              '**Mocktails.** A ritual as much as a drink: a good glass, ice and a garnish.',
              '**Kombucha.** Tangy and fizzy, but it can carry alcohol (see the label table); read [does kombucha have alcohol](/sobergirl/does-kombucha-have-alcohol).',
              '**Tea and coffee.** Hot drinks make a good bedtime or stress swap; skip caffeine late in the day.',
              '**Functional drinks.** Cans with adaptogens, kava or hemp, sold as a calm “buzz”. Read the next section first.',
            ],
          },
        ],
      },
      {
        id: 'careful',
        h2: 'Alcohol alternatives to be careful with',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Kava drinks.** NCCIH says kava products have been linked to rare cases of liver injury, some serious or fatal, including drinks made with water, and lists taking kava with alcohol as one suggested cause [[nccihKava]]. Talk to a doctor first, especially if drinking has already been hard on your liver.',
              '**THC and hemp drinks.** These swap one intoxicant for another. The CDC estimates about 3 in 10 people who use cannabis have cannabis use disorder [[cdcCud]]. Our guide to [California sober](/sobergirl/california-sober) covers the wider debate.',
              '**Drinks that copy your old drink exactly.** If you always drank IPA, a non-alcoholic IPA in the same glass at the same hour can bring the craving straight back. Many people find it easier to change the flavour as well as the alcohol in the first weeks.',
              '**Bitters and some syrups.** Most cocktail bitters are made with alcohol. A few dashes is a tiny amount, but if your goal is zero, read the label.',
            ],
          },
          { t: 'callout', kind: 'safety', title: 'If you drink every day', x: SAFETY_WITHDRAWAL },
        ],
      },
      {
        id: 'early',
        h2: 'Should you drink non-alcoholic beer or wine in early sobriety?',
        blocks: [
          { t: 'p', x: 'There is no single answer. For some people a non-alcoholic beer at a barbecue keeps them in the group without drinking. For others, the taste, the bottle and the ritual pull straight back towards the real thing. Ask yourself three questions:' },
          {
            t: 'ol',
            items: [
              'Does it make me want the real version, during or after?',
              'Am I drinking it where and when I used to drink, alone, to switch off?',
              'Am I having more of it than I would of sparkling water?',
            ],
          },
          { t: 'p', x: 'If any answer is yes, take it off the list for now and try again after a milestone such as 90 days. The goal is a drink that does the job the alcohol did, without starting the old conversation in your head.' },
        ],
      },
      {
        id: 'track',
        h2: 'Find out which moments are hardest',
        blocks: [
          {
            t: 'p',
            x: 'The swap table works best when you know your hard moments. Sober Girl, which we make, lets you note what set off a craving when you use the SOS screen (stress, being out, boredom, feeling low, celebrating or routine), and shows which one comes up most and at what time of day. It also counts the money you have kept since your last drink, which pays for a lot of good sparkling water.',
          },
          { t: 'cta', title: 'See your hardest moments', x: 'A free day counter, money saved and a craving SOS that remembers what set it off.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is the best alternative to alcohol?', a: 'The one that does the same job your drink did. Sparkling water with lime covers most after-work moments; a mocktail covers celebrations; herbal tea covers the nightcap.' },
      { q: 'What can I drink at night instead of alcohol?', a: 'Chamomile or another caffeine-free tea, warm milk, or sparkling water in a nice glass. Avoid caffeine late if sleep is a problem.' },
      { q: 'Is non-alcoholic beer really alcohol-free?', a: 'Not always. In the US, “non-alcoholic” beer can contain up to 0.5% alcohol. Only beer labelled “alcohol free” (or 0.0%) contains none.' },
      { q: 'What drink gives you a buzz without alcohol?', a: 'Drinks sold for a “buzz” usually contain kava, hemp or THC, or a lot of caffeine. Kava has been linked to rare liver injury and THC is an intoxicant in its own right, so if your goal is sobriety, a calm routine works better than a substitute high.' },
      { q: 'Can alcohol alternatives help you quit drinking?', a: 'They make the hardest moments easier, but they are a tool, not a plan. Pair them with a clear reason, a day count and someone to talk to.' },
    ],
    related: ['what-to-do-instead-of-drinking', 'easy-mocktails', 'non-alcoholic-beer', 'non-alcoholic-wine', 'does-kombucha-have-alcohol', 'how-to-stop-alcohol-cravings'],
    shots: [SHOT_HOME, SHOT_SOS],
  },

  /* ------------------------------------------------------------------ Reasons to stay sober */
  {
    slug: 'reasons-to-stay-sober',
    kicker: 'Motivation',
    sources: [],
    metaTitle: 'Reasons to Stay Sober: 25 Reasons for the Hard Days',
    metaDescription:
      '25 reasons to stay sober, grouped for the moments you need them, plus the decision matrix therapists use and how to write the three reasons that work best.',
    h1: 'Reasons to stay sober: 25 reasons for the hard days',
    dek: 'On a good day you do not need a list. This one is for the other days: grouped by what you are feeling, with a tool therapists use to weigh up the next drink, and space to write your own.',
    quickAnswer:
      'The strongest reasons to stay sober are the ones you write yourself, read at the moment you want to drink. Common ones include better sleep, a lower cancer risk (the WHO says no level of drinking is safe for health) [[whoNoSafe]], steadier moods, money, and being fully present for the people you love. Relapse-prevention therapy uses a “decision matrix” that sets a drink’s quick payoff against its delayed costs [[larimer]]. Below are 25 reasons, a matrix to fill in, and how to write your own three.',
    keywords: ['reasons to stay sober', 'reasons to be sober', 'why stay sober', 'staying sober motivation', 'stay sober', 'reasons not to drink', 'motivation to stay sober'],
    heroAlt: '15 reasons to stay sober in five groups: your body (real sleep, lower cancer risk, no hangovers), your mind, your people, time and money (about $2,600 a year at $50 a week) and future you',
    heroImage: 'reasons-to-stay-sober-list',
    heroTitle: 'Reasons to stay sober',
    sections: [
      {
        id: 'list',
        h2: '25 reasons to stay sober',
        blocks: [
          { t: 'h3', x: 'For your body' },
          {
            t: 'ul',
            items: [
              '**You sleep properly.** Alcohol can help you fall asleep, but it disrupts sleep later in the night [[sleep]].',
              '**You cut your cancer risk.** Alcohol causes at least seven types of cancer, including breast cancer in women [[whoNoSafe]].',
              '**No hangovers.** Every weekend morning is yours again.',
              '**Your skin, weight and digestion get a break.** Our [30 days before and after](/sobergirl/30-days-no-alcohol-before-and-after) guide shows what has been measured.',
              '**Your liver gets a chance to repair.** See [liver recovery after quitting](/sobergirl/liver-recovery-after-quitting-alcohol) for what the research shows.',
            ],
          },
          { t: 'h3', x: 'For your mind' },
          {
            t: 'ul',
            items: [
              '**The 3 am dread stops.** No lying awake replaying the night; see [hangxiety](/sobergirl/hangxiety).',
              '**You remember everything.** No blackouts, no checking your phone in a panic.',
              '**You trust yourself again.** Every day you keep the promise adds to that trust.',
              '**You find out who you are without it.** Hobbies, opinions and a sense of humour that do not need a drink first.',
              '**You learn to get through feelings.** That skill is what people call [emotional sobriety](/sobergirl/emotional-sobriety).',
            ],
          },
          { t: 'h3', x: 'For the people you love' },
          {
            t: 'ul',
            items: [
              '**You are there, fully.** At the school play, at dinner, on the phone at 10 pm.',
              '**People can count on you.** Plans you make on Monday still happen on Saturday.',
              '**You stop hiding.** No counting bottles, no rehearsed excuses.',
              '**If you have children, they watch you choose yourself.**',
              '**Your friendships get more honest.** You find out which ones were about the drink.',
            ],
          },
          { t: 'h3', x: 'For your time and money' },
          {
            t: 'ul',
            items: [
              '**You keep the money.** At $50 a week, that is about $2,600 a year; try our [money saved calculator](/sobergirl/money-saved-not-drinking-calculator).',
              '**Your evenings get longer.** The hours after 8 pm are usable again.',
              '**Mornings come back.** Saturday at 8 am becomes an option, not a punishment.',
              '**You stop planning around alcohol.** Where to buy it, how much is left, who will notice.',
              '**Driving is never a question.** You can always take the car, and always be the one who picks someone up.',
            ],
          },
          { t: 'h3', x: 'For the future you' },
          {
            t: 'ul',
            items: [
              '**The count becomes part of who you are.** Day 400 feels different from day 4.',
              '**Staying is easier than restarting.** Coming back is always possible, but the first weeks are the hardest part to repeat.',
              '**You keep what sobriety has given you.** The job, the friendship, the savings.',
              '**You become someone others can lean on.** People early in recovery look for someone a little further along.',
              '**You get to see what next year looks like.** The only way to find out is to stay.',
            ],
          },
        ],
      },
      {
        id: 'matrix',
        h2: 'The decision matrix: weigh the drink before you have it',
        blocks: [
          {
            t: 'p',
            x: 'Relapse-prevention therapy, developed by psychologist Alan Marlatt, uses a simple grid called a decision matrix. You list the immediate and the delayed results of drinking and of staying sober, good and bad. Putting the delayed costs of drinking next to its quick payoff helps you question what you expect a drink to do for you [[larimer]].',
          },
          {
            t: 'table',
            caption: 'An example we filled in. In Marlatt’s published example, staying abstinent brings improved self-esteem, family approval, better health, more energy and saved money and time [[larimer]].',
            head: ['', 'Right away', 'Later'],
            rows: [
              ['Drinking: the upside', 'Relief, warmth, an easier evening', 'Hard to name one'],
              ['Drinking: the cost', 'Less control, a broken promise', 'Hangover, guilt, poor sleep, money, starting the count again'],
              ['Staying sober: the cost', 'Sitting with the craving, an awkward moment', 'Very little'],
              ['Staying sober: the upside', 'Pride, a clear head', 'Better sleep, trust, savings, the next milestone'],
            ],
          },
          webpFigure(
            'reasons-to-stay-sober-decision-matrix',
            'Decision matrix with four boxes: drinking, right away relief; drinking, later hangover, guilt and a reset count; staying sober, right away a hard hour; staying sober, later better sleep, trust and savings',
            'A decision matrix for the next drink',
            'Fill in your own copy on a calm day. Read it on a hard one.',
          ),
          { t: 'p', x: 'Fill in your own copy when you are calm, then keep it where you will see it at your hardest hour of the day.' },
        ],
      },
      {
        id: 'moments',
        h2: 'Reasons for the moments that test you',
        blocks: [
          {
            t: 'p',
            x: 'Marlatt found that negative feelings such as anger, anxiety, boredom and frustration, together with conflict with other people, were behind more than half of the relapse episodes he analysed, and that social pressure was another common trigger [[larimer]]. So pick the reason that answers the feeling in front of you:',
          },
          {
            t: 'table',
            head: ['When you feel…', 'Reach for this reason'],
            rows: [
              ['Stressed after work', 'A drink adds a hangover to tomorrow’s stress'],
              ['Lonely', 'The people who matter want the sober you'],
              ['Bored', 'Boredom passes in an hour; a slip takes longer to undo'],
              ['Angry after an argument', 'The argument does not get to have the rest of your night'],
              ['Out with people who are drinking', 'Nobody remembers who had what, but you will remember the night'],
              ['Celebrating', 'You are celebrating the life sobriety gave you'],
            ],
          },
        ],
      },
      {
        id: 'write',
        h2: 'How to write your own three reasons',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Make them specific.** “Be healthier” is weak. “Wake up without the 3 am panic” is strong.',
              '**Make them yours.** Not what your partner or your doctor wants: what you want.',
              '**Write them in the present tense.** “I am the mum who drives home” works better than a wish.',
              '**Keep each one to a sentence.** Short enough to read in the middle of a craving.',
              '**Put them where the craving happens.** On your phone, on the fridge, in your wallet.',
            ],
          },
          webpFigure(
            'my-three-reasons-to-stay-sober',
            'A card titled My three reasons to stay sober with three numbered blank lines and an example: wake up without the 3 am panic',
            'My three reasons to stay sober',
            'Write yours in one sentence each. Update them every month.',
          ),
          { t: 'p', x: 'Reasons change. The one that got you to day 30 may not be the one that gets you to day 300, so reread them every month and rewrite any that have gone flat.' },
        ],
      },
      {
        id: 'slip',
        h2: 'If you have a slip',
        blocks: [
          {
            t: 'p',
            x: 'A slip is not the end of the list; it is a reason to read it again. Relapse rates for substance use disorders are similar to those for other chronic illnesses such as high blood pressure and asthma [[nidaRelapse]]. The real danger is the shame spiral after a first drink, which Marlatt called the abstinence violation effect [[larimer]]. See [lapse vs relapse](/sobergirl/lapse-vs-relapse) for what to do in the next 24 hours.',
          },
          { t: 'callout', kind: 'safety', title: 'If you drink heavily', x: SAFETY_WITHDRAWAL },
        ],
      },
      {
        id: 'app',
        h2: 'Keep your reason where the craving happens',
        blocks: [
          {
            t: 'p',
            x: 'Sober Girl, which we make, asks for your reason when you start (“Why are you doing this?”) in a sentence or two. When a craving hits, the free SOS screen shows that reason back to you, next to a breathing circle and a 10-minute timer. If you slip, your count starts again from today, but your tree keeps half of its growth and your check-ins and milestones stay.',
          },
          { t: 'cta', title: 'Write your reason once', x: 'See it again at the exact moment you need it. Free, private, no account.' },
        ],
      },
    ],
    faqs: [
      { q: 'What are good reasons to stay sober?', a: 'Better sleep, lower cancer risk, steadier moods, money, trust and being present for people you love. The ones that work best are specific ones you write yourself.' },
      { q: 'How do I stay motivated to stay sober?', a: 'Keep your reasons where the craving happens, update them monthly, mark milestones, and have someone to text on hard days.' },
      { q: 'What do I do when I forget why I quit?', a: 'Read your written reasons, or fill in a decision matrix: the quick payoff of a drink next to its delayed costs. If you never wrote them down, do it today while you are calm.' },
      { q: 'Is it normal to lose motivation after a few months?', a: 'Yes. The early lift often fades after the first weeks or months, which some people call the end of the pink cloud. It is a good moment to rewrite your reasons.' },
      { q: 'Does writing down reasons really help?', a: 'Weighing the costs and benefits of drinking is part of relapse-prevention therapy, where it is called a decision matrix. It helps most when you read it at the moment you need it.' },
    ],
    related: ['benefits-of-quitting-alcohol', 'lapse-vs-relapse', 'emotional-sobriety', 'how-to-stop-alcohol-cravings', 'pink-cloud-sobriety', 'money-saved-not-drinking-calculator'],
    shots: [SHOT_SOS, SHOT_HOME],
  },

  /* ------------------------------------------------------------------ Sober buddy */
  {
    slug: 'sober-buddy',
    kicker: 'Support',
    sources: [],
    metaTitle: 'Sober Buddy: What It Is, How to Find One, and Apps',
    metaDescription:
      'A sober buddy is a peer who helps you stay sober. How it differs from a sponsor, where to find one for free, what to agree on, and the apps compared.',
    h1: 'Sober buddy: what it is, how to find one, and the apps',
    dek: 'A sober buddy is someone in the same boat: a person to text before the first drink, not after it. Here is how a buddy differs from a sponsor, where to find one for free, what to agree on, and the apps built for it.',
    quickAnswer:
      'A sober buddy is a peer, usually also in recovery, whom you agree to contact when staying sober gets hard, and who can contact you. Unlike an AA sponsor, a buddy is an equal with no steps to work through; unlike a sober companion, a buddy is unpaid. Free places to find one include AA meetings, SMART Recovery groups [[smartRecovery]] and online communities. Apps such as Sober Sidekick, which calls itself a sober buddy app and has 4.83 stars from 8,111 US ratings, connect you with peers [[asBuddyAppsNov13]].',
    keywords: ['sober buddy', 'sober buddy app', 'accountability partner sobriety', 'how to find a sober buddy', 'sober buddy vs sponsor', 'sobriety accountability partner', 'sober friends'],
    heroAlt: 'Chart comparing a sober buddy (a free peer at a similar stage), an AA sponsor (a free AA member with longer sobriety) and a sober companion (a paid helper) by who they are, cost, rules and what each is best for',
    heroImage: 'sober-buddy-vs-sponsor-vs-sober-companion',
    heroTitle: 'Sober buddy vs sponsor vs sober companion',
    sections: [
      {
        id: 'what',
        h2: 'What a sober buddy does',
        blocks: [
          { t: 'p', x: 'A sober buddy is an informal arrangement between two people who both want to stay sober. There is no official definition. Most buddies agree to a few simple things:' },
          {
            t: 'ul',
            items: [
              'Answer a text when the other person is in a craving, or reply as soon as they can.',
              'Check in on a set day, even when things are fine.',
              'Go together to things that are hard alone: a first meeting, a wedding, a work party.',
              'Tell the truth about slips, with no lectures either way.',
              'Celebrate each other’s milestones.',
            ],
          },
          {
            t: 'p',
            x: 'Peer support has evidence behind it. A Cochrane review of 27 studies with 10,565 people found that AA and Twelve-Step Facilitation programmes help people recover from alcohol problems [[cochraneAA]]. A buddy is a smaller, one-to-one version of the same idea: you are not doing this alone.',
          },
        ],
      },
      {
        id: 'compare',
        h2: 'Sober buddy vs sponsor vs sober companion',
        blocks: [
          {
            t: 'table',
            head: ['', 'Sober buddy', 'AA sponsor', 'Sober companion'],
            rows: [
              ['Who', 'A peer, often at a similar stage', 'An AA member with longer sobriety', 'A paid helper'],
              ['Cost', 'Free', 'Free', 'Paid, often by the day'],
              ['Structure', 'Whatever the two of you agree', 'Set out in AA’s pamphlet on sponsorship [[aaSponsorship]]', 'Set by the contract'],
              ['Best for', 'Everyday company and accountability', 'Working an AA program', 'Short, intensive support, for example after treatment'],
              ['Regulated', 'No', 'No', 'No rules specific to the role [[wikiSoberCompanion]]'],
            ],
          },
          { t: 'p', x: 'You can have more than one. Plenty of people in AA have a sponsor and a few sober friends, and people outside AA often rely on buddies alone. For the paid option, see our guide to [sober companions](/sobergirl/sober-companion).' },
        ],
      },
      {
        id: 'find',
        h2: 'Where to find a sober buddy for free',
        blocks: [
          {
            t: 'ul',
            items: [
              '**A meeting.** AA and SMART Recovery both run free groups. SMART’s are led by trained facilitators, in person and online, with no religious content [[smartRecovery]]. Arrive early or stay after, and talk to someone who shared something you relate to.',
              '**Online communities.** Large forums such as Reddit’s r/stopdrinking have daily check-in threads where people pair up.',
              '**Apps.** See the comparison below.',
              '**Someone you already know.** A friend who is cutting back, or doing a dry month, can be your buddy for that stretch.',
              '**Sober social groups.** Running clubs, sober meetups and alcohol-free events. If you are also looking for a partner, see [sober dating apps](/sobergirl/sober-dating-apps).',
            ],
          },
        ],
      },
      {
        id: 'ask',
        h2: 'How to ask someone to be your sober buddy',
        blocks: [
          { t: 'p', x: 'It feels awkward, and most people are glad to be asked. Keep it light and specific, for example: “I’m trying to stay sober and I’d like someone to text when it gets hard. Would you be up for being sober buddies? I’d do the same for you.”' },
          { t: 'p', x: 'Then agree on the basics in that first conversation, so neither of you has to guess later.' },
          {
            t: 'ol',
            items: [
              '**How to reach each other.** Text, call or an app, and what to do if one of you does not answer.',
              '**When.** Any time, or set hours. A buddy who is asleep at 2 am is still a good buddy.',
              '**Check-ins.** A daily or weekly message, even on good days.',
              '**Slips.** Agree now that you will tell each other, and that nobody gets lectured.',
              '**Privacy.** What you share stays between the two of you.',
              '**Stepping back.** It is fine to pause if one of you needs to. Say so rather than going quiet.',
            ],
          },
          webpFigure(
            'sober-buddy-agreement',
            'Four cards for a sober buddy agreement: how we reach each other, when we check in, what happens after a slip, and what stays private',
            'What to agree with a sober buddy',
            'Five minutes in the first conversation saves guessing later.',
          ),
        ],
      },
      {
        id: 'safety',
        h2: 'Staying safe with a sober buddy you met online',
        blocks: [
          {
            t: 'ul',
            items: [
              'Keep early chats inside the app or forum until you trust the person.',
              'Do not share your home address, your workplace or anything about your money.',
              'Meet for the first time in a public place, and tell someone where you are going.',
              'Be wary of anyone who pushes for money, romance or secrecy early on.',
              'If someone leaves you feeling worse about yourself, you can block them. Your sobriety comes first.',
            ],
          },
        ],
      },
      {
        id: 'apps',
        h2: 'Sober buddy apps compared',
        blocks: [
          { t: 'p', x: 'We read these listings on the US App Store on 13 November 2026. All are free to download. With fewer than 50 ratings, the stars say very little yet [[asBuddyAppsNov13]].' },
          {
            t: 'table',
            caption: 'From the US App Store listings, 13 November 2026. We make Sober Girl.',
            head: ['App', 'How it connects you', 'US App Store rating'],
            rows: [
              ['Sober Sidekick', 'A sober community with a sobriety counter; calls itself a sober buddy app', '4.83 from 8,111 ratings'],
              ['Rise Again: Quit Drinking', 'Sober buddies, sponsors, recovery chatrooms and video calls', '5.0 from 9 ratings'],
              ['Sobers: Recovery Companion', 'Pairs you with a sponsor or accountability partner by invite code', '4.56 from 9 ratings'],
              ['Sobr', 'Links you, the “Buddy”, with a Sponsor who sees your daily check-ins', '1 rating'],
              ['Sober Girl (ours)', 'No chat or matching; a private counter and SOS, with cards you can send a buddy', 'Not a social app'],
            ],
          },
          webpFigure(
            'sober-buddy-apps-compared',
            'Comparison card of five apps: Sober Sidekick (community, 8,111 ratings), Rise Again (buddies and video calls, 9 ratings), Sobers (partner by invite code, 9 ratings), Sobr (buddy and sponsor link, 1 rating) and Sober Girl (private, no chat)',
            'Sober buddy apps, side by side',
            'US App Store listings, 13 November 2026. We make Sober Girl.',
          ),
          { t: 'p', x: 'Our [Sober Sidekick review](/sobergirl/sober-sidekick-app-review) covers what its users praise and complain about.' },
        ],
      },
      {
        id: 'sober-girl',
        h2: 'Where Sober Girl fits',
        blocks: [
          {
            t: 'p',
            x: 'Sober Girl, which we make, is not a buddy app. It has no chat, no profiles and no account, and it keeps your data on your phone. That suits women who want their count and their craving help to stay private, and who already have a buddy or want to find one elsewhere.',
          },
          {
            t: 'p',
            x: 'It pairs well with a buddy. The free SOS screen gives you a 10-minute breathing reset while you wait for a reply, and shows the reason you wrote when you started. With Sober Girl Plus you can send your buddy a card for each milestone, or your weekly recap of check-ins and moods, in a tap.',
          },
          { t: 'cta', title: 'Your private half of the buddy system', x: 'A day counter, a craving SOS and milestone cards to share. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is a sober buddy?', a: 'A peer, usually also in recovery, whom you agree to contact when staying sober gets hard, and who can contact you in return.' },
      { q: 'Is a sober buddy the same as a sponsor?', a: 'No. A sponsor is an AA member with longer sobriety who guides you through the AA program. A buddy is an equal, and the arrangement is whatever you both agree.' },
      { q: 'How do I find a sober buddy?', a: 'Ask someone at an AA or SMART Recovery meeting, join a daily check-in thread in an online community, try a peer app, or team up with a friend who is cutting back.' },
      { q: 'Is there an app to find a sober buddy?', a: 'Yes. Sober Sidekick is the largest and calls itself a sober buddy app. Newer ones such as Rise Again, Sobers and Sobr focus on pairing you with a partner or sponsor.' },
      { q: 'What should a sober buddy do?', a: 'Reply when you are struggling, check in on good days too, go with you to hard events, and hear about a slip without lecturing.' },
    ],
    related: ['sober-companion', 'sober-sidekick-app-review', 'aa-alternatives', 'aa-apps', 'sober-dating-apps', 'reasons-to-stay-sober'],
    shots: [SHOT_SOS, SHOT_SHARE],
  },
];
