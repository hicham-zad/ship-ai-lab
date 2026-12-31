/**
 * Guides that were near-identical copies of pages on sobrietycalc.com. Each now lives only there:
 * next.config.ts redirects it, and app/sitemap.ts leaves it out.
 */
export const MOVED_TO_SOBRIETYCALC = new Set([
  '1-week-sober',
  '1-year-sober',
  '100-days-sober',
  '30-days-sober',
  '90-days-sober',
  'alcohol-free-days',
  'gray-area-drinking',
  'hangxiety',
  'money-saved-not-drinking-calculator',
  'reframe-app-cost',
  'sober-curious',
  'sober-journal-prompts',
  'sober-september',
  'sobriety-anniversary-messages',
  'sobriety-calendar',
  'sobriety-chips',
  'sobriety-quotes',
  'urge-surfing',
  'white-knuckling-sobriety',
  'years-sober',
]);

/** Where a moved guide lives now. */
export const sobrietyCalcUrl = (slug: string) => `https://sobrietycalc.com/${slug}`;

/** For internal links: a guide that moved is linked at its new address, so nobody goes through a redirect. */
export function guideHref(href: string) {
  const m = /^\/sobergirl\/([a-z0-9-]+)(#.*)?$/.exec(href);
  return m && MOVED_TO_SOBRIETYCALC.has(m[1]) ? `${sobrietyCalcUrl(m[1])}${m[2] ?? ''}` : href;
}
