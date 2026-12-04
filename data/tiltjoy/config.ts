// Tiltjoy (charades party game) section. Served on its own subdomain (see proxy.ts): tiltjoy.shipailab.com/x renders
// app/(tiltjoy)/tiltjoy/x, so links inside the section are root-relative ("/support"). Static files: public/tiltjoy/.
export const TJ_BASE = 'https://tiltjoy.shipailab.com';
export const TJ_NAME = 'Tiltjoy';
export const TJ_EMAIL = 'contact@shipailab.com';
export const TJ_PUBLISHER = 'Ship AI Solutions LLC';
export const TJ_UPDATED = 'December 4, 2026';
export const TJ_UPDATED_ISO = '2026-12-04';

export const TJ_PACKAGE = 'com.shipailab.tiltjoy';
// Flip PLAY_LIVE to true once the Play listing is public: the button then links instead of saying "coming soon".
export const PLAY_LIVE = false;
export const PLAY_URL = `https://play.google.com/store/apps/details?id=${TJ_PACKAGE}`;

export const tjUrl = (path = '') => `${TJ_BASE}${path === '/' ? '' : path}`;

export const TJ_PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1.0 },
  { path: '/support', priority: 0.4 },
  { path: '/privacy-policy', priority: 0.2 },
  { path: '/terms-of-service', priority: 0.2 },
];

export const TJ_DECKS = [
  'Animals', 'Food', 'Actions', 'Jobs', 'Things at Home', 'Sports', 'Movies', 'TV Shows', 'Songs', 'Celebrities', 'Heroes & Villains',
  'Fairy Tales', 'Famous Things', 'Places', 'History', 'Science', 'Emotions', 'Accents', 'Kids', 'Teens', 'Adults', 'Hard Mode',
  'Reverse Charades', 'Christmas', 'Halloween', 'Thanksgiving',
];

export const TJ_FAQ = [
  { q: 'How do you play charades with Tiltjoy?', a: 'One player holds the phone on their forehead with the screen facing the group. The others act out the word on the screen without talking. Tilt the phone down when you guess it, or tilt it up to pass. You score one point per word before the timer ends.' },
  { q: 'Does Tiltjoy need internet?', a: 'No. Every deck is inside the app, so it works offline on a plane, on a road trip or at a party with bad signal. There is no Tiltjoy account.' },
  { q: 'Is Tiltjoy free?', a: 'Yes. All 26 decks are free and there are no ads.' },
  { q: 'Can kids play?', a: 'Yes. There is a Kids deck with easy words, and most decks are family friendly. The Adults deck is everyday grown-up life (bills, jet lag, dad jokes), not explicit content.' },
  { q: 'What if tilting does not work on my phone?', a: 'In Settings, turn on "Tap instead of tilt": tap the right side of the screen for correct and the left side to pass. If down shows as up on your phone, turn on "Swap tilt directions".' },
];
