// Affirmella app section. Served on its own subdomain (see proxy.ts): affirmella.shipailab.com/x renders
// app/(affirmella)/affirmella/x, so every link inside the section is root-relative ("/support", not "/affirmella/support").
// Static files live in public/affirmella/ and are referenced as "/affirmella/<file>" (paths with a dot skip proxy.ts).
export const AFF_BASE = 'https://affirmella.shipailab.com';
export const AFF_NAME = 'Affirmella';
export const AFF_EMAIL = 'contact@shipailab.com';
export const AFF_PUBLISHER = 'Ship AI Solutions LLC';
export const AFF_UPDATED = 'December 17, 2026';
export const AFF_UPDATED_ISO = '2026-12-17';

export const AFF_PACKAGE = 'app.affirmella.manifest';
// The Play listing is public (checked 2026-12-10). PLAY_LIVE = false would show a "coming soon" badge instead of the link.
export const PLAY_LIVE = true;
export const PLAY_URL = `https://play.google.com/store/apps/details?id=${AFF_PACKAGE}`;
export const playUrl = PLAY_LIVE ? PLAY_URL : undefined;

// Prices as set in Play Console / RevenueCat (US). The app shows the store's local price.
export const PRICE_ANNUAL = '$29.99';
export const PRICE_LIFETIME = '$49.99';
export const TRIAL_DAYS = 3;

export const affUrl = (path = '') => `${AFF_BASE}${path === '/' ? '' : path}`;

// Guide pages (SEO plan 2026-12-02: seo-plan-affirmella-nurseprep-2026-12-02.md). Linked from the footer and each other.
export const AFF_GUIDES: { path: string; title: string; short: string; published: string; modified: string }[] = [
  { path: '/vision-board/how-to-make-a-vision-board', title: 'How to make a vision board (free 2027 templates)', short: 'Vision board guide', published: '2026-12-02', modified: '2026-12-02' },
  { path: '/vision-board/digital-vision-board-app', title: 'Digital vision board on your phone', short: 'Digital vision board', published: '2026-12-02', modified: '2026-12-02' },
  { path: '/free-affirmation-app', title: 'Free affirmation app: what you get without paying', short: 'Free affirmation app', published: '2026-12-02', modified: '2026-12-02' },
  { path: '/methods/369-method', title: 'The 369 method: how to do it, with examples', short: '369 method', published: '2026-12-02', modified: '2026-12-02' },
  { path: '/methods/law-of-assumption', title: 'Law of assumption: what it is and how to do it', short: 'Law of assumption', published: '2026-12-02', modified: '2026-12-02' },
  { path: '/affirmations/morning', title: 'Morning affirmations you can believe', short: 'Morning affirmations', published: '2026-12-02', modified: '2026-12-02' },
  { path: '/affirmations/self-love', title: 'Self-love affirmations that do not backfire', short: 'Self-love affirmations', published: '2026-12-02', modified: '2026-12-02' },
  { path: '/vision-board/ideas', title: 'Vision board ideas by life area, with examples', short: 'Vision board ideas', published: '2026-12-03', modified: '2026-12-03' },
  { path: '/manifestation/how-to-manifest', title: 'How to manifest something: steps that hold up', short: 'How to manifest', published: '2026-12-03', modified: '2026-12-03' },
  { path: '/affirmations/women', title: 'Positive affirmations for women', short: 'Affirmations for women', published: '2026-12-03', modified: '2026-12-03' },
  { path: "/affirmations/anxiety", title: "40 Affirmations for Anxiety That Feel Believable", short: "Affirmations for anxiety", published: '2026-12-03', modified: '2026-12-03' },
  { path: "/affirmations/love", title: "40 Affirmations for Love: Self, Dating and Relationships", short: "Affirmations for love", published: '2026-12-03', modified: '2026-12-03' },
  { path: "/affirmations/sleep", title: "30 Affirmations for Sleep: A Calm Bedtime Routine", short: "Affirmations for sleep", published: '2026-12-03', modified: '2026-12-03' },
  { path: '/affirmations/words-of-affirmation', title: 'Words of affirmation: examples for partner, kids and friends', short: 'Words of affirmation', published: '2026-12-03', modified: '2026-12-03' },
  { path: '/manifestation/subliminals', title: 'Do subliminal messages work? What the studies found', short: 'Subliminals', published: '2026-12-03', modified: '2026-12-03' },
  { path: '/affirmations/money', title: 'Money affirmations paired with real money habits', short: 'Money affirmations', published: '2026-12-02', modified: '2026-12-02' },
];

// Pages for the sitemap.
export const AFF_PAGES: { path: string; priority: number; lastmod?: string }[] = [
  { path: '/', priority: 1.0, lastmod: '2026-12-10' },
  { path: '/support', priority: 0.4 },
  { path: '/privacy-policy', priority: 0.2 },
  { path: '/terms-of-service', priority: 0.2 },
  ...AFF_GUIDES.map((g) => ({ path: g.path, priority: 0.8, lastmod: g.modified })),
];
