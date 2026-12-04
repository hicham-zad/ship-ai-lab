import { ARTICLES, citedIds, type Article } from './articles';
import { SOURCES } from './sources';
import { DE_LEBER_ARTICLES } from './de-leber';
import { DE_TAGE_ARTICLES } from './de-tage';
import { DE_WOCHEN_ARTICLES } from './de-wochen';

// German guides, served at /de/sobergirl/<slug>. Each one is written for German search intent
// (researched German keywords and People-Also-Ask questions), not translated from an English page.
// Writing rules: docs/skills/04-seo-blog-writer.skill.md and plan section 3b. Voice: "du", no em dashes.
export const DE_ARTICLES: Article[] = [
  /* ------------------------------------------------------------------ 14 Tage ohne Alkohol */
  {
    slug: '14-tage-ohne-alkohol',
    lang: 'de',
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
            x: 'Praktisch heißt das: Wenn du wissen willst, was die Pause für deine Leber gebracht hat, brauchst du einen Wert von vor dem Aufhören und eine zweite Messung nach 3 bis 4 Wochen. Nach genau 14 Tagen ist ein Test möglich, aber der Vergleich mit dem Monat ist sauberer. Wie sich die Werte nach einer Woche verhalten, steht in 1 Woche ohne Alkohol, und nach drei Monaten in 3 Monate ohne Alkohol. Alle Zeitpunkte von Tag 7 bis 4 Monate stehen in der Übersicht Leberwerte ohne Alkohol.',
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
    related: [],
    shots: [
      { file: 'milestones', alt: 'Meilensteine in der Sober-Girl-App mit Abzeichen von 1 bis 365 Tagen, englische Oberfläche', title: 'Abzeichen', caption: 'Abzeichen nach 1, 3, 7, 14, 30, 60, 90, 180 und 365 Tagen. Beispieldaten, App auf Englisch.' },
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
