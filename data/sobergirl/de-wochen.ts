import type { Article } from './articles';
import { APP_CTA, FAQ_APP, MONEY, SHOT_HOME, SHOT_SOS } from './de-tage';

// German weeks, months and year pages, wave 15b (2026-11-13). Keyword Planner DE (13 Nov 2026):
// 1 jahr ohne alkohol vorher nachher 6,600 (+ 1 jahr ohne alkohol 260, gehirn 210), 3 wochen ohne alkohol 1,000
// (+ leberwerte 260), 6 wochen ohne alkohol 590 (+ gewichtsabnahme 210, leberwerte 170), 2 monate ohne alkohol 480.
// SERP (13 Nov 2026): Utopia, kuechenfibel FAQ pages, CSS, Dry-January news, a FITBOOK column. None gives sourced
// numbers for the exact time span; most talk about one month. Our gap: what is measurable at that point, with
// the study behind each number, and what is not known.
// Weight example: 7 bottles of beer (0.5 l, 5%) a week = 7 x 500 x 0.05 x 0.789 = 138 g alcohol x 7 kcal = 966 kcal
// a week, 138 kcal a day; Hall: 24 kcal a day per kg eventual change -> 5.75 kg, about half (2.9 kg) in a year.

export const DE_WOCHEN_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ 1 Jahr ohne Alkohol */
  {
    slug: '1-jahr-ohne-alkohol',
    lang: 'de',
    enSlug: '1-year-sober',
    updated: '2026-11-13',
    metaTitle: '1 Jahr ohne Alkohol: Vorher-Nachher bei Leber, Gehirn, Gewicht',
    metaDescription:
      '1 Jahr ohne Alkohol, vorher und nachher: was sich bei Leber, Blutbild, Gehirn, Blutdruck und Gewicht messen lässt, mit Studien und ehrlichen Grenzen.',
    h1: '1 Jahr ohne Alkohol: vorher und nachher',
    dek: 'Kurz gesagt: Nach einem Jahr sind die Leberwerte meist längst normal, das Blutbild auch, und Studien zeigen Erholung im Gehirn. Wie viel sich bei dir ändert, hängt davon ab, wie viel du vorher getrunken hast. Hier steht, was belegt ist.',
    quickAnswer:
      'Nach 1 Jahr ohne Alkohol sind die typischen Alkohol-Laborwerte meist längst normal: Ein erhöhter GGT-Wert normalisiert sich meist in 2 bis 3 Wochen, die Größe der roten Blutkörperchen (MCV) in 2 bis 4 Monaten [[niemela]]. In einer MRT-Studie wurde die Hirnrinde nach einer Alkoholbehandlung über 7,3 Monate in den meisten Regionen wieder dicker [[durazzo]]. Bei Menschen, die mehr als 2 Drinks am Tag tranken, senkte weniger Alkohol den Blutdruck [[roerecke]]. Wie groß der Vorher-Nachher-Unterschied ist, hängt vor allem davon ab, wie viel du vorher getrunken hast.',
    kicker: 'Meilenstein',
    keywords: ['1 jahr ohne alkohol', '1 jahr ohne alkohol vorher nachher', 'ein jahr ohne alkohol', '1 jahr ohne alkohol gehirn', '1 jahr kein alkohol', '1 jahr ohne alkohol leberwerte', '12 monate ohne alkohol'],
    heroAlt: '1 Jahr ohne Alkohol vorher nachher: sechs Kacheln zu Leber (GGT nach 2 bis 3 Wochen normal), Blutbild (MCV nach 2 bis 4 Monaten), Gehirn (Hirnrinde nach 7,3 Monaten dicker), Blutdruck (sinkt bei Vieltrinkern), Gewicht (rechnerisch etwa 2,9 kg) und Geld (1.304 € bei 25 € pro Woche)',
    heroImage: '1-jahr-ohne-alkohol-vorher-nachher',
    heroTitle: '1 Jahr ohne Alkohol: vorher und nachher',
    sources: ['niemela', 'durazzo', 'roerecke', 'liver', 'traversy', 'hall', 'niaaaRecovery', 'sleep', 'bioeg'],
    sections: [
      {
        id: 'vorher-nachher',
        h2: '1 Jahr ohne Alkohol: was sich vorher und nachher messen lässt',
        blocks: [
          {
            t: 'p',
            x: 'Vorher-Nachher-Fotos zeigen Haut und Gesicht, aber nicht, was im Körper passiert. Die Tabelle sammelt, was Studien zu Zeiträumen bis zu einem Jahr ohne Alkohol tatsächlich gemessen haben. Viele davon betreffen Menschen, die viel getrunken haben. Wer selten trinkt, hat weniger zu verbessern.',
          },
          {
            t: 'table',
            head: ['Bereich', 'Was gemessen wurde', 'Nach 1 Jahr'],
            rows: [
              ['Leber: GGT', 'Ein erhöhter Wert normalisiert sich meist in 2 bis 3 Wochen [[niemela]].', 'Längst normal, wenn Alkohol die Ursache war.'],
              ['Leber: Fett', 'Eine alkoholbedingte Fettleber kann sich zurückbilden, wenn kein Alkohol mehr getrunken wird [[liver]].', 'Bei einer Fettleber gute Chancen. Eine Zirrhose bildet sich nicht zurück.'],
              ['Blutbild: MCV', 'Die Größe der roten Blutkörperchen normalisiert sich in 2 bis 4 Monaten [[niemela]].', 'Normal, wenn Alkohol die Ursache war.'],
              ['Gehirn', 'Nach einer Alkoholbehandlung wurde die Hirnrinde über 7,3 Monate in den meisten gemessenen Regionen wieder dicker [[durazzo]].', 'Die Studie endete bei 7,3 Monaten. Für genau ein Jahr gibt es dort keine Messung.'],
              ['Blutdruck', 'Weniger trinken senkte den Blutdruck bei mehr als 2 Drinks am Tag, am stärksten bei 6 oder mehr [[roerecke]].', 'Bei früheren Vieltrinkern ein messbarer Effekt, bei wenig Trinkenden kaum.'],
            ],
            caption: 'Zeiten gelten für die untersuchten Gruppen, nicht als Versprechen für dich. Stand der Quellen: 13. November 2026.',
          },
        ],
      },
      {
        id: 'gewicht',
        h2: 'Gewicht nach 1 Jahr ohne Alkohol: eine ehrliche Rechnung',
        blocks: [
          {
            t: 'p',
            x: 'Alkohol liefert 7 kcal pro Gramm, die Datenlage zum Gewicht ist aber gemischt [[traversy]]. Ein Rechenbeispiel: 7 Flaschen Bier (0,5 l, 5 %) pro Woche sind etwa 138 g Alkohol und rund 970 kcal, also etwa 138 kcal am Tag. Nach einem validierten Modell führen dauerhaft 24 kcal pro Tag weniger zu etwa 1 kg weniger Gewicht, die Hälfte davon in etwa einem Jahr [[hall]]. Das ergibt rechnerisch etwa 2,9 kg im ersten Jahr.',
          },
          {
            t: 'p',
            x: 'Das gilt nur, wenn nichts anderes die Kalorien ersetzt. Wer abends statt Bier Chips isst oder Limo trinkt, nimmt weniger ab. Das Modell gilt außerdem für einen durchschnittlichen Erwachsenen mit Übergewicht.',
          },
          MONEY(365),
        ],
      },
      {
        id: 'kopf',
        h2: 'Schlaf, Stimmung und Alltag nach einem Jahr',
        blocks: [
          {
            t: 'p',
            x: 'Schlafprobleme nach dem Aufhören können Wochen dauern [[sleep]], nach einem Jahr sind sie bei den meisten kein Thema mehr. In den Forschungsdefinitionen des US-Instituts NIAAA beginnt nach einem Jahr die Stufe der anhaltenden Remission, die bis 5 Jahre reicht [[niaaaRecovery]]. Das ist eine Forschungskategorie, kein Gefühl. Was sich viele nach einem Jahr notieren: mehr Abende ohne Pläne um Alkohol, mehr Morgen ohne Kater, mehr Geld auf dem Konto.',
          },
          {
            t: 'p',
            x: 'Ein Rückfall nach Monaten ist kein Neustart bei null. Wenn du wieder anfangen willst, ist die Sucht & Drogen Hotline unter 01806 313031 täglich von 8 bis 24 Uhr erreichbar [[bioeg]].',
          },
        ],
      },
      {
        id: 'weiter',
        h2: 'Die Zeit davor',
        blocks: [
          {
            t: 'p',
            x: 'Wer noch am Anfang steht: [1 Monat ohne Alkohol](/de/sobergirl/1-monat-ohne-alkohol), [3 Monate ohne Alkohol](/de/sobergirl/3-monate-ohne-alkohol) und die Einordnung der [Leberwerte ohne Alkohol](/de/sobergirl/leberwerte-ohne-alkohol).',
          },
          APP_CTA('Das 365-Tage-Abzeichen'),
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      { q: 'Was passiert nach 1 Jahr ohne Alkohol?', a: 'Leberwerte wie GGT und das Blutbild (MCV) sind meist längst normal, eine Fettleber kann sich zurückbilden, und bei früheren Vieltrinkern sinkt der Blutdruck. Wie viel sich ändert, hängt davon ab, wie viel vorher getrunken wurde.' },
      { q: 'Wie viel nimmt man in einem Jahr ohne Alkohol ab?', a: 'Rechnerisch bei 7 Flaschen Bier pro Woche etwa 2,9 kg im ersten Jahr, wenn nichts die Kalorien ersetzt. Die Studienlage zum Gewicht ist gemischt.' },
      { q: 'Erholt sich das Gehirn nach einem Jahr ohne Alkohol?', a: 'In einer MRT-Studie wurde die Hirnrinde nach einer Alkoholbehandlung über 7,3 Monate in den meisten Regionen wieder dicker. Für genau ein Jahr gibt es dort keine Messung.' },
      { q: 'Wie viel Geld spart man in einem Jahr ohne Alkohol?', a: 'Wochenbetrag geteilt durch 7, mal 365. Bei 25 € pro Woche sind das etwa 1.304 €.' },
      FAQ_APP,
    ],
    related: ['3-monate-ohne-alkohol', '2-monate-ohne-alkohol', 'leberwerte-ohne-alkohol', '1-monat-ohne-alkohol'],
    shots: [SHOT_HOME, SHOT_SOS],
  },

  /* ------------------------------------------------------------------ 3 Wochen ohne Alkohol */
  {
    slug: '3-wochen-ohne-alkohol',
    lang: 'de',
    updated: '2026-11-13',
    metaTitle: '3 Wochen ohne Alkohol: Leberwerte, Schlaf und was passiert',
    metaDescription:
      '3 Wochen ohne Alkohol: warum Woche 3 der richtige Zeitpunkt für Leberwerte ist, was im Körper passiert, wie es dem Schlaf geht und was als Nächstes kommt.',
    h1: '3 Wochen ohne Alkohol: was passiert und was du messen kannst',
    dek: 'Kurz gesagt: Nach 3 Wochen ist ein erhöhter GGT-Wert meist wieder normal, wenn Alkohol die Ursache war. Damit ist Woche 3 ein guter Zeitpunkt, die Leberwerte prüfen zu lassen. Hier steht, was belegt ist.',
    quickAnswer:
      'Nach 3 Wochen ohne Alkohol, also 21 Tagen, ist ein erhöhter GGT-Wert meist wieder normal: Er normalisiert sich bei Abstinenz meist innerhalb von 2 bis 3 Wochen [[niemela]]. Die Größe der roten Blutkörperchen (MCV) braucht länger, 2 bis 4 Monate [[niemela]]. Im Gehirn ging die Erholung der Hirnrinde nach einer Alkoholbehandlung im ersten Monat in vielen Regionen schneller als danach [[durazzo]]. Der Schlaf kann noch unruhig sein [[sleep]].',
    kicker: 'Meilenstein',
    keywords: ['3 wochen ohne alkohol', '3 wochen ohne alkohol leberwerte', 'drei wochen ohne alkohol', '21 tage ohne alkohol', '3 wochen kein alkohol', 'leberwerte nach 3 wochen ohne alkohol'],
    heroAlt: '3 Wochen ohne Alkohol, Leberwerte: Zeitleiste über 6 Wochen. Ein erhöhter GGT-Wert ist meist zwischen Tag 14 und Tag 21 wieder normal, MCV braucht 2 bis 4 Monate. Markiert ist Woche 3 mit dem Hinweis, jetzt die Leberwerte messen zu lassen',
    heroImage: '3-wochen-ohne-alkohol-leberwerte',
    heroTitle: '3 Wochen ohne Alkohol: Leberwerte',
    sources: ['niemela', 'durazzo', 'sleep', 'munsterman', 'acuk', 'niaaaUrges'],
    sections: [
      {
        id: 'leberwerte',
        h2: 'Leberwerte nach 3 Wochen ohne Alkohol',
        blocks: [
          {
            t: 'p',
            x: 'Woche 3 ist der Zeitpunkt, an dem ein erhöhter GGT-Wert sich bei Abstinenz meist normalisiert hat, wenn Alkohol die Ursache war [[niemela]]. Wer wissen will, was die Pause der Leber gebracht hat, lässt die Werte jetzt messen, idealerweise mit einem Vergleichswert von vorher.',
          },
          {
            t: 'table',
            head: ['Wert', 'Nach 3 Wochen'],
            rows: [
              ['GGT (Gamma-GT)', 'Meist wieder normal, wenn Alkohol die Ursache war [[niemela]].'],
              ['MCV (Größe der roten Blutkörperchen)', 'Noch nicht: braucht 2 bis 4 Monate [[niemela]].'],
              ['Wenn GGT trotzdem hoch bleibt', 'GGT ist nicht alkoholspezifisch. Die häufigste andere Ursache ist eine Fettleber durch Übergewicht [[niemela]]. Sprich mit deiner Ärztin oder deinem Arzt.'],
            ],
            caption: 'Stand der Quellen: 13. November 2026.',
          },
          {
            t: 'p',
            x: 'Bei gesunden, moderaten Trinkern sank GGT nach einem Monat ohne Alkohol und stieg wieder, als sie erneut tranken [[munsterman]]. Mehr dazu: [Leberwerte ohne Alkohol](/de/sobergirl/leberwerte-ohne-alkohol).',
          },
        ],
      },
      {
        id: 'koerper',
        h2: 'Was nach 3 Wochen ohne Alkohol im Körper passiert',
        blocks: [
          {
            t: 'p',
            x: 'Im Gehirn erholte sich die Hirnrinde bei Menschen nach einer Alkoholbehandlung in 19 Regionen zwischen der ersten Woche und dem ersten Monat schneller als danach [[durazzo]]. Woche 3 liegt mitten in dieser Phase. Der Schlaf kann noch unruhig sein, Schlafprobleme nach dem Aufhören dauern oft Wochen [[sleep]].',
          },
          {
            t: 'p',
            x: 'In einer Auswertung zum Dry January berichteten nach einem Monat 70 % von besserem Schlaf und 66 % von mehr Energie. Das sind Selbstauskünfte, keine Messungen [[acuk]].',
          },
          MONEY(21),
        ],
      },
      {
        id: 'woche-3',
        h2: 'Woche 3: wenn die Motivation nachlässt',
        blocks: [
          {
            t: 'p',
            x: 'Die ersten Tage sind hart, Woche 3 ist oft gefährlich, weil es sich leicht anfühlt. Ein Gedanke wie „jetzt kann ich ja mal eins trinken“ ist typisch. Das US-Institut NIAAA rät bei Verlangen, sich an die eigenen Gründe zu erinnern, sich abzulenken oder es auszusitzen [[niaaaUrges]].',
          },
          {
            t: 'p',
            x: 'Wer auf einen ganzen Monat zielt: [1 Monat ohne Alkohol](/de/sobergirl/1-monat-ohne-alkohol). Davor lag [14 Tage ohne Alkohol](/de/sobergirl/14-tage-ohne-alkohol).',
          },
          APP_CTA('Auf dem Weg zum 30-Tage-Abzeichen'),
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      { q: 'Wie sind die Leberwerte nach 3 Wochen ohne Alkohol?', a: 'Ein erhöhter GGT-Wert ist meist nach 2 bis 3 Wochen wieder normal, wenn Alkohol die Ursache war. MCV braucht 2 bis 4 Monate. Bleibt GGT hoch, lass die Ursache ärztlich klären.' },
      { q: 'Was passiert nach 3 Wochen ohne Alkohol?', a: 'GGT ist meist normalisiert, der Schlaf wird oft besser, und im Gehirn läuft eine Phase schnellerer Erholung. Viele berichten von mehr Energie.' },
      { q: 'Lohnen sich 3 Wochen ohne Alkohol?', a: 'Für die Leberwerte ja: 3 Wochen reichen meist, damit sich ein erhöhter GGT-Wert normalisiert. Der Effekt hält aber nur, solange du nicht wieder wie vorher trinkst.' },
      { q: 'Wann sollte ich die Leberwerte messen lassen?', a: 'Nach 3 bis 4 Wochen ohne Alkohol, am besten mit einem Wert von vorher zum Vergleich.' },
      FAQ_APP,
    ],
    related: ['14-tage-ohne-alkohol', '1-monat-ohne-alkohol', 'leberwerte-ohne-alkohol', '6-wochen-ohne-alkohol'],
    shots: [SHOT_SOS, SHOT_HOME],
  },

  /* ------------------------------------------------------------------ 6 Wochen ohne Alkohol */
  {
    slug: '6-wochen-ohne-alkohol',
    lang: 'de',
    updated: '2026-11-13',
    metaTitle: '6 Wochen ohne Alkohol: Gewichtsabnahme, Leberwerte, Blutdruck',
    metaDescription:
      '6 Wochen ohne Alkohol: was eine Studie zu Gewicht, Blutdruck und Insulinresistenz fand, wie es um die Leberwerte steht und was noch Zeit braucht.',
    h1: '6 Wochen ohne Alkohol: Gewicht, Leberwerte und Blutdruck',
    dek: 'Kurz gesagt: Nach 6 Wochen sind die meisten Leberwerte normal, das Blutbild noch nicht ganz. Beim Gewicht ist der Effekt kleiner, als viele hoffen. Hier stehen die Zahlen aus den Studien.',
    quickAnswer:
      'Nach 6 Wochen ohne Alkohol ist ein erhöhter GGT-Wert meist längst normal, er braucht 2 bis 3 Wochen; die Größe der roten Blutkörperchen (MCV) braucht dagegen 2 bis 4 Monate [[niemela]]. In einer Studie im Fachjournal BMJ Open sanken bei 94 Menschen schon nach einem Monat Pause die Insulinresistenz um 25,9 %, der systolische Blutdruck um 6,6 % und das Gewicht um 1,5 % [[bmj]]. Eine alkoholbedingte Fettleber kann sich zurückbilden, wenn kein Alkohol mehr getrunken wird [[liver]].',
    kicker: 'Meilenstein',
    keywords: ['6 wochen ohne alkohol', '6 wochen ohne alkohol gewichtsabnahme', '6 wochen ohne alkohol leberwerte', 'sechs wochen ohne alkohol', '6 wochen kein alkohol', '42 tage ohne alkohol', '6 wochen ohne alkohol was passiert im körper'],
    heroAlt: '6 Wochen ohne Alkohol: Kacheln mit Studienwerten nach einem Monat Pause, Insulinresistenz minus 25,9 %, systolischer Blutdruck minus 6,6 %, Gewicht minus 1,5 %. GGT nach 2 bis 3 Wochen normal, MCV braucht 2 bis 4 Monate',
    heroImage: '6-wochen-ohne-alkohol-gewicht-leberwerte',
    heroTitle: '6 Wochen ohne Alkohol: was sich messen lässt',
    sources: ['niemela', 'bmj', 'liver', 'traversy', 'roerecke', 'sleep'],
    sections: [
      {
        id: 'messwerte',
        h2: 'Was sich nach 6 Wochen ohne Alkohol messen lässt',
        blocks: [
          {
            t: 'table',
            head: ['Wert', 'Was die Studien zeigen', 'Nach 6 Wochen'],
            rows: [
              ['GGT', 'Normalisiert sich meist in 2 bis 3 Wochen [[niemela]].', 'Meist normal.'],
              ['MCV', 'Normalisiert sich in 2 bis 4 Monaten [[niemela]].', 'Auf dem Weg.'],
              ['Insulinresistenz', 'Nach 1 Monat Pause im Mittel 25,9 % niedriger [[bmj]].', 'Kein Messwert für 6 Wochen.'],
              ['Systolischer Blutdruck', 'Nach 1 Monat Pause im Mittel 6,6 % niedriger [[bmj]].', 'Kein Messwert für 6 Wochen.'],
              ['Gewicht', 'Nach 1 Monat Pause im Mittel 1,5 % niedriger [[bmj]].', 'Bei 70 kg wären 1,5 % etwa 1 kg.'],
            ],
            caption: 'Die BMJ-Open-Studie verglich 94 Menschen, die einen Monat verzichteten, mit 47, die weiter tranken. Stand: 13. November 2026.',
          },
          {
            t: 'p',
            x: 'Mehr zu den einzelnen Leberwerten steht in [Leberwerte ohne Alkohol](/de/sobergirl/leberwerte-ohne-alkohol).',
          },
        ],
      },
      {
        id: 'gewicht',
        h2: 'Gewichtsabnahme nach 6 Wochen ohne Alkohol',
        blocks: [
          {
            t: 'p',
            x: 'Alkohol liefert 7 kcal pro Gramm, die Studienlage zum Gewicht ist aber gemischt [[traversy]]. In der BMJ-Open-Studie sank das Gewicht nach einem Monat um 1,5 % [[bmj]]. Versprechen wie „10 kg in 6 Wochen“ halten wir für unseriös: Ein Teil des schnellen Verlusts ist Wasser, und wer die Kalorien durch Snacks ersetzt, nimmt kaum ab.',
          },
          {
            t: 'p',
            x: 'Wer die Rechnung für ein ganzes Jahr sehen will, findet sie in [1 Jahr ohne Alkohol](/de/sobergirl/1-jahr-ohne-alkohol).',
          },
          MONEY(42),
        ],
      },
      {
        id: 'blutdruck',
        h2: 'Blutdruck und Leberfett',
        blocks: [
          {
            t: 'p',
            x: 'Eine Übersichtsarbeit über 36 Studien fand: Weniger trinken senkte den Blutdruck bei Menschen mit mehr als 2 Drinks am Tag, am stärksten bei 6 oder mehr Drinks, die etwa halbierten. Bei 2 oder weniger Drinks gab es keinen deutlichen Effekt [[roerecke]]. Eine alkoholbedingte Fettleber kann sich ohne Alkohol zurückbilden [[liver]]. Der Schlaf ist nach 6 Wochen bei vielen besser, auch wenn Schlafprobleme nach dem Aufhören Wochen dauern können [[sleep]].',
          },
          APP_CTA('Auf dem Weg zum 60-Tage-Abzeichen'),
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      { q: 'Wie viel nimmt man in 6 Wochen ohne Alkohol ab?', a: 'In einer Studie sank das Gewicht nach einem Monat Pause im Mittel um 1,5 %, bei 70 kg etwa 1 kg. Wie viel es bei dir ist, hängt davon ab, wie viel du vorher getrunken hast und was du stattdessen isst.' },
      { q: 'Sind die Leberwerte nach 6 Wochen ohne Alkohol normal?', a: 'GGT meist ja, es braucht 2 bis 3 Wochen. MCV braucht 2 bis 4 Monate. Bleiben Werte erhöht, lass die Ursache ärztlich klären.' },
      { q: 'Was passiert nach 6 Wochen ohne Alkohol im Körper?', a: 'Nach einem Monat Pause sanken in einer Studie Insulinresistenz, Blutdruck und Gewicht. Eine alkoholbedingte Fettleber kann sich zurückbilden. Der Schlaf wird bei vielen besser.' },
      { q: 'Sinkt der Blutdruck ohne Alkohol?', a: 'Bei Menschen, die mehr als 2 Drinks am Tag tranken, ja, am stärksten bei 6 oder mehr. Bei wenig Trinkenden gab es keinen deutlichen Effekt.' },
      FAQ_APP,
    ],
    related: ['3-wochen-ohne-alkohol', '1-monat-ohne-alkohol', '2-monate-ohne-alkohol', 'leberwerte-ohne-alkohol'],
    shots: [SHOT_HOME, SHOT_SOS],
  },

  /* ------------------------------------------------------------------ 2 Monate ohne Alkohol */
  {
    slug: '2-monate-ohne-alkohol',
    lang: 'de',
    enSlug: '60-days-sober',
    updated: '2026-11-13',
    metaTitle: '2 Monate ohne Alkohol: Gewohnheit, Leberwerte, Erfahrungen',
    metaDescription:
      '2 Monate ohne Alkohol: was die Gewohnheitsforschung zu Tag 60 sagt, wie es um Leberwerte und Blutbild steht und was nach 8 Wochen schwer bleibt.',
    h1: '2 Monate ohne Alkohol: wenn die Gewohnheit kippt',
    dek: 'Kurz gesagt: Nach 2 Monaten wird Nicht-Trinken für viele zur Gewohnheit. Eine Studie fand im Mittel 66 Tage, bis sich ein neues Verhalten automatisch anfühlt. Hier steht, was das heißt und was die Werte zeigen.',
    quickAnswer:
      'Nach 2 Monaten ohne Alkohol, etwa 60 Tagen, geht es vor allem um Gewohnheit: In einer Studie mit 96 Menschen dauerte es im Mittel 66 Tage, bis sich eine neue tägliche Gewohnheit automatisch anfühlte, mit einer Spanne von 18 bis geschätzt 254 Tagen [[lally]]. Die Studie betraf nicht Alkohol. Ein erhöhter GGT-Wert ist nach 2 Monaten meist längst normal, die Größe der roten Blutkörperchen (MCV) normalisiert sich in 2 bis 4 Monaten [[niemela]]. In den NIAAA-Forschungsdefinitionen zählt die Zeit bis 3 Monate als Anfangsphase [[niaaaRecovery]].',
    kicker: 'Meilenstein',
    keywords: ['2 monate ohne alkohol', '2 monate ohne alkohol erfahrungen', 'zwei monate ohne alkohol', '8 wochen ohne alkohol', '60 tage ohne alkohol', '2 monate kein alkohol', '2 monate ohne alkohol leberwerte'],
    heroAlt: '2 Monate ohne Alkohol: Gewohnheitskurve aus einer Studie mit 96 Menschen. Im Mittel nach 66 Tagen fühlte sich eine neue Gewohnheit automatisch an, die Spanne reichte von 18 bis 254 Tagen. Markiert ist Tag 60',
    heroImage: '2-monate-ohne-alkohol-gewohnheit',
    heroTitle: '2 Monate ohne Alkohol: Gewohnheit',
    sources: ['lally', 'niemela', 'niaaaRecovery', 'durazzo', 'niaaaUrges'],
    sections: [
      {
        id: 'gewohnheit',
        h2: '2 Monate ohne Alkohol: was die Gewohnheitsforschung sagt',
        blocks: [
          {
            t: 'p',
            x: 'Die bekannteste Studie zur Gewohnheitsbildung ließ 96 Menschen eine neue tägliche Gewohnheit aufbauen, etwa Wasser trinken oder Sport. Im Mittel dauerte es 66 Tage, bis sich das Verhalten automatisch anfühlte, je nach Person 18 bis geschätzt 254 Tage. Ein ausgelassener Tag machte wenig Unterschied [[lally]].',
          },
          {
            t: 'p',
            x: 'Die Studie betraf nicht Alkoholverzicht, nimm sie also als grobe Richtung. Für viele fühlt sich der Abend ohne Glas nach 2 Monaten tatsächlich normal an. Für andere dauert es länger, und das ist kein Versagen.',
          },
        ],
      },
      {
        id: 'werte',
        h2: 'Leberwerte und Blutbild nach 2 Monaten',
        blocks: [
          {
            t: 'table',
            head: ['Wert', 'Nach 2 Monaten'],
            rows: [
              ['GGT', 'Meist längst normal, er braucht 2 bis 3 Wochen [[niemela]].'],
              ['MCV', 'Im Zeitfenster von 2 bis 4 Monaten, in dem er sich normalisiert [[niemela]].'],
              ['Gehirn', 'Nach einer Alkoholbehandlung wurde die Hirnrinde über 7,3 Monate in den meisten Regionen wieder dicker [[durazzo]].'],
            ],
            caption: 'Gilt für die untersuchten Gruppen. Stand: 13. November 2026.',
          },
          MONEY(60),
        ],
      },
      {
        id: 'schwer',
        h2: 'Was nach 8 Wochen noch schwer ist',
        blocks: [
          {
            t: 'p',
            x: 'Nach 2 Monaten kommen oft die ersten Anlässe, die du noch nie ohne Alkohol erlebt hast: eine Hochzeit, ein Urlaub, ein Jahrestag. In den NIAAA-Forschungsdefinitionen gilt die Zeit bis 3 Monate als Anfangsphase [[niaaaRecovery]], du bist also noch früh. Bei Verlangen rät NIAAA, sich an die eigenen Gründe zu erinnern, sich abzulenken oder es auszusitzen [[niaaaUrges]].',
          },
          {
            t: 'p',
            x: 'Als Nächstes: [3 Monate ohne Alkohol](/de/sobergirl/3-monate-ohne-alkohol). Davor lagen [6 Wochen ohne Alkohol](/de/sobergirl/6-wochen-ohne-alkohol).',
          },
          APP_CTA('Das 60-Tage-Abzeichen'),
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      { q: 'Was passiert nach 2 Monaten ohne Alkohol?', a: 'GGT ist meist längst normal, MCV ist auf dem Weg, und für viele wird Nicht-Trinken zur Gewohnheit. In einer Studie dauerte es im Mittel 66 Tage, bis sich eine neue Gewohnheit automatisch anfühlte.' },
      { q: 'Ist man nach 2 Monaten ohne Alkohol über den Berg?', a: 'Die Zeit bis 3 Monate gilt in den NIAAA-Forschungsdefinitionen als Anfangsphase. Neue Anlässe ohne Alkohol bleiben oft schwer. Ein Plan für diese Tage hilft.' },
      { q: 'Wie lange dauert es, bis Nicht-Trinken zur Gewohnheit wird?', a: 'In einer Studie zu neuen täglichen Gewohnheiten im Mittel 66 Tage, je nach Person 18 bis 254 Tage. Alkohol wurde dort nicht untersucht.' },
      { q: 'Sind die Leberwerte nach 2 Monaten normal?', a: 'GGT meist ja. MCV normalisiert sich in 2 bis 4 Monaten. Bleiben Werte erhöht, lass die Ursache ärztlich klären.' },
      FAQ_APP,
    ],
    related: ['6-wochen-ohne-alkohol', '3-monate-ohne-alkohol', '1-monat-ohne-alkohol', '1-jahr-ohne-alkohol'],
    shots: [SHOT_SOS, SHOT_HOME],
  },
];
