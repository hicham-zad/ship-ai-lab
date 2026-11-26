import { MetadataRoute } from 'next';
import locations from '@/data/locations';
import { localizedSeoPages } from '@/data/localized-seo';
import { gccCities } from '@/data/gcc-cities';
import { FEATURES as PCOS_FEATURES } from '@/data/pcos/features';
import { GUIDES as PCOS_GUIDES, PCOS_GUIDES_UPDATED } from '@/data/pcos/guides';
import { PCOS_ANSWERS } from '@/data/pcos/answers';
import { PCOS_INFO_IMAGES, pcosInfoUrl } from '@/data/pcos/info-images';
import { FEATURES as MK_FEATURES } from '@/data/measure-kit/features';
import { TOOLS as MK_TOOLS } from '@/data/measure-kit/tools';
import { FEATURES as EC_FEATURES } from '@/data/examen-civique/features';
import { GUIDES as EC_GUIDES } from '@/data/examen-civique/guides';
import { EC_INFO_IMAGES, infoUrl as ecInfoUrl } from '@/data/examen-civique/info-images';
import { OFFICIAL_QA, QA_LISTS, QA_UPDATED, qaPath } from '@/data/examen-civique/official-qa';
import { THEME_QUIZZES } from '@/data/examen-civique/theme-quizzes';
import { ARTICLES as SOBERGIRL_ARTICLES } from '@/data/sobergirl/articles';
import { articleUrl, updatedOf } from '@/data/sobergirl/config';
import { DE_ARTICLES } from '@/data/sobergirl/de';
import { routing } from '@/i18n/routing';
import { generateLanguageAlternates, getLocalizedUrl } from '@/lib/seo';

