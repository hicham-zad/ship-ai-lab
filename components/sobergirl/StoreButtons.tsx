import { APP_STORE_URL, PLAY_STORE_URL, playUrlFor } from '@/data/sobergirl/config';

const LABELS = {
  en: { play: '▶ Get it on Google Play', appStore: 'Download on the App Store', soon: 'App Store · Coming soon' },
  de: { play: '▶ Jetzt bei Google Play', appStore: 'Laden im App Store', soon: 'App Store · Bald verfügbar' },
};

/** Google Play and App Store links; the App Store button shows "coming soon" if APP_STORE_URL is unset. */
export default function StoreButtons({ light = false, campaign, lang = 'en' }: { light?: boolean; campaign?: string; lang?: 'en' | 'de' }) {
  const play = campaign ? playUrlFor(campaign) : PLAY_STORE_URL;
  const l = LABELS[lang];
  return (
    <div className="sga-stores">
      <a href={play} className={`sga-btn${light ? ' sga-btn-light' : ''}`} target="_blank" rel="noopener noreferrer">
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
