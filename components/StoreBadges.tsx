'use client';

import { useEffect, useState } from 'react';

type Lang = 'en' | 'fr' | 'pl' | 'de' | 'es' | 'it' | 'nl' | 'pt';

const T: Record<Lang, { play: string; app: string; soonSmall: string; soonBig: string; playAria: string; appAria: string }> = {
  en: { play: 'GET IT ON', app: 'DOWNLOAD ON THE', soonSmall: 'COMING SOON', soonBig: 'Stay tuned', playAria: 'Get it on Google Play', appAria: 'Download on the App Store' },
  fr: { play: 'DISPONIBLE SUR', app: 'TÉLÉCHARGER SUR', soonSmall: 'BIENTÔT', soonBig: 'Disponible bientôt', playAria: 'Disponible sur Google Play', appAria: "Télécharger sur l'App Store" },
  de: { play: 'JETZT BEI', app: 'LADEN IM', soonSmall: 'BALD', soonBig: 'Bald verfügbar', playAria: 'Jetzt bei Google Play', appAria: 'Laden im App Store' },
  es: { play: 'DISPONIBLE EN', app: 'DESCARGAR EN EL', soonSmall: 'PRÓXIMAMENTE', soonBig: 'Muy pronto', playAria: 'Disponible en Google Play', appAria: 'Descargar en el App Store' },
  it: { play: 'DISPONIBILE SU', app: 'SCARICA SU', soonSmall: 'IN ARRIVO', soonBig: 'A breve', playAria: 'Disponibile su Google Play', appAria: "Scarica su App Store" },
  nl: { play: 'ONTDEK HET OP', app: 'DOWNLOAD IN DE', soonSmall: 'BINNENKORT', soonBig: 'Bijna beschikbaar', playAria: 'Ontdek het op Google Play', appAria: 'Download in de App Store' },
  pt: { play: 'DISPONÍVEL NO', app: 'BAIXAR NA', soonSmall: 'EM BREVE', soonBig: 'Disponível em breve', playAria: 'Disponível no Google Play', appAria: 'Baixar na App Store' },
  pl: { play: 'DOSTĘPNE W', app: 'POBIERZ W', soonSmall: 'WKRÓTCE', soonBig: 'Już niedługo', playAria: 'Dostępne w Google Play', appAria: 'Pobierz w App Store' },
};

const CSS = `
.ssb { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.ssb.center { justify-content: center; }
.ssb-btn { display: inline-flex; align-items: center; gap: 10px; min-width: 168px; background: #000; color: #fff; border: 1px solid #a6a6a6; border-radius: 10px; padding: 7px 18px 7px 12px; text-decoration: none; cursor: pointer; font: inherit; text-align: left; transition: transform .15s; }
.ssb-btn:hover { transform: translateY(-2px); }
.ssb-btn:focus-visible { outline: 3px solid #4d8bff; outline-offset: 3px; }
.ssb-btn span { display: flex; flex-direction: column; line-height: 1.1; }
.ssb-btn small { font-size: 10px; font-weight: 600; letter-spacing: .5px; }
.ssb-btn strong { font-size: 22px; font-weight: 600; letter-spacing: -.2px; }
`;

function PlayLogo() {
  return (
    <svg viewBox="0 0 512 512" width="30" height="30" aria-hidden="true">
      <path fill="#00d7fe" d="M34 14c-6 6-10 15-10 27v430c0 12 4 21 10 27l1 1 241-241v-6L35 13z" />
      <path fill="#ffce00" d="M356 336l-80-80v-6l80-80 2 1 95 54c27 15 27 40 0 55l-95 54z" />
      <path fill="#f6495a" d="M358 335l-82-82L34 495c9 10 24 11 41 1z" />
      <path fill="#00f076" d="M358 171L75 16C58 6 43 7 34 17l242 242z" />
    </svg>
  );
}

function AppleLogo() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="#fff">
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  );
}

function Badge({ href, logo, small, big, aria, lang }: { href?: string; logo: React.ReactNode; small: string; big: string; aria: string; lang: Lang }) {
  const [soon, setSoon] = useState(false);
  useEffect(() => {
    if (!soon) return;
    const t = setTimeout(() => setSoon(false), 2600);
    return () => clearTimeout(t);
  }, [soon]);

  if (href) {
    return (
      <a href={href} className="ssb-btn" target="_blank" rel="noopener noreferrer" aria-label={aria}>
        {logo}
        <span><small>{small}</small><strong>{big}</strong></span>
      </a>
    );
  }
  return (
    <button type="button" className="ssb-btn" onClick={() => setSoon(true)} aria-live="polite" aria-label={`${aria} (${T[lang].soonSmall.toLowerCase()})`}>
      {logo}
      <span>
        <small>{soon ? T[lang].soonSmall : small}</small>
        <strong>{soon ? T[lang].soonBig : big}</strong>
      </span>
    </button>
  );
}

/** Google Play + App Store badges. A store without a URL shows "coming soon" when clicked instead of linking. */
export default function StoreBadges({ playUrl, appStoreUrl, lang = 'en', center = false }: { playUrl?: string; appStoreUrl?: string; lang?: Lang; center?: boolean }) {
  const t = T[lang];
  return (
    <div className={`ssb${center ? ' center' : ''}`}>
      <style>{CSS}</style>
      <Badge href={playUrl} logo={<PlayLogo />} small={t.play} big="Google Play" aria={t.playAria} lang={lang} />
      <Badge href={appStoreUrl} logo={<AppleLogo />} small={t.app} big="App Store" aria={t.appAria} lang={lang} />
    </div>
  );
}
