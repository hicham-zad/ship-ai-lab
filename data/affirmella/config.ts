// Affirmella app section. Served on its own subdomain (see proxy.ts): affirmella.shipailab.com/x renders
// app/(affirmella)/affirmella/x, so every link inside the section is root-relative ("/support", not "/affirmella/support").
// Static files live in public/affirmella/ and are referenced as "/affirmella/<file>" (paths with a dot skip proxy.ts).
export const AFF_BASE = 'https://affirmella.shipailab.com';
export const AFF_NAME = 'Affirmella';
export const AFF_EMAIL = 'contact@shipailab.com';
export const AFF_PUBLISHER = 'Ship AI Solutions LLC';
export const AFF_UPDATED = 'November 23, 2026';
export const AFF_UPDATED_ISO = '2026-11-23';

export const AFF_PACKAGE = 'app.affirmella.manifest';
// Flip PLAY_LIVE to true once the Play listing is public: the badge then links instead of showing "coming soon".
export const PLAY_LIVE = false;
export const PLAY_URL = `https://play.google.com/store/apps/details?id=${AFF_PACKAGE}`;
export const playUrl = PLAY_LIVE ? PLAY_URL : undefined;

// Prices as set in Play Console / RevenueCat (US). The app shows the store's local price.
export const PRICE_ANNUAL = '$29.99';
export const PRICE_LIFETIME = '$49.99';
export const TRIAL_DAYS = 3;

export const affUrl = (path = '') => `${AFF_BASE}${path === '/' ? '' : path}`;

// Pages for the sitemap.
export const AFF_PAGES: { path: string; priority: number }[] = [
  { path: '/', priority: 1.0 },
  { path: '/support', priority: 0.4 },
  { path: '/privacy-policy', priority: 0.2 },
  { path: '/terms-of-service', priority: 0.2 },
];
