import StoreBadges from '@/components/StoreBadges';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import GetAppButton from '@/components/sobergirl/GetAppButton';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/data/sobergirl/config';
import { ARTICLES } from '@/data/sobergirl/articles';
import { DE_ARTICLES } from '@/data/sobergirl/de';
import { FEATURED_SLUGS } from '@/data/sobergirl/groups';
import { guideHref } from '@/data/sobergirl/moved';
import { LANDING, LANDING_LANGS, OG_LOCALE, landingLang, landingUrl } from '@/data/sobergirl/landing-copy';

// German guides featured on /de/sobergirl: the day and liver pages that rank in Germany.
const DE_FEATURED = ['1-jahr-ohne-alkohol', '3-monate-ohne-alkohol', '1-monat-ohne-alkohol', 'leberwerte-ohne-alkohol', '3-wochen-ohne-alkohol', '1-woche-ohne-alkohol', '14-tage-ohne-alkohol'];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang = landingLang(locale);
  const c = LANDING[lang];
  const url = landingUrl(lang);
  const languages: Record<string, string> = Object.fromEntries(LANDING_LANGS.map((l) => [l === 'pt' ? 'pt-BR' : l, landingUrl(l)]));
  languages['x-default'] = landingUrl('en');
  const og = { url: '/sobergirl/hero-phone-home.webp', width: 610, height: 1128, alt: c.hero.altHome };
  return {
    title: c.meta.title,
    description: c.meta.description,
    keywords: c.meta.keywords,
    alternates: { canonical: url, languages },
    openGraph: { title: c.meta.title, description: c.meta.description, url, siteName: 'Sober Girl', locale: OG_LOCALE[lang], images: [og], type: 'website' },
    twitter: { card: 'summary_large_image', title: c.meta.title, description: c.meta.description, images: [og.url] },
  };
}

