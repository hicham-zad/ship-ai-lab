import type { Article, Shot } from '../articles';

// Wave 13 (2026-11-10). Three pages picked from Semrush Keyword Magic "sober", KD very easy (US, UK, AU; Spain was all
// noise: the town of Sober in Galicia and soba noodles). Already covered and left alone: what does sober mean
// (sober-meaning, GSC #3), sober october, 100 days sober, sober chips.
//   california-sober            "what is california sober" 5,400 US KD7, "california sober mean" 170 AU
//   sober-companion             "sober companion" 1,300 US KD6, 210 UK
//   drunk-words-sober-thoughts  "are drunk words sober thoughts" 1,000 US, 210 UK, 110+110 AU
// SERP read 10 Nov 2026:
//   california sober: Cleveland Clinic, ChoosingTherapy, PureWow, rehab blogs, Dictionary.com, FOX. Gaps: Cleveland
//     Clinic has no history or numbers; nobody lays California sober next to sober curious, moderation and full
//     sobriety in one table, or says what to count if you stop drinking but not everything.
//   sober companion: Wikipedia, then treatment centres selling the service. Gaps: only Fortune gives a price; nobody
//     neutral compares companion vs sponsor vs peer app, or gives questions to ask an unregulated hire.
//   drunk words: scraped Q&A pages, Big Think (403 for us), a folklore entry, Barry Popik's dated citations. Gaps: no
//     page joins the history (Plutarch) with the 2017 study, and none says what to do the morning after.

const SHOT_PRIVATE: Shot = { file: 'private', alt: 'Sober Girl privacy screen: stored only on your phone, no account, works offline, no ads', title: 'No account, stored on your phone', caption: 'Sober Girl’s privacy screen. Example data.' };
const SHOT_HOME: Shot = { file: 'home', alt: 'Sober Girl home screen with a day counter and money saved', title: 'A free daily count', caption: 'Days, hours and money saved. Example data.' };
const SHOT_SOS: Shot = { file: 'sos', alt: 'Sober Girl Craving SOS screen with a breathing exercise and a 10-minute timer', title: 'Craving SOS', caption: 'A breathing exercise and a 10-minute timer for the hard hour. Example data.' };
const SHOT_JOURNAL: Shot = { file: 'journal', alt: 'Sober Girl journal screen with a short daily note and a mood', title: 'A note a day', caption: 'A one-line note and a mood each day show patterns memory misses. Example data.' };

