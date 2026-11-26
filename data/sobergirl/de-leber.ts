import type { Article } from './articles';

// German guides added 7 November 2026 (GSC: "10/14/16 tage ohne alkohol leberwerte" at positions 8 to 16
// with no clicks). One hub answers every day count, so the existing 14-Tage page is not split into
// near-duplicates; "1 Monat ohne Alkohol" fills the gap between 14 Tage and 3 Monate.
// Writing rules as in de.ts: du, no em dashes, every claim cited, built for German search intent.
export const DE_LEBER_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ Leberwerte ohne Alkohol (hub) */
  {
    slug: 'leberwerte-ohne-alkohol',
    lang: 'de',
    updated: '2026-11-07',
    metaTitle: 'Leberwerte ohne Alkohol: nach 7, 10, 14, 16 und 30 Tagen',
    metaDescription:
      'Wie schnell sinken die Leberwerte ohne Alkohol? GGT meist in 2 bis 3 Wochen, MCV in 2 bis 4 Monaten. Mit Studien, und wann sich ein Bluttest lohnt.',
    h1: 'Leberwerte ohne Alkohol: wie schnell sie sich erholen, Tag für Tag',
    dek: 'Kurz gesagt: GGT, der Leberwert, der am stärksten auf Alkohol reagiert, normalisiert sich meist innerhalb von 2 bis 3 Wochen. Andere Werte brauchen länger. Hier steht, was für Tag 7, 10, 14, 16 und 30 belegt ist und wie du dein eigenes Vorher-Nachher misst.',
    quickAnswer:
      'Ohne Alkohol normalisiert sich ein erhöhter GGT-Wert meist innerhalb von 2 bis 3 Wochen, also etwa zwischen Tag 14 und Tag 21 [[niemela]]. In einer kleinen Studie mit Männern im Entzug sank der Wert AST schon in den ersten 10 Tagen deutlich, GGT nur im Mittel [[kethawath]]. Bei gesunden, moderaten Trinkern war GGT nach einem Monat Pause gesunken [[munsterman]]. Die Größe der roten Blutkörperchen (MCV), ein weiterer Hinweis auf Alkohol im Blutbild, braucht 2 bis 4 Monate [[niemela]]. Eine alkoholbedingte Fettleber kann sich zurückbilden [[liver]]. Ob das für dich gilt, zeigt nur der Vergleich deiner eigenen Werte vor und nach der Pause.',
    kicker: 'Ratgeber',
    keywords: [
      'leberwerte ohne alkohol',
      'leberwerte nach alkoholverzicht',
      'wie schnell sinken leberwerte ohne alkohol',
      '10 tage ohne alkohol leberwerte',
      '16 tage ohne alkohol leberwerte',
      '3 wochen ohne alkohol leberwerte',
      'ggt senken ohne alkohol',
      'wann normalisieren sich leberwerte nach alkohol',
    ],
    heroAlt: 'Ein Laborröhrchen neben einem Kalender mit abgehakten Tagen und einer sinkenden Linie',
    sources: ['niemela', 'kethawath', 'munsterman', 'liver', 'medline', 'bioeg'],
    sections: [
      {
        id: 'uebersicht',
        h2: 'Leberwerte nach Tagen ohne Alkohol: die Übersicht',
        blocks: [
          {
            t: 'p',
            x: 'Die meisten Fragen lauten gleich: Wie sind meine Leberwerte nach 10, 14 oder 16 Tagen ohne Alkohol? Eine Studie, die genau diese Tage misst, gibt es nicht. Es gibt aber Studien und Übersichtsarbeiten, die zusammen ein klares Bild ergeben:',
          },
          {
            t: 'table',
            head: ['Zeitpunkt ohne Alkohol', 'Was die Quellen zeigen', 'Wie belastbar'],
            rows: [
              ['Tag 1 bis 7', 'Entzugszeichen sind nach 24 bis 72 Stunden am stärksten [[medline]]. Für Leberwerte ist das noch früh.', 'Medizinische Übersicht'],
              ['Tag 10', 'In einer kleinen Studie mit 25 Männern im Entzug sank AST bis Tag 10 deutlich, GGT im Mittel, aber nicht statistisch sicher [[kethawath]].', 'Kleine Studie'],
              ['Tag 14', 'Beginn des Fensters, in dem sich ein erhöhter GGT-Wert meist normalisiert [[niemela]].', 'Übersichtsarbeit'],
              ['Tag 16', 'Mitten in diesem Fenster. Einen Messwert genau für Tag 16 haben wir in keiner Studie gefunden.', 'Abgeleitet'],
              ['Tag 21', 'Ende des typischen Fensters für GGT [[niemela]].', 'Übersichtsarbeit'],
              ['1 Monat', 'Bei gesunden, moderaten Trinkern sank GGT und stieg wieder, als sie erneut tranken [[munsterman]].', 'Studie'],
              ['2 bis 4 Monate', 'Die Größe der roten Blutkörperchen (MCV) normalisiert sich [[niemela]].', 'Übersichtsarbeit'],
              ['Länger', 'Eine alkoholbedingte Fettleber kann sich zurückbilden, fortgeschrittene Schäden können sich stabilisieren [[liver]].', 'Übersichtsarbeit'],
            ],
            caption: 'Studien an bestimmten Gruppen, keine Zusage für deine eigenen Werte. Stand der Quellen: 7. November 2026.',
          },
        ],
      },
      {
        id: 'werte',
        h2: 'Welche Leberwerte gemessen werden',
        blocks: [
          {
            t: 'ul',
            items: [
              '**GGT (Gamma-GT).** Reagiert empfindlich auf Alkohol und ist deshalb der Wert, auf den die meisten schauen. Er ist aber nicht alkoholspezifisch: Die häufigste andere Ursache für erhöhte GGT- und ALT-Werte ist eine Fettleber durch Übergewicht [[niemela]].',
              '**ALT (GPT) und AST (GOT).** Enzyme aus den Leberzellen. Sie steigen, wenn Leberzellen geschädigt werden. In der kleinen Entzugsstudie sank AST in den ersten 10 Tagen deutlich [[kethawath]]. ALT sinkt auch, wenn das Gewicht sinkt [[niemela]].',
              '**MCV.** Kein Leberwert, sondern die Größe der roten Blutkörperchen im Blutbild. Er steigt bei längerem starkem Trinken und braucht nach dem Aufhören 2 bis 4 Monate, bis er wieder normal ist [[niemela]].',
            ],
          },
          {
            t: 'p',
            x: 'Welche Werte als normal gelten, hängt vom Labor ab. Vergleiche deshalb immer Werte aus demselben Labor und schau auf den Referenzbereich, der auf deinem Befund steht.',
          },
        ],
      },
      {
        id: 'tage',
        h2: 'Leberwerte nach 10, 14 und 16 Tagen ohne Alkohol',
        blocks: [
          { t: 'h3', x: 'Nach 10 Tagen' },
          {
            t: 'p',
            x: 'Nach 10 Tagen ist der Entzug bei den meisten vorbei, und die ersten Werte bewegen sich. In der Studie mit Männern im stationären Entzug war AST an Tag 10 deutlich gesunken, GGT im Mittel ebenfalls, aber nicht so stark, dass es statistisch sicher war [[kethawath]]. Für dich heißt das: Ein Test an Tag 10 kann schon etwas zeigen, ist aber eher ein Zwischenstand.',
          },
          { t: 'h3', x: 'Nach 14 Tagen' },
          {
            t: 'p',
            x: 'Tag 14 ist der Anfang des Fensters, in dem sich ein erhöhter GGT-Wert meist normalisiert [[niemela]]. Mehr zu den ersten zwei Wochen, auch zum Schlaf, steht in [14 Tage ohne Alkohol](/de/sobergirl/14-tage-ohne-alkohol).',
          },
          { t: 'h3', x: 'Nach 16 Tagen' },
          {
            t: 'p',
            x: 'Nach 16 Tagen bist du mitten im typischen 2-bis-3-Wochen-Fenster für GGT [[niemela]]. Wenn dein Wert vorher nur wegen Alkohol erhöht war, ist er jetzt oft schon deutlich gesunken oder normal. Wenn er vorher sehr hoch war, kann es länger dauern. Eine Studie, die genau Tag 16 misst, haben wir nicht gefunden.',
          },
          { t: 'h3', x: 'Nach 3 bis 4 Wochen' },
          {
            t: 'p',
            x: 'Das ist der beste Zeitpunkt für eine zweite Messung. Das GGT-Fenster ist durchlaufen, und bei gesunden, moderaten Trinkern war GGT nach einem Monat gesunken [[munsterman]]. Was ein Monat sonst bringt, steht in [1 Monat ohne Alkohol](/de/sobergirl/1-monat-ohne-alkohol).',
          },
        ],
      },
      {
        id: 'nicht-gesunken',
        h2: 'Warum deine Werte vielleicht nicht sinken',
        blocks: [
          {
            t: 'ul',
            items: [
              '**Eine andere Ursache.** GGT und ALT sind oft auch bei einer Fettleber durch Übergewicht erhöht [[niemela]]. Dann sinken sie ohne Alkohol nur teilweise.',
              '**Ein fortgeschrittener Schaden.** Bei einer schweren alkoholbedingten Lebererkrankung kann Abstinenz den Zustand stabilisieren, aber nicht alles rückgängig machen [[liver]].',
              '**Zu früh gemessen.** MCV braucht 2 bis 4 Monate [[niemela]]. Ein Blutbild nach zwei Wochen sagt darüber wenig.',
              '**Unterschiedliche Labore.** Werte aus verschiedenen Laboren lassen sich nur grob vergleichen.',
            ],
          },
          {
            t: 'p',
            x: 'Wenn deine Werte nach einem Monat ohne Alkohol weiter erhöht sind, sprich mit deiner Hausärztin oder deinem Hausarzt. Das ist kein Grund zur Panik, aber ein Grund, die Ursache zu klären.',
          },
        ],
      },
      {
        id: 'messen',
        h2: 'So misst du dein eigenes Vorher-Nachher',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Vor dem Aufhören:** Lass in der Hausarztpraxis Leberwerte (GGT, ALT, AST) und ein kleines Blutbild (mit MCV) bestimmen. Sag ruhig, dass du eine Alkoholpause machst und vergleichen möchtest.',
              '**Nach 3 bis 4 Wochen:** zweite Messung der Leberwerte, möglichst im selben Labor.',
              '**Nach 3 Monaten:** Blutbild mit MCV, wenn er vorher erhöht war [[niemela]].',
              '**Notiere dazu Gewicht und Schlaf.** Sie helfen, die Laborwerte einzuordnen.',
            ],
          },
          {
            t: 'callout',
            kind: 'safety',
            title: 'Wann du ärztliche Hilfe brauchst',
            x: 'Wer täglich oder viel getrunken hat, sollte vor dem Aufhören mit einer Ärztin oder einem Arzt sprechen, denn ein Entzug kann gefährlich sein. Bei Krampfanfällen, Fieber, starker Verwirrtheit oder Halluzinationen gilt: Notruf 112 [[medline]]. Rat bekommst du bei der Sucht & Drogen Hotline unter 01806 313031, täglich von 8 bis 24 Uhr [[bioeg]].',
          },
        ],
      },
      {
        id: 'try-it',
        h2: 'Deine Tage mit Sober Girl zählen',
        blocks: [
          {
            t: 'cta',
            title: 'Bis zur zweiten Messung dranbleiben',
            x: 'Sober Girl zählt deine Tage und dein gespartes Geld, fragt einmal am Tag nach deiner Stimmung und hat einen Craving-SOS mit Atemübung. So siehst du, wann die drei bis vier Wochen für deinen zweiten Bluttest erreicht sind. Die Grundfunktionen sind kostenlos. Die App ist derzeit nur auf Englisch.',
          },
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      {
        q: 'Wie schnell sinken die Leberwerte ohne Alkohol?',
        a: 'Ein erhöhter GGT-Wert normalisiert sich nach einer Übersichtsarbeit meist innerhalb von 2 bis 3 Wochen. AST sank in einer kleinen Entzugsstudie schon in den ersten 10 Tagen deutlich. Die Größe der roten Blutkörperchen (MCV) braucht 2 bis 4 Monate.',
      },
      {
        q: 'Wie sind die Leberwerte nach 10 Tagen ohne Alkohol?',
        a: 'Oft schon etwas besser. In einer kleinen Studie mit Männern im Entzug war AST an Tag 10 deutlich gesunken, GGT im Mittel, aber nicht statistisch sicher. Der Großteil der GGT-Normalisierung fällt in Woche 2 bis 3.',
      },
      {
        q: 'Sind die Leberwerte nach 16 Tagen ohne Alkohol normal?',
        a: 'Möglicherweise. Tag 16 liegt mitten im typischen Fenster von 2 bis 3 Wochen, in dem sich GGT meist normalisiert. War der Wert vorher sehr hoch oder gibt es eine andere Ursache, dauert es länger.',
      },
      {
        q: 'Kann sich die Leber in 4 Wochen erholen?',
        a: 'Die Leberwerte oft, die Leber nicht unbedingt vollständig. Bei gesunden, moderaten Trinkern sank GGT nach einem Monat. Eine Fettleber kann sich zurückbilden, fortgeschrittene Schäden können sich stabilisieren. Wie es deiner Leber geht, zeigt eine Untersuchung.',
      },
      {
        q: 'Warum ist mein GGT trotz Alkoholverzicht erhöht?',
        a: 'GGT ist nicht alkoholspezifisch. Die häufigste andere Ursache ist eine Fettleber durch Übergewicht. Auch eine zu frühe Messung oder eine andere Lebererkrankung kommen infrage. Sprich mit deiner Ärztin oder deinem Arzt, wenn der Wert nach einem Monat nicht sinkt.',
      },
      {
        q: 'Wann sollte ich die Leberwerte nach dem Aufhören messen lassen?',
        a: 'Einmal vor dem Aufhören und noch einmal nach 3 bis 4 Wochen, möglichst im selben Labor. Wenn MCV im Blutbild erhöht war, lohnt eine Kontrolle nach etwa 3 Monaten.',
      },
    ],
    related: ['3-tage-ohne-alkohol', '10-tage-ohne-alkohol', '14-tage-ohne-alkohol', '1-monat-ohne-alkohol', '1-woche-ohne-alkohol', '3-monate-ohne-alkohol', '3-wochen-ohne-alkohol', '6-wochen-ohne-alkohol'],
    shots: [
      { file: 'home', alt: 'Startbildschirm der Sober-Girl-App mit Tageszähler, Check-in und gespartem Geld, englische Oberfläche', title: 'Tageszähler', caption: 'Der Tageszähler zeigt, wann deine zweite Messung fällig ist. Beispieldaten, App auf Englisch.' },
      { file: 'milestones', alt: 'Meilensteine in der Sober-Girl-App mit Abzeichen von 1 bis 365 Tagen, englische Oberfläche', title: 'Abzeichen', caption: 'Abzeichen nach 1, 3, 7, 14, 30, 60, 90, 180 und 365 Tagen. Beispieldaten, App auf Englisch.' },
    ],
  },

  /* ------------------------------------------------------------------ 1 Monat ohne Alkohol */
  {
    slug: '1-monat-ohne-alkohol',
    lang: 'de',
    enSlug: '30-days-sober',
    updated: '2026-11-07',
    metaTitle: '1 Monat ohne Alkohol: Was sich nach 4 Wochen wirklich ändert',
    metaDescription:
      'Ein Monat ohne Alkohol: Insulinresistenz minus 25,9 %, Blutdruck, Gewicht und GGT gesunken. Was Studien nach 30 Tagen gemessen haben, und was nicht.',
    h1: '1 Monat ohne Alkohol: was sich nach 4 Wochen nachweislich ändert',
    dek: 'Kurz gesagt: Ein Monat ist der am besten untersuchte Zeitraum für eine Alkoholpause. Blutdruck, Insulinresistenz, Gewicht und Leberwerte haben sich in Studien messbar verändert. Hier steht, was belegt ist, was Selbstauskunft ist, und wie es danach weitergeht.',
    quickAnswer:
      'Ein Monat ohne Alkohol ist der am besten untersuchte Zeitraum. In einer Studie im Fachjournal BMJ Open sanken bei 94 Menschen nach einem Monat Pause die Insulinresistenz um 25,9 %, der systolische Blutdruck um 6,6 % und das Gewicht um 1,5 % [[bmj]]. Bei gesunden, moderaten Trinkern sank der Leberwert GGT [[munsterman]], der sich bei Abstinenz meist innerhalb von 2 bis 3 Wochen normalisiert [[niemela]]. In einer Auswertung zum Dry January berichteten 70 % der Teilnehmenden von besserem Schlaf und 66 % von mehr Energie, das sind Selbstauskünfte [[acuk]].',
    kicker: 'Meilenstein',
    keywords: [
      '1 monat ohne alkohol',
      'ein monat ohne alkohol',
      '4 wochen ohne alkohol',
      '30 tage ohne alkohol',
      '1 monat ohne alkohol vorher nachher',
      '1 monat kein alkohol was passiert',
      '4 wochen ohne alkohol abnehmen',
    ],
    heroAlt: 'Ein knospender Baum mit ersten Blüten und einem rosa 30-Tage-Abzeichen',
    sources: ['bmj', 'munsterman', 'niemela', 'acuk', 'medline', 'sleep', 'bioeg'],
    sections: [
      {
        id: 'ueberblick',
        h2: 'Vorher und nachher: was nach einem Monat gemessen wurde',
        blocks: [
          {
            t: 'table',
            head: ['Bereich', 'Ergebnis nach einem Monat ohne Alkohol', 'Art der Daten'],
            rows: [
              ['Insulinresistenz', 'minus 25,9 % [[bmj]]', 'Beobachtungsstudie, 94 Menschen'],
              ['Systolischer Blutdruck', 'minus 6,6 % [[bmj]]', 'Beobachtungsstudie'],
              ['Gewicht', 'minus 1,5 % [[bmj]]', 'Beobachtungsstudie'],
              ['Leberwert GGT', 'gesunken bei gesunden, moderaten Trinkern [[munsterman]]', 'Studie'],
              ['Schlaf', '70 % berichteten von besserem Schlaf [[acuk]]', 'Selbstauskunft'],
              ['Energie', '66 % berichteten von mehr Energie [[acuk]]', 'Selbstauskunft'],
              ['Geld', '86 % sagten, sie hätten Geld gespart [[acuk]]', 'Selbstauskunft'],
            ],
            caption: 'Die BMJ-Open-Studie schloss Menschen mit Lebererkrankung oder Alkoholabhängigkeit aus. Die Selbstauskünfte stammen von Menschen, die freiwillig am Dry January teilnahmen.',
          },
          {
            t: 'p',
            x: 'Wichtig zur Einordnung: Die BMJ-Open-Studie ist eine Beobachtungsstudie mit Menschen, die sich selbst für die Pause entschieden haben. Sie zeigt, was in dieser Gruppe passiert ist, nicht, was bei dir garantiert passiert [[bmj]]. Für Haut und Aussehen haben wir keine Studie gefunden, die genau einen Monat misst.',
          },
        ],
      },
      {
        id: 'wochen',
        h2: 'Woche für Woche durch den Monat',
        blocks: [
          { t: 'h3', x: 'Woche 1' },
          {
            t: 'p',
            x: 'Wer viel getrunken hat, merkt Entzugszeichen meist innerhalb von 8 Stunden, am stärksten nach 24 bis 72 Stunden [[medline]]. Der Schlaf ist oft unruhiger, bevor er besser wird [[sleep]]. Mehr dazu in [1 Woche ohne Alkohol](/de/sobergirl/1-woche-ohne-alkohol).',
          },
          { t: 'h3', x: 'Woche 2' },
          {
            t: 'p',
            x: 'Der Entzug liegt hinter dir, die Abende sind die eigentliche Aufgabe. Was nach zwei Wochen belegt ist, steht in [14 Tage ohne Alkohol](/de/sobergirl/14-tage-ohne-alkohol).',
          },
          { t: 'h3', x: 'Woche 3' },
          {
            t: 'p',
            x: 'Das ist das Fenster, in dem sich ein erhöhter GGT-Wert meist normalisiert [[niemela]]. Tag für Tag erklärt in [Leberwerte ohne Alkohol](/de/sobergirl/leberwerte-ohne-alkohol).',
          },
          { t: 'h3', x: 'Woche 4' },
          {
            t: 'p',
            x: 'Jetzt ist der Zeitpunkt, an dem die Studien gemessen haben. Wenn du vorher Werte hattest, lass sie jetzt vergleichen. Und überleg, wie es weitergehen soll, bevor der Monat endet.',
          },
        ],
      },
      {
        id: 'abnehmen',
        h2: 'Nimmt man in einem Monat ohne Alkohol ab?',
        blocks: [
          {
            t: 'p',
            x: 'Ein wenig. In der BMJ-Open-Studie sank das Gewicht nach einem Monat um 1,5 % [[bmj]]. Bei 80 Kilo sind das etwa 1,2 Kilo. In der Dry-January-Auswertung gaben 54 % an, abgenommen zu haben [[acuk]]. Wie viel es bei dir ist, hängt davon ab, wie viel du vorher getrunken hast und was du stattdessen isst und trinkst. Eine Schätzung für deine eigenen Getränke liefert unser englischsprachiger [Rechner zum Abnehmen ohne Alkohol](/sobergirl/alcohol-weight-loss-calculator).',
          },
        ],
      },
      {
        id: 'vorher-nachher',
        h2: 'Dein eigenes Vorher-Nachher',
        blocks: [
          {
            t: 'ol',
            items: [
              '**Foto an Tag 1,** gleiches Licht, gleiche Stelle, und noch einmal an Tag 30.',
              '**Gewicht** an Tag 1 und Tag 30, morgens vor dem Frühstück.',
              '**Blutdruck,** wenn du ein Messgerät hast, drei Tage am Anfang und drei Tage am Ende.',
              '**Schlaf:** Bewerte ihn jeden Morgen von 1 bis 5.',
              '**Leberwerte:** vor dem Aufhören und nach 3 bis 4 Wochen in der Hausarztpraxis.',
              '**Geld:** Schreib auf, was du sonst pro Woche für Alkohol ausgegeben hast.',
            ],
          },
        ],
      },
      {
        id: 'danach',
        h2: 'Nach dem Monat: weitermachen oder wieder trinken?',
        blocks: [
          {
            t: 'p',
            x: 'In der Studie mit moderaten Trinkern stieg GGT wieder auf den Ausgangswert, als die Teilnehmenden erneut tranken [[munsterman]]. Ein Monat ist also ein Neustart, kein Vorrat. Wenn dir der Monat gutgetan hat, ist der nächste natürliche Schritt [3 Monate ohne Alkohol](/de/sobergirl/3-monate-ohne-alkohol). Wenn du wieder trinken möchtest, plane feste alkoholfreie Tage pro Woche, statt zum alten Muster zurückzukehren.',
          },
          {
            t: 'callout',
            kind: 'safety',
            title: 'Wann du ärztliche Hilfe brauchst',
            x: 'Wer täglich oder viel getrunken hat, sollte vor dem Aufhören mit einer Ärztin oder einem Arzt sprechen, denn ein Entzug kann gefährlich sein. Bei Krampfanfällen, Fieber, starker Verwirrtheit oder Halluzinationen gilt: Notruf 112 [[medline]]. Rat bekommst du bei der Sucht & Drogen Hotline unter 01806 313031, täglich von 8 bis 24 Uhr [[bioeg]].',
          },
        ],
      },
      {
        id: 'try-it',
        h2: 'Deinen Monat mit Sober Girl zählen',
        blocks: [
          {
            t: 'cta',
            title: 'Vom ersten Tag bis zum 30-Tage-Abzeichen',
            x: 'Sober Girl zählt deine Tage und dein gespartes Geld, fragt einmal am Tag nach deiner Stimmung und hat einen Craving-SOS mit Atemübung. Nach 30 Tagen gibt es ein Abzeichen. Die Grundfunktionen sind kostenlos. Die App ist derzeit nur auf Englisch.',
          },
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      {
        q: 'Was passiert nach einem Monat ohne Alkohol?',
        a: 'In einer Studie im BMJ Open sanken nach einem Monat Pause die Insulinresistenz um 25,9 %, der systolische Blutdruck um 6,6 % und das Gewicht um 1,5 %. Bei moderaten Trinkern sank der Leberwert GGT. Viele berichten von besserem Schlaf und mehr Energie.',
      },
      {
        q: 'Wie viel nimmt man in 4 Wochen ohne Alkohol ab?',
        a: 'In der BMJ-Open-Studie im Schnitt 1,5 % des Körpergewichts, bei 80 Kilo also etwa 1,2 Kilo. Wie viel es bei dir ist, hängt von deinem bisherigen Trinken ab und davon, was du stattdessen isst.',
      },
      {
        q: 'Erholt sich die Leber in einem Monat ohne Alkohol?',
        a: 'Die Leberwerte oft ja: GGT normalisiert sich meist innerhalb von 2 bis 3 Wochen und sank bei moderaten Trinkern nach einem Monat. Eine Fettleber braucht länger. Wie es deiner Leber geht, zeigt eine Untersuchung.',
      },
      {
        q: 'Lohnt sich ein Monat ohne Alkohol, wenn ich danach wieder trinke?',
        a: 'Ja, aber der Effekt hält nicht von selbst. In einer Studie stieg GGT wieder auf den Ausgangswert, als die Teilnehmenden erneut tranken. Feste alkoholfreie Tage helfen, mehr von dem Monat mitzunehmen.',
      },
      {
        q: 'Schläft man nach einem Monat ohne Alkohol besser?',
        a: 'Viele berichten davon: In einer Dry-January-Auswertung sagten 70 %, sie schliefen besser. Am Anfang kann der Schlaf aber unruhiger sein, bevor er sich einpendelt.',
      },
      {
        q: 'Gibt es Sober Girl auf Deutsch?',
        a: 'Noch nicht. Die App ist derzeit auf Englisch, für iPhone und Android. Tageszähler, gespartes Geld und Check-in kommen mit wenig Text aus.',
      },
    ],
    related: ['leberwerte-ohne-alkohol', '14-tage-ohne-alkohol', '3-monate-ohne-alkohol', '1-woche-ohne-alkohol', '6-wochen-ohne-alkohol', '3-wochen-ohne-alkohol'],
    shots: [
      { file: 'milestones', alt: 'Sober-Girl-App mit dem freigeschalteten 30-Tage-Abzeichen, englische Oberfläche', title: '30-Tage-Abzeichen', caption: 'Nach einem Monat gibt es das 30-Tage-Abzeichen. Beispieldaten, App auf Englisch.' },
      { file: 'home', alt: 'Startbildschirm der Sober-Girl-App mit Tageszähler, Check-in und gespartem Geld, englische Oberfläche', title: 'Tageszähler', caption: 'Tage und gespartes Geld auf einen Blick. Beispieldaten, App auf Englisch.' },
    ],
  },
];
