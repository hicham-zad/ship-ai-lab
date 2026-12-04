export const PCOS_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.pcosendo.tracker';
export const PCOS_BASE = 'https://shipailab.com/pcos';
export const PCOS_FEATURES_UPDATED = '2026-11-10';

/** SoftwareApplication schema for the app. No rating on purpose: the store rating is not read from anywhere here. */
export const PCOS_APP_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'PCOS & Endo Tracker',
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Android',
  url: PCOS_BASE,
  downloadUrl: PCOS_PLAY_URL,
  description: 'Symptom, cycle, food and blood sugar tracker for PCOS and endometriosis. No account, data stays on the phone.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Organization', name: 'Ship AI Solutions LLC', url: 'https://shipailab.com' },
};

/** The person who writes and checks the PCOS pages. Change here only; used on the landing and every guide. */
export const PCOS_AUTHOR = {
  name: 'Hicham Zaidi',
  role: 'Maker of PCOS & Endo Tracker',
};

/** Person schema for the author, used in every page's Article/WebPage JSON-LD. */
export const PCOS_AUTHOR_LD = {
  '@type': 'Person',
  name: PCOS_AUTHOR.name,
  jobTitle: PCOS_AUTHOR.role,
  url: PCOS_BASE,
  worksFor: { '@type': 'Organization', name: 'Ship AI Solutions LLC', url: 'https://shipailab.com' },
};

export const pcosDate = (iso: string) => new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export interface Shot {
  file: string; // file name in /public/pcos
  alt: string;
}

export interface Section {
  h2: string;
  paras: string[];
  shots?: Shot[];
  caption?: string;
  flip?: boolean;
  demo?: 'score' | 'cycles' | 'pdf' | 'rules';
  /** an animated horizontal track: label on top, small text below */
  timeline?: { label: string; sub: string }[];
}

export interface Feature {
  slug: string;
  name: string;
  short: string; // one line for cards
  tier: 'Free' | 'Free + Premium' | 'Premium';
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: [string, string]; // [plain, highlighted]
  lede: string;
  hero: Shot[]; // 1 to 3, crossfades when more than one
  tags: string[];
  sections: Section[];
  steps?: { title: string; body: string }[];
  stepsH2?: string;
  facts?: { t: string; d: string }[];
  factsH2?: string;
  not: { t: string; p: string };
  faq: { q: string; a: string }[];
  related: string[];
  /** an interactive calculator shown under the hero */
  tool?: 'late';
}

export const SAMPLE_NOTE =
  'The screenshots on this page are from the real app, filled with sample entries made for this page. They are not anyone’s health data.';