export default async function SoberGirlPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = landingLang(locale);
  const c = LANDING[lang];
  const home = lang === 'en' ? '/sobergirl' : `/${lang}/sobergirl`;
  const guides =
    lang === 'en'
      ? FEATURED_SLUGS.map((slug) => ARTICLES.find((x) => x.slug === slug)).filter((a): a is (typeof ARTICLES)[number] => Boolean(a)).map((a) => ({ href: guideHref(`/sobergirl/${a.slug}`), h1: a.h1, dek: a.dek }))
      : lang === 'de'
        ? DE_FEATURED.map((slug) => DE_ARTICLES.find((x) => x.slug === slug)).filter((a): a is (typeof DE_ARTICLES)[number] => Boolean(a)).map((a) => ({ href: `/de/sobergirl/${a.slug}`, h1: a.h1, dek: a.dek }))
        : [];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      // No MobileApplication node: Google requires aggregateRating or review for it, and the app has no ratings yet.
      {
        '@type': 'FAQPage',
        inLanguage: lang === 'pt' ? 'pt-BR' : lang,
        mainEntity: c.faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;0,700;1,400&family=Nunito:wght@400;600;700;800&display=swap');

        :root {
          --cream: #FCF6EF;
          --blush: #F9E8E3;
          --blush-deep: #F2D3CC;
          --petal: #FFFAF6;
          --plum: #5A2A4C;
          --plum-soft: #7C4B6D;
          --plum-tint: #EBDCE6;
          --sage: #8FAE8F;
          --sage-deep: #5E8262;
          --sage-tint: #E4EEE1;
          --rose: #E8928E;
          --rose-deep: #D2716F;
          --rose-tint: #FBE1DD;
          --champagne: #E9C98F;
          --ink: #3A2235;
          --ink-soft: #7D6577;
          --ink-faint: #B4A0AC;
          --line: #EFDDD6;
        }

        .sg-page {
          font-family: 'Nunito', sans-serif;
          background: var(--cream);
          color: var(--ink);
          min-height: 100vh;
        }

        /* ── NAV ── */
        .sg-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 40px;
          background: rgba(252,246,239,0.92);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--line);
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .sg-nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .sg-nav-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          object-fit: cover;
        }
        .sg-nav-wordmark {
          font-family: 'Fraunces', serif;
          font-weight: 700;
          font-size: 20px;
          color: var(--plum);
          letter-spacing: -0.4px;
        }
        .sg-nav-links {
          display: flex;
          align-items: center;
          gap: 24px;
        }
        .sg-nav-link {
          font-size: 14px;
          font-weight: 600;
          color: var(--ink-soft);
          text-decoration: none;
          transition: color 0.2s;
        }
        .sg-nav-link:hover { color: var(--plum); }
        .sg-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--plum);
          color: #fff;
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          font-size: 15px;
          padding: 10px 22px;
          border-radius: 50px;
          text-decoration: none;
          transition: background 0.2s, transform 0.15s;
          border: none;
          cursor: pointer;
        }
        .sg-btn-primary:hover {
          background: var(--plum-soft);
          transform: translateY(-1px);
        }

        /* ── HERO ── */
        .sg-hero {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 40px;
          max-width: 1160px;
          margin: 0 auto;
          padding: 56px 32px 0;
        }
        .sg-hero-copy { padding-bottom: 56px; }
        .sg-hero-eyebrow {
          font-size: 14px;
          font-weight: 800;
          letter-spacing: 0.4px;
          color: var(--plum-soft);
          margin-bottom: 16px;
        }
        .sg-hero-title {
          font-family: 'Fraunces', serif;
          font-weight: 700;
          font-size: clamp(34px, 4vw, 52px);
          text-wrap: balance;
          line-height: 1.06;
          letter-spacing: -1.2px;
          color: var(--ink);
          margin-bottom: 20px;
        }
        .sg-hero-title span { color: var(--plum); }
        .sg-hero-sub {
          font-size: 18px;
          line-height: 1.6;
          color: var(--ink-soft);
          max-width: 500px;
          margin-bottom: 28px;
        }
        .sg-hero-ctas { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 20px; }
        .sg-hero-ticks { display: flex; flex-wrap: wrap; gap: 6px 18px; list-style: none; padding: 0; margin: 0; font-size: 14.5px; font-weight: 700; color: var(--ink-soft); }
        .sg-hero-ticks li::before { content: '✓'; color: var(--sage-deep, #5E8262); margin-right: 6px; font-weight: 900; }
        .sg-hero-phones {
          position: relative;
          height: 560px;
          overflow: hidden;
        }
        .sg-hero-phones::after {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: 0;
          height: 110px;
          z-index: 3;
          background: linear-gradient(to bottom, rgba(252,246,239,0), rgb(252,246,239));
        }
        .sg-hero-phone {
          position: absolute;
          width: 300px;
          height: auto;
        }
        .sg-hero-phone-front { left: 0; top: 24px; z-index: 2; }
        .sg-hero-phone-back { left: 200px; top: 84px; z-index: 1; width: 250px; }
        .sg-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--plum);
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          font-size: 15px;
          padding: 10px 22px;
          border-radius: 50px;
          text-decoration: none;
          border: 2px solid var(--plum-tint);
          transition: border-color 0.2s, background 0.2s, transform 0.15s;
        }
        .sg-btn-ghost:hover { border-color: var(--plum); background: var(--plum-tint); }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        /* ── STATS BAR ── */
        .sg-facts {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          max-width: 1096px;
          margin: 8px auto 0;
          border-top: 1px solid var(--plum-tint);
          border-bottom: 1px solid var(--plum-tint);
        }
        .sg-fact { padding: 22px 20px; border-left: 1px solid var(--plum-tint); }
        .sg-fact:first-child { border-left: none; }
        .sg-fact b { display: block; font-family: 'Fraunces', serif; font-size: 22px; color: var(--plum); margin-bottom: 4px; }
        .sg-fact span { font-size: 14.5px; line-height: 1.45; color: var(--ink-soft); }

        /* ── SECTION ── */
        .sg-section {
          padding: 96px 24px;
        }
        .sg-section-inner {
          max-width: 1100px;
          margin: 0 auto;
        }
        .sg-section-tag {
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--rose-deep);
          margin-bottom: 12px;
          display: block;
        }
        .sg-section-title {
          font-family: 'Fraunces', serif;
          font-weight: 700;
          font-size: clamp(32px, 4vw, 48px);
          line-height: 1.1;
          letter-spacing: -0.8px;
          color: var(--ink);
          margin-bottom: 16px;
        }
        .sg-section-sub {
          font-size: 17px;
          line-height: 1.7;
          color: var(--ink-soft);
          max-width: 560px;
          margin-bottom: 56px;
        }

        /* ── APP SCREENS ── */
        .sg-screens { display: flex; gap: 22px; overflow-x: auto; padding: 8px 4px 20px; scroll-snap-type: x mandatory; }
        .sg-screen { flex: 0 0 auto; width: 240px; margin: 0; scroll-snap-align: start; }
        .sg-screen img { display: block; width: 100%; height: auto; border-radius: 26px; border: 1px solid var(--line, #EFDDD6); box-shadow: 0 14px 34px rgba(90,42,76,0.14); }
        .sg-screen figcaption { font-size: 13px; line-height: 1.5; color: var(--ink-soft); margin-top: 10px; text-align: center; }

        /* ── FEATURES GRID ── */
        .sg-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
        }
        .sg-feature-card {
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 20px;
          padding: 28px;
          transition: box-shadow 0.2s, transform 0.2s;
        }
        .sg-feature-card:hover {
          box-shadow: 0 12px 40px rgba(90,42,76,0.1);
          transform: translateY(-3px);
        }
        .sg-feature-emoji {
          font-size: 32px;
          margin-bottom: 14px;
          display: block;
        }
        .sg-feature-title {
          font-family: 'Fraunces', serif;
          font-weight: 600;
          font-size: 18px;
          color: var(--ink);
          margin-bottom: 8px;
        }
        .sg-feature-desc {
          font-size: 14px;
          line-height: 1.65;
          color: var(--ink-soft);
        }

        /* ── FREE VS PLUS ── */
        .sg-alt {
          background: var(--blush);
        }
        .sg-table-wrap {
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid var(--line);
          background: #fff;
        }
        .sg-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 15px;
        }
        .sg-table thead {
          background: var(--plum);
          color: #fff;
        }
        .sg-table thead th {
          padding: 18px 24px;
          text-align: center;
          font-family: 'Fraunces', serif;
          font-weight: 700;
          font-size: 18px;
          letter-spacing: -0.3px;
        }
        .sg-table thead th:first-child {
          text-align: left;
        }
        .sg-table tbody tr {
          border-top: 1px solid var(--line);
          transition: background 0.15s;
        }
        .sg-table tbody tr:hover {
          background: var(--petal);
        }
        .sg-table tbody td {
          padding: 14px 24px;
          color: var(--ink-soft);
        }
        .sg-table tbody td:not(:first-child) {
          text-align: center;
        }
        .sg-check { color: var(--sage-deep); font-size: 18px; }
        .sg-dash { color: var(--ink-faint); font-size: 18px; }

        /* ── BRAND STORY ── */
        .sg-brand-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
        }
        .sg-brand-img-wrap {
          position: relative;
          display: flex;
          justify-content: center;
        }
        .sg-brand-mark {
          width: 280px;
          height: 280px;
          object-fit: contain;
          filter: drop-shadow(0 20px 60px rgba(90,42,76,0.2));
          animation: gentle-spin 20s linear infinite;
        }
        @keyframes gentle-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .sg-brand-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 340px;
          height: 340px;
          background: radial-gradient(circle, rgba(232,146,142,0.25) 0%, transparent 70%);
          pointer-events: none;
          border-radius: 50%;
        }

        /* ── QUOTES ── */
        .sg-quotes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
        .sg-quote-card {
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 20px;
          padding: 28px;
          position: relative;
        }
        .sg-quote-stars {
          color: var(--champagne);
          font-size: 16px;
          margin-bottom: 12px;
          letter-spacing: 2px;
        }
        .sg-quote-text {
          font-family: 'Fraunces', serif;
          font-style: italic;
          font-size: 16px;
          line-height: 1.7;
          color: var(--ink);
          margin-bottom: 16px;
        }
        .sg-quote-author {
          font-size: 13px;
          font-weight: 700;
          color: var(--ink-soft);
          text-transform: uppercase;
          letter-spacing: 0.8px;
        }

        /* ── MILESTONES + FAQ ── */
        .sg-milestones-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
        }
        .sg-milestone {
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 20px;
          padding: 24px;
        }
        .sg-milestone-when {
          font-family: 'Fraunces', serif;
          font-weight: 700;
          font-size: 24px;
          color: var(--plum);
          margin-bottom: 6px;
        }
        .sg-milestone-note {
          font-size: 14px;
          line-height: 1.6;
          color: var(--ink-soft);
        }
        .sg-faq-list {
          max-width: 760px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .sg-faq-item {
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 16px;
          padding: 20px 24px;
        }
        .sg-faq-item summary {
          cursor: pointer;
          font-family: 'Fraunces', serif;
          font-weight: 600;
          font-size: 18px;
          color: var(--ink);
        }
        .sg-faq-item p {
          margin-top: 12px;
          font-size: 15px;
          line-height: 1.7;
          color: var(--ink-soft);
        }

        /* ── CTA BOTTOM ── */
        .sg-cta-section {
          background: linear-gradient(135deg, var(--plum) 0%, #8B3A6E 100%);
          padding: 96px 24px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .sg-cta-section::before {
          content: '';
          position: absolute;
          top: -100px;
          right: -100px;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .sg-cta-section::after {
          content: '';
          position: absolute;
          bottom: -80px;
          left: -80px;
          width: 350px;
          height: 350px;
          background: radial-gradient(circle, rgba(232,146,142,0.15) 0%, transparent 70%);
          pointer-events: none;
        }
        .sg-cta-title {
          font-family: 'Fraunces', serif;
          font-weight: 700;
          font-size: clamp(36px, 5vw, 58px);
          letter-spacing: -1px;
          color: #fff;
          margin-bottom: 16px;
          position: relative;
          z-index: 1;
        }
        .sg-cta-sub {
          font-size: 18px;
          color: rgba(255,255,255,0.75);
          max-width: 480px;
          margin: 0 auto 40px;
          line-height: 1.65;
          position: relative;
          z-index: 1;
        }
        .sg-cta-actions {
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
          position: relative;
          z-index: 1;
        }
        .sg-btn-white {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fff;
          color: var(--plum);
          font-family: 'Nunito', sans-serif;
          font-weight: 800;
          font-size: 16px;
          padding: 14px 28px;
          border-radius: 50px;
          text-decoration: none;
          transition: opacity 0.2s, transform 0.15s;
        }
        .sg-btn-white:hover {
          opacity: 0.92;
          transform: translateY(-2px);
        }
        .sg-btn-white-ghost {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          color: #fff;
          font-family: 'Nunito', sans-serif;
          font-weight: 700;
          font-size: 15px;
          padding: 14px 28px;
          border-radius: 50px;
          text-decoration: none;
          border: 2px solid rgba(255,255,255,0.4);
          transition: border-color 0.2s, transform 0.15s;
        }
        .sg-btn-white-ghost:hover {
          border-color: #fff;
          transform: translateY(-2px);
        }

        /* ── FOOTER ── */
        .sg-footer {
          background: var(--ink);
          padding: 48px 40px 32px;
          color: rgba(255,255,255,0.55);
        }
        .sg-footer-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .sg-footer-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 32px;
        }
        .sg-footer-brand {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .sg-footer-wordmark {
          font-family: 'Fraunces', serif;
          font-weight: 700;
          font-size: 18px;
          color: #fff;
          letter-spacing: -0.4px;
        }
        .sg-footer-links {
          display: flex;
          gap: 28px;
          flex-wrap: wrap;
          align-items: center;
        }
        .sg-footer-link {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          transition: color 0.2s;
        }
        .sg-footer-link:hover { color: #fff; }
        .sg-footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          font-size: 13px;
        }
        .sg-footer-email a {
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          font-weight: 600;
        }
        .sg-footer-email a:hover { color: #fff; }


        /* ── SECTIONS (2026-11-13 rebuild) ── */
        .sg-row { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: center; padding: 40px 0; border-top: 1px solid var(--plum-tint); }
        .sg-row:first-child { border-top: none; padding-top: 0; }
        .sg-row-flip .sg-row-copy { order: 2; }
        .sg-row-text { font-size: 17px; line-height: 1.7; color: var(--ink-soft); margin-bottom: 18px; max-width: 500px; }
        .sg-ticks { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 6px 18px; font-size: 15px; font-weight: 700; color: var(--ink); }
        .sg-ticks li::before { content: '✓'; color: var(--sage-deep); margin-right: 7px; font-weight: 900; }
        .sg-ticks-col { flex-direction: column; gap: 10px; font-weight: 600; }
        .sg-row-media { position: relative; height: 470px; overflow: hidden; display: flex; justify-content: center; }
        .sg-row-media::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 90px; background: linear-gradient(to bottom, rgba(252,246,239,0), var(--cream)); }
        .sg-row-phone { width: 300px; height: auto; }
        .sg-row-pair .sg-row-phone { position: absolute; width: 250px; }
        .sg-pair-back { left: calc(50% - 250px); top: 0; }
        .sg-pair-front { left: calc(50% - 20px); top: 50px; }
        .sg-alt .sg-row-media::after { background: linear-gradient(to bottom, rgba(249,232,227,0), var(--blush)); }
        .sg-plans { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; max-width: 820px; margin-top: 32px; }
        .sg-plan { background: #fff; border: 1px solid var(--line); border-radius: 20px; padding: 28px; }
        .sg-plan-plus { border: 2px solid var(--plum); }
        .sg-plan-name { font-family: 'Fraunces', serif; font-size: 26px; font-weight: 700; color: var(--plum); }
        .sg-plan-price { font-size: 15px; font-weight: 700; color: var(--ink-soft); margin: 4px 0 18px; }
        .sg-fine { margin-top: 16px; font-size: 14px; color: var(--ink-soft); }
        .sg-privacy { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }
        .sg-privacy-list { margin: 0; }
        .sg-privacy-list div { padding: 16px 0; border-top: 1px solid var(--plum-tint); }
        .sg-privacy-list div:first-child { border-top: none; padding-top: 4px; }
        .sg-privacy-list dt { font-weight: 800; color: var(--ink); font-size: 17px; }
        .sg-privacy-list dd { margin: 4px 0 0; color: var(--ink-soft); font-size: 15.5px; line-height: 1.5; }
        .sg-guide-list { margin-top: 24px; border-top: 1px solid var(--plum-tint); }
        .sg-guide-row { display: grid; grid-template-columns: 1fr 1.4fr; gap: 24px; padding: 16px 0; border-bottom: 1px solid var(--plum-tint); text-decoration: none; }
        .sg-guide-title { font-weight: 800; color: var(--plum); font-size: 16.5px; }
        .sg-guide-dek { color: var(--ink-soft); font-size: 15px; line-height: 1.5; }
        .sg-guide-row:hover .sg-guide-title { text-decoration: underline; }
        @media (max-width: 768px) {
          .sg-section { padding: 64px 20px; }
          .sg-row, .sg-privacy { grid-template-columns: 1fr; gap: 24px; }
          .sg-row-flip .sg-row-copy { order: 0; }
          .sg-row-media { height: 380px; }
          .sg-row-phone { width: 240px; }
          .sg-row-pair .sg-row-phone { width: 200px; }
          .sg-pair-back { left: calc(50% - 190px); }
          .sg-pair-front { left: calc(50% - 10px); top: 40px; }
          .sg-plans { grid-template-columns: 1fr; }
          .sg-guide-row { grid-template-columns: 1fr; gap: 4px; }
        }
        /* ── RESPONSIVE ── */
        @media (max-width: 768px) {
          .sg-nav { padding: 16px 20px; }
          .sg-nav-links { display: none; }
          .sg-hero { grid-template-columns: 1fr; gap: 8px; padding: 36px 20px 0; text-align: center; }
          .sg-hero-copy { padding-bottom: 8px; }
          .sg-hero-sub { margin-left: auto; margin-right: auto; font-size: 17px; }
          .sg-hero-ctas, .sg-hero-ticks, .sg-hero .ssb { justify-content: center; }
          .sg-hero-phones { height: 400px; max-width: 360px; width: 100%; margin: 0 auto; }
          .sg-hero-phone { width: 220px; }
          .sg-hero-phone-front { left: 0; top: 16px; }
          .sg-hero-phone-back { left: auto; right: 0; top: 60px; width: 200px; }
          .sg-facts { grid-template-columns: 1fr 1fr; margin: 0 20px; }
          .sg-fact { padding: 16px 12px; }
          .sg-fact:nth-child(3) { border-left: none; }
          .sg-fact:nth-child(n+3) { border-top: 1px solid var(--plum-tint); }
          .sg-brand-section { grid-template-columns: 1fr; }
          .sg-brand-mark { width: 200px; height: 200px; }
          .sg-footer-top { flex-direction: column; }
          .sg-footer-bottom { flex-direction: column; text-align: center; }
        }
      `}</style>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="sg-page">
        {/* NAV */}
        <nav className="sg-nav">
          <a href={home} className="sg-nav-brand">
            <Image src="/sobergirl-icon.png" alt="Sober Girl" width={36} height={36} className="sg-nav-icon" style={{ borderRadius: 10 }} />
            <span className="sg-nav-wordmark">sober girl</span>
          </a>
          <div className="sg-nav-links">
            <a href="#how" className="sg-nav-link">{c.nav.how}</a>
            <a href="#pricing" className="sg-nav-link">{c.nav.pricing}</a>
            <a href="#privacy" className="sg-nav-link">{c.nav.privacy}</a>
            {guides.length > 0 && <a href="#guides" className="sg-nav-link">{c.nav.guides}</a>}
            <a href="#faq" className="sg-nav-link">{c.nav.faq}</a>
            <a href="/sobergirl/support" className="sg-nav-link">{c.nav.support}</a>
          </div>
          <GetAppButton campaign="landing-nav" className="sg-btn-primary" id="hero-cta-nav" />
        </nav>

        {/* HERO */}
        <section className="sg-hero">
          <div className="sg-hero-copy">
            <p className="sg-hero-eyebrow">{c.hero.eyebrow}</p>
            <h1 className="sg-hero-title">
              {c.hero.h1a}<br />
              <span>{c.hero.h1b}</span>
            </h1>
            <p className="sg-hero-sub">{c.hero.sub}</p>
            <div className="sg-hero-ctas">
              <StoreBadges playUrl={PLAY_STORE_URL} appStoreUrl={APP_STORE_URL || undefined} lang={lang} />
            </div>
            <ul className="sg-hero-ticks">
              {c.hero.ticks.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          <div className="sg-hero-phones">
            <Image src="/sobergirl/hero-phone-sos.webp" alt={c.hero.altSos} width={610} height={1128} className="sg-hero-phone sg-hero-phone-back" sizes="(max-width: 768px) 200px, 250px" />
            <Image src="/sobergirl/hero-phone-home.webp" alt={c.hero.altHome} width={610} height={1128} className="sg-hero-phone sg-hero-phone-front" sizes="(max-width: 768px) 220px, 300px" priority />
          </div>
        </section>

        {/* FACTS STRIP */}
        <div className="sg-facts">
          {c.facts.map(([b, t]) => <div key={b} className="sg-fact"><b>{b}</b><span>{t}</span></div>)}
        </div>

        {/* HOW IT WORKS: the three things people open the app for */}
        <section className="sg-section" id="how">
          <div className="sg-section-inner">
            {[
              { r: c.sos, flip: false, media: <Image src="/sobergirl/hero-phone-sos.webp" alt={c.sos.alt} width={610} height={1128} sizes="(max-width: 768px) 240px, 300px" className="sg-row-phone" /> },
              { r: c.tree, flip: true, media: <Image src="/sobergirl/hero-phone-tree.webp" alt={c.tree.alt} width={610} height={1127} sizes="(max-width: 768px) 240px, 300px" className="sg-row-phone" /> },
              {
                r: c.ms,
                flip: false,
                pair: true,
                media: (
                  <>
                    <Image src="/sobergirl/hero-phone-milestones.webp" alt={c.ms.altMs} width={610} height={1127} sizes="(max-width: 768px) 200px, 260px" className="sg-row-phone sg-pair-back" />
                    <Image src="/sobergirl/hero-phone-share.webp" alt={c.ms.altShare} width={610} height={1128} sizes="(max-width: 768px) 200px, 260px" className="sg-row-phone sg-pair-front" />
                  </>
                ),
              },
            ].map(({ r, flip, pair, media }) => (
              <div key={r.tag} className={`sg-row${flip ? ' sg-row-flip' : ''}`}>
                <div className="sg-row-copy">
                  <span className="sg-section-tag">{r.tag}</span>
                  <h2 className="sg-section-title">{r.h2}</h2>
                  <p className="sg-row-text">{r.text}</p>
                  <ul className="sg-ticks">{r.ticks.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
                <div className={`sg-row-media${pair ? ' sg-row-pair' : ''}`}>{media}</div>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section className="sg-section sg-alt" id="pricing">
          <div className="sg-section-inner">
            <span className="sg-section-tag">{c.pricing.tag}</span>
            <h2 className="sg-section-title">{c.pricing.h2}</h2>
            <div className="sg-plans">
              <div className="sg-plan">
                <div className="sg-plan-name">{c.pricing.free}</div>
                <div className="sg-plan-price">{c.pricing.freePrice}</div>
                <ul className="sg-ticks sg-ticks-col">{c.pricing.freeItems.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className="sg-plan sg-plan-plus">
                <div className="sg-plan-name">{c.pricing.plus}</div>
                <div className="sg-plan-price">{c.pricing.plusSub}</div>
                <ul className="sg-ticks sg-ticks-col">{c.pricing.plusItems.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </div>
            <p className="sg-fine">{c.pricing.fine}</p>
          </div>
        </section>

        {/* PRIVACY */}
        <section className="sg-section" id="privacy">
          <div className="sg-section-inner sg-privacy">
            <div>
              <span className="sg-section-tag">{c.privacy.tag}</span>
              <h2 className="sg-section-title">{c.privacy.h2}</h2>
              <p className="sg-row-text">{c.privacy.text}</p>
            </div>
            <dl className="sg-privacy-list">
              {c.privacy.items.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
            </dl>
          </div>
        </section>

        {/* GUIDES (English and German only: the other languages have no guides yet) */}
        {c.guides && guides.length > 0 && (
          <section className="sg-section sg-alt" id="guides">
            <div className="sg-section-inner">
              <span className="sg-section-tag">{c.guides.tag}</span>
              <h2 className="sg-section-title">{c.guides.h2}</h2>
              <div className="sg-guide-list">
                {guides.map((g) => (
                  <Link key={g.href} href={g.href} className="sg-guide-row">
                    <span className="sg-guide-title">{g.h1}</span>
                    <span className="sg-guide-dek">{g.dek}</span>
                  </Link>
                ))}
              </div>
              {lang === 'en' && (
                <p style={{ marginTop: 24 }}>
                  <Link href="/sobergirl/guides" className="sg-btn-ghost" id="all-guides">{c.guides.all} ({ARTICLES.length}) →</Link>
                </p>
              )}
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="sg-section" id="faq">
          <div className="sg-section-inner">
            <span className="sg-section-tag">{c.faq.tag}</span>
            <h2 className="sg-section-title">{c.faq.h2}</h2>
            <div className="sg-faq-list">
              {c.faq.items.map((f) => (
                <details key={f.q} className="sg-faq-item">
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BOTTOM */}
        <section className="sg-cta-section">
          <h2 className="sg-cta-title">{c.cta.h2}</h2>
          <p className="sg-cta-sub">{c.cta.sub}</p>
          <div className="sg-cta-actions">
            <StoreBadges playUrl={PLAY_STORE_URL} appStoreUrl={APP_STORE_URL || undefined} lang={lang} center />
          </div>
        </section>

        {/* FOOTER */}
        <footer className="sg-footer">
          <div className="sg-footer-inner">
            <div className="sg-footer-top">
              <div>
                <div className="sg-footer-brand" style={{ marginBottom: 8 }}>
                  <Image src="/sobergirl-icon.png" alt="Sober Girl" width={28} height={28} style={{ borderRadius: 8 }} />
                  <span className="sg-footer-wordmark">sober girl</span>
                </div>
                <p style={{ fontSize: 14, maxWidth: 300, lineHeight: 1.7 }}>
                  {c.footer.tagline}{' '}
                  <a href="https://shipailab.com" style={{ color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}>ShipAI Lab</a>.
                </p>
              </div>
              <div className="sg-footer-links">
                <a href="/sobergirl/privacy-policy" className="sg-footer-link" id="footer-privacy">{c.footer.privacy}</a>
                <a href="/sobergirl/terms-of-service" className="sg-footer-link" id="footer-terms">{c.footer.terms}</a>
                <a href="https://shipailab.com" className="sg-footer-link" id="footer-shipai">ShipAI Lab</a>
              </div>
            </div>
            <div className="sg-footer-bottom">
              <span>© {new Date().getFullYear()} Ship AI Solutions, LLC.</span>
              <span className="sg-footer-email">
                {c.footer.questions}{' '}
                <a href="mailto:integrateopenai@gmail.com">integrateopenai@gmail.com</a>
              </span>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
