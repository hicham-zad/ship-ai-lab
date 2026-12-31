import { MetadataRoute } from 'next';
import { FEATURES as PCOS_FEATURES } from '@/data/pcos/features';
import { GUIDES as PCOS_GUIDES, PCOS_GUIDES_UPDATED } from '@/data/pcos/guides';
import { PCOS_ANSWERS } from '@/data/pcos/answers';
import { PCOS_INFO_IMAGES, pcosInfoUrl } from '@/data/pcos/info-images';
import { FEATURES as MK_FEATURES } from '@/data/measure-kit/features';
import { TOOLS as MK_TOOLS } from '@/data/measure-kit/tools';
import { ARTICLES as SOBERGIRL_ARTICLES } from '@/data/sobergirl/articles';
import { articleUrl, updatedOf } from '@/data/sobergirl/config';
import { DE_ARTICLES } from '@/data/sobergirl/de';
import { MOVED_TO_SOBRIETYCALC } from '@/data/sobergirl/moved';
import { getLocalizedUrl } from '@/lib/seo';

// Only canonical URLs belong here. English-only pages (legal, app pages)
// also render under other locale prefixes, but those canonicalize to the English URL.
// Sober Girl guides that get the higher priority (they carry the app's main search terms).
const SOBERGIRL_TOP = ['best-sober-tracker-apps', 'sobriety-calculator'];

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://shipailab.com';
    const lastModified = new Date('2026-09-30');

    // 1. Homepage (English only; the translated homepages redirect here)
    const homeRoutes = [{ url: getLocalizedUrl('en'), lastModified: new Date('2026-12-10'), changeFrequency: 'weekly' as const, priority: 1.0 }];

    // 2. English-only pages
    const englishRoutes = [
        { path: '/sobergirl', priority: 0.7, updated: '2026-11-13' },
        // Translated landing pages (data/sobergirl/landing-copy.ts); hreflang is in each page's <head>.
        ...['de', 'es', 'fr', 'it', 'nl', 'pt'].map((l) => ({ path: `/${l}/sobergirl`, priority: 0.7, updated: l === 'de' ? '2026-12-10' : '2026-11-13' })),
        { path: '/sobergirl/guides', priority: 0.8 },
        ...SOBERGIRL_ARTICLES.filter((a) => !MOVED_TO_SOBRIETYCALC.has(a.slug)).map((a) => ({
            path: `/sobergirl/${a.slug}`,
            priority: SOBERGIRL_TOP.includes(a.slug) ? 0.9 : 0.8,
            updated: updatedOf(a),
        })),
        { path: '/nerra', priority: 0.7, updated: '2026-12-10' },
        { path: '/pcos', priority: 0.7, updated: '2026-11-10' },
        ...PCOS_FEATURES.map((f) => ({ path: `/pcos/${f.slug}`, priority: 0.8, updated: PCOS_ANSWERS[f.slug]?.updated ?? '2026-11-10', images: PCOS_INFO_IMAGES[f.slug] ? [pcosInfoUrl(PCOS_INFO_IMAGES[f.slug].file)] : undefined })),
        ...PCOS_GUIDES.map((g) => ({
            path: `/pcos/${g.slug}`,
            priority: 0.9,
            updated: PCOS_ANSWERS[g.slug]?.updated ?? PCOS_GUIDES_UPDATED,
            images: PCOS_INFO_IMAGES[g.slug] ? [pcosInfoUrl(PCOS_INFO_IMAGES[g.slug].file)] : undefined,
        })),
        { path: '/privacy-policy', priority: 0.3 },
        { path: '/terms-of-service', priority: 0.3 },
        { path: '/sobergirl/support', priority: 0.3 },
        { path: '/sobergirl/privacy-policy', priority: 0.2 },
        { path: '/sobergirl/terms-of-service', priority: 0.2 },
        { path: '/nerra/support', priority: 0.3 },
        { path: '/nerra/privacy-policy', priority: 0.2 },
        { path: '/nerra/terms-of-service', priority: 0.2 },
        { path: '/pcos/support', priority: 0.3 },
        { path: '/pcos/privacy-policy', priority: 0.2 },
        { path: '/pcos/terms-of-service', priority: 0.2 },
        // Examen Civique content lives on civinu.com (redirects in next.config.ts); only the app's legal pages stay here.
        { path: '/examen-civique/support', priority: 0.3 },
        { path: '/examen-civique/privacy-policy', priority: 0.2 },
        { path: '/examen-civique/terms-of-service', priority: 0.2 },
        { path: '/fr/examen-civique/support', priority: 0.3 },
        { path: '/fr/examen-civique/privacy-policy', priority: 0.2 },
        { path: '/fr/examen-civique/terms-of-service', priority: 0.2 },
        { path: '/measure-kit', priority: 0.7 },
        ...MK_FEATURES.map((f) => ({ path: `/measure-kit/${f.slug}`, priority: 0.8, updated: '2026-10-16' })),
        ...MK_TOOLS.map((t) => ({ path: `/measure-kit/tools/${t.slug}`, priority: 0.8, updated: '2026-10-22' })),
        { path: '/measure-kit/support', priority: 0.3 },
        { path: '/measure-kit/privacy-policy', priority: 0.2 },
        { path: '/measure-kit/terms-of-service', priority: 0.2 },
    ].map(({ path, priority, updated, images }: { path: string; priority: number; updated?: string; images?: string[] }) => ({
        url: `${baseUrl}${path}`,
        lastModified: updated ? new Date(updated) : lastModified,
        changeFrequency: 'monthly' as const,
        priority,
        ...(images ? { images } : {}),
    }));

    // 3. Sober Girl guides written in German, paired with their English page via hreflang (both entries carry the pair).
    const sgDeRoutes = DE_ARTICLES.map((a) => {
        const languages: Record<string, string> = { de: articleUrl(a) };
        const en = SOBERGIRL_ARTICLES.find((e) => e.slug === a.enSlug);
        if (en) {
            languages.en = articleUrl(en);
            const enRoute = englishRoutes.find((r) => r.url === languages.en);
            if (enRoute) Object.assign(enRoute, { alternates: { languages: { ...languages } } });
        }
        return {
            url: articleUrl(a),
            lastModified: new Date(updatedOf(a)),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
            alternates: { languages },
        };
    });

    return [...homeRoutes, ...englishRoutes, ...sgDeRoutes];
}
