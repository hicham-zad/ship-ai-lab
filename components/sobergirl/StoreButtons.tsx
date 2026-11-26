import { APP_STORE_URL, PLAY_STORE_URL, playUrlFor } from '@/data/sobergirl/config';

const LABELS = {
  en: { play: 'Get it on Google Play', appStore: 'Download on the App Store', soon: 'App Store · Coming soon' },
  de: { play: 'Jetzt bei Google Play', appStore: 'Laden im App Store', soon: 'App Store · Bald verfügbar' },
};

/** Google Play and App Store links; the App Store button shows "coming soon" if APP_STORE_URL is unset. */
export default function StoreButtons({ light = false, campaign, lang = 'en' }: { light?: boolean; campaign?: string; lang?: 'en' | 'de' }) {
  const play = campaign ? playUrlFor(campaign) : PLAY_STORE_URL;
  const l = LABELS[lang];
  return (
    <div className="sga-stores">
      <a href={play} className={`sga-btn${light ? ' sga-btn-light' : ''}`} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 512 512" width="18" height="18" aria-hidden="true">
          <path fill="#00d7fe" d="M34 14c-6 6-10 15-10 27v430c0 12 4 21 10 27l1 1 241-241v-6L35 13z" />
          <path fill="#ffce00" d="M356 336l-80-80v-6l80-80 2 1 95 54c27 15 27 40 0 55l-95 54z" />
          <path fill="#f6495a" d="M358 335l-82-82L34 495c9 10 24 11 41 1z" />
          <path fill="#00f076" d="M358 171L75 16C58 6 43 7 34 17l242 242z" />
        </svg>
        {l.play}
      </a>
      {APP_STORE_URL ? (
        <a href={APP_STORE_URL} className={`sga-btn${light ? ' sga-btn-light' : ''}`} target="_blank" rel="noopener noreferrer">
          {l.appStore}
        </a>
      ) : (
        <span className={`sga-soon${light ? ' on-dark' : ''}`} aria-disabled="true">
          {l.soon}
        </span>
      )}
    </div>
  );
}
