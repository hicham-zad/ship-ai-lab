import type { Article, Shot } from './articles';

// German day pages, wave 15 (2026-11-13): "double down on what works". Our German pages rank #8-10 for
// "N tage ohne alkohol leberwerte" (GSC). Keyword Planner DE (13 Nov 2026): 3 tag ohne alkohol 880,
// 3 tage ohne alkohol leberwerte 590, 4 tage ohne alkohol was passiert im körper 880, 4 tag ohne alkohol 720,
// 10 tage ohne alkohol 720, 10 tage ohne alkohol leberwerte 480, 2 tag ohne alkohol 590.
// SERP (13 Nov 2026): news and Dry-January articles about a month; nobody answers exactly day 2, 3, 4 or 10,
// and the leberwerte answers are vague. Same sources and wording as the existing German day pages.

export const SHOT_SOS: Shot = { file: 'sos', alt: 'Craving-SOS in der Sober-Girl-App mit Atemübung und Timer, englische Oberfläche', title: 'Craving-SOS', caption: 'Für die Stunde, in der du sonst trinkst. Beispieldaten, App auf Englisch.' };
export const SHOT_HOME: Shot = { file: 'home', alt: 'Startbildschirm der Sober-Girl-App mit Tageszähler, Check-in und gespartem Geld, englische Oberfläche', title: 'Tageszähler', caption: 'Tage und gespartes Geld auf einen Blick. Beispieldaten, App auf Englisch.' };

export const SAFETY = {
  t: 'callout' as const,
  kind: 'safety' as const,
  title: 'Wann du sofort Hilfe brauchst',
  x: 'Wer täglich oder viel trinkt, sollte vor dem Aufhören mit einer Ärztin oder einem Arzt sprechen. Bei Krampfanfällen, Fieber, starker Verwirrtheit, Halluzinationen oder unregelmäßigem Herzschlag gilt: Notruf 112 [[medline]]. Rat bekommst du bei der Sucht & Drogen Hotline unter 01806 313031, täglich von 8 bis 24 Uhr [[bioeg]].',
};
export const APP_CTA = (title: string) => ({
  t: 'cta' as const,
  title,
  x: 'Sober Girl zählt deine Tage und dein gespartes Geld, fragt einmal am Tag nach deiner Stimmung und hat einen Craving-SOS mit Atemübung und 10-Minuten-Timer. Abzeichen gibt es nach 1, 3, 7 und 14 Tagen. Die Grundfunktionen sind kostenlos. Die App ist derzeit nur auf Englisch.',
});
export const FAQ_APP = { q: 'Gibt es Sober Girl auf Deutsch?', a: 'Noch nicht. Die App ist derzeit auf Englisch, für iPhone und Android. Tageszähler, gespartes Geld und Check-in kommen mit wenig Text aus.' };
export const MONEY = (days: number) => ({
  t: 'table' as const,
  head: ['Wenn du pro Woche ausgegeben hast', `Gespart nach ${days} Tagen`],
  rows: [10, 25, 50].map((w) => [`${w} €`, `${new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 }).format((w / 7) * days)} €`]),
  caption: 'Einfache Rechnung: Wochenbetrag geteilt durch 7, mal die Tage.',
});

export const DE_TAGE_ARTICLES: Article[] = [
];