export const FEATURES: Feature[] = [

  {
    slug: 'late-period-check',
    name: 'Late period check',
    short: 'A straight answer to “my period is late, is that a problem?” without predicting or diagnosing.',
    tier: 'Free',
    metaTitle: 'Late or Missed Period with PCOS: What It Means + Calculator',
    metaDescription:
      'Late or missed period with PCOS? What a long cycle can mean, when to take a pregnancy test and when to see a doctor. Plus a days-late calculator.',
    keywords: ['late period PCOS', 'PCOS missed period', 'PCOS no period', 'period late PCOS', 'long cycle PCOS', 'no period for 3 months PCOS', 'how long can a PCOS cycle be'],
    tool: 'late',
    h1: ['Late or missed period with PCOS: ', 'a straight answer'],
    lede:
      'A late period with PCOS is stressful because it could mean several things. The app does not guess. Once your current cycle is longer than 35 days it shows one card on Home that says what a long cycle can mean and when it is worth speaking to your doctor.',
    hero: [
      { file: 'late-calm.png', alt: 'Home screen late period card for a cycle between day 36 and 45, with a calm message (sample data)' },
      { file: 'late-doctor.png', alt: 'Home screen late period card for a cycle past day 45, suggesting you mention it to your doctor (sample data)' },
    ],
    tags: ['Free', 'Never predicts', 'Never diagnoses'],
    sections: [
      {
        h2: 'Three stages, three different messages',
        paras: [
          'The card appears only when the current cycle is longer than the usual 35 days. What it says depends on how long it has been.',
          'Day 36 to 45: a calm card titled “Day N, no period yet”. It says cycles longer than 35 days are common with PCOS and a late period is not always a problem, suggests you keep logging how you feel, and says to take a pregnancy test if you could be pregnant.',
          'Day 46 to 89: the tone changes. Long gaps are common with PCOS, but cycles over 45 days are worth mentioning to your doctor, and the pregnancy test reminder stays.',
          'Day 90 or more: “Day N with no period”. Three months or more without a period is worth a visit to your doctor, even if you feel fine.',
        ],
        timeline: [
          { label: 'Day 35', sub: 'Still within the usual range. No card.' },
          { label: 'Day 36', sub: 'Calm card: common with PCOS, keep logging.' },
          { label: 'Day 46', sub: 'Mention it to your doctor.' },
          { label: 'Day 90', sub: 'Worth a visit, even if you feel fine.' },
        ],
        shots: [
          { file: 'late-calm.png', alt: 'Late period card, calm stage (sample data)' },
          { file: 'late-doctor.png', alt: 'Late period card, doctor stage (sample data)' },
        ],
        caption: 'Left: the calm stage. Right: after day 45.',
      },
      {
        h2: 'Your own usual range, next to it',
        paras: [
          'If you have at least two completed cycles logged, the card also shows your usual range, for example “Your usual cycle: 29 to 41 days”. That is your own history, which is a better yardstick than a textbook number.',
          'The button on the card opens the doctor report, so what you tell your doctor is already written down: your cycle lengths, bleeding days and symptoms.',
        ],
      },
    ],
    facts: [
      { t: 'On-device only', d: 'The card is worked out from your own log on your phone. Nothing is sent anywhere.' },
      { t: 'Wording is fixed', d: 'The messages are written once and do not change based on a model or an ad. Every stage is listed on this page.' },
      { t: 'Needs your period days logged', d: 'It works from the last period start the app knows about: the date from setup, or the bleeding days you logged since.' },
    ],
    factsH2: 'Good to know',
    not: {
      t: 'What it will never say',
      p: 'It will not tell you when your period will arrive, will not say you are pregnant or not pregnant, and will not say your cycle is a symptom of any condition. A long cycle is a reason to look, not a conclusion.',
    },
    faq: [
      { q: 'Why 35 days?', a: '21 to 35 days is the commonly used range for a regular cycle. The card only appears after day 35.' },
      { q: 'Is a missed period normal with PCOS?', a: 'Long gaps between periods are common with PCOS, because ovulation happens less often or not at all. Common is not the same as fine: a cycle over 45 days is worth mentioning to your doctor, and 3 months or more with no period is worth a visit.' },
      { q: 'Why does PCOS cause late or no periods?', a: 'With PCOS, higher androgen and insulin levels can stop an egg from being released on schedule. Without ovulation the lining is not shed on time, so the period comes late or skips.' },
      { q: 'My pregnancy test is negative and my period is still late. What now?', a: 'Note the date and keep logging. If the cycle passes 45 days, mention it to your doctor; if you still could be pregnant, test again in a few days, because a test taken too early can miss it.' },
      { q: 'Can the app tell me if I am pregnant?', a: 'No. If you could be pregnant, take a pregnancy test. The card says so at every stage.' },
      { q: 'I had a period but did not log it. Will the card be wrong?', a: 'It counts from the last period start the app knows about, so it can run ahead of reality. Log flow on the days it happens and the history stays accurate.' },
      { q: 'Does it replace seeing a doctor?', a: 'No. Its job is to say when a visit is worth it and to help you prepare for one.' },
    ],
    related: [],
  },
];

export const getFeature = (slug: string) => FEATURES.find((f) => f.slug === slug);
