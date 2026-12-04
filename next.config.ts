import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

// Removed page → the page that now answers the same search.
const MERGED_PAGES: Record<string, string> = {
  'sobergirl/sobriety-counter': 'sobergirl/sobriety-calculator',
  'sobergirl/how-to-count-sober-days': 'sobergirl/sobriety-calculator',
  'sobergirl/sobriety-app-android': 'sobergirl/best-sober-tracker-apps',
  'sobergirl/sober-girl-vs-sunflower': 'sobergirl/sunflower-alternative',
  'sobergirl/sober-girl-vs-reframe': 'sobergirl/reframe-alternative',
  'sobergirl/30-days-no-alcohol-before-and-after': 'sobergirl/30-days-sober',
  'sobergirl/recovery-quotes': 'sobergirl/sobriety-quotes',
  'sobergirl/sober-girl-app': 'sobergirl',
  'nerra/nerra-app': 'nerra',
};

// Removed pages that our Pinterest pins link to: send those visitors to the section page instead of a 404.
const PINNED_REMOVED = [
  'pcos/adenomyosis-vs-fibroids',
  'pcos/pcos-pregnancy-test',
  'pcos/period-blood-clots',
  'pcos/period-every-2-weeks',
  'pcos/polycystic-ovaries-meaning',
  'sobergirl/benefits-of-quitting-alcohol',
  'sobergirl/dry-january-app',
  'sobergirl/dry-january-guide',
  'sobergirl/how-to-quit-drinking-on-your-own',
  'sobergirl/how-to-stop-alcohol-cravings',
  'sobergirl/how-to-stop-drinking-wine-every-night',
  'sobergirl/sleep-after-quitting-alcohol',
  'sobergirl/sober-app-for-women',
  'sobergirl/sober-holidays',
  'sobergirl/sobriety-app-with-journal',
  'sobergirl/sobriety-milestones',
  'sobergirl/what-happens-when-you-stop-drinking-alcohol',
  'sobergirl/what-to-do-instead-of-drinking',
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
  // The app was renamed Pendra → Nerra; keep links in older builds and listings working.
  async redirects() {
    return [
      { source: '/pendra', destination: '/nerra', permanent: true },
      { source: '/pendra/:path*', destination: '/nerra/:path*', permanent: true },
      ...PINNED_REMOVED.map((p) => ({ source: `/${p}`, destination: p.startsWith('pcos/') ? '/pcos' : '/sobergirl/guides', permanent: false })),
      // The translated agency homepages were removed 2026-12-01.
      { source: '/:locale(en|es|fr|de|pt|ar|it|nl|ru|ja)', destination: '/', permanent: true },
      // Pages removed 2026-12-01 because they competed with a stronger page for the same search.
      ...Object.entries(MERGED_PAGES).map(([from, to]) => ({ source: `/:locale([a-z]{2})?/${from}`, destination: `/${to}`, permanent: true })),
    ];
  },
};

export default withNextIntl(nextConfig);