export const WAVE13_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ California sober */
  {
    slug: 'california-sober',
    kicker: 'Meaning',
    sources: [],
    metaTitle: 'What Is California Sober? Meaning, Origin and Risks',
    metaDescription:
      'California sober means quitting alcohol but still using cannabis. Where the term came from, how it compares with sober curious, and what the risks are.',
    h1: 'What is California sober? Meaning, origin and the risks',
    dek: 'California sober usually means giving up alcohol and harder drugs but keeping cannabis. Here is where the phrase came from, how it compares with other kinds of sober, and what doctors say about it.',
    quickAnswer:
      '“California sober” is slang for stopping alcohol, and often other drugs, while still using cannabis, usually in moderation [[ccCaliSober]] [[dictCaliSober]]. It has no fixed definition. Online use goes back to at least 2016, and it went mainstream in 2021 when Demi Lovato used it [[dictCaliSober]]; later that year Lovato wrote “Sober sober is the only way to be” [[foxCaliSober]]. Doctors call it a harm-reduction idea, not sobriety: cannabis has addictive potential [[ccCaliSober]], and the CDC estimates about 3 in 10 people who use it have cannabis use disorder [[cdcCud]]. If you go alcohol-free this way, you can still count your alcohol-free days.',
    keywords: ['what is california sober', 'california sober', 'california sober meaning', 'cali sober', 'what does california sober mean', 'california sober vs sober', 'is california sober really sober'],
    heroAlt: 'Two cards side by side comparing California sober (no alcohol, cannabis kept, harm reduction) with sober (no alcohol, no drugs)',
    sections: [
      {
        id: 'meaning',
        h2: 'What California sober means',
        blocks: [
          {
            t: 'p',
            x: 'Most people who say they are California sober (or “Cali sober”) mean they have stopped drinking, and sometimes stopped other drugs, but still use cannabis. Cleveland Clinic describes it as cutting out some addictive substances and replacing them with ones that are, in theory, less harmful, most often moderate amounts of cannabis [[ccCaliSober]]. Dictionary.com lists two senses: someone who uses both alcohol and cannabis moderately, and someone who has replaced all alcohol with moderate cannabis use [[dictCaliSober]].',
          },
          {
            t: 'p',
            x: 'So the phrase does not mean the same thing to everyone. If someone tells you they are California sober, it is fair to ask what they have actually stopped. If you are thinking about it yourself, it helps to write down exactly what your rule is.',
          },
        ],
      },
      {
        id: 'origin',
        h2: 'Where the term came from',
        blocks: [
          {
            t: 'table',
            caption: 'Dates from Dictionary.com [[dictCaliSober]] and FOX 29 [[foxCaliSober]].',
            head: ['When', 'What happened'],
            rows: [
              ['By 2016', 'The phrase is used online; it seems to come from the state of California [[dictCaliSober]]'],
              ['2021', 'Demi Lovato uses it to describe their approach after a 2018 overdose, in the docuseries Dancing with the Devil and a song called “California Sober” [[foxCaliSober]]'],
              ['Later in 2021', 'Lovato posts on Instagram that they no longer support it: “Sober sober is the only way to be.” [[foxCaliSober]]'],
              ['Since then', 'Many substance use prevention professionals call the term inaccurate and potentially harmful [[dictCaliSober]]'],
            ],
          },
        ],
      },
      {
        id: 'compare',
        h2: 'California sober vs sober, sober curious and moderation',
        blocks: [
          {
            t: 'table',
            caption: 'Our plain-English summary. None of these labels has an official definition except where a program sets its own rules.',
            head: ['Label', 'Alcohol', 'Other drugs', 'Usual goal'],
            rows: [
              ['Sober (fully)', 'None', 'None', 'Abstinence, often for recovery'],
              ['California sober', 'None, usually', 'Cannabis kept; sometimes psychedelics', 'Harm reduction'],
              ['Sober curious', 'Less or none, by choice', 'Not the focus', 'Questioning the role drinking plays'],
              ['Moderation', 'Some, within limits', 'Not the focus', 'Drinking less'],
            ],
          },
          {
            t: 'p',
            x: 'Read more in our guides to [what sober means](/sobergirl/sober-meaning), [sober curious](/sobergirl/sober-curious) and [mindful drinking](/sobergirl/mindful-drinking). The labels matter less than being honest with yourself about what you are doing and whether it is working.',
          },
        ],
      },
      {
        id: 'risks',
        h2: 'Is California sober safe? What doctors say',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Cannabis can be addictive.** Addiction psychiatrist Jared Harp tells Cleveland Clinic it has addictive potential and can become a new habit [[ccCaliSober]]. The CDC estimates about 3 in 10 people who use cannabis have cannabis use disorder, with higher risk for people who start young or use often [[cdcCud]].',
              '**“Moderate” drifts.** Moderate use is hard to define, and limits can creep up over time [[ccCaliSober]].',
              '**It is not proven as a fix.** Cleveland Clinic notes there is little evidence it is a long-term solution to substance use problems [[ccCaliSober]].',
              '**Watch the signs.** The CDC lists using more than you meant to, failing to cut down, craving, and needing more for the same effect among the signs of cannabis use disorder [[cdcCud]].',
            ],
          },
          {
            t: 'callout',
            kind: 'safety',
            title: 'If you are in recovery from another drug',
            x: 'Talk to your doctor or counsellor before changing your plan. In the US, the SAMHSA National Helpline is free and open 24/7 on 1-800-662-4357 [[samhsa]]. If you drink heavily every day, do not stop suddenly without medical advice.',
          },
        ],
      },
      {
        id: 'track',
        h2: 'If you choose it: count what you have stopped',
        blocks: [
          {
            t: 'p',
            x: 'Whatever you call it, the part you have stopped can be counted. If your goal is no alcohol, a count of alcohol-free days is a clear, honest measure, and it does not depend on a label. A one-line daily note is the easiest way to see if anything else is quietly growing to fill the gap.',
          },
          {
            t: 'p',
            x: 'Sober Girl, which we make, counts days from a date you choose, shows money saved, and keeps a short daily note on your phone with no account. See [how to count sober days](/sobergirl/how-to-count-sober-days) for how to set your start date.',
          },
          { t: 'cta', title: 'Count your alcohol-free days', x: 'A private day counter, money saved and a daily note. No account needed.' },
        ],
      },
    ],
    faqs: [
      { q: 'What does California sober mean?', a: 'It usually means not drinking alcohol, and often avoiding other drugs, while still using cannabis. There is no fixed definition, so people use it in slightly different ways.' },
      { q: 'Is California sober actually sober?', a: 'Not in the usual sense. Many prevention professionals call the term inaccurate, and doctors describe it as harm reduction rather than sobriety.' },
      { q: 'Who made California sober popular?', a: 'The phrase was used online by 2016 and went mainstream in 2021 through Demi Lovato. Later in 2021 Lovato said they no longer supported it.' },
      { q: 'Is cannabis addictive?', a: 'It can be. The CDC estimates about 3 in 10 people who use cannabis have cannabis use disorder, with higher risk for people who start young or use often.' },
      { q: 'Can I count sober days if I am California sober?', a: 'You can count alcohol-free days. Be clear with yourself about what your count means, and note anything you use instead.' },
    ],
    related: ['sober-meaning', 'sober-curious', 'mindful-drinking', 'how-to-count-sober-days', 'gray-area-drinking'],
    shots: [SHOT_HOME, SHOT_JOURNAL],
  },

  /* ------------------------------------------------------------------ Sober companion */
  {
    slug: 'sober-companion',
    kicker: 'Support',
    sources: [],
    metaTitle: 'Sober Companion: What They Do, Cost and Alternatives',
    metaDescription:
      'A sober companion is a paid, one-on-one recovery helper. What they do, what they cost, why the job is unregulated, and free options like sponsors and apps.',
    h1: 'Sober companion: what they do, what they cost, and the alternatives',
    dek: 'A sober companion is someone you hire to stay close to you in early recovery. Here is what the job involves, what it costs, what to check before hiring one, and the free options most people use instead.',
    quickAnswer:
      'A sober companion, also called a sober coach or recovery coach, is a paid helper who gives one-on-one support to someone in early recovery, often right after treatment, to help them avoid relapse [[wikiSoberCompanion]]. Engagements usually last 30 days or longer [[wikiSoberCompanion]], and Fortune reported prices of $900 to $4,000 a day [[fortuneSoberCompanion]]. The role is not regulated and needs no certification, so quality varies [[fortuneSoberCompanion]] [[wikiSoberCompanion]]. Most people get similar day-to-day support for free from a sponsor or mutual-help group, a peer app, and a simple daily tracker.',
    keywords: ['sober companion', 'what is a sober companion', 'sober companion cost', 'sober coach', 'sober companion vs sponsor', 'how much is a sober companion', 'hire a sober companion'],
    heroAlt: 'Two cards side by side comparing a hired sober companion with free support: a sponsor, peer apps and a day counter',
    sections: [
      {
        id: 'what',
        h2: 'What a sober companion does',
        blocks: [
          {
            t: 'p',
            x: 'The main job is to help a newly recovering person not relapse, and to build healthy routines at home after residential treatment [[wikiSoberCompanion]]. Depending on the contract, a companion may:',
          },
          {
            t: 'ul',
            items: [
              'Be with the client around the clock, be on call, or come along to hard events such as work trips or parties [[wikiSoberCompanion]].',
              'Help with routines such as sleep, food and exercise, and spot triggers [[fortuneSoberCompanion]].',
              'Help find doctors or therapists, and sometimes search the home for alcohol or drugs [[fortuneSoberCompanion]] [[wikiSoberCompanion]].',
            ],
          },
          {
            t: 'p',
            x: 'Many companions are in recovery themselves [[wikiSoberCompanion]]. The work began with entertainers who had to stay sober on a film or tour, and Fortune reports more executives hiring them now [[fortuneSoberCompanion]].',
          },
        ],
      },
      {
        id: 'cost',
        h2: 'How much a sober companion costs',
        blocks: [
          {
            t: 'p',
            x: 'The only figure we found from a neutral outlet is Fortune’s: $900 to $4,000 a day [[fortuneSoberCompanion]]. Engagements usually run 30 days or longer [[wikiSoberCompanion]], so a month of live-in support at those rates comes to roughly $27,000 to $120,000. Some companions offer less, such as transport only [[wikiSoberCompanion]]. Ask in writing what is and is not covered.',
          },
        ],
      },
      {
        id: 'compare',
        h2: 'Sober companion vs sponsor vs recovery coach vs app',
        blocks: [
          {
            t: 'table',
            caption: 'Our summary. Costs for companions from Fortune [[fortuneSoberCompanion]]; roles from Wikipedia [[wikiSoberCompanion]] and AA [[aaSponsorship]].',
            head: ['', 'Who they are', 'Cost', 'Best for'],
            rows: [
              ['Sober companion', 'A hired helper, often in recovery, sometimes licensed', '$900 to $4,000 a day reported', 'High-risk weeks after treatment, travel, public jobs'],
              ['Sponsor', 'Another member of AA or a similar group, not someone you hire [[aaSponsorship]]', 'Not paid', 'Long-term, step-based support'],
              ['Peer app or online group', 'Other people in recovery, online', 'Often free', 'Talking at 3am; no meetings nearby'],
              ['Daily tracker', 'You, with a count and a note', 'Free to start', 'Seeing your days add up between check-ins'],
            ],
          },
          {
            t: 'p',
            x: 'Wikipedia treats “sober coach” and “recovery coach” as names for the same job [[wikiSoberCompanion]], but services differ a lot in hours and scope. Ask exactly what you are buying.',
          },
        ],
      },
      {
        id: 'hire',
        h2: 'If you hire one: questions to ask',
        blocks: [
          {
            t: 'p',
            x: 'Because no organization regulates the role and no certification is required, most people find a companion by recommendation [[fortuneSoberCompanion]]. Some experts are also wary of depending on a single person [[wikiSoberCompanion]]. Before you sign:',
          },
          {
            t: 'ol',
            items: [
              'What training or license do you have, and can I check it?',
              'Can I speak to two past clients or the doctors who referred them?',
              'What exactly is included: hours, travel, nights, emergencies?',
              'What is your plan for handing over to ongoing support when the contract ends?',
              'What happens if I drink? Who do you call, and what do you do?',
              'Is the contract in writing, with a daily rate and a cancellation policy?',
            ],
          },
        ],
      },
      {
        id: 'free',
        h2: 'Free support most people use instead',
        blocks: [
          {
            t: 'ul',
            items: [
              '**A mutual-help group and a sponsor.** See our [AA alternatives](/sobergirl/aa-alternatives) and [AA apps](/sobergirl/aa-apps) guides.',
              '**A peer community app** such as [Sober Sidekick](/sobergirl/sober-sidekick-app-review) for online support, or [NewForm](/sobergirl/newform-app-review) for free sober events.',
              '**A helpline.** In the US, SAMHSA’s National Helpline is free and open 24/7 on 1-800-662-4357 [[samhsa]].',
              '**A private daily count.** Sober Girl, which we make, keeps your day count, money saved and a Craving SOS with a 10-minute timer on your phone, with no account.',
            ],
          },
          { t: 'cta', title: 'Support between check-ins', x: 'Day counter, money saved and a Craving SOS for the hard hour. Free to start.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is a sober companion?', a: 'A paid helper who gives one-on-one support to someone in early recovery, often right after treatment, to help them avoid relapse. They are also called sober coaches.' },
      { q: 'How much does a sober companion cost?', a: 'Fortune reported $900 to $4,000 a day in 2023. Engagements usually last 30 days or longer, so the total can be tens of thousands of dollars.' },
      { q: 'Are sober companions licensed?', a: 'Not necessarily. The role is not regulated and needs no certification, though some companions are licensed mental health professionals.' },
      { q: 'What is the difference between a sober companion and a sponsor?', a: 'A companion is hired and may stay with you full time. A sponsor is another member of a group like AA who supports you as a peer, not someone you pay.' },
      { q: 'Is there a free alternative to a sober companion?', a: 'Yes: a mutual-help group and sponsor, a peer support app, a helpline such as SAMHSA’s, and a daily tracker to keep your count.' },
    ],
    related: ['aa-alternatives', 'aa-apps', 'sober-sidekick-app-review', 'newform-app-review', 'lapse-vs-relapse'],
    shots: [SHOT_SOS, SHOT_HOME],
  },

  /* ------------------------------------------------------------------ Drunk words sober thoughts */
  {
    slug: 'drunk-words-sober-thoughts',
    kicker: 'Meaning',
    sources: [],
    metaTitle: 'Are Drunk Words Sober Thoughts? What Research Says',
    metaDescription:
      'Are drunk words sober thoughts? Where the saying comes from, what a 2017 study found about drunk personality, and what to do after words you regret.',
    h1: 'Are drunk words sober thoughts? The saying, the study and the morning after',
    dek: 'People have said it for about 2,000 years. A study of 156 drinkers suggests the truth is smaller and stranger than the saying. Here is what it means, and what to do if your own drunk words keep causing trouble.',
    quickAnswer:
      'Partly. The idea is ancient: Plutarch, writing in the first or second century, quoted a proverb that what a man has in his heart when sober is on his tongue when drunk [[popikDrunkWords]]. Alcohol lowers inhibition, so things you hold back can come out. But a 2017 study of 156 people found drinkers felt their personality changed far more than observers could see; observers only noticed them becoming more outgoing and assertive [[winograd2017]]. Drunk words can reveal a feeling, but not always a considered one. If drunk words keep causing regret, that pattern is worth tracking.',
    keywords: ['are drunk words sober thoughts', 'drunk words sober thoughts', 'drunk words are sober thoughts', 'drunk mind speaks a sober heart', 'what do drunk words mean', 'is it true that drunk words are sober thoughts'],
    heroAlt: 'Two cards side by side: drunk words (louder, less filter) and sober thoughts (considered, clear morning)',
    sections: [
      {
        id: 'origin',
        h2: 'Where “drunk words are sober thoughts” comes from',
        blocks: [
          {
            t: 'table',
            caption: 'Dated versions collected by Barry Popik [[popikDrunkWords]].',
            head: ['When', 'Version'],
            rows: [
              ['c. 46 to 120 AD', 'Plutarch, “On Talkativeness”: what is in a man’s heart when he is sober is on his tongue when he is drunk, “as those who are given to proverbs say”'],
              ['1772', '“Those things which are hid in a sober man’s heart are oft-times revealed by the tongue of a drunkard” (The Oxford Magazine)'],
              ['1868', '“It is a common saying that the drunken man speaks the sober man’s thoughts” (a Kansas newspaper)'],
              ['1936', '“A drunken man speaks a sober man’s thoughts”'],
            ],
          },
          {
            t: 'p',
            x: 'So even Plutarch was quoting an older saying. The short form people search today, “drunk words are sober thoughts”, is the same idea in fewer words.',
          },
        ],
      },
      {
        id: 'study',
        h2: 'What the research says',
        blocks: [
          {
            t: 'p',
            x: 'In a 2017 study, psychologists at the University of Missouri brought 156 people into a lab in small groups of friends. Some drank vodka and Sprite to reach a blood alcohol level of about 0.09; others drank Sprite only. They then did group tasks while being filmed [[winograd2017]].',
          },
          {
            t: 'table',
            caption: 'Results as reported by the Association for Psychological Science [[winograd2017]].',
            head: ['Who rated', 'What changed after drinking'],
            rows: [
              ['The drinkers themselves', 'All five personality traits: less conscientious, open and agreeable; more extraverted and emotionally stable'],
              ['Observers watching video', 'Only extraversion: more sociable, more assertive, more active'],
            ],
          },
          {
            t: 'p',
            x: 'The gap matters. Drinkers felt like a different person; to everyone else they mostly looked like a louder version of themselves [[winograd2017]]. That fits the saying in one way: alcohol lowers the brakes, so what comes out is more direct. It does not mean every drunk sentence is a hidden truth. Alcohol also clouds judgment and memory, so a drunk remark can be a real feeling said badly, an exaggeration, or something you do not mean at all.',
          },
        ],
      },
      {
        id: 'after',
        h2: 'If you said something you regret',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Wait until you are fully sober** and have eaten and slept before you reply to anyone.',
              '**Separate the feeling from the words.** Was there a real worry under it? Say that part calmly, sober.',
              '**Apologise for the delivery** without over-explaining. “I said that badly, and I am sorry” goes a long way.',
              '**Notice if it keeps happening.** Regret, drunk texts and the anxious next morning (see [hangxiety](/sobergirl/hangxiety)) are common reasons people start counting alcohol-free days.',
            ],
          },
        ],
      },
      {
        id: 'pattern',
        h2: 'When drunk words become a pattern',
        blocks: [
          {
            t: 'p',
            x: 'One awkward night is human. If you often wake up checking your phone, or have conversations you need to repair, that is useful information about your drinking, not a judgment of you. Our short [drinking problem quiz](/sobergirl/drinking-problem-quiz) and [sober journal prompts](/sobergirl/sober-journal-prompts) can help you look at it honestly.',
          },
          {
            t: 'p',
            x: 'A simple test is to try a stretch of alcohol-free days and write one line each morning. Sober Girl, which we make, counts the days and keeps the notes on your phone, with no account.',
          },
          { t: 'cta', title: 'Try a few clear mornings', x: 'Count alcohol-free days and keep a one-line note each day. Free to start, no account.' },
        ],
      },
    ],
    faqs: [
      { q: 'Are drunk words sober thoughts?', a: 'Sometimes. Alcohol lowers inhibition, so held-back feelings can come out. But it also impairs judgment, so drunk words are not a reliable guide to what someone really thinks.' },
      { q: 'Who said drunk words are sober thoughts?', a: 'Nobody in particular. It is a proverb; Plutarch quoted a version as an old saying around 2,000 years ago, and English versions appear from the 1700s.' },
      { q: 'Does alcohol change your personality?', a: 'Less than drinkers think. In a 2017 study of 156 people, drinkers reported changes in all five traits, but observers only saw them become more outgoing and assertive.' },
      { q: 'Should I believe what someone said when drunk?', a: 'Treat it as a clue, not a verdict. Ask them about it when they are sober and listen to what they say then.' },
      { q: 'What should I do after saying something I regret while drunk?', a: 'Wait until you are sober, apologise for how you said it, address any real feeling underneath, and notice whether it is becoming a pattern.' },
    ],
    related: ['hangxiety', 'drinking-problem-quiz', 'sober-journal-prompts', 'blackout-wednesday', 'alcohol-free-days'],
    shots: [SHOT_JOURNAL, SHOT_PRIVATE],
  },
];
