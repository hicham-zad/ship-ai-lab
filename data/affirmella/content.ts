// Landing copy for affirmella.shipailab.com. Facts match the app (manifest-app/content/methods.json,
// app/paywall.tsx, lib/audio/ambient.ts) as of 2026-11-23: re-check them when the app changes.

export type Tint = 'rose' | 'lilac' | 'peach' | 'sage' | 'butter';

export type MethodCard = { id: string; name: string; short: string; line: string; tint: Tint; pro: boolean };

export const METHODS: MethodCard[] = [
  { id: '369', name: '369 method', short: '3 times a day, 33 days', line: 'Write your line 3 times in the morning, 6 in the afternoon and 9 at night. A counter for each part of the day and a 33-day grid.', tint: 'rose', pro: false },
  { id: 'scripting', name: 'Scripting', short: 'Present tense', line: 'Write about your dream life as if it already happened. The journal points out "I will" and "I want" and suggests "I am" and "I have".', tint: 'lilac', pro: false },
  { id: 'affirmations', name: 'Affirmations', short: 'In your own voice', line: 'Record each card in your voice and play the playlist on loop, with rain under it and a sleep timer.', tint: 'sage', pro: false },
  { id: 'gratitude', name: 'Gratitude', short: '3 lines a day', line: 'Three small, specific thank-yous a day.', tint: 'butter', pro: false },
  { id: '55x5', name: '55x5', short: '5 days', line: 'Write one short line 55 times a day for 5 days in a row, with a tap counter.', tint: 'peach', pro: true },
  { id: '33x3', name: '33x3', short: '3 days', line: 'Write one line 33 times a day for 3 days. The short version of 55x5.', tint: 'lilac', pro: true },
  { id: 'whisper', name: 'Whisper method', short: '1 quiet minute', line: 'Picture the person and whisper the line you want them to hear.', tint: 'lilac', pro: true },
  { id: 'pillow', name: 'Pillow method', short: '7 nights', line: 'A 7-night bedtime routine: your last thought of the day is the wish.', tint: 'peach', pro: true },
  { id: 'twocup', name: 'Two-cup method', short: 'With water', line: 'Label one cup with your current reality and one with the reality you choose. Pour the water across, then drink it.', tint: 'sage', pro: true },
  { id: '17second', name: '17-second rule', short: '4 rounds', line: 'Hold one pure thought for 17 seconds. Four rounds in a row is 68 seconds.', tint: 'butter', pro: true },
  { id: 'assumption', name: 'Law of assumption', short: 'Before sleep', line: 'A 1, 3 or 5-minute timer to feel the wish as done before you fall asleep.', tint: 'rose', pro: true },
];

export const FREE_FEATURES = [
  '369 method, scripting journal and gratitude',
  'Affirmations: write, edit, favorite',
  'Record in your own voice, play on loop',
  'Rain under your voice, sleep timer',
  'Vision board with your own photos',
  '33-day program, streak with a grace day',
  'Reminders, backup and restore',
];

export const PRO_FEATURES = [
  'Everything in Free',
  '7 more methods: 55x5, 33x3, whisper, pillow, two-cup, 17-second, law of assumption',
  'Piano and waves under your voice',
  'Share cards without the watermark',
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'Is Affirmella free?',
    a: 'Yes. The 369 method, scripting, gratitude, your own affirmations, voice recording with loop, and the vision board are free with no time limit. Pro adds 7 more methods, more sounds and share cards without a watermark.',
  },
  {
    q: 'How much is Pro?',
    a: 'Pro is $29.99 a year with a 3-day free trial, or $49.99 once for lifetime access. There is no weekly or monthly plan and no ads. Prices are in US dollars; Google Play shows your local price.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. Everything works in airplane mode. The only time the app goes online is when you buy or restore Pro through Google Play.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. There is no sign-up and no login. Your affirmations, recordings, journal and boards stay on your phone. To move them to a new phone, use Settings, then Your data, then Back up.',
  },
  {
    q: 'Can I record affirmations in my own voice?',
    a: 'Yes. Tap the mic on any card to record it. Then play all your recordings as one playlist, on loop, with rain under them and a sleep timer. This is free.',
  },
  {
    q: 'How do I cancel the yearly plan?',
    a: 'Open Google Play, tap your profile, then Payments and subscriptions, then Subscriptions, and cancel Affirmella. Pro stays on until the end of the paid period. Cancel during the 3-day trial and you are not charged.',
  },
  {
    q: 'Is there an iPhone version?',
    a: 'Affirmella is on Android first. The iPhone version is in progress.',
  },
];
