import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
    // A list of all locales that are supported
    locales: ['en', 'es', 'fr', 'de', 'pt', 'ar', 'it', 'nl', 'ru', 'ja'],

    // Used when no locale matches
    defaultLocale: 'en',

    // Don't use locale prefix for default locale (English)
    localePrefix: 'as-needed',

    // The homepage is English only, so never send "/" to a language prefix from a cookie or browser setting.
    localeDetection: false,
    // Translated pages declare their own hreflang tags; the header would advertise redirected URLs.
    alternateLinks: false
});

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const { Link, redirect, usePathname, useRouter, getPathname } =
    createNavigation(routing);
