export const NR_SITE = 'https://shipailab.com';
export const NR_BASE = `${NR_SITE}/nerra`;
// iOS 1.0 is approved in App Store Connect (Apple ID 6815219291) but not on the App Store yet, and the listing URL 404s.
// Until it is live the App Store badge shows "coming soon". On release set this to 'https://apps.apple.com/app/id6815219291'
// and change the "iPhone coming soon" lines on app/[locale]/nerra/page.tsx back to "iPhone and Android".
export const NR_APP_STORE_URL: string | undefined = undefined;
export const NR_PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=app.pendra.companion';
export const NR_UPDATED = '2026-10-06';
export const NR_AUTHOR = 'Hicham Zaidi';