// Only canonical URLs belong here. English-only pages (legal, app pages, location pages)
// also render under other locale prefixes, but those canonicalize to the English URL.
// Sober Girl guides that get the higher priority (they carry the app's main search terms).
const SOBERGIRL_TOP = ['best-sober-tracker-apps', 'sobriety-calculator'];

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://shipailab.com';
    const lastModified = new Date('2026-09-30');

    // 1. Homepage — translated in every locale, with hreflang alternates
    const homeRoutes = routing.locales.map((locale) => ({
        url: getLocalizedUrl(locale),
        lastModified,
        changeFrequency: 'weekly' as const,
        priority: 1.0,
        alternates: { languages: generateLanguageAlternates(routing.locales) },
    }));

    // 2. English-only pages
    const englishRoutes = [
        { path: '/sobergirl', priority: 0.7, updated: '2026-11-13' },
        // Translated landing pages (data/sobergirl/landing-copy.ts); hreflang is in each page's <head>.
        ...['de', 'es', 'fr', 'it', 'nl', 'pt'].map((l) => ({ path: `/${l}/sobergirl`, priority: 0.7, updated: '2026-11-13' })),
        { path: '/sobergirl/guides', priority: 0.8 },
        ...SOBERGIRL_ARTICLES.map((a) => ({
            path: `/sobergirl/${a.slug}`,
            priority: SOBERGIRL_TOP.includes(a.slug) ? 0.9 : 0.8,
            updated: updatedOf(a),
        })),
        { path: '/nerra', priority: 0.7 },
        { path: '/nerra/guides', priority: 0.8 },
        { path: '/nerra/glp-1-injection-site-rotation', priority: 0.8 },
        { path: '/nerra/zepbound-injection-sites', priority: 0.8 },
        { path: '/nerra/mounjaro-injection-sites', priority: 0.8 },
        { path: '/nerra/ozempic-injection-sites', priority: 0.8 },
        { path: '/nerra/tirzepatide-dose-chart', priority: 0.8 },
        { path: '/nerra/semaglutide-dose-chart', priority: 0.8 },
        { path: '/nerra/wegovy-dosing-schedule', priority: 0.8 },
        { path: '/nerra/glp-1-missed-dose', priority: 0.8 },
        { path: '/nerra/nerra-app', priority: 0.8 },
        { path: '/nerra/how-to-inject-ozempic', priority: 0.8 },
        { path: '/nerra/how-to-inject-wegovy', priority: 0.8 },
        { path: '/nerra/best-glp-1-tracker-apps', priority: 0.8 },
        { path: '/nerra/shotsy-alternative', priority: 0.8 },
        { path: '/nerra/glp-1-side-effects', priority: 0.8 },
        { path: '/nerra/glp-1-hair-loss', priority: 0.8 },
        { path: '/nerra/wegovy-pill', priority: 0.8 },
        { path: '/nerra/best-time-to-take-glp-1', priority: 0.8 },
        { path: '/nerra/wegovy-vs-ozempic', priority: 0.8 },
        { path: '/nerra/mounjaro-vs-ozempic', priority: 0.8 },
        { path: '/nerra/semaglutide-vs-tirzepatide', priority: 0.8 },
        { path: '/nerra/shotsy-app-cost', priority: 0.8 },
        { path: '/nerra/wegovy-app', priority: 0.8 },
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
        { path: '/examen-civique', priority: 0.7 },
        { path: '/examen-civique/support', priority: 0.3 },
        { path: '/examen-civique/privacy-policy', priority: 0.2 },
        { path: '/examen-civique/terms-of-service', priority: 0.2 },
        { path: '/fr/examen-civique', priority: 0.7 },
        ...EC_FEATURES.en.map((f) => ({ path: `/examen-civique/${f.slug}`, priority: 0.8, updated: '2026-10-16' })),
        ...EC_FEATURES.fr.map((f) => ({ path: `/fr/examen-civique/${f.slug}`, priority: 0.8, updated: '2026-10-16' })),
        ...EC_GUIDES.map((g) => ({ path: `/fr/examen-civique/${g.slug}`, priority: 0.9, updated: g.updated?.[0] ?? '2026-10-22', images: EC_INFO_IMAGES[g.id]?.map((im) => ecInfoUrl(im.file)) })),
        ...THEME_QUIZZES.map((t) => ({ path: `/fr/examen-civique/${t.slug}`, priority: 0.85, updated: QA_UPDATED })),
        ...Object.values(QA_LISTS).map((l) => ({ path: `/fr/examen-civique/${l.hub}`, priority: 0.9, updated: QA_UPDATED })),
        ...OFFICIAL_QA.map((x) => ({ path: qaPath(x), priority: 0.6, updated: QA_UPDATED })),
        { path: '/fr/examen-civique/examen-civique-pdf', priority: 0.85, updated: '2026-11-26', images: ['examen-civique-40-questions-corrigees','examen-civique-csp-questions-reponses','examen-civique-carte-de-resident-questions-reponses','examen-civique-naturalisation-questions-reponses'].map((f) => `https://shipailab.com/examen-civique/pdf/${f}.webp`) },
        { path: '/fr/examen-civique/test-examen-civique-gratuit', priority: 0.9, updated: '2026-11-26', images: [ecInfoUrl('examen-civique-2026-format-40-questions-45-minutes')] },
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

    // 3. Location pages (English only)
    const locationRoutes = locations.map((location) => ({
        url: `${baseUrl}/${location.slug}`,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    // 4. Localized SEO pages (one per locale, linked to each other via hreflang)
    const seoLanguages: Record<string, string> = {};
    localizedSeoPages.forEach((p) => {
        seoLanguages[p.locale] = `${baseUrl}/${p.locale}/${p.slug}`;
    });
    const seoRoutes = localizedSeoPages.map((page) => ({
        url: `${baseUrl}/${page.locale}/${page.slug}`,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.9,
        alternates: { languages: seoLanguages },
    }));

    // 5. GCC Arabic city pages (Arabic locale only)
    const gccRoutes = gccCities.map((city) => ({
        url: `${baseUrl}/ar/${city.slug}`,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.9,
    }));

    // 6. Sober Girl guides written in German, paired with their English page via hreflang (both entries carry the pair).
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

    return [...homeRoutes, ...englishRoutes, ...locationRoutes, ...seoRoutes, ...gccRoutes, ...sgDeRoutes];
}
