import { ARTICLES, citedIds, type Article } from './articles';
import { SOURCES } from './sources';
import { DE_LEBER_ARTICLES } from './de-leber';
import { DE_TAGE_ARTICLES } from './de-tage';
import { DE_WOCHEN_ARTICLES } from './de-wochen';

// German guides, served at /de/sobergirl/<slug>. Each one is written for German search intent
// (researched German keywords and People-Also-Ask questions), not translated from an English page.
// Writing rules: docs/skills/04-seo-blog-writer.skill.md and plan section 3b. Voice: "du", no em dashes.
export const DE_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ 3 Monate ohne Alkohol */
  {
    slug: '3-monate-ohne-alkohol',
    lang: 'de',
    enSlug: '90-days-sober',
    updated: '2026-10-19',
    metaTitle: '3 Monate ohne Alkohol: Vorher-Nachher bei Leber und Gehirn',
    metaDescription:
      'Was nach 3 Monaten ohne Alkohol belegt ist: Leberwerte, Gehirn, Schlaf, Gewicht, Haut. Mit Quellen, und so misst du dein eigenes Vorher-Nachher.',
    h1: '3 Monate ohne Alkohol: was sich vorher und nachher wirklich ändert',
    dek: 'Kurz gesagt: Nach drei Monaten sind Leberwerte, Blutdruck und Schlaf am besten belegt. Zur Haut gibt es kaum Studien. Hier steht, was gemessen wurde, was nicht, und wie du dein eigenes Vorher-Nachher festhältst.',
    quickAnswer:
      'Nach 3 Monaten ohne Alkohol sind vor allem Veränderungen an Leber, Blutdruck und Schlaf belegt. Schon ein Monat Pause senkte in einer Studie mit moderaten Trinkern den Leberwert GGT [[munsterman]], und in einer anderen fielen Insulinresistenz, Blutdruck und Gewicht [[bmj]]. Eine Fettleber kann sich zurückbilden, wenn kein Alkohol mehr getrunken wird [[liver]], und bei Menschen nach einer Alkoholbehandlung wurde die Hirnrinde über 7,3 Monate in den meisten gemessenen Regionen wieder dicker [[durazzo]]. Ein festes Datum, an dem „die Leber geheilt“ ist, gibt die Forschung nicht her.',
    kicker: 'Meilenstein',
    keywords: ['3 monate ohne alkohol', '3 monate ohne alkohol vorher nachher', 'drei monate ohne alkohol', '90 tage ohne alkohol', '12 wochen ohne alkohol', 'leberwerte nach 3 monaten ohne alkohol'],
    heroAlt: 'Ein blühender Baum mit fallenden Blütenblättern und einem pflaumenfarbenen 90-Tage-Abzeichen',
    sources: ['munsterman', 'bmj', 'liver', 'durazzo', 'sleep', 'acuk', 'medline', 'bioeg', 'niaaaRecovery'],
    sections: [
      {
        id: 'ueberblick',
        h2: 'Vorher und nachher: was nach 3 Monaten belegt ist',
        blocks: [
          {
            t: 'p',
            x: 'Die ehrliche Antwort: Für Leber, Blutdruck, Gewicht und Schlaf gibt es Studien, für die Haut kaum. Die meisten Studien haben einen Monat ohne Alkohol untersucht, nicht genau drei. Deshalb steht in der Tabelle, was gemessen wurde und wie belastbar es ist.',
          },
          {
            t: 'table',
            head: ['Bereich', 'Was Studien zeigen', 'Wie belastbar'],
            rows: [
              ['Leberwerte (GGT)', 'Sinken schon nach einem Monat Pause bei gesunden, moderaten Trinkern und steigen wieder, wenn sie erneut trinken [[munsterman]]', 'Studie, ein Monat'],
              ['Fettleber', 'Kann sich zurückbilden, wenn der Alkohol wegfällt. Fortgeschrittene Schäden können sich stabilisieren [[liver]]', 'Übersichtsarbeit'],
              ['Blutdruck, Insulinresistenz, Gewicht', 'Nach einem Monat ohne Alkohol gesunken, im Vergleich zu Menschen, die weiter tranken [[bmj]]', 'Beobachtungsstudie, ein Monat'],
              ['Schlaf', 'Alkohol stört die zweite Nachthälfte und verkürzt den REM-Schlaf [[sleep]]. 70 % der Dry-January-Teilnehmenden berichteten von besserem Schlaf [[acuk]]', 'Studien und Selbstauskunft'],
              ['Gehirn', 'Die Hirnrinde wurde über 7,3 Monate in 25 von 34 Regionen dicker, bei Menschen nach einer Alkoholbehandlung [[durazzo]]', 'MRT-Studie, starke Trinker'],
              ['Haut und Aussehen', 'Eine Studie, die genau drei Monate ohne Alkohol und die Haut misst, haben wir nicht gefunden', 'Nicht belegt'],
            ],
            caption: 'Stand der Quellen: 19. Oktober 2026. Jede Zeile nennt, wie lange untersucht wurde.',
          },
          {
            t: 'callout',
            kind: 'safety',
            title: 'Wenn du viel trinkst: erst ärztlich sprechen',
            x: 'Wer täglich oder viel trinkt, sollte vor dem Aufhören mit einer Ärztin oder einem Arzt sprechen, denn ein Entzug kann gefährlich sein. Entzugszeichen beginnen meist innerhalb von 8 Stunden nach dem letzten Drink und sind nach 24 bis 72 Stunden am stärksten [[medline]]. Bei Krampfanfällen, Fieber, starker Verwirrtheit oder Halluzinationen gilt: Notruf 112 [[medline]]. Rat bekommst du bei der Sucht & Drogen Hotline unter 01806 313031, täglich von 8 bis 24 Uhr [[bioeg]].',
          },
        ],
      },
      {
        id: 'leberwerte',
        h2: 'Leberwerte nach 3 Monaten ohne Alkohol',
        blocks: [
          {
            t: 'p',
            x: 'Die Leberwerte sind der Teil des Vorher-Nachher, den du wirklich messen kannst. In einer Studie aus Nijmegen sank der Wert Gamma-GT (GGT) bei gesunden, moderaten Trinkern schon nach einem Monat ohne Alkohol. Als sie wieder tranken, stieg er auf den Ausgangswert zurück [[munsterman]].',
          },
          {
            t: 'p',
            x: 'Für die Leber selbst gilt: Eine alkoholbedingte Fettleber kann sich zurückbilden, wenn kein Alkohol mehr getrunken wird, und bei fortgeschrittenen Schäden kann Abstinenz den Zustand stabilisieren [[liver]]. Die oft gelesene Aussage „nach 3 Monaten hat sich die Leber erholt“ ist so pauschal nicht belegt. Wie es deiner Leber geht, zeigt nur eine Blutuntersuchung.',
          },
          {
            t: 'ul',
            items: [
              '**Vorher messen lassen.** Wenn du gerade erst aufhörst, bitte deine Hausarztpraxis um GGT, GOT und GPT. Dann hast du einen echten Ausgangswert.',
              '**Nach drei Monaten wiederholen.** Derselbe Test, am besten im selben Labor, macht den Vergleich aussagekräftig.',
              '**Hohe Werte ernst nehmen.** Bleiben die Werte trotz Pause hoch, gehört das ärztlich abgeklärt.',
            ],
          },
        ],
      },
      {
        id: 'gehirn',
        h2: 'Gehirn: wie lange dauert die Erholung?',
        blocks: [
          {
            t: 'p',
            x: 'Die Erholung beginnt früh und geht über Monate weiter. In einer MRT-Studie mit Menschen, die wegen einer Alkoholerkrankung behandelt wurden, nahm die Dicke der Hirnrinde über 7,3 Monate Abstinenz in 25 von 34 gemessenen Regionen zu. In 19 Regionen ging es zwischen der ersten Woche und dem ersten Monat schneller als danach [[durazzo]].',
          },
          {
            t: 'p',
            x: 'Zwei Einschränkungen gehören dazu: Die Teilnehmenden hatten vorher sehr viel getrunken, und beim letzten Termin wurden nur 40 Personen untersucht [[durazzo]]. Ob jemand, der abends ein, zwei Gläser Wein trinkt, Ähnliches im MRT zeigen würde, sagt die Studie nicht. Einen klareren Kopf kannst du aber selbst beobachten: Notiere heute und an Tag 90, wie konzentriert du dich fühlst.',
          },
        ],
      },
      {
        id: 'aussehen',
        h2: 'Aussehen, Haut und Gewicht: das ehrliche Vorher-Nachher',
        blocks: [
          {
            t: 'p',
            x: 'Beim Gewicht gibt es Daten, bei der Haut kaum. In einer Studie im Fachjournal BMJ Open nahmen Menschen, die einen Monat auf Alkohol verzichteten, ab, im Vergleich zu denen, die weiter tranken. Auch Blutdruck und Insulinresistenz sanken [[bmj]].',
          },
          {
            t: 'p',
            x: 'Viele Seiten versprechen nach einigen Wochen weniger Falten und reinere Haut. Eine Studie, die genau das für drei Monate ohne Alkohol misst, haben wir nicht gefunden. Wenn dir dein Gesicht wichtig ist, verlass dich nicht auf Versprechen, sondern auf deine eigenen Fotos.',
          },
        ],
      },
      {
        id: 'warum-3-monate',
        h2: 'Warum drei Monate eine echte Etappe sind',
        blocks: [
          {
            t: 'p',
            x: 'Drei Monate sind mehr als eine runde Zahl. In den Forschungsdefinitionen des US-Instituts NIAAA gelten die ersten 3 Monate als „initiale“ Phase und die Zeit von 3 Monaten bis zu einem Jahr als „frühe“ Phase, sowohl für das Ende einer Alkoholerkrankung als auch für das Ende von starkem Trinken [[niaaaRecovery]]. Mit Tag 90 wechselst du also von der Startphase in die nächste.',
          },
          {
            t: 'p',
            x: 'Um diese Zeit fühlt sich der Alltag ohne Alkohol oft schon normal an. Das ist gut, macht aber auch nachlässig. Was dich bis hierher gebracht hat, ein Plan für die Abende, ein sichtbarer Grund, ein kurzer täglicher Check-in, lohnt sich weiter.',
          },
        ],
      },
      {
        id: 'eigene-bilanz',
        h2: 'So misst du dein eigenes Vorher-Nachher',
        blocks: [
          {
            t: 'p',
            x: 'Die besten Belege für dich sind deine eigenen. Fünf Dinge reichen:',
          },
          {
            t: 'ol',
            items: [
              '**Fotografiere dich an Tag 1.** Gleiches Licht, gleiche Uhrzeit, ohne Filter. Wiederhole das Foto an Tag 30 und an Tag 90.',
              '**Lass deine Leberwerte bestimmen.** GGT, GOT und GPT in der Hausarztpraxis, einmal am Anfang und einmal nach drei Monaten.',
              '**Miss Blutdruck und Gewicht.** Einmal pro Woche, morgens, unter gleichen Bedingungen.',
              '**Notiere deinen Schlaf.** Ein Satz am Morgen reicht: Wie oft bist du aufgewacht, wie fit fühlst du dich?',
              '**Zähl die Tage und das gesparte Geld.** Auf Papier oder in einer App. Hauptsache, du siehst die Zahl jeden Tag.',
            ],
          },
          {
            t: 'p',
            x: 'Wundere dich nicht, wenn der Schlaf anfangs schlechter wird. Eine Übersichtsarbeit nennt Schlafprobleme als häufige Beschwerde in den Wochen nach dem Aufhören [[sleep]]. Das heißt nicht, dass die Pause nicht wirkt.',
          },
        ],
      },
      {
        id: 'try-it',
        h2: 'Deine 90 Tage mit Sober Girl zählen',
        blocks: [
          {
            t: 'cta',
            title: 'Ein ruhiger, privater Ort für deine Tage',
            x: 'Sober Girl zählt deine Tage und dein gespartes Geld, fragt einmal am Tag nach deiner Stimmung und hat einen Craving-SOS mit Atemübung. Bei 90 Tagen gibt es ein eigenes Abzeichen. Die Grundfunktionen sind kostenlos. Die App ist derzeit nur auf Englisch.',
          },
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      {
        q: 'Was passiert im Körper nach 3 Monaten ohne Alkohol?',
        a: 'Am besten belegt sind niedrigere Leberwerte, ein niedrigerer Blutdruck, weniger Insulinresistenz und etwas Gewichtsverlust, wobei die Studien meist einen Monat untersucht haben. Eine Fettleber kann sich zurückbilden, und Teile der Hirnrinde erholen sich über Monate. Zur Haut gibt es kaum Daten.',
      },
      {
        q: 'Wie lange braucht die Leber, um sich zu erholen?',
        a: 'Ein festes Datum gibt es nicht. Der Leberwert GGT sank in einer Studie schon nach einem Monat Pause. Eine Fettleber kann sich zurückbilden, fortgeschrittene Schäden können sich stabilisieren. Ob sich deine Leber erholt hat, zeigt eine Blutuntersuchung.',
      },
      {
        q: 'Wie lange dauert es, bis sich das Gehirn vom Alkohol erholt?',
        a: 'In einer MRT-Studie mit stark trinkenden Menschen nach einer Behandlung wurde die Hirnrinde über 7,3 Monate in den meisten gemessenen Regionen wieder dicker, in vielen Regionen am schnellsten im ersten Monat. Die Erholung beginnt also früh und dauert Monate.',
      },
      {
        q: 'Wie verändert sich das Aussehen, wenn man keinen Alkohol mehr trinkt?',
        a: 'Belegt ist vor allem ein leichter Gewichtsverlust nach einem Monat Pause. Zu Haut und Falten haben wir keine Studie gefunden, die drei Monate ohne Alkohol misst. Am ehrlichsten ist dein eigenes Foto von Tag 1 und Tag 90.',
      },
      {
        q: 'Nimmt man in 3 Monaten ohne Alkohol ab?',
        a: 'Oft ja, aber nicht garantiert. In einer Studie nahmen Menschen nach einem Monat ohne Alkohol ab. Wie viel, hängt davon ab, wie viel du vorher getrunken hast und was du stattdessen isst und trinkst.',
      },
      {
        q: 'Gibt es Sober Girl auf Deutsch?',
        a: 'Noch nicht. Die App ist derzeit auf Englisch, für iPhone und Android. Tageszähler, gespartes Geld und Check-in kommen mit wenig Text aus.',
      },
    ],
    related: ['1-monat-ohne-alkohol', 'leberwerte-ohne-alkohol', '1-woche-ohne-alkohol', '2-monate-ohne-alkohol', '1-jahr-ohne-alkohol'],
    shots: [
      { file: 'milestones', alt: 'Sober-Girl-App mit dem freigeschalteten 90-Tage-Abzeichen, englische Oberfläche', title: '90-Tage-Abzeichen', caption: 'Ab 90 Tagen beginnt die pflaumenfarbene Abzeichen-Stufe. Beispieldaten, App auf Englisch.' },
      { file: 'home', alt: 'Startbildschirm der Sober-Girl-App mit Tageszähler, Check-in und gespartem Geld, englische Oberfläche', title: 'Tageszähler', caption: 'Tage und gespartes Geld auf einen Blick. Beispieldaten, App auf Englisch.' },
    ],
  },
  /* ------------------------------------------------------------------ 1 Woche ohne Alkohol */
  {
    slug: '1-woche-ohne-alkohol',
    lang: 'de',
    enSlug: '1-week-sober',
    updated: '2026-10-19',
    metaTitle: '1 Woche ohne Alkohol: Was im Körper passiert, Leberwerte',
    metaDescription:
      'Eine Woche ohne Alkohol: was in den ersten 7 Tagen im Körper passiert, was Leberwerte nach einer Woche zeigen und wann du ärztliche Hilfe brauchst.',
    h1: '1 Woche ohne Alkohol: was in den ersten 7 Tagen im Körper passiert',
    dek: 'Kurz gesagt: Die erste Woche ist eine Umstellungswoche. Entzugszeichen sind nach 1 bis 3 Tagen am stärksten, der Schlaf kann noch holpern, und Leberwerte haben sich nach 7 Tagen erst wenig bewegt. Hier steht, was belegt ist und wie du die Woche gut schaffst.',
    quickAnswer:
      'In der ersten Woche ohne Alkohol stellt sich der Körper um. Bei Menschen, die viel trinken, beginnen Entzugszeichen wie Unruhe, Schwitzen oder Schlafprobleme meist innerhalb von 8 Stunden und sind nach 24 bis 72 Stunden am stärksten [[medline]]. Schlafprobleme sind in den Wochen nach dem Aufhören häufig [[sleep]]. Für Leberwerte ist eine Woche kurz: In einer kleinen Studie mit Männern im Alkoholentzug sank GGT nach 10 Tagen im Mittel, aber nicht statistisch sicher [[kethawath]], während ein Monat Pause GGT bei moderaten Trinkern senkte [[munsterman]].',
    kicker: 'Meilenstein',
    keywords: ['1 woche ohne alkohol', 'eine woche ohne alkohol', '7 tage ohne alkohol', '1 woche ohne alkohol leberwerte', 'eine woche kein alkohol', 'erste woche ohne alkohol'],
    heroAlt: 'Ein junger Baum mit ersten Ästen und einem grünen 7-Tage-Abzeichen',
    sources: ['medline', 'sleep', 'kethawath', 'munsterman', 'medlineDT', 'bioeg', 'niaaaUrges', 'bmj'],
    sections: [
      {
        id: 'tag-fuer-tag',
        h2: 'Die erste Woche ohne Alkohol, Tag für Tag',
        blocks: [
          {
            t: 'p',
            x: 'Wie sich die erste Woche anfühlt, hängt vor allem davon ab, wie viel du vorher getrunken hast. Wer selten trinkt, merkt oft vor allem die fehlende Gewohnheit. Wer täglich oder viel trinkt, sollte die ersten Tage ernst nehmen. Die Tabelle zeigt, was die medizinischen Quellen für diese Zeit beschreiben.',
          },
          {
            t: 'table',
            head: ['Zeitraum', 'Was häufig passiert'],
            rows: [
              ['Tag 1', 'Bei Menschen, die viel trinken, beginnen Entzugszeichen meist innerhalb von 8 Stunden nach dem letzten Drink: zum Beispiel Unruhe, Reizbarkeit, Schwitzen, Herzrasen, Kopfschmerzen, Übelkeit oder Zittern [[medline]].'],
              ['Tag 2 und 3', 'Entzugszeichen sind meist nach 24 bis 72 Stunden am stärksten [[medline]]. Ein schwerer Entzug, das Delirium tremens, beginnt am häufigsten 48 bis 96 Stunden nach dem letzten Drink [[medlineDT]].'],
              ['Tag 4 bis 7', 'Nach dem Höhepunkt lassen körperliche Entzugszeichen meist nach. Der Schlaf kann aber noch Wochen gestört sein, bei manchen sogar Monate [[medline]].'],
              ['Ab Tag 7', 'Selten tritt ein Delirium tremens erst 7 bis 10 Tage nach dem letzten Drink auf, vor allem bei Menschen, die schon einmal einen Entzug hatten [[medlineDT]].'],
            ],
            caption: 'Gilt vor allem für Menschen, die viel oder täglich getrunken haben. Stand der Quellen: 19. Oktober 2026.',
          },
          {
            t: 'callout',
            kind: 'safety',
            title: 'Wann du sofort Hilfe brauchst',
            x: 'Wer täglich oder viel trinkt, sollte vor dem Aufhören mit einer Ärztin oder einem Arzt sprechen, denn ein Entzug kann gefährlich sein. Bei Krampfanfällen, Fieber, starker Verwirrtheit, Halluzinationen oder unregelmäßigem Herzschlag gilt: Notruf 112 [[medline]]. Rat bekommst du bei der Sucht & Drogen Hotline unter 01806 313031, täglich von 8 bis 24 Uhr [[bioeg]].',
          },
        ],
      },
      {
        id: 'leberwerte',
        h2: 'Leberwerte nach 1 Woche ohne Alkohol',
        blocks: [
          {
            t: 'p',
            x: 'Eine Woche ist für Leberwerte kurz, und die Daten dazu sind dünn. In einer kleinen Studie aus Neu-Delhi wurden bei 25 Männern im stationären Alkoholentzug an Tag 1, 5 und 10 die Leberwerte gemessen. GGT sank im Mittel von etwa 348 auf 203 U/l, der Rückgang war aber statistisch nicht sicher. Der Wert AST (GOT) sank dagegen deutlich [[kethawath]].',
          },
          {
            t: 'p',
            x: 'Die Autorinnen und Autoren verweisen auf frühere Studien, nach denen sich GGT bei Abstinenz innerhalb von 2 bis 3 Wochen normalisiert [[kethawath]]. Bei gesunden, moderaten Trinkern sank GGT nach einem Monat ohne Alkohol und stieg wieder, als sie erneut tranken [[munsterman]].',
          },
          {
            t: 'p',
            x: 'Daraus folgt eine praktische Regel: Wenn du sehen willst, was die Pause für deine Leber bringt, lass die Werte am Anfang und nach etwa 4 Wochen messen, nicht schon nach 7 Tagen. Wie sich die Werte nach drei Monaten entwickeln, steht in unserem Artikel [3 Monate ohne Alkohol](/de/sobergirl/3-monate-ohne-alkohol).',
          },
        ],
      },
      {
        id: 'schlaf',
        h2: 'Schlaf in der ersten Woche: erst schlechter, dann besser',
        blocks: [
          {
            t: 'p',
            x: 'Viele hoffen, dass sie ohne Alkohol sofort besser schlafen. Oft wird es zuerst unruhiger. Alkohol macht anfangs müde, stört aber die zweite Nachthälfte und verkürzt den REM-Schlaf [[sleep]]. Fällt er weg, braucht der Schlaf Zeit, sich neu einzupendeln.',
          },
          {
            t: 'p',
            x: 'Eine Übersichtsarbeit nennt Schlaflosigkeit und lebhafte Träume als häufige Beschwerden nach dem Aufhören, und je nach Studie berichten 36 bis 91 Prozent von Schlafproblemen beim Trinken oder in den Wochen danach [[sleep]]. Eine schlechte Nacht in Woche eins heißt also nicht, dass die Pause nicht wirkt.',
          },
        ],
      },
      {
        id: 'durchhalten',
        h2: 'So kommst du durch die erste Woche',
        blocks: [
          {
            t: 'p',
            x: 'Schwierig wird es oft genau dann, wenn du sonst getrunken hättest. Plane für diese Momente vor, statt dich nur auf Willenskraft zu verlassen:',
          },
          {
            t: 'ol',
            items: [
              '**Räum den Alkohol aus dem Haus.** Wenig oder kein Alkohol zu Hause ist eine der Strategien, die das US-Institut NIAAA gegen Verlangen nennt [[niaaaUrges]].',
              '**Plane die Stunde, in der du sonst trinkst.** Schreib auf, was du um diese Uhrzeit stattdessen tust: Dusche, Spaziergang, ein anderes Getränk in einem schönen Glas.',
              '**Lass das Verlangen vorbeiziehen.** NIAAA beschreibt Verlangen als kurzlebig, vorhersehbar und kontrollierbar und empfiehlt, es auszusitzen, dich an deine Gründe zu erinnern, mit jemandem zu reden oder dich abzulenken [[niaaaUrges]].',
              '**Sag einer Person Bescheid.** „Ich trinke diese Woche nichts“ reicht schon.',
              '**Zähl die Tage.** Auf Papier oder in einer App. Sieben Striche auf einem Zettel sind ein echter Beweis.',
            ],
          },
          {
            t: 'p',
            x: 'Und was bringt eine Woche überhaupt? Die am besten untersuchten Effekte, etwa niedrigerer Blutdruck, weniger Insulinresistenz und etwas Gewichtsverlust, wurden nach einem Monat gemessen [[bmj]]. Die erste Woche ist der Teil, der diesen Monat möglich macht.',
          },
        ],
      },
      {
        id: 'try-it',
        h2: 'Deine erste Woche mit Sober Girl zählen',
        blocks: [
          {
            t: 'cta',
            title: 'Jeder Tag zählt, und du siehst ihn',
            x: 'Sober Girl zählt deine Tage und dein gespartes Geld, fragt einmal am Tag nach deiner Stimmung und hat einen Craving-SOS mit Atemübung und 10-Minuten-Timer für die schwierigen Momente. Nach 1, 3 und 7 Tagen gibt es je ein Abzeichen. Die Grundfunktionen sind kostenlos. Die App ist derzeit nur auf Englisch.',
          },
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      {
        q: 'Was passiert nach einer Woche ohne Alkohol?',
        a: 'Bei Menschen, die viel getrunken haben, ist der Höhepunkt der Entzugszeichen nach 1 bis 3 Tagen meist vorbei, der Schlaf kann aber noch Wochen gestört sein. Messbare Effekte wie niedrigerer Blutdruck und Gewichtsverlust sind vor allem nach einem Monat belegt. Die erste Woche ist die Umstellung.',
      },
      {
        q: 'Sind die Leberwerte nach einer Woche ohne Alkohol besser?',
        a: 'Teilweise. In einer kleinen Studie sank GGT nach 10 Tagen im Mittel, aber nicht statistisch sicher, während AST deutlich sank. Frühere Studien nennen 2 bis 3 Wochen, bis sich GGT normalisiert. Für einen aussagekräftigen Vergleich lass die Werte nach etwa 4 Wochen messen.',
      },
      {
        q: 'Ist es normal, in der ersten Woche ohne Alkohol schlecht zu schlafen?',
        a: 'Ja, das ist häufig. Schlaflosigkeit und lebhafte Träume gehören zu den typischen Beschwerden nach dem Aufhören. Bei manchen dauert es Wochen oder Monate, bis sich der Schlaf einpendelt.',
      },
      {
        q: 'Wann ist der Alkoholentzug am schlimmsten?',
        a: 'Meist nach 24 bis 72 Stunden. Ein schwerer Entzug, das Delirium tremens, beginnt am häufigsten 48 bis 96 Stunden nach dem letzten Drink und selten erst nach 7 bis 10 Tagen. Bei Krampfanfällen, Fieber, Verwirrtheit oder Halluzinationen: Notruf 112.',
      },
      {
        q: 'Bringt eine Woche ohne Alkohol überhaupt etwas?',
        a: 'Sie ist vor allem der Anfang. Die besten Daten gibt es für einen Monat Pause. Wer die erste Woche schafft, hat die schwierigste Umstellung hinter sich und weiß, welche Situationen schwer sind.',
      },
      {
        q: 'Gibt es Sober Girl auf Deutsch?',
        a: 'Noch nicht. Die App ist derzeit auf Englisch, für iPhone und Android. Tageszähler, gespartes Geld und Check-in kommen mit wenig Text aus.',
      },
    ],
    related: ['3-tage-ohne-alkohol', '4-tage-ohne-alkohol', '5-tage-ohne-alkohol', '3-monate-ohne-alkohol', '14-tage-ohne-alkohol', 'leberwerte-ohne-alkohol'],
    shots: [
      { file: 'sos', alt: 'Craving-SOS in der Sober-Girl-App mit Atemübung und Timer, englische Oberfläche', title: 'Craving-SOS', caption: 'Für die Stunde, in der du sonst trinkst: Atemübung und 10-Minuten-Timer. Beispieldaten, App auf Englisch.' },
      { file: 'home', alt: 'Startbildschirm der Sober-Girl-App mit Tageszähler, Check-in und gespartem Geld, englische Oberfläche', title: 'Tageszähler', caption: 'Tage und gespartes Geld auf einen Blick. Beispieldaten, App auf Englisch.' },
    ],
  },
  /* ------------------------------------------------------------------ 14 Tage ohne Alkohol */
  {
    slug: '14-tage-ohne-alkohol',
    lang: 'de',
    enSlug: '2-weeks-sober',
    updated: '2026-10-22',
    metaTitle: '14 Tage ohne Alkohol: Leberwerte und was sich messen lässt',
    metaDescription:
      'Zwei Wochen ohne Alkohol: was Studien zu Leberwerten (GGT) nach 2 bis 3 Wochen zeigen, warum der Schlaf noch holpern kann und wann sich ein Bluttest lohnt.',
    h1: '14 Tage ohne Alkohol: was bei Leberwerten und Schlaf belegt ist',
    dek: 'Kurz gesagt: Nach zwei Wochen ist der Entzug vorbei, und die Leberwerte beginnen sich in dem Zeitfenster zu bewegen, das frühere Studien nennen. Hier steht, was belegt ist, was nicht, und wann ein Bluttest sinnvoll ist.',
    quickAnswer:
      'Nach 14 Tagen ohne Alkohol liegt der Höhepunkt der Entzugszeichen, meist 24 bis 72 Stunden nach dem letzten Drink, weit hinter dir [[medline]]. Für die Leber verweist eine kleine Studie auf frühere Arbeiten, nach denen sich der Leberwert GGT bei Abstinenz innerhalb von 2 bis 3 Wochen normalisiert [[kethawath]]. Tag 14 liegt also mitten in diesem Fenster. Bei gesunden, moderaten Trinkern sank GGT nach einem Monat ohne Alkohol [[munsterman]]. Für einen fairen Vergleich lass die Werte am Anfang und nach 3 bis 4 Wochen messen.',
    kicker: 'Meilenstein',
    keywords: ['14 tage ohne alkohol', '14 tage ohne alkohol leberwerte', 'zwei wochen ohne alkohol', '2 wochen kein alkohol', '2 wochen ohne alkohol', '2 wochen keinen alkohol', 'leber 14 tage ohne alkohol'],
    heroAlt: 'Ein junger Baum mit Blättern und einem pflaumenfarbenen 14-Tage-Abzeichen',
    sources: ['medline', 'kethawath', 'munsterman', 'sleep', 'bmj', 'bioeg'],
    sections: [
      {
        id: 'leberwerte',
        h2: 'Leberwerte nach 14 Tagen ohne Alkohol',
        blocks: [
          {
            t: 'p',
            x: 'GGT ist ein Leberwert, den Ärztinnen und Ärzte als Hinweis auf kürzlichen Alkoholkonsum nutzen. In einer kleinen Studie mit 25 Männern im stationären Entzug wurden die Leberwerte an Tag 1, 5 und 10 gemessen. Die Autorinnen und Autoren verweisen auf frühere Studien, nach denen sich GGT bei Abstinenz innerhalb von 2 bis 3 Wochen normalisiert [[kethawath]].',
          },
          {
            t: 'table',
            head: ['Zeitraum', 'Was die Quellen zeigen'],
            rows: [
              ['Tag 1 bis 10', 'Kleine Entzugsstudie: GGT sank im Mittel, aber nicht statistisch sicher, AST sank deutlich [[kethawath]].'],
              ['2 bis 3 Wochen', 'Fenster, in dem sich GGT nach früheren Studien normalisiert [[kethawath]]. Tag 14 liegt darin.'],
              ['1 Monat', 'Bei gesunden, moderaten Trinkern sank GGT und stieg wieder, als sie erneut tranken [[munsterman]].'],
            ],
            caption: 'Es sind Studien an bestimmten Gruppen, keine Zusage für deine eigenen Werte. Stand der Quellen: 22. Oktober 2026.',
          },
          {
            t: 'p',
            x: 'Praktisch heißt das: Wenn du wissen willst, was die Pause für deine Leber gebracht hat, brauchst du einen Wert von vor dem Aufhören und eine zweite Messung nach 3 bis 4 Wochen. Nach genau 14 Tagen ist ein Test möglich, aber der Vergleich mit dem Monat ist sauberer. Wie sich die Werte nach einer Woche verhalten, steht in [1 Woche ohne Alkohol](/de/sobergirl/1-woche-ohne-alkohol), und nach drei Monaten in [3 Monate ohne Alkohol](/de/sobergirl/3-monate-ohne-alkohol). Alle Zeitpunkte von Tag 7 bis 4 Monate stehen in der Übersicht [Leberwerte ohne Alkohol](/de/sobergirl/leberwerte-ohne-alkohol).',
          },
        ],
      },
      {
        id: 'schlaf',
        h2: 'Warum der Schlaf nach zwei Wochen noch holpern kann',
        blocks: [
          {
            t: 'p',
            x: 'Eine Übersichtsarbeit zum Schlaf zeigt, dass die Schlafeffizienz bei Menschen kurz nach dem Entzug meist geringer ist. Die untersuchten Studien deckten Zeiträume von 16 bis 46 Tagen Abstinenz ab [[sleep]]. Tag 14 liegt in dieser Spanne. Eine unruhige Nacht heißt also nicht, dass die Pause nicht wirkt.',
          },
          {
            t: 'ul',
            items: [
              'Steh jeden Tag zur gleichen Zeit auf, auch nach einer schlechten Nacht, und lass die Schlafenszeit folgen.',
              'Leg die Abendroutine früher an. Die Stunde, in der du sonst getrunken hast, eignet sich für Dusche oder Spaziergang.',
              'Bewerte deinen Schlaf eine Woche lang jeden Morgen von 1 bis 5. Ein Verlauf sagt mehr als eine einzelne Nacht.',
            ],
          },
        ],
      },
      {
        id: 'ein-monat',
        h2: 'Was erst nach einem Monat gemessen wurde',
        blocks: [
          {
            t: 'p',
            x: 'Niedrigerer Blutdruck, weniger Insulinresistenz und etwas Gewichtsverlust sind in einer Studie mit Menschen belegt, die einen Monat lang auf Alkohol verzichteten [[bmj]]. Nach 14 Tagen bist du auf dem Weg dorthin, aber diese Werte wurden nicht zur Halbzeit erfasst. Das ist kein Grund zu zweifeln, sondern eine Erinnerung, dass zwei Wochen ein Zwischenstand sind.',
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
        h2: 'Deine zwei Wochen mit Sober Girl zählen',
        blocks: [
          {
            t: 'cta',
            title: 'Vom 14-Tage-Abzeichen zum Monat',
            x: 'Sober Girl zählt deine Tage und dein gespartes Geld und fragt einmal am Tag nach deiner Stimmung. Nach 14 Tagen gibt es ein Abzeichen, und der Baum wächst zum jungen Baum. Die Grundfunktionen sind kostenlos. Die App ist derzeit nur auf Englisch.',
          },
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      {
        q: 'Was passiert nach 14 Tagen ohne Alkohol?',
        a: 'Die Entzugszeichen sind bei den meisten Menschen lange vorbei. Der Leberwert GGT beginnt sich nach früheren Studien innerhalb von 2 bis 3 Wochen zu normalisieren, und der Schlaf kann noch unruhig sein. Gut belegte Effekte wie niedrigerer Blutdruck stammen aus Studien über einen Monat.',
      },
      {
        q: 'Sind die Leberwerte nach 14 Tagen ohne Alkohol besser?',
        a: 'Möglicherweise. Eine kleine Studie verweist auf frühere Arbeiten, nach denen sich GGT innerhalb von 2 bis 3 Wochen normalisiert. Das sind Studien an bestimmten Gruppen. Für deinen eigenen Vergleich brauchst du einen Wert von vor dem Aufhören und eine Messung nach 3 bis 4 Wochen.',
      },
      {
        q: 'Lohnt sich ein Bluttest nach zwei Wochen?',
        a: 'Er ist möglich, aber der Vergleich nach 3 bis 4 Wochen ist aussagekräftiger. Sprich mit deiner Ärztin oder deinem Arzt, welche Werte sinnvoll sind.',
      },
      {
        q: 'Ist es normal, nach zwei Wochen ohne Alkohol schlecht zu schlafen?',
        a: 'Ja. Eine Übersichtsarbeit fand eine geringere Schlafeffizienz bei Menschen kurz nach dem Entzug, in Studien über 16 bis 46 Tage Abstinenz.',
      },
      {
        q: 'Wann ist ein Entzug nach zwei Wochen noch gefährlich?',
        a: 'Selten. Ein Delirium tremens beginnt meist 48 bis 96 Stunden nach dem letzten Drink. Wenn du dich plötzlich verwirrt, fiebrig oder zittrig fühlst, such sofort ärztliche Hilfe, Notruf 112.',
      },
      {
        q: 'Gibt es Sober Girl auf Deutsch?',
        a: 'Noch nicht. Die App ist derzeit auf Englisch, für iPhone und Android. Tageszähler, gespartes Geld und Check-in kommen mit wenig Text aus.',
      },
    ],
    related: ['10-tage-ohne-alkohol', 'leberwerte-ohne-alkohol', '1-monat-ohne-alkohol', '1-woche-ohne-alkohol', '3-monate-ohne-alkohol', '5-tage-ohne-alkohol', '3-wochen-ohne-alkohol'],
    shots: [
      { file: 'milestones', alt: 'Meilensteine in der Sober-Girl-App mit Abzeichen von 1 bis 365 Tagen, englische Oberfläche', title: 'Abzeichen', caption: 'Abzeichen nach 1, 3, 7, 14, 30, 60, 90, 180 und 365 Tagen. Beispieldaten, App auf Englisch.' },
      { file: 'home', alt: 'Startbildschirm der Sober-Girl-App mit Tageszähler, Check-in und gespartem Geld, englische Oberfläche', title: 'Tageszähler', caption: 'Tage und gespartes Geld auf einen Blick. Beispieldaten, App auf Englisch.' },
    ],
  },

  /* ------------------------------------------------------------------ 5 Tage ohne Alkohol */
  {
    slug: '5-tage-ohne-alkohol',
    lang: 'de',
    enSlug: '5-days-sober',
    updated: '2026-10-22',
    metaTitle: '5 Tage ohne Alkohol: Was nach dem Höhepunkt passiert',
    metaDescription:
      '5 Tage ohne Alkohol: was an Tag 3, 4 und 5 im Körper passiert, wann der Entzug am stärksten ist, was die Leberwerte zeigen und wann du Hilfe brauchst.',
    h1: '5 Tage ohne Alkohol: was an Tag 3 bis 5 passiert',
    dek: 'Kurz gesagt: Tag 5 liegt meist hinter dem Höhepunkt der Entzugszeichen. Der Schlaf kann noch unruhig sein, und zu Leberwerten nach nur 5 Tagen gibt es kaum belastbare Daten. Hier steht, was belegt ist.',
    quickAnswer:
      'Nach 5 Tagen ohne Alkohol ist der Höhepunkt der Entzugszeichen bei den meisten vorbei: Er liegt meist 24 bis 72 Stunden nach dem letzten Drink [[medline]]. Ein schwerer Entzug, das Delirium tremens, beginnt am häufigsten 48 bis 96 Stunden danach [[medlineDT]]. Der Schlaf kann noch Wochen gestört sein [[sleep]]. Für Leberwerte ist 1 Woche kurz, und Daten zu genau 5 Tagen sind dünn: Eine kleine Entzugsstudie maß die Werte an Tag 1, 5 und 10 [[kethawath]].',
    kicker: 'Meilenstein',
    keywords: ['5 tage ohne alkohol', '5 tag ohne alkohol', '5 tage ohne alkohol was passiert im körper', '5 tage ohne alkohol leberwerte', 'fünf tage ohne alkohol', 'tag 3 bis 5 ohne alkohol'],
    heroAlt: 'Ein kleiner Baum mit ersten Blättern zwischen dem 3-Tage- und dem 7-Tage-Abzeichen',
    sources: ['medline', 'medlineDT', 'sleep', 'kethawath', 'niaaaUrges', 'bioeg'],
    sections: [
      {
        id: 'tag-3-bis-5',
        h2: 'Tag 3, 4 und 5 ohne Alkohol im Überblick',
        blocks: [
          {
            t: 'p',
            x: 'Wie sich diese Tage anfühlen, hängt davon ab, wie viel du vorher getrunken hast. Wer selten trinkt, spürt oft nur die fehlende Gewohnheit. Wer täglich oder viel getrunken hat, sollte genauer hinsehen. Die Tabelle ordnet die Tage in die Zeitfenster ein, die medizinische Quellen nennen.',
          },
          {
            t: 'table',
            head: ['Tag', 'Wo du im Zeitfenster stehst'],
            rows: [
              ['Tag 3 (48 bis 72 Stunden)', 'Ende des Höhepunkts der Entzugszeichen, der meist bei 24 bis 72 Stunden liegt [[medline]]. Das Delirium tremens beginnt am häufigsten 48 bis 96 Stunden nach dem letzten Drink [[medlineDT]].'],
              ['Tag 4 (72 bis 96 Stunden)', 'Du bist am Ende des Fensters für das Delirium tremens [[medlineDT]]. Fühlst du dich schlechter als an Tag 2, ruf noch heute eine Ärztin oder einen Arzt an.'],
              ['Tag 5 (96 bis 120 Stunden)', 'Hinter dem Höhepunkt. Selten beginnt ein Delirium tremens erst 7 bis 10 Tage nach dem letzten Drink [[medlineDT]].'],
            ],
            caption: 'Gilt vor allem für Menschen, die viel oder täglich getrunken haben. Nicht jeder hat Entzugszeichen. Stand der Quellen: 22. Oktober 2026.',
          },
          {
            t: 'callout',
            kind: 'safety',
            title: 'Wann du sofort Hilfe brauchst',
            x: 'Wer täglich oder viel trinkt, sollte vor dem Aufhören mit einer Ärztin oder einem Arzt sprechen. Bei Krampfanfällen, Fieber, starker Verwirrtheit, Halluzinationen oder unregelmäßigem Herzschlag gilt: Notruf 112 [[medline]]. Rat bekommst du bei der Sucht & Drogen Hotline unter 01806 313031, täglich von 8 bis 24 Uhr [[bioeg]].',
          },
        ],
      },
      {
        id: 'leberwerte',
        h2: 'Leberwerte nach 5 Tagen ohne Alkohol',
        blocks: [
          {
            t: 'p',
            x: 'Viele suchen nach Leberwerten nach 5 Tagen, aber die ehrliche Antwort ist: Es gibt dazu wenig belastbare Daten. Eine kleine Studie mit 25 Männern im stationären Entzug maß die Werte an Tag 1, 5 und 10. Über die 10 Tage sank GGT im Mittel, aber nicht statistisch sicher, während AST deutlich sank [[kethawath]]. Zahlen nur für Tag 5 nennen wir nicht, weil uns dazu keine belastbare Angabe vorliegt.',
          },
          {
            t: 'p',
            x: 'Wenn du den Effekt der Pause auf deine Leber sehen willst, misst du besser nach 3 bis 4 Wochen als nach 5 Tagen. Die Einordnung dazu steht in [14 Tage ohne Alkohol](/de/sobergirl/14-tage-ohne-alkohol) und in [1 Woche ohne Alkohol](/de/sobergirl/1-woche-ohne-alkohol).',
          },
        ],
      },
      {
        id: 'schlaf',
        h2: 'Schlaf an Tag 5: noch unruhig ist normal',
        blocks: [
          {
            t: 'p',
            x: 'Eine Übersichtsarbeit nennt Schlaflosigkeit und lebhafte Träume als häufige Beschwerden nach dem Aufhören, und je nach Studie berichten 36 bis 91 Prozent von Schlafproblemen beim Trinken oder in den Wochen danach [[sleep]]. Eine schlechte Nacht an Tag 5 sagt nichts über Tag 12.',
          },
        ],
      },
      {
        id: 'verlangen',
        h2: 'Das erste Wochenende ohne Alkohol',
        blocks: [
          {
            t: 'p',
            x: 'An Tag 5 ist oft schon Freitag oder Samstag, und die Gewohnheit richtet sich nicht nach dem Körper. Das US-Institut NIAAA beschreibt Verlangen als kurzlebig und beherrschbar und rät, sich an die eigenen Gründe zu erinnern, sich abzulenken oder es auszusitzen [[niaaaUrges]].',
          },
          {
            t: 'ol',
            items: [
              '**Entscheide vorher, wo du um 18 Uhr bist.** Nicht erst, wenn die Uhr schlägt.',
              '**Bestell das alkoholfreie Getränk zuerst.** Bevor jemand fragt.',
              '**Nenn die Zahl.** „Heute ist Tag 5“, einer Person gesagt, macht Tag 6 wahrscheinlicher.',
            ],
          },
        ],
      },
      {
        id: 'try-it',
        h2: 'Deine ersten Tage mit Sober Girl zählen',
        blocks: [
          {
            t: 'cta',
            title: 'Auf dem Weg zum 7-Tage-Abzeichen',
            x: 'Sober Girl zählt deine Tage und dein gespartes Geld, fragt einmal am Tag nach deiner Stimmung und hat einen Craving-SOS mit Atemübung und 10-Minuten-Timer. Nach 3 Tagen gibt es ein Abzeichen, das nächste kommt nach 7 Tagen. Die Grundfunktionen sind kostenlos. Die App ist derzeit nur auf Englisch.',
          },
        ],
      },
      { id: 'passt-sie', h2: 'Passt Sober Girl zu dir?', blocks: [{ t: 'fit' }] },
    ],
    faqs: [
      {
        q: 'Was passiert nach 5 Tagen ohne Alkohol im Körper?',
        a: 'Bei Menschen, die viel getrunken haben, ist der Höhepunkt der Entzugszeichen nach 24 bis 72 Stunden meist vorbei. Der Schlaf kann noch Wochen gestört sein. Bei Menschen, die nur gelegentlich trinken, ist die Umstellung oft klein.',
      },
      {
        q: 'Wie sind die Leberwerte nach 5 Tagen ohne Alkohol?',
        a: 'Dazu gibt es wenig belastbare Daten. Eine kleine Entzugsstudie maß die Werte an Tag 1, 5 und 10, und über 10 Tage sank GGT im Mittel nicht statistisch sicher, AST sank deutlich. Für einen aussagekräftigen Vergleich lass die Werte nach 3 bis 4 Wochen messen.',
      },
      {
        q: 'Was passiert nach 4 Tagen ohne Alkohol?',
        a: 'Tag 4 liegt am Ende des Zeitfensters, in dem ein Delirium tremens am häufigsten beginnt, 48 bis 96 Stunden nach dem letzten Drink. Wenn es dir schlechter geht als an Tag 2, such noch heute ärztliche Hilfe.',
      },
      {
        q: 'Wann ist der Entzug am schlimmsten?',
        a: 'Meist nach 24 bis 72 Stunden. Nach 5 Tagen ist dieser Höhepunkt bei den meisten vorbei. Bei Krampfanfällen, Fieber, Verwirrtheit oder Halluzinationen: Notruf 112.',
      },
      {
        q: 'Ist es normal, an Tag 5 Lust auf Alkohol zu haben?',
        a: 'Ja. Verlangen ist nach NIAAA kurzlebig und beherrschbar. Erinnere dich an deine Gründe, lenk dich ab oder lass es vorbeiziehen.',
      },
      {
        q: 'Gibt es Sober Girl auf Deutsch?',
        a: 'Noch nicht. Die App ist derzeit auf Englisch, für iPhone und Android. Tageszähler, gespartes Geld und Check-in kommen mit wenig Text aus.',
      },
    ],
    related: ['4-tage-ohne-alkohol', '1-woche-ohne-alkohol', '10-tage-ohne-alkohol', '14-tage-ohne-alkohol', 'leberwerte-ohne-alkohol', '3-monate-ohne-alkohol'],
    shots: [
      { file: 'sos', alt: 'Craving-SOS in der Sober-Girl-App mit Atemübung und Timer, englische Oberfläche', title: 'Craving-SOS', caption: 'Für die Stunde, in der du sonst trinkst. Beispieldaten, App auf Englisch.' },
      { file: 'home', alt: 'Startbildschirm der Sober-Girl-App mit Tageszähler, Check-in und gespartem Geld, englische Oberfläche', title: 'Tageszähler', caption: 'Tage und gespartes Geld auf einen Blick. Beispieldaten, App auf Englisch.' },
    ],
  },
  ...DE_LEBER_ARTICLES,
  ...DE_TAGE_ARTICLES,
  ...DE_WOCHEN_ARTICLES,
];

// Same build-time checks as the English guides: sources numbered by first use, none missing or unused,
// internal links pointing at pages that exist, and each enSlug naming a real English guide.
{
  const pages = new Set([
    '/sobergirl', '/sobergirl/guides', '/sobergirl/support', '/sobergirl/privacy-policy', '/sobergirl/terms-of-service',
    ...ARTICLES.map((a) => `/sobergirl/${a.slug}`),
    ...DE_ARTICLES.map((a) => `/de/sobergirl/${a.slug}`),
  ]);
  const problems: string[] = [];
  for (const a of DE_ARTICLES) {
    const cited = citedIds(a);
    const missing = cited.filter((id) => !a.sources.includes(id));
    const unused = a.sources.filter((id) => !cited.includes(id));
    if (missing.length || unused.length) problems.push(`${a.slug}: missing sources [${missing}] unused sources [${unused}]`);
    a.sources = cited;
    for (const id of a.sources) if (SOURCES[id]?.note && !SOURCES[id].noteDe) problems.push(`${a.slug}: source ${id} has no German note (noteDe)`);
    if (a.enSlug && !ARTICLES.some((e) => e.slug === a.enSlug)) problems.push(`${a.slug}: enSlug ${a.enSlug} does not exist`);
    const texts = [a.quickAnswer, ...a.sections.flatMap((s) => s.blocks.flatMap((b) => (b.t === 'p' || b.t === 'callout' ? [b.x] : b.t === 'ul' || b.t === 'ol' ? b.items : b.t === 'table' ? b.rows.flat() : [])))];
    for (const t of texts) for (const m of t.matchAll(/\]\((\/(?:de\/)?sobergirl[^)]*)\)/g)) if (!pages.has(m[1])) problems.push(`${a.slug} -> ${m[1]}`);
    for (const r of a.related) if (!DE_ARTICLES.some((x) => x.slug === r)) problems.push(`${a.slug} -> related ${r}`);
    if (/\u2014/.test(JSON.stringify(a))) problems.push(`${a.slug}: contains an em dash`);
  }
  if (problems.length) throw new Error(`German Sober Girl guides:\n${problems.join('\n')}`);
}

export function getDeArticle(slug: string): Article | undefined {
  return DE_ARTICLES.find((a) => a.slug === slug);
}

/** The German guide paired with an English one, if any. */
export function deFor(enSlug: string): Article | undefined {
  return DE_ARTICLES.find((a) => a.enSlug === enSlug);
}
