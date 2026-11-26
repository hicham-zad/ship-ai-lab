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
  /* ------------------------------------------------------------------ 2 Tage ohne Alkohol */
  {
    slug: '2-tage-ohne-alkohol',
    lang: 'de',
    enSlug: '2-days-without-alcohol',
    updated: '2026-11-13',
    metaTitle: '2 Tage ohne Alkohol: Wie sich Tag 2 anfühlt und was hilft',
    metaDescription:
      '2 Tage ohne Alkohol: warum Tag 2 oft der zäheste ist, was im Körper passiert, wann Entzugszeichen am stärksten sind und wann du Hilfe brauchst.',
    h1: '2 Tage ohne Alkohol: wie sich Tag 2 anfühlt',
    dek: 'Kurz gesagt: Nach 48 Stunden bist du mitten in dem Zeitfenster, in dem Entzugszeichen am stärksten sind, falls du welche hast. Für viele ist Tag 2 einfach müde und gereizt. Hier steht, was belegt ist und was hilft.',
    quickAnswer:
      'Nach 2 Tagen ohne Alkohol, also 48 Stunden, liegst du mitten in dem Zeitfenster von 24 bis 72 Stunden, in dem Entzugszeichen bei Menschen, die viel getrunken haben, am stärksten sind [[medline]]. Sie beginnen meist innerhalb von 8 Stunden nach dem letzten Drink [[medline]]. Wer nur gelegentlich trinkt, spürt an Tag 2 oft vor allem Müdigkeit, schlechten Schlaf und Gewohnheit. Wer täglich oder viel getrunken hat und zittert, schwitzt oder verwirrt ist, braucht ärztliche Hilfe statt Durchhalten.',
    kicker: 'Meilenstein',
    keywords: ['2 tage ohne alkohol', '2 tag ohne alkohol', 'zwei tage ohne alkohol', 'tag 2 ohne alkohol', '48 stunden ohne alkohol', '2 tage kein alkohol was passiert'],
    heroAlt: '2 Tage ohne Alkohol: Zeitleiste der ersten 5 Tage. Entzugszeichen beginnen meist bis 8 Stunden nach dem letzten Drink, sind nach 24 bis 72 Stunden am stärksten, das Delirium tremens beginnt meist 48 bis 96 Stunden danach. Markiert ist Tag 2, 48 Stunden',
    heroImage: '2-tage-ohne-alkohol-zeitleiste',
    heroTitle: '2 Tage ohne Alkohol: wo du stehst',
    sources: ['medline', 'medlineDT', 'sleep', 'niaaaUrges', 'bioeg'],
    sections: [
      {
        id: 'tag-2',
        h2: 'Was nach 2 Tagen ohne Alkohol im Körper passiert',
        blocks: [
          {
            t: 'p',
            x: 'Wie sich Tag 2 anfühlt, hängt fast nur davon ab, wie viel du vorher getrunken hast. Die Tabelle ordnet die ersten Stunden in die Zeitfenster ein, die medizinische Quellen nennen. Sie gelten vor allem für Menschen, die viel oder täglich getrunken haben.',
          },
          {
            t: 'table',
            head: ['Zeit seit dem letzten Drink', 'Was die Quellen sagen'],
            rows: [
              ['Bis 8 Stunden', 'Entzugszeichen beginnen meist in dieser Zeit, etwa Unruhe, Schwitzen, Herzrasen, Übelkeit oder Zittern [[medline]].'],
              ['24 bis 72 Stunden', 'Die Entzugszeichen sind meist am stärksten [[medline]].'],
              ['48 Stunden (Tag 2)', 'Du bist mitten in diesem Fenster. Ab jetzt beginnt auch das Zeitfenster für das Delirium tremens, 48 bis 96 Stunden nach dem letzten Drink [[medlineDT]].'],
            ],
            caption: 'Nicht jeder hat Entzugszeichen. Stand der Quellen: 13. November 2026.',
          },
          SAFETY,
        ],
      },
      {
        id: 'schlaf',
        h2: 'Warum die zweite Nacht oft schlecht ist',
        blocks: [
          {
            t: 'p',
            x: 'Alkohol macht müde, stört aber den Schlaf in der zweiten Nachthälfte. Fällt er weg, schläft man oft erst einmal schlechter. Eine Übersichtsarbeit nennt Schlaflosigkeit und lebhafte Träume als häufige Beschwerden nach dem Aufhören [[sleep]]. Eine schlechte Nacht an Tag 2 ist also kein Zeichen, dass es nicht klappt. Sie ist ein Zeichen, dass der Körper sich umstellt.',
          },
        ],
      },
      {
        id: 'abend',
        h2: 'Der zweite Abend: Gewohnheit statt Körper',
        blocks: [
          {
            t: 'p',
            x: 'Für viele ist nicht der Körper das Problem, sondern die Uhrzeit. Um 18 oder 19 Uhr meldet sich die Gewohnheit. Das US-Institut NIAAA beschreibt Verlangen als kurzlebig und beherrschbar und rät, sich an die eigenen Gründe zu erinnern, sich abzulenken oder es auszusitzen [[niaaaUrges]].',
          },
          {
            t: 'ol',
            items: [
              '**Plan die Stunde, in der du sonst trinkst.** Spaziergang, Dusche, Anruf, Essen kochen.',
              '**Stell ein Getränk bereit, das du magst.** Sprudel mit Limette im Weinglas zählt.',
              '**Warte 10 Minuten.** Ein Verlangen wird stärker und dann schwächer, wie eine Welle.',
            ],
          },
          MONEY(2),
        ],
      },
      {
        id: 'weiter',
        h2: 'Wie es nach Tag 2 weitergeht',
        blocks: [
          {
            t: 'p',
            x: 'Tag 3 schließt das Fenster ab, in dem Entzugszeichen am stärksten sind. Was dort passiert, steht in [3 Tage ohne Alkohol](/de/sobergirl/3-tage-ohne-alkohol). Wer auf eine Woche zielt, findet den Überblick in [1 Woche ohne Alkohol](/de/sobergirl/1-woche-ohne-alkohol).',
          },
          APP_CTA('Dein erstes Abzeichen kommt nach 3 Tagen'),
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      { q: 'Was passiert nach 2 Tagen ohne Alkohol?', a: 'Bei Menschen, die viel getrunken haben, sind Entzugszeichen zwischen 24 und 72 Stunden meist am stärksten. Nach 48 Stunden bist du mittendrin. Wer selten trinkt, merkt oft nur Müdigkeit und schlechten Schlaf.' },
      { q: 'Ist Tag 2 ohne Alkohol der schlimmste?', a: 'Oft ja, wenn du viel getrunken hast: Das Zeitfenster mit den stärksten Entzugszeichen reicht von 24 bis 72 Stunden. Bei Krampfanfällen, Fieber, Verwirrtheit oder Halluzinationen: Notruf 112.' },
      { q: 'Warum schlafe ich ohne Alkohol schlechter?', a: 'Alkohol stört den Schlaf in der zweiten Nachthälfte, und nach dem Aufhören sind Schlaflosigkeit und lebhafte Träume häufig. Das bessert sich meist mit der Zeit.' },
      { q: 'Wie lange dauern Entzugserscheinungen?', a: 'Sie beginnen meist innerhalb von 8 Stunden und sind nach 24 bis 72 Stunden am stärksten, können aber Wochen anhalten. Wer täglich viel trinkt, sollte den Entzug ärztlich begleiten lassen.' },
      FAQ_APP,
    ],
    related: ['3-tage-ohne-alkohol', '4-tage-ohne-alkohol', '5-tage-ohne-alkohol', '1-woche-ohne-alkohol'],
    shots: [SHOT_SOS, SHOT_HOME],
  },

  /* ------------------------------------------------------------------ 3 Tage ohne Alkohol */
  {
    slug: '3-tage-ohne-alkohol',
    lang: 'de',
    enSlug: '3-days-sober',
    updated: '2026-11-13',
    metaTitle: '3 Tage ohne Alkohol: Was passiert, und was die Leberwerte zeigen',
    metaDescription:
      '3 Tage ohne Alkohol: was nach 72 Stunden im Körper passiert, warum Leberwerte nach 3 Tagen noch wenig zeigen und wann du ärztliche Hilfe brauchst.',
    h1: '3 Tage ohne Alkohol: was nach 72 Stunden passiert',
    dek: 'Kurz gesagt: Nach 3 Tagen ist das Zeitfenster vorbei, in dem Entzugszeichen am stärksten sind. Die Leberwerte zeigen nach 3 Tagen noch wenig. Hier steht, was belegt ist, und wann du lieber messen lässt.',
    quickAnswer:
      'Nach 3 Tagen ohne Alkohol, also 72 Stunden, endet das Zeitfenster von 24 bis 72 Stunden, in dem Entzugszeichen bei Menschen, die viel getrunken haben, am stärksten sind [[medline]]. Vorsicht bleibt bis Tag 4: Ein Delirium tremens beginnt am häufigsten 48 bis 96 Stunden nach dem letzten Drink [[medlineDT]]. Leberwerte nach 3 Tagen sagen wenig: Ein erhöhter GGT-Wert normalisiert sich meist erst innerhalb von 2 bis 3 Wochen [[niemela]]. Für viele ist Tag 3 vor allem unruhig, mit schlechtem Schlaf und starkem Verlangen am Abend.',
    kicker: 'Meilenstein',
    keywords: ['3 tage ohne alkohol', '3 tag ohne alkohol', '3 tage ohne alkohol leberwerte', 'drei tage ohne alkohol', '72 stunden ohne alkohol', '3 tage ohne alkohol was passiert im körper'],
    heroAlt: '3 Tage ohne Alkohol: Zeitleiste der ersten 5 Tage. Entzugszeichen sind nach 24 bis 72 Stunden am stärksten, das Delirium tremens beginnt meist 48 bis 96 Stunden nach dem letzten Drink. Markiert ist Tag 3, 72 Stunden, am Ende des Höhepunkts',
    heroImage: '3-tage-ohne-alkohol-zeitleiste',
    heroTitle: '3 Tage ohne Alkohol: wo du stehst',
    sources: ['medline', 'medlineDT', 'niemela', 'kethawath', 'sleep', 'niaaaUrges', 'bioeg'],
    sections: [
      {
        id: 'tag-3',
        h2: 'Was nach 3 Tagen ohne Alkohol im Körper passiert',
        blocks: [
          {
            t: 'p',
            x: 'Tag 3 ist eine Schwelle. Bei Menschen, die viel getrunken haben, klingt der Höhepunkt der Entzugszeichen jetzt meist ab. Bei Menschen, die gelegentlich trinken, ist der Körper ohnehin schnell umgestellt, und was bleibt, ist die Gewohnheit.',
          },
          {
            t: 'table',
            head: ['Zeit seit dem letzten Drink', 'Was die Quellen sagen'],
            rows: [
              ['24 bis 72 Stunden', 'Entzugszeichen sind meist am stärksten [[medline]]. Nach 72 Stunden endet dieses Fenster.'],
              ['48 bis 96 Stunden', 'Zeitfenster, in dem ein Delirium tremens am häufigsten beginnt [[medlineDT]]. Tag 3 liegt mittendrin.'],
              ['7 bis 10 Tage', 'Selten beginnt ein Delirium tremens erst so spät [[medlineDT]].'],
            ],
            caption: 'Gilt vor allem für Menschen, die viel oder täglich getrunken haben. Stand der Quellen: 13. November 2026.',
          },
          SAFETY,
        ],
      },
      {
        id: 'leberwerte',
        h2: 'Leberwerte nach 3 Tagen ohne Alkohol',
        blocks: [
          {
            t: 'p',
            x: 'Viele suchen nach Leberwerten nach 3 Tagen. Die ehrliche Antwort: Nach 3 Tagen zeigt eine Blutprobe noch wenig. Ein erhöhter GGT-Wert normalisiert sich bei Abstinenz meist innerhalb von 2 bis 3 Wochen [[niemela]]. In einer kleinen Studie mit 25 Männern im stationären Entzug, gemessen an Tag 1, 5 und 10, sank AST bis Tag 10 deutlich, GGT nur im Mittel und nicht statistisch sicher [[kethawath]].',
          },
          {
            t: 'p',
            x: 'Wenn du sehen willst, was die Pause deiner Leber bringt, lass die Werte nach 3 bis 4 Wochen messen, nicht nach 3 Tagen. Was die einzelnen Werte bedeuten, steht in [Leberwerte ohne Alkohol](/de/sobergirl/leberwerte-ohne-alkohol).',
          },
        ],
      },
      {
        id: 'schlaf',
        h2: 'Schlaf und Stimmung an Tag 3',
        blocks: [
          {
            t: 'p',
            x: 'Schlaflosigkeit und lebhafte Träume sind nach dem Aufhören häufig, und je nach Studie berichten 36 bis 91 Prozent von Schlafproblemen beim Trinken oder in den Wochen danach [[sleep]]. Gereiztheit an Tag 3 ist normal. Sie sagt nichts darüber, wie es dir an Tag 10 geht.',
          },
          {
            t: 'p',
            x: 'Gegen das Verlangen am Abend hilft, was das US-Institut NIAAA empfiehlt: dich an deine Gründe erinnern, dich ablenken oder es aussitzen, denn Verlangen ist kurzlebig [[niaaaUrges]].',
          },
          MONEY(3),
        ],
      },
      {
        id: 'weiter',
        h2: 'Nach Tag 3: die nächsten Schritte',
        blocks: [
          {
            t: 'p',
            x: 'Was an Tag 4 noch zu beachten ist, steht in [4 Tage ohne Alkohol](/de/sobergirl/4-tage-ohne-alkohol). Wer auf die erste Woche zielt: [1 Woche ohne Alkohol](/de/sobergirl/1-woche-ohne-alkohol).',
          },
          APP_CTA('Das 3-Tage-Abzeichen'),
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      { q: 'Was passiert nach 3 Tagen ohne Alkohol im Körper?', a: 'Bei Menschen, die viel getrunken haben, endet nach 72 Stunden das Fenster, in dem Entzugszeichen am stärksten sind. Der Schlaf kann noch unruhig sein. Wer selten trinkt, merkt vor allem die fehlende Gewohnheit.' },
      { q: 'Wie sind die Leberwerte nach 3 Tagen ohne Alkohol?', a: 'Nach 3 Tagen zeigen sie noch wenig. Ein erhöhter GGT-Wert normalisiert sich meist innerhalb von 2 bis 3 Wochen. Für einen aussagekräftigen Vergleich lass nach 3 bis 4 Wochen messen.' },
      { q: 'Ist der Entzug nach 3 Tagen vorbei?', a: 'Der Höhepunkt meist schon, aber ein Delirium tremens beginnt am häufigsten 48 bis 96 Stunden nach dem letzten Drink, also bis Tag 4. Bei Fieber, Verwirrtheit oder Halluzinationen: Notruf 112.' },
      { q: 'Warum habe ich an Tag 3 so viel Lust auf Alkohol?', a: 'Weil die Gewohnheit sich zur gewohnten Uhrzeit meldet. Verlangen ist kurzlebig. Ein Plan für den Abend und 10 Minuten Warten helfen.' },
      FAQ_APP,
    ],
    related: ['4-tage-ohne-alkohol', '5-tage-ohne-alkohol', '1-woche-ohne-alkohol', 'leberwerte-ohne-alkohol'],
    shots: [SHOT_SOS, SHOT_HOME],
  },

  /* ------------------------------------------------------------------ 4 Tage ohne Alkohol */
  {
    slug: '4-tage-ohne-alkohol',
    lang: 'de',
    enSlug: '4-days-without-alcohol',
    updated: '2026-11-13',
    metaTitle: '4 Tage ohne Alkohol: Was im Körper passiert, Tag 4 im Überblick',
    metaDescription:
      '4 Tage ohne Alkohol: was nach 96 Stunden im Körper passiert, warum Tag 4 das Ende eines wichtigen Zeitfensters ist und wie du den Abend schaffst.',
    h1: '4 Tage ohne Alkohol: was an Tag 4 passiert',
    dek: 'Kurz gesagt: Nach 4 Tagen bist du hinter dem Höhepunkt der Entzugszeichen und am Ende des Fensters für das Delirium tremens. Was jetzt zählt, ist meist die Gewohnheit. Hier steht, was belegt ist.',
    quickAnswer:
      'Nach 4 Tagen ohne Alkohol, also 96 Stunden, liegt der Höhepunkt der Entzugszeichen hinter dir: Er liegt meist bei 24 bis 72 Stunden [[medline]]. Tag 4 ist auch das Ende des Fensters von 48 bis 96 Stunden, in dem ein Delirium tremens am häufigsten beginnt [[medlineDT]]. Geht es dir an Tag 4 schlechter als an Tag 2, such noch heute ärztliche Hilfe. Für die meisten ist Tag 4 vor allem eine Frage der Gewohnheit, und der Schlaf kann noch Wochen brauchen [[sleep]].',
    kicker: 'Meilenstein',
    keywords: ['4 tage ohne alkohol', '4 tag ohne alkohol', '4 tage ohne alkohol was passiert im körper', 'vier tage ohne alkohol', '96 stunden ohne alkohol', 'tag 4 ohne alkohol'],
    heroAlt: '4 Tage ohne Alkohol: Zeitleiste der ersten 5 Tage. Entzugszeichen sind nach 24 bis 72 Stunden am stärksten, das Delirium tremens beginnt meist 48 bis 96 Stunden nach dem letzten Drink. Markiert ist Tag 4, 96 Stunden, am Ende dieses Fensters',
    heroImage: '4-tage-ohne-alkohol-zeitleiste',
    heroTitle: '4 Tage ohne Alkohol: wo du stehst',
    sources: ['medline', 'medlineDT', 'sleep', 'niaaaUrges', 'bioeg'],
    sections: [
      {
        id: 'tag-4',
        h2: 'Was nach 4 Tagen ohne Alkohol im Körper passiert',
        blocks: [
          {
            t: 'p',
            x: 'An Tag 4 hast du die Tage hinter dir, die medizinische Quellen als die schwersten beschreiben. Das gilt vor allem für Menschen, die viel oder täglich getrunken haben. Wer gelegentlich trinkt, ist körperlich meist längst umgestellt.',
          },
          {
            t: 'table',
            head: ['Zeitfenster', 'Wo Tag 4 liegt'],
            rows: [
              ['Höhepunkt der Entzugszeichen, 24 bis 72 Stunden [[medline]]', 'Hinter dir.'],
              ['Delirium tremens, meist 48 bis 96 Stunden [[medlineDT]]', 'Am Ende. Selten beginnt es erst 7 bis 10 Tage nach dem letzten Drink [[medlineDT]].'],
              ['Schlafprobleme', 'Können noch Wochen anhalten [[sleep]].'],
            ],
            caption: 'Gilt vor allem für Menschen, die viel oder täglich getrunken haben. Stand der Quellen: 13. November 2026.',
          },
          SAFETY,
        ],
      },
      {
        id: 'gewohnheit',
        h2: 'Tag 4 ist ein Gewohnheitstag',
        blocks: [
          {
            t: 'p',
            x: 'Nach 4 Tagen kommt oft der erste Freitag, das erste Treffen mit Freunden oder der erste stressige Arbeitstag ohne das Glas am Abend. Das US-Institut NIAAA beschreibt Verlangen als kurzlebig und beherrschbar und rät, sich an die eigenen Gründe zu erinnern, sich abzulenken oder es auszusitzen [[niaaaUrges]].',
          },
          {
            t: 'ol',
            items: [
              '**Sag es einer Person.** „Heute ist Tag 4“ macht Tag 5 wahrscheinlicher.',
              '**Bestell zuerst.** Ein alkoholfreies Getränk in der Hand beendet die meisten Fragen.',
              '**Geh früher, wenn es kippt.** Niemand merkt sich, wer um 22 Uhr gegangen ist.',
            ],
          },
          MONEY(4),
        ],
      },
      {
        id: 'weiter',
        h2: 'Wie es nach Tag 4 weitergeht',
        blocks: [
          {
            t: 'p',
            x: 'Tag 5 und das erste Wochenende: [5 Tage ohne Alkohol](/de/sobergirl/5-tage-ohne-alkohol). Was nach einer Woche messbar ist: [1 Woche ohne Alkohol](/de/sobergirl/1-woche-ohne-alkohol).',
          },
          APP_CTA('Auf dem Weg zum 7-Tage-Abzeichen'),
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      { q: 'Was passiert nach 4 Tagen ohne Alkohol im Körper?', a: 'Der Höhepunkt der Entzugszeichen, meist 24 bis 72 Stunden, liegt hinter dir. Tag 4 ist das Ende des Fensters, in dem ein Delirium tremens am häufigsten beginnt. Der Schlaf kann noch unruhig sein.' },
      { q: 'Ist man nach 4 Tagen ohne Alkohol entgiftet?', a: 'Der Alkohol selbst ist längst abgebaut. Die Umstellung von Schlaf, Stimmung und Gewohnheit dauert länger, oft Wochen. Leberwerte wie GGT brauchen meist 2 bis 3 Wochen.' },
      { q: 'Kann ein Delirium tremens noch an Tag 4 kommen?', a: 'Ja, es beginnt am häufigsten 48 bis 96 Stunden nach dem letzten Drink, selten auch erst nach 7 bis 10 Tagen. Bei Fieber, Verwirrtheit oder Halluzinationen: Notruf 112.' },
      { q: 'Warum habe ich an Tag 4 noch Verlangen?', a: 'Weil Verlangen an Gewohnheiten und Uhrzeiten hängt, nicht nur am Körper. Es ist kurzlebig: erinnere dich an deine Gründe, lenk dich ab oder lass es vorbeiziehen.' },
      FAQ_APP,
    ],
    related: ['3-tage-ohne-alkohol', '5-tage-ohne-alkohol', '1-woche-ohne-alkohol', '10-tage-ohne-alkohol'],
    shots: [SHOT_SOS, SHOT_HOME],
  },

  /* ------------------------------------------------------------------ 10 Tage ohne Alkohol */
  {
    slug: '10-tage-ohne-alkohol',
    lang: 'de',
    enSlug: '10-days-sober',
    updated: '2026-11-13',
    metaTitle: '10 Tage ohne Alkohol: Leberwerte, Schlaf und was sich ändert',
    metaDescription:
      '10 Tage ohne Alkohol: was eine Studie zu Leberwerten an Tag 10 fand, wann GGT wieder normal ist, wie es dem Schlaf geht und was als Nächstes kommt.',
    h1: '10 Tage ohne Alkohol: Leberwerte und was sich ändert',
    dek: 'Kurz gesagt: Nach 10 Tagen ist der akute Entzug bei den meisten vorbei, AST kann schon deutlich gesunken sein, GGT braucht meist noch etwas. Hier stehen die Zahlen, die es zu Tag 10 wirklich gibt.',
    quickAnswer:
      'Nach 10 Tagen ohne Alkohol ist der akute Entzug bei den meisten vorbei: Ein Delirium tremens beginnt nur selten noch 7 bis 10 Tage nach dem letzten Drink [[medlineDT]]. Zu Leberwerten an genau Tag 10 gibt es eine kleine Studie mit 25 Männern im stationären Entzug: AST sank bis Tag 10 deutlich, GGT im Mittel, aber nicht statistisch sicher [[kethawath]]. Ein erhöhter GGT-Wert normalisiert sich meist innerhalb von 2 bis 3 Wochen [[niemela]], bei moderaten Trinkern sank er nach einem Monat Pause [[munsterman]].',
    kicker: 'Meilenstein',
    keywords: ['10 tage ohne alkohol', '10 tage ohne alkohol leberwerte', 'zehn tage ohne alkohol', '11 tage ohne alkohol', '12 tage ohne alkohol', '9 tage ohne alkohol', '10 tage kein alkohol'],
    heroAlt: '10 Tage ohne Alkohol, Leberwerte: Zeitleiste von Tag 1 bis Monat 4. Bis Tag 10 sank AST in einer kleinen Studie deutlich, GGT im Mittel. Ein erhöhter GGT-Wert ist meist nach 2 bis 3 Wochen normal, die Größe der roten Blutkörperchen (MCV) nach 2 bis 4 Monaten',
    heroImage: '10-tage-ohne-alkohol-leberwerte',
    heroTitle: '10 Tage ohne Alkohol: Leberwerte',
    sources: ['medlineDT', 'kethawath', 'niemela', 'munsterman', 'medline', 'sleep', 'niaaaUrges'],
    sections: [
      {
        id: 'leberwerte',
        h2: 'Leberwerte nach 10 Tagen ohne Alkohol',
        blocks: [
          {
            t: 'p',
            x: 'Tag 10 ist einer der wenigen Zeitpunkte, zu denen es überhaupt Messwerte gibt. Die Studie war klein und betraf Männer im stationären Entzug, also Menschen, die viel getrunken hatten. Für gelegentliche Trinkerinnen sagt sie wenig.',
          },
          {
            t: 'table',
            head: ['Wert', 'Was die Quellen zeigen'],
            rows: [
              ['AST (GOT)', 'Sank in einer Studie mit 25 Männern im Entzug bis Tag 10 deutlich [[kethawath]].'],
              ['GGT (Gamma-GT)', 'Sank in derselben Studie bis Tag 10 im Mittel, aber nicht statistisch sicher [[kethawath]]. Ein erhöhter Wert normalisiert sich meist innerhalb von 2 bis 3 Wochen [[niemela]].'],
              ['MCV (Größe der roten Blutkörperchen)', 'Braucht 2 bis 4 Monate [[niemela]].'],
            ],
            caption: 'GGT ist nicht alkoholspezifisch: Auch eine Fettleber durch Übergewicht erhöht den Wert. Stand der Quellen: 13. November 2026.',
          },
          {
            t: 'p',
            x: 'Wenn du deine Werte vergleichen willst, lass nach 3 bis 4 Wochen messen. Bei gesunden, moderaten Trinkern sank GGT nach einem Monat ohne Alkohol und stieg wieder, als sie erneut tranken [[munsterman]]. Mehr zu den einzelnen Werten: [Leberwerte ohne Alkohol](/de/sobergirl/leberwerte-ohne-alkohol).',
          },
        ],
      },
      {
        id: 'koerper',
        h2: 'Was nach 10 Tagen ohne Alkohol sonst passiert',
        blocks: [
          {
            t: 'p',
            x: 'Der Höhepunkt der Entzugszeichen liegt lange zurück, er ist meist nach 24 bis 72 Stunden [[medline]]. Selten beginnt ein Delirium tremens noch 7 bis 10 Tage nach dem letzten Drink [[medlineDT]]. Wer also viel getrunken hat und jetzt Fieber, Verwirrtheit oder Halluzinationen bekommt, braucht sofort Hilfe: Notruf 112.',
          },
          {
            t: 'p',
            x: 'Der Schlaf ist nach 10 Tagen oft besser, aber selten schon gut. Schlafprobleme können nach dem Aufhören Wochen anhalten [[sleep]]. Viele merken nach 10 Tagen vor allem: weniger Kater-Morgen, mehr Zeit am Abend, ein wenig mehr Geld.',
          },
          MONEY(10),
        ],
      },
      {
        id: 'tag-11-12',
        h2: '9, 11 oder 12 Tage ohne Alkohol',
        blocks: [
          {
            t: 'p',
            x: 'Zwischen Tag 9 und Tag 12 ändert sich messbar wenig, was nicht auch an Tag 10 gilt. Die nächste Schwelle ist Tag 14, ab dem sich ein erhöhter GGT-Wert meist normalisiert [[niemela]]. Was es dort zu messen gibt, steht in [14 Tage ohne Alkohol](/de/sobergirl/14-tage-ohne-alkohol).',
          },
          {
            t: 'p',
            x: 'Das Verlangen kommt in dieser Phase oft unerwartet, zum Beispiel nach einem guten Tag als „Belohnung“. Das US-Institut NIAAA rät, sich an die eigenen Gründe zu erinnern, sich abzulenken oder es auszusitzen [[niaaaUrges]].',
          },
          APP_CTA('Auf dem Weg zum 14-Tage-Abzeichen'),
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      { q: 'Wie sind die Leberwerte nach 10 Tagen ohne Alkohol?', a: 'In einer kleinen Studie mit Männern im Entzug sank AST bis Tag 10 deutlich, GGT im Mittel, aber nicht statistisch sicher. Ein erhöhter GGT-Wert ist meist nach 2 bis 3 Wochen wieder normal.' },
      { q: 'Was bringen 10 Tage ohne Alkohol?', a: 'Der akute Entzug ist vorbei, der Schlaf wird oft besser, und AST kann schon gesunken sein. Für deutliche Veränderungen bei GGT braucht es meist 2 bis 3 Wochen.' },
      { q: 'Wann sind die Leberwerte nach Alkohol wieder normal?', a: 'GGT meist innerhalb von 2 bis 3 Wochen, MCV nach 2 bis 4 Monaten. Lass für einen Vergleich nach 3 bis 4 Wochen messen, und besprich auffällige Werte mit deiner Ärztin oder deinem Arzt.' },
      { q: 'Kann nach 10 Tagen noch ein Entzug kommen?', a: 'Selten. Ein Delirium tremens beginnt meist 48 bis 96 Stunden nach dem letzten Drink, selten erst nach 7 bis 10 Tagen. Bei Fieber, Verwirrtheit oder Halluzinationen: Notruf 112.' },
      FAQ_APP,
    ],
    related: ['14-tage-ohne-alkohol', 'leberwerte-ohne-alkohol', '1-woche-ohne-alkohol', '1-monat-ohne-alkohol'],
    shots: [SHOT_SOS, SHOT_HOME],
  },
];
