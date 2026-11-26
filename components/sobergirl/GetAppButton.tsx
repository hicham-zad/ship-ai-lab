'use client';

import { useEffect, useState } from 'react';
import { APP_STORE_URL, playUrlFor } from '@/data/sobergirl/config';

const LABELS = {
  en: { get: 'Get the app', play: 'Google Play', ios: 'App Store', playAria: 'Get Sober Girl on Google Play', iosAria: 'Get Sober Girl on the App Store', getAria: 'Get the Sober Girl app' },
  de: { get: 'App holen', play: 'Google Play', ios: 'App Store', playAria: 'Sober Girl bei Google Play holen', iosAria: 'Sober Girl im App Store holen', getAria: 'Die Sober-Girl-App holen' },
};

// Store logos, same artwork as the badges on the landing page.
const PlayIcon = () => (
  <svg className="ga-ic" viewBox="0 0 512 512" aria-hidden="true">
    <path fill="#00d7fe" d="M34 14c-6 6-10 15-10 27v430c0 12 4 21 10 27l1 1 241-241v-6L35 13z" />
    <path fill="#ffce00" d="M356 336l-80-80v-6l80-80 2 1 95 54c27 15 27 40 0 55l-95 54z" />
    <path fill="#f6495a" d="M358 335l-82-82L34 495c9 10 24 11 41 1z" />
    <path fill="#00f076" d="M358 171L75 16C58 6 43 7 34 17l242 242z" />
  </svg>
);
const AppleIcon = () => (
  <svg className="ga-ic" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
  </svg>
);

const CSS = `
.sga-getapp{display:inline-flex;gap:8px;align-items:center;flex-wrap:nowrap}
.sga-getapp a{white-space:nowrap}
.sga-getapp .ga-ic{width:18px;height:18px;flex:none}
@media (max-width:520px){
  .sga-getapp.both .ga-txt{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  .sga-getapp.both a{padding-left:12px!important;padding-right:12px!important}
  .sga-getapp.both .ga-ic{width:20px;height:20px}
}
`;

type Os = 'ios' | 'android' | 'other';

function detect(): Os {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return 'android';
  // iPadOS reports itself as a Mac, so a touch screen on a "Mac" means an iPad.
  if (/iphone|ipad|ipod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  return 'other';
}

/**
 * Header and sticky-bar CTA that reaches both stores. A phone goes straight to its own store with one
 * "Get the app" button; a desktop browser (and the server render) shows Google Play and App Store side by side,
 * as icon-only buttons on very narrow screens.
 */
export default function GetAppButton({ campaign, className = 'sga-btn', lang = 'en', id }: { campaign: string; className?: string; lang?: 'en' | 'de'; id?: string }) {
  const [os, setOs] = useState<Os>('other');
  useEffect(() => {
    const t = setTimeout(() => setOs(detect()), 0);
    return () => clearTimeout(t);
  }, []);
  const l = LABELS[lang];
  const play = playUrlFor(campaign);
  const link = { target: '_blank', rel: 'noopener noreferrer' } as const;

  const single = os === 'android' || (os === 'ios' && !APP_STORE_URL) ? 'android' : os === 'ios' ? 'ios' : null;
  if (single) {
    return (
      <span className="sga-getapp">
        <style>{CSS}</style>
        <a id={id} href={single === 'ios' ? (APP_STORE_URL as string) : play} className={className} aria-label={l.getAria} {...link}>
          {single === 'ios' ? <AppleIcon /> : <PlayIcon />}
          <span className="ga-txt">{l.get}</span>
        </a>
      </span>
    );
  }
  return (
    <span className="sga-getapp both">
      <style>{CSS}</style>
      <a id={id} href={play} className={className} aria-label={l.playAria} {...link}>
        <PlayIcon />
        <span className="ga-txt">{l.play}</span>
      </a>
      {APP_STORE_URL && (
        <a href={APP_STORE_URL} className={className} aria-label={l.iosAria} {...link}>
          <AppleIcon />
          <span className="ga-txt">{l.ios}</span>
        </a>
      )}
    </span>
  );
}
