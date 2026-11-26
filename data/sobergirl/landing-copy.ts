// Sober Girl landing page copy per locale (2026-11-13).
// Keywords per country, chosen from two sources:
// - Astro App Store data (app 6813714977, 13 Nov 2026), popularity/difficulty:
//   de alkoholfrei 44/41, sucht tracker 35/17, tage zähler 31/50, abstinenz 25/19
//   fr compteur 50/23, stop alcool 40/41, alcool tracker 30/23, mois sans alcool 25/13, dry january 26/38
//   es contador 53/9, dejar de beber 23/13, sobriedad 17/19 · mx contador 45/11, sobriedad 31/13, sobrio 31/15
//   it alcol 28/9, contatore 28/23, sobrio 16/15 · nl teller 37/19, stoppen met alcohol 34/17, alcoholvrij 28/9, ikpas 28/15
//   br contador 49/17, contador de dias 47/48, parar de beber 23/17, sobriedade 20/17
// - Google Keyword Planner (web, monthly searches): de "alkoholfrei app" 70, "abstinenz app" 40, "alkohol tracker" 30;
//   fr "application pour arrêter de boire" 140, "appli stop alcool" 70, "application sobriété" 40;
//   es "app para dejar de beber" 40 (mx "app para dejar de tomar"); it "app per smettere di bere" 140;
//   nl "stoppen met drinken app" 110, "stoppen met alcohol app" 90, "ikpas app" 70; br "app para parar de beber" 90.
// Wording for app features (button names, "check-in", "craving") follows the app's own strings in
// Sober Girl/app/src/i18n/strings/<lang>.ts and the store listings in Sober Girl/app/store/locales/.

export type LandingLang = 'en' | 'de' | 'es' | 'fr' | 'it' | 'nl' | 'pt';
export const LANDING_LANGS: LandingLang[] = ['en', 'de', 'es', 'fr', 'it', 'nl', 'pt'];
export const OG_LOCALE: Record<LandingLang, string> = { en: 'en_US', de: 'de_DE', es: 'es_ES', fr: 'fr_FR', it: 'it_IT', nl: 'nl_NL', pt: 'pt_BR' };

type Row = { tag: string; h2: string; text: string; ticks: string[] };

export interface LandingCopy {
  meta: { title: string; description: string; keywords: string[] };
  nav: { how: string; pricing: string; privacy: string; guides: string; faq: string; support: string };
  hero: { eyebrow: string; h1a: string; h1b: string; sub: string; ticks: string[]; altHome: string; altSos: string };
  facts: [string, string][];
  sos: Row & { alt: string };
  tree: Row & { alt: string };
  ms: Row & { altMs: string; altShare: string };
  pricing: { tag: string; h2: string; free: string; freePrice: string; plus: string; plusSub: string; freeItems: string[]; plusItems: string[]; fine: string };
  privacy: { tag: string; h2: string; text: string; items: [string, string][] };
  guides?: { tag: string; h2: string; all: string };
  faq: { tag: string; h2: string; items: { q: string; a: string }[] };
  cta: { h2: string; sub: string };
  footer: { tagline: string; privacy: string; terms: string; questions: string };
}

const MS_DAYS = '1, 3, 7, 14, 30, 60, 90, 180';

export const LANDING: Record<LandingLang, LandingCopy> = {
  en: {
    meta: {
      title: 'Sober Girl: Sobriety Tracker & Sober Days Counter App',
      description: 'Free sobriety tracker and sober days counter for women. Track your streak and money saved, get craving SOS help, and journal privately. iPhone and Android.',
      keywords: ['sobriety tracker app', 'sober days counter', 'sobriety counter app', 'quit drinking app', 'app to quit drinking', 'sober app for women', 'sobriety milestones', 'alcohol free app'],
    },
    nav: { how: 'How it works', pricing: 'Pricing', privacy: 'Privacy', guides: 'Guides', faq: 'FAQ', support: 'Support' },
    hero: {
      eyebrow: 'Sobriety tracker for women · iPhone and Android',
      h1a: 'Count your sober days.',
      h1b: 'Get through the cravings.',
      sub: 'Sober Girl counts your days and the money you keep. When a craving hits, tap “I need a moment” for a 10-minute reset with your own reason on screen.',
      ticks: ['Core tools free', 'No account, no ads', 'Journal stays on your phone'],
      altHome: 'Sober Girl home screen showing 92 days sober, a check-in button and $1,117 saved',
      altSos: 'Sober Girl Craving SOS screen: a breathing circle, a 10-minute timer and your own reason',
    },
    facts: [
      ['10 minutes', 'Craving reset with breathing and your own reason'],
      ['Day 1 to 365', 'Nine milestones, from your first day to a year'],
      ['Every dollar', 'Money you kept, counted from your weekly spend'],
      ['Offline', 'Works without signal. No account to make'],
    ],
    sos: {
      tag: 'When a craving hits',
      h2: 'Ten minutes, one breath at a time',
      text: 'Tap “I need a moment” on the home screen. A breathing circle sets the pace, a 10-minute timer counts down, and the reason you wrote on day one sits right under it. An urge rises and falls like a wave. The timer gives you something to do while it passes.',
      ticks: ['Free, one tap from home', 'Works offline', 'Your own words, not a stock quote'],
      alt: 'Sober Girl Craving SOS screen with a breathing circle, a 10-minute timer and your own reason for stopping',
    },
    tree: {
      tag: 'Your tree',
      h2: 'A tree that grows when you show up',
      text: 'Water it with your daily check-in. As your days add up it moves through stages, from a sprout to a flowering tree, and every stage you reach stays in your collection.',
      ticks: ['Free', 'One check-in a day', 'A reason to open the app that is not a craving'],
      alt: 'Sober Girl tree screen with a flowering tree on day 92 and progress toward the next tree stage',
    },
    ms: {
      tag: 'Sobriety milestones',
      h2: 'Nine milestones, from day 1 to a year',
      text: `${MS_DAYS} and 365 days. Each one unlocks a badge with a short note about where you are. With Plus, turn any milestone into a card to save or share, or keep it to yourself.`,
      ticks: ['Badges free, cards with Plus', 'Counter keeps going past a year'],
      altMs: 'Sober Girl milestones screen with badges from 1 day to 365 days, seven of nine unlocked',
      altShare: 'Sober Girl milestone card for day 90 sober with a share button',
    },
    pricing: {
      tag: 'Pricing',
      h2: 'Everything you need to stay sober is free',
      free: 'Free',
      freePrice: '$0',
      plus: 'Plus',
      plusSub: 'Everything in Free, and',
      freeItems: ['Day counter, money saved, hours & weeks', 'Daily check-in', 'Craving SOS (breathing, timer, your reason)', 'Milestone badges, day 1 to 365', 'Your tree: growth, watering, stage collection'],
      plusItems: ['Shareable milestone cards', 'Private journal', 'Mood & check-in insights', 'Journal blossoms on your tree'],
      fine: 'Plus prices are shown in the app and vary by country. Cancel anytime. A lifetime option is offered at first launch.',
    },
    privacy: {
      tag: 'Privacy',
      h2: 'Your sobriety stays on your phone',
      text: 'Nobody needs to know you downloaded a sobriety app. There is no account, no profile and nothing to find on a server.',
      items: [
        ['Stored only on your phone', 'Your journal, check-ins and reason never leave your device.'],
        ['No account, no sign-up', 'Open the app and start counting.'],
        ['Works without internet', 'Count days, journal and use Craving SOS anywhere.'],
        ['No ads', 'Nothing selling you anything between your days.'],
      ],
    },
    guides: { tag: 'Guides', h2: 'Guides with every number sourced', all: 'See all guides' },
    faq: {
      tag: 'Questions',
      h2: 'Sobriety tracker FAQ',
      items: [
        { q: 'What is a sobriety tracker app?', a: 'A sobriety tracker app counts the days you have been sober, so you can see your streak grow and celebrate milestones. Sober Girl also shows hours and weeks sober and how much money you have saved by not drinking.' },
        { q: 'Is Sober Girl a free sober days counter?', a: 'Yes. The day counter, money saved, daily check-in, Craving SOS and your growing tree are free. Plus adds the private journal, mood insights and shareable milestone cards.' },
        { q: 'Can Sober Girl help me quit drinking?', a: 'Sober Girl is a companion for the days you have chosen to be sober. It gives you a streak to protect, a reason to come back to, and a Craving SOS with a breathing exercise and a 10-minute timer for hard moments. It is not medical treatment. If you are worried about withdrawal, talk to a doctor first.' },
        { q: 'Is my sobriety data private?', a: 'Your journal entries, streak and personal reasons stay on your device. They are never synced or shared.' },
        { q: 'How do I track money saved from not drinking?', a: 'Enter what you used to spend on alcohol. Sober Girl turns it into a running total of money saved that grows every sober day.' },
        { q: 'What sobriety milestones does the app celebrate?', a: `${MS_DAYS} and 365 days, each with a badge. Plus members can turn each one into a card to save or share.` },
        { q: 'Is Sober Girl available on iPhone?', a: 'Yes. Sober Girl is on the App Store for iPhone and on Google Play for Android.' },
      ],
    },
    cta: { h2: 'Today can be day one.', sub: 'Free on iPhone and Android. No account, nothing to set up.' },
    footer: { tagline: 'A private sobriety companion for women. Built by', privacy: 'Privacy Policy', terms: 'Terms of Service', questions: 'Questions?' },
  },

  de: {
    meta: {
      title: 'Alkoholfrei App für Frauen: Tage-Zähler | Sober Girl',
      description: 'Alkoholfrei App für Frauen: zählt alkoholfreie Tage und gespartes Geld, hilft bei Verlangen. Sucht Tracker ohne Konto, gratis für iPhone und Android.',
      keywords: ['alkoholfrei app', 'abstinenz app', 'alkohol tracker', 'sucht tracker', 'tage zähler alkohol', 'alkohol aufhören app', 'alkoholfrei app kostenlos'],
    },
    nav: { how: 'So funktioniert’s', pricing: 'Preise', privacy: 'Datenschutz', guides: 'Ratgeber', faq: 'FAQ', support: 'Hilfe' },
    hero: {
      eyebrow: 'Alkoholfrei App für Frauen · iPhone und Android',
      h1a: 'Zähl deine alkoholfreien Tage.',
      h1b: 'Übersteh das Verlangen.',
      sub: 'Sober Girl zählt deine Tage ohne Alkohol und das Geld, das du behältst. Wenn das Verlangen kommt, tippst du auf „Ich brauche einen Moment“: 10 Minuten Atmen, mit deinem eigenen Grund auf dem Bildschirm.',
      ticks: ['Grundfunktionen gratis', 'Kein Konto, keine Werbung', 'Tagebuch bleibt auf dem Handy'],
      altHome: 'Sober Girl Startbildschirm mit 92 alkoholfreien Tagen, Check-in und gespartem Geld',
      altSos: 'Sober Girl SOS bei Verlangen: Atemkreis, 10-Minuten-Timer und dein eigener Grund',
    },
    facts: [
      ['10 Minuten', 'SOS bei Verlangen, mit Atmung und deinem Grund'],
      ['Tag 1 bis 365', 'Neun Meilensteine, vom ersten Tag bis zu einem Jahr'],
      ['Jeder Euro', 'Gespartes Geld, berechnet aus deinen Ausgaben pro Woche'],
      ['Offline', 'Funktioniert ohne Netz. Kein Konto nötig'],
    ],
    sos: {
      tag: 'Wenn das Verlangen kommt',
      h2: 'Zehn Minuten, ein Atemzug nach dem anderen',
      text: 'Tipp auf dem Startbildschirm auf „Ich brauche einen Moment“. Ein Atemkreis gibt das Tempo vor, ein 10-Minuten-Timer läuft, und darunter steht der Grund, den du am ersten Tag aufgeschrieben hast. Verlangen steigt und fällt wie eine Welle. Der Timer gibt dir etwas zu tun, bis sie vorbei ist.',
      ticks: ['Gratis, ein Tipp vom Start', 'Funktioniert offline', 'Deine eigenen Worte, kein Kalenderspruch'],
      alt: 'Sober Girl SOS-Bildschirm mit Atemkreis, 10-Minuten-Timer und deinem Grund, keinen Alkohol zu trinken',
    },
    tree: {
      tag: 'Dein Baum',
      h2: 'Ein Baum, der wächst, wenn du dranbleibst',
      text: 'Du gießt ihn mit deinem täglichen Check-in. Mit jedem alkoholfreien Tag erreicht er eine neue Stufe, vom Setzling bis zum blühenden Baum, und jede erreichte Stufe bleibt in deiner Sammlung.',
      ticks: ['Gratis', 'Ein Check-in pro Tag', 'Ein Grund, die App zu öffnen, der kein Verlangen ist'],
      alt: 'Sober Girl Baum-Bildschirm mit einem blühenden Baum an Tag 92',
    },
    ms: {
      tag: 'Meilensteine',
      h2: 'Neun Meilensteine, vom ersten Tag bis zu einem Jahr',
      text: `${MS_DAYS} und 365 Tage. Jeder schaltet ein Abzeichen frei, mit einer kurzen Notiz dazu, wo du gerade stehst. Mit Plus wird daraus eine Karte zum Speichern oder Teilen, oder du behältst sie für dich.`,
      ticks: ['Abzeichen gratis, Karten mit Plus', 'Der Tage-Zähler läuft nach einem Jahr weiter'],
      altMs: 'Sober Girl Meilensteine von 1 bis 365 Tagen, sieben von neun freigeschaltet',
      altShare: 'Sober Girl Meilenstein-Karte für 90 Tage ohne Alkohol',
    },
    pricing: {
      tag: 'Preise',
      h2: 'Alles, was du für alkoholfreie Tage brauchst, ist gratis',
      free: 'Gratis',
      freePrice: '0 €',
      plus: 'Plus',
      plusSub: 'Alles aus Gratis, dazu',
      freeItems: ['Tage-Zähler, gespartes Geld, Stunden und Wochen', 'Täglicher Check-in', 'SOS bei Verlangen (Atmung, Timer, dein Grund)', 'Meilenstein-Abzeichen, Tag 1 bis 365', 'Dein Baum: Wachstum, Gießen, Stufen-Sammlung'],
      plusItems: ['Meilenstein-Karten zum Teilen', 'Privates Tagebuch', 'Auswertung von Stimmung und Check-ins', 'Tagebuch-Blüten an deinem Baum'],
      fine: 'Die Plus-Preise siehst du in der App, sie unterscheiden sich je nach Land. Jederzeit kündbar. Beim ersten Start gibt es eine Lifetime-Option.',
    },
    privacy: {
      tag: 'Datenschutz',
      h2: 'Deine Abstinenz bleibt auf deinem Handy',
      text: 'Niemand muss wissen, dass du eine Alkoholfrei App nutzt. Es gibt kein Konto, kein Profil und nichts auf einem Server.',
      items: [
        ['Nur auf deinem Handy', 'Tagebuch, Check-ins und dein Grund verlassen nie dein Gerät.'],
        ['Kein Konto, keine Anmeldung', 'App öffnen und loszählen.'],
        ['Funktioniert ohne Internet', 'Tage zählen, Tagebuch schreiben und das SOS nutzen, überall.'],
        ['Keine Werbung', 'Nichts, das dir zwischen deinen Tagen etwas verkaufen will.'],
      ],
    },
    guides: { tag: 'Ratgeber', h2: 'Was ohne Alkohol im Körper passiert', all: 'Alle deutschen Ratgeber' },
    faq: {
      tag: 'Fragen',
      h2: 'Häufige Fragen zur Alkoholfrei App',
      items: [
        { q: 'Was macht eine Alkoholfrei App?', a: 'Eine Alkoholfrei App zählt die Tage, an denen du keinen Alkohol getrunken hast, damit du deine Serie wachsen siehst und Meilensteine feierst. Sober Girl zeigt dazu Stunden, Wochen und das Geld, das du nicht für Alkohol ausgegeben hast.' },
        { q: 'Ist Sober Girl kostenlos?', a: 'Ja. Tage-Zähler, gespartes Geld, täglicher Check-in, SOS bei Verlangen und dein Baum sind gratis. Plus ergänzt das private Tagebuch, die Auswertung deiner Stimmung und Meilenstein-Karten zum Teilen.' },
        { q: 'Hilft mir die App, mit dem Trinken aufzuhören?', a: 'Sober Girl begleitet dich an den Tagen, an denen du nicht trinken willst: mit einer Serie, die du schützen willst, deinem eigenen Grund und einem SOS mit Atemübung und 10-Minuten-Timer. Sie ist keine Behandlung. Wenn du lange viel getrunken hast und Entzugserscheinungen befürchtest, sprich zuerst mit einer Ärztin oder einem Arzt.' },
        { q: 'Sind meine Daten privat?', a: 'Tagebuch, Serie und dein Grund bleiben auf deinem Gerät. Sie werden nicht synchronisiert und nicht geteilt.' },
        { q: 'Wie berechnet die App das gesparte Geld?', a: 'Du gibst ungefähr an, wie viel du früher pro Woche für Alkohol ausgegeben hast. Daraus zählt Sober Girl an jedem alkoholfreien Tag weiter.' },
        { q: 'Gibt es Sober Girl auf Deutsch?', a: 'Ja. Die App ist auf Deutsch, für iPhone im App Store und für Android bei Google Play.' },
      ],
    },
    cta: { h2: 'Heute kann Tag eins sein.', sub: 'Gratis für iPhone und Android. Kein Konto, nichts einzurichten.' },
    footer: { tagline: 'Eine private Alkoholfrei App für Frauen. Von', privacy: 'Datenschutz (EN)', terms: 'Nutzungsbedingungen (EN)', questions: 'Fragen?' },
  },

  es: {
    meta: {
      title: 'App para dejar de beber: contador de días | Sober Girl',
      description: 'App para dejar de beber hecha para mujeres: contador de días sin alcohol, dinero ahorrado y ayuda con las ganas de beber. Sin cuenta y gratis.',
      keywords: ['app para dejar de beber', 'contador de sobriedad', 'app para dejar de tomar', 'contador de días sin alcohol', 'app sobriedad', 'dejar de beber'],
    },
    nav: { how: 'Cómo funciona', pricing: 'Precios', privacy: 'Privacidad', guides: 'Guías', faq: 'Preguntas', support: 'Ayuda' },
    hero: {
      eyebrow: 'App para dejar de beber, hecha para mujeres · iPhone y Android',
      h1a: 'Cuenta tus días sin alcohol.',
      h1b: 'Supera las ganas de beber.',
      sub: 'Sober Girl cuenta tus días sin alcohol y el dinero que ahorras. Cuando llegan las ganas de beber, toca “Necesito un momento”: 10 minutos de respiración con tu propio motivo en pantalla.',
      ticks: ['Funciones básicas gratis', 'Sin cuenta, sin anuncios', 'Tu diario se queda en tu móvil'],
      altHome: 'Pantalla de inicio de Sober Girl con 92 días sin alcohol, registro diario y dinero ahorrado',
      altSos: 'SOS de Sober Girl para las ganas de beber: círculo de respiración, temporizador de 10 minutos y tu motivo',
    },
    facts: [
      ['10 minutos', 'SOS para las ganas de beber, con respiración y tu motivo'],
      ['Día 1 a 365', 'Nueve logros, desde tu primer día hasta un año'],
      ['Cada euro o peso', 'Dinero ahorrado según lo que gastabas por semana'],
      ['Sin conexión', 'Funciona sin internet. Sin cuenta que crear'],
    ],
    sos: {
      tag: 'Cuando llegan las ganas',
      h2: 'Diez minutos, una respiración a la vez',
      text: 'Toca “Necesito un momento” en la pantalla de inicio. Un círculo marca el ritmo de la respiración, un temporizador de 10 minutos corre y debajo aparece el motivo que escribiste el primer día. Las ganas de beber suben y bajan como una ola. El temporizador te da algo que hacer mientras pasa.',
      ticks: ['Gratis, a un toque', 'Funciona sin conexión', 'Tus palabras, no una frase hecha'],
      alt: 'Pantalla SOS de Sober Girl con círculo de respiración, temporizador de 10 minutos y tu motivo para dejar de beber',
    },
    tree: {
      tag: 'Tu árbol',
      h2: 'Un árbol que crece cuando apareces',
      text: 'Lo riegas con tu registro diario. Con cada día sin alcohol avanza de etapa, de brote a árbol en flor, y cada etapa que alcanzas se queda en tu colección.',
      ticks: ['Gratis', 'Un registro al día', 'Un motivo para abrir la app que no son las ganas de beber'],
      alt: 'Pantalla del árbol de Sober Girl con un árbol en flor en el día 92',
    },
    ms: {
      tag: 'Logros de sobriedad',
      h2: 'Nueve logros, desde el primer día hasta un año',
      text: `${MS_DAYS} y 365 días. Cada uno desbloquea una insignia con una nota breve sobre dónde estás. Con Plus, conviértelo en una tarjeta para guardar o compartir, o quédatela para ti.`,
      ticks: ['Insignias gratis, tarjetas con Plus', 'El contador sigue después de un año'],
      altMs: 'Logros de Sober Girl de 1 a 365 días, siete de nueve desbloqueados',
      altShare: 'Tarjeta de Sober Girl por 90 días sin alcohol',
    },
    pricing: {
      tag: 'Precios',
      h2: 'Todo lo que necesitas para no beber es gratis',
      free: 'Gratis',
      freePrice: 'Sin pagar nada',
      plus: 'Plus',
      plusSub: 'Todo lo de Gratis, y además',
      freeItems: ['Contador de días, dinero ahorrado, horas y semanas', 'Registro diario', 'SOS para las ganas de beber (respiración, temporizador, tu motivo)', 'Insignias de logros, del día 1 al 365', 'Tu árbol: crecimiento, riego, colección de etapas'],
      plusItems: ['Tarjetas de logros para compartir', 'Diario privado', 'Resumen de ánimo y registros', 'Flores del diario en tu árbol'],
      fine: 'Los precios de Plus se muestran en la app y cambian según el país. Cancela cuando quieras. La primera vez que abres la app hay una opción de por vida.',
    },
    privacy: {
      tag: 'Privacidad',
      h2: 'Tu sobriedad se queda en tu móvil',
      text: 'Nadie tiene por qué saber que usas una app para dejar de beber. No hay cuenta, ni perfil, ni nada guardado en un servidor.',
      items: [
        ['Solo en tu móvil', 'Tu diario, tus registros y tu motivo nunca salen de tu dispositivo.'],
        ['Sin cuenta ni registro', 'Abre la app y empieza a contar.'],
        ['Funciona sin internet', 'Cuenta días, escribe en tu diario y usa el SOS donde estés.'],
        ['Sin anuncios', 'Nada que te intente vender algo entre tus días.'],
      ],
    },
    faq: {
      tag: 'Preguntas',
      h2: 'Preguntas sobre la app para dejar de beber',
      items: [
        { q: '¿Qué es un contador de sobriedad?', a: 'Una app que cuenta los días que llevas sin beber alcohol, para que veas crecer tu racha y celebres cada logro. Sober Girl también muestra horas, semanas y el dinero que no has gastado en alcohol.' },
        { q: '¿Sober Girl es gratis?', a: 'Sí. El contador de días, el dinero ahorrado, el registro diario, el SOS para las ganas de beber y tu árbol son gratis. Plus añade el diario privado, el resumen de ánimo y las tarjetas de logros.' },
        { q: '¿Sirve como app para dejar de tomar?', a: 'Sí, se llame dejar de beber o dejar de tomar: Sober Girl te acompaña en los días en que decides no beber, con una racha que proteger, tu propio motivo y un SOS con respiración y temporizador de 10 minutos. No es un tratamiento médico. Si bebías mucho y temes la abstinencia, habla antes con un médico.' },
        { q: '¿Mis datos son privados?', a: 'Tu diario, tu racha y tu motivo se quedan en tu dispositivo. No se sincronizan ni se comparten.' },
        { q: '¿Cómo calcula el dinero ahorrado?', a: 'Indicas más o menos cuánto gastabas en alcohol cada semana. Sober Girl lo suma por cada día sin beber.' },
        { q: '¿La app está en español?', a: 'Sí. Sober Girl está en español, en el App Store para iPhone y en Google Play para Android.' },
      ],
    },
    cta: { h2: 'Hoy puede ser el día uno.', sub: 'Gratis en iPhone y Android. Sin cuenta, sin nada que configurar.' },
    footer: { tagline: 'Una app privada para dejar de beber, hecha para mujeres. Creada por', privacy: 'Privacidad (EN)', terms: 'Términos (EN)', questions: '¿Preguntas?' },
  },

  fr: {
    meta: {
      title: 'Arrêter de boire : appli et compteur stop alcool | Sober Girl',
      description: 'Application pour arrêter de boire pensée pour les femmes : compteur de jours sans alcool, argent économisé, aide face aux envies. Sans compte, gratuite.',
      keywords: ['application pour arrêter de boire', 'appli stop alcool', 'compteur stop alcool', 'application sobriété', 'compteur jours sans alcool', 'mois sans alcool', 'dry january'],
    },
    nav: { how: 'Comment ça marche', pricing: 'Tarifs', privacy: 'Confidentialité', guides: 'Guides', faq: 'FAQ', support: 'Aide' },
    hero: {
      eyebrow: 'Appli stop alcool pensée pour les femmes · iPhone et Android',
      h1a: 'Compte tes jours sans alcool.',
      h1b: 'Traverse les envies.',
      sub: 'Sober Girl compte tes jours sans alcool et l’argent que tu gardes. Quand l’envie arrive, touche « J’ai besoin d’un moment » : 10 minutes de respiration, avec ta propre raison à l’écran.',
      ticks: ['Fonctions de base gratuites', 'Sans compte, sans pub', 'Ton journal reste sur ton téléphone'],
      altHome: 'Écran d’accueil de Sober Girl avec 92 jours sans alcool, check-in et argent économisé',
      altSos: 'SOS envies de Sober Girl : cercle de respiration, minuteur de 10 minutes et ta raison',
    },
    facts: [
      ['10 minutes', 'SOS envie, avec respiration et ta raison'],
      ['Jour 1 à 365', 'Neuf étapes, de ton premier jour à un an'],
      ['Chaque euro', 'Argent économisé, calculé sur ta dépense par semaine'],
      ['Hors ligne', 'Marche sans réseau. Aucun compte à créer'],
    ],
    sos: {
      tag: 'Quand l’envie arrive',
      h2: 'Dix minutes, une respiration à la fois',
      text: 'Touche « J’ai besoin d’un moment » sur l’écran d’accueil. Un cercle donne le rythme de la respiration, un minuteur de 10 minutes défile, et la raison que tu as écrite le premier jour s’affiche juste en dessous. Une envie monte et redescend comme une vague. Le minuteur te donne quelque chose à faire pendant qu’elle passe.',
      ticks: ['Gratuit, en un geste', 'Marche hors ligne', 'Tes mots, pas une citation toute faite'],
      alt: 'Écran SOS de Sober Girl avec cercle de respiration, minuteur de 10 minutes et ta raison d’arrêter l’alcool',
    },
    tree: {
      tag: 'Ton arbre',
      h2: 'Un arbre qui pousse quand tu es là',
      text: 'Tu l’arroses avec ton check-in du jour. À chaque jour sans alcool il change d’étape, de la pousse à l’arbre en fleurs, et chaque étape atteinte reste dans ta collection.',
      ticks: ['Gratuit', 'Un check-in par jour', 'Une raison d’ouvrir l’appli qui n’est pas une envie'],
      alt: 'Écran de l’arbre de Sober Girl avec un arbre en fleurs au jour 92',
    },
    ms: {
      tag: 'Étapes',
      h2: 'Neuf étapes, du premier jour à un an',
      text: `${MS_DAYS} et 365 jours. Chacune débloque un badge avec une courte note sur là où tu en es. Avec Plus, transforme-la en carte à garder ou à partager, ou garde-la pour toi. Pratique aussi pour un Dry January ou un mois sans alcool.`,
      ticks: ['Badges gratuits, cartes avec Plus', 'Le compteur continue après un an'],
      altMs: 'Étapes de Sober Girl de 1 à 365 jours, sept sur neuf débloquées',
      altShare: 'Carte Sober Girl pour 90 jours sans alcool',
    },
    pricing: {
      tag: 'Tarifs',
      h2: 'Tout ce qu’il faut pour rester sans alcool est gratuit',
      free: 'Gratuit',
      freePrice: '0 €',
      plus: 'Plus',
      plusSub: 'Tout le gratuit, et en plus',
      freeItems: ['Compteur de jours, argent économisé, heures et semaines', 'Check-in quotidien', 'SOS envie (respiration, minuteur, ta raison)', 'Badges d’étapes, du jour 1 au jour 365', 'Ton arbre : croissance, arrosage, collection d’étapes'],
      plusItems: ['Cartes d’étapes à partager', 'Journal privé', 'Bilan d’humeur et de check-ins', 'Fleurs du journal sur ton arbre'],
      fine: 'Les prix de Plus s’affichent dans l’appli et varient selon le pays. Résiliable à tout moment. Une option à vie est proposée au premier lancement.',
    },
    privacy: {
      tag: 'Confidentialité',
      h2: 'Ta sobriété reste sur ton téléphone',
      text: 'Personne n’a besoin de savoir que tu utilises une application pour arrêter de boire. Pas de compte, pas de profil, rien sur un serveur.',
      items: [
        ['Stocké sur ton téléphone', 'Ton journal, tes check-ins et ta raison ne quittent jamais ton appareil.'],
        ['Sans compte ni inscription', 'Ouvre l’appli et commence à compter.'],
        ['Marche sans internet', 'Compte tes jours, écris et utilise le SOS partout.'],
        ['Sans pub', 'Rien qui cherche à te vendre quelque chose entre tes jours.'],
      ],
    },
    faq: {
      tag: 'Questions',
      h2: 'Questions sur l’application pour arrêter de boire',
      items: [
        { q: 'À quoi sert un compteur stop alcool ?', a: 'Il compte les jours depuis ton dernier verre, pour que tu voies ta série grandir et que tu fêtes chaque étape. Sober Girl affiche aussi les heures, les semaines et l’argent que tu n’as pas dépensé en alcool.' },
        { q: 'Sober Girl est-elle gratuite ?', a: 'Oui. Le compteur de jours, l’argent économisé, le check-in quotidien, le SOS envie et ton arbre sont gratuits. Plus ajoute le journal privé, le bilan d’humeur et les cartes d’étapes à partager.' },
        { q: 'L’appli m’aide-t-elle à arrêter de boire ?', a: 'Sober Girl t’accompagne les jours où tu choisis de ne pas boire : une série à protéger, ta propre raison et un SOS avec respiration et minuteur de 10 minutes. Ce n’est pas un traitement. Si tu buvais beaucoup et crains un sevrage, parles-en d’abord à un médecin.' },
        { q: 'Puis-je l’utiliser pour un Dry January ou un mois sans alcool ?', a: 'Oui. Note ta date de départ et le compteur suit chaque jour du défi. À 30 jours tu débloques une étape, et rien ne t’oblige à t’arrêter là.' },
        { q: 'Mes données restent-elles privées ?', a: 'Ton journal, ta série et ta raison restent sur ton appareil. Ils ne sont ni synchronisés ni partagés.' },
        { q: 'L’appli est-elle en français ?', a: 'Oui. Sober Girl est en français, sur l’App Store pour iPhone et sur Google Play pour Android.' },
      ],
    },
    cta: { h2: 'Aujourd’hui peut être le jour un.', sub: 'Gratuite sur iPhone et Android. Sans compte, rien à configurer.' },
    footer: { tagline: 'Une appli stop alcool privée, pensée pour les femmes. Créée par', privacy: 'Confidentialité (EN)', terms: 'Conditions (EN)', questions: 'Une question ?' },
  },

  it: {
    meta: {
      title: 'App per smettere di bere: contatore giorni | Sober Girl',
      description: 'App per smettere di bere pensata per le donne: conta i giorni senza alcol e i soldi risparmiati, ti aiuta con la voglia di bere. Senza account, gratis.',
      keywords: ['app per smettere di bere', 'contatore giorni senza alcol', 'app smettere di bere', 'app sobrietà', 'contatore alcol'],
    },
    nav: { how: 'Come funziona', pricing: 'Prezzi', privacy: 'Privacy', guides: 'Guide', faq: 'Domande', support: 'Assistenza' },
    hero: {
      eyebrow: 'App per smettere di bere, pensata per le donne · iPhone e Android',
      h1a: 'Conta i tuoi giorni senza alcol.',
      h1b: 'Supera la voglia di bere.',
      sub: 'Sober Girl conta i tuoi giorni senza alcol e i soldi che risparmi. Quando arriva la voglia di bere, tocca “Ho bisogno di un momento”: 10 minuti di respiro, con il tuo motivo sullo schermo.',
      ticks: ['Funzioni base gratis', 'Niente account, niente pubblicità', 'Il diario resta sul telefono'],
      altHome: 'Schermata home di Sober Girl con 92 giorni senza alcol, check-in e soldi risparmiati',
      altSos: 'SOS di Sober Girl per la voglia di bere: cerchio del respiro, timer di 10 minuti e il tuo motivo',
    },
    facts: [
      ['10 minuti', 'SOS per la voglia di bere, con respiro e il tuo motivo'],
      ['Dal giorno 1 al 365', 'Nove traguardi, dal primo giorno a un anno'],
      ['Ogni euro', 'Soldi risparmiati, calcolati sulla tua spesa settimanale'],
      ['Offline', 'Funziona senza rete. Nessun account da creare'],
    ],
    sos: {
      tag: 'Quando arriva la voglia',
      h2: 'Dieci minuti, un respiro alla volta',
      text: 'Tocca “Ho bisogno di un momento” nella schermata home. Un cerchio dà il ritmo del respiro, un timer di 10 minuti scorre e sotto c’è il motivo che hai scritto il primo giorno. La voglia di bere sale e scende come un’onda. Il timer ti dà qualcosa da fare mentre passa.',
      ticks: ['Gratis, a un tocco', 'Funziona offline', 'Le tue parole, non una frase fatta'],
      alt: 'Schermata SOS di Sober Girl con cerchio del respiro, timer di 10 minuti e il tuo motivo per smettere di bere',
    },
    tree: {
      tag: 'Il tuo albero',
      h2: 'Un albero che cresce quando ci sei',
      text: 'Lo innaffi con il check-in di ogni giorno. A ogni giorno senza alcol passa a una nuova fase, dal germoglio all’albero in fiore, e ogni fase raggiunta resta nella tua collezione.',
      ticks: ['Gratis', 'Un check-in al giorno', 'Un motivo per aprire l’app che non è la voglia di bere'],
      alt: 'Schermata dell’albero di Sober Girl con un albero in fiore al giorno 92',
    },
    ms: {
      tag: 'Traguardi',
      h2: 'Nove traguardi, dal primo giorno a un anno',
      text: `${MS_DAYS} e 365 giorni. Ognuno sblocca un badge con una breve nota su dove sei arrivata. Con Plus diventa una card da salvare o condividere, oppure la tieni per te.`,
      ticks: ['Badge gratis, card con Plus', 'Il contatore continua dopo un anno'],
      altMs: 'Traguardi di Sober Girl da 1 a 365 giorni, sette su nove sbloccati',
      altShare: 'Card di Sober Girl per 90 giorni senza alcol',
    },
    pricing: {
      tag: 'Prezzi',
      h2: 'Tutto quello che serve per non bere è gratis',
      free: 'Gratis',
      freePrice: '0 €',
      plus: 'Plus',
      plusSub: 'Tutto di Gratis, e in più',
      freeItems: ['Contatore giorni, soldi risparmiati, ore e settimane', 'Check-in quotidiano', 'SOS per la voglia di bere (respiro, timer, il tuo motivo)', 'Badge dei traguardi, dal giorno 1 al 365', 'Il tuo albero: crescita, acqua, collezione delle fasi'],
      plusItems: ['Card dei traguardi da condividere', 'Diario privato', 'Riepilogo di umore e check-in', 'Fiori del diario sul tuo albero'],
      fine: 'I prezzi di Plus sono indicati nell’app e cambiano da paese a paese. Disdici quando vuoi. Al primo avvio c’è un’opzione a vita.',
    },
    privacy: {
      tag: 'Privacy',
      h2: 'La tua sobrietà resta sul tuo telefono',
      text: 'Nessuno deve sapere che usi un’app per smettere di bere. Niente account, niente profilo, niente su un server.',
      items: [
        ['Solo sul tuo telefono', 'Diario, check-in e il tuo motivo non lasciano mai il dispositivo.'],
        ['Niente account né registrazione', 'Apri l’app e inizia a contare.'],
        ['Funziona senza internet', 'Conta i giorni, scrivi e usa l’SOS ovunque.'],
        ['Niente pubblicità', 'Nessuno che prova a venderti qualcosa tra un giorno e l’altro.'],
      ],
    },
    faq: {
      tag: 'Domande',
      h2: 'Domande sull’app per smettere di bere',
      items: [
        { q: 'Che cos’è un contatore di giorni senza alcol?', a: 'Un’app che conta i giorni dal tuo ultimo bicchiere, così vedi crescere la tua serie e festeggi ogni traguardo. Sober Girl mostra anche ore, settimane e i soldi che non hai speso in alcol.' },
        { q: 'Sober Girl è gratis?', a: 'Sì. Contatore giorni, soldi risparmiati, check-in quotidiano, SOS per la voglia di bere e il tuo albero sono gratis. Plus aggiunge il diario privato, il riepilogo dell’umore e le card dei traguardi.' },
        { q: 'L’app mi aiuta a smettere di bere?', a: 'Sober Girl ti accompagna nei giorni in cui scegli di non bere: una serie da proteggere, il tuo motivo e un SOS con respiro e timer di 10 minuti. Non è una cura. Se bevevi molto e temi l’astinenza, parlane prima con un medico.' },
        { q: 'I miei dati sono privati?', a: 'Diario, serie e il tuo motivo restano sul tuo dispositivo. Non vengono sincronizzati né condivisi.' },
        { q: 'Come calcola i soldi risparmiati?', a: 'Indichi più o meno quanto spendevi in alcol ogni settimana. Sober Girl lo somma per ogni giorno senza bere.' },
        { q: 'L’app è in italiano?', a: 'Sì. Sober Girl è in italiano, sull’App Store per iPhone e su Google Play per Android.' },
      ],
    },
    cta: { h2: 'Oggi può essere il giorno uno.', sub: 'Gratis su iPhone e Android. Nessun account, niente da configurare.' },
    footer: { tagline: 'Un’app privata per smettere di bere, pensata per le donne. Creata da', privacy: 'Privacy (EN)', terms: 'Termini (EN)', questions: 'Domande?' },
  },

  nl: {
    meta: {
      title: 'Stoppen met drinken app: alcoholvrij teller | Sober Girl',
      description: 'Stoppen met drinken app voor vrouwen: tel alcoholvrije dagen en bespaard geld, kom door elke trek heen. Voor IkPas of voorgoed. Geen account, gratis.',
      keywords: ['stoppen met drinken app', 'stoppen met alcohol app', 'alcoholvrij teller', 'alcoholvrij app', 'ikpas app', 'dagen zonder alcohol teller'],
    },
    nav: { how: 'Hoe het werkt', pricing: 'Prijzen', privacy: 'Privacy', guides: 'Gidsen', faq: 'Vragen', support: 'Hulp' },
    hero: {
      eyebrow: 'Stoppen met drinken app voor vrouwen · iPhone en Android',
      h1a: 'Tel je alcoholvrije dagen.',
      h1b: 'Kom door elke trek heen.',
      sub: 'Sober Girl telt je dagen zonder alcohol en het geld dat je overhoudt. Als de trek komt, tik je op “Ik heb even een moment nodig”: 10 minuten ademen, met je eigen reden op het scherm.',
      ticks: ['Basisfuncties gratis', 'Geen account, geen reclame', 'Dagboek blijft op je telefoon'],
      altHome: 'Startscherm van Sober Girl met 92 alcoholvrije dagen, check-in en bespaard geld',
      altSos: 'SOS van Sober Girl bij trek: ademcirkel, timer van 10 minuten en je eigen reden',
    },
    facts: [
      ['10 minuten', 'SOS bij trek, met ademhaling en je eigen reden'],
      ['Dag 1 tot 365', 'Negen mijlpalen, van je eerste dag tot een jaar'],
      ['Elke euro', 'Bespaard geld, berekend uit wat je per week uitgaf'],
      ['Offline', 'Werkt zonder bereik. Geen account nodig'],
    ],
    sos: {
      tag: 'Als de trek komt',
      h2: 'Tien minuten, één ademhaling tegelijk',
      text: 'Tik op het startscherm op “Ik heb even een moment nodig”. Een cirkel geeft het tempo van je ademhaling aan, een timer van 10 minuten loopt, en daaronder staat de reden die je op dag één opschreef. Trek komt op en zakt weer, als een golf. De timer geeft je iets te doen terwijl hij overwaait.',
      ticks: ['Gratis, één tik vanaf het startscherm', 'Werkt offline', 'Je eigen woorden, geen tegeltjeswijsheid'],
      alt: 'SOS-scherm van Sober Girl met ademcirkel, timer van 10 minuten en je reden om te stoppen met alcohol',
    },
    tree: {
      tag: 'Je boom',
      h2: 'Een boom die groeit als jij er bent',
      text: 'Je geeft hem water met je dagelijkse check-in. Met elke alcoholvrije dag gaat hij een stap verder, van scheutje tot bloeiende boom, en elke stap die je haalt blijft in je verzameling.',
      ticks: ['Gratis', 'Eén check-in per dag', 'Een reden om de app te openen die geen trek is'],
      alt: 'Boomscherm van Sober Girl met een bloeiende boom op dag 92',
    },
    ms: {
      tag: 'Mijlpalen',
      h2: 'Negen mijlpalen, van de eerste dag tot een jaar',
      text: `${MS_DAYS} en 365 dagen. Elke mijlpaal geeft een badge met een korte notitie over waar je staat. Met Plus maak je er een kaart van om te bewaren of te delen, of je houdt hem voor jezelf.`,
      ticks: ['Badges gratis, kaarten met Plus', 'De teller loopt na een jaar gewoon door'],
      altMs: 'Mijlpalen in Sober Girl van 1 tot 365 dagen, zeven van negen behaald',
      altShare: 'Kaart van Sober Girl voor 90 dagen zonder alcohol',
    },
    pricing: {
      tag: 'Prijzen',
      h2: 'Alles wat je nodig hebt om alcoholvrij te blijven is gratis',
      free: 'Gratis',
      freePrice: '€ 0',
      plus: 'Plus',
      plusSub: 'Alles uit Gratis, plus',
      freeItems: ['Dagenteller, bespaard geld, uren en weken', 'Dagelijkse check-in', 'SOS bij trek (ademhaling, timer, je reden)', 'Mijlpaalbadges, dag 1 tot 365', 'Je boom: groei, water geven, verzameling'],
      plusItems: ['Mijlpaalkaarten om te delen', 'Privé-dagboek', 'Overzicht van stemming en check-ins', 'Dagboekbloesems aan je boom'],
      fine: 'De prijzen van Plus zie je in de app en verschillen per land. Altijd opzegbaar. Bij de eerste keer openen is er een levenslange optie.',
    },
    privacy: {
      tag: 'Privacy',
      h2: 'Je alcoholvrije dagen blijven op je telefoon',
      text: 'Niemand hoeft te weten dat je een stoppen met alcohol app gebruikt. Geen account, geen profiel, niets op een server.',
      items: [
        ['Alleen op je telefoon', 'Je dagboek, check-ins en reden verlaten je toestel nooit.'],
        ['Geen account, geen aanmelding', 'Open de app en begin met tellen.'],
        ['Werkt zonder internet', 'Dagen tellen, schrijven en de SOS gebruiken, overal.'],
        ['Geen reclame', 'Niets dat je iets wil verkopen tussen je dagen door.'],
      ],
    },
    faq: {
      tag: 'Vragen',
      h2: 'Vragen over de stoppen met drinken app',
      items: [
        { q: 'Wat doet een alcoholvrij teller?', a: 'Hij telt de dagen sinds je laatste drankje, zodat je je reeks ziet groeien en elke mijlpaal viert. Sober Girl laat ook uren, weken en het geld zien dat je niet aan drank hebt uitgegeven.' },
        { q: 'Is Sober Girl gratis?', a: 'Ja. De dagenteller, bespaard geld, dagelijkse check-in, de SOS bij trek en je boom zijn gratis. Plus voegt het privé-dagboek, het stemmingsoverzicht en deelbare mijlpaalkaarten toe.' },
        { q: 'Kan ik de app gebruiken voor IkPas?', a: 'Ja, als teller voor je alcoholvrije periode: zet je startdatum en de app telt elke dag mee. Sober Girl hoort niet bij IkPas, het is een losse app.' },
        { q: 'Helpt de app me stoppen met drinken?', a: 'Sober Girl helpt je op de dagen dat je kiest om niet te drinken: een reeks om te beschermen, je eigen reden en een SOS met ademhaling en een timer van 10 minuten. Het is geen behandeling. Dronk je veel en ben je bang voor ontwenning, praat dan eerst met je huisarts.' },
        { q: 'Blijven mijn gegevens privé?', a: 'Je dagboek, reeks en reden blijven op je toestel. Ze worden niet gesynchroniseerd of gedeeld.' },
        { q: 'Is de app in het Nederlands?', a: 'Ja. Sober Girl is in het Nederlands, in de App Store voor iPhone en op Google Play voor Android.' },
      ],
    },
    cta: { h2: 'Vandaag kan dag één zijn.', sub: 'Gratis voor iPhone en Android. Geen account, niets in te stellen.' },
    footer: { tagline: 'Een privé stoppen met alcohol app voor vrouwen. Gemaakt door', privacy: 'Privacy (EN)', terms: 'Voorwaarden (EN)', questions: 'Vragen?' },
  },

  pt: {
    meta: {
      title: 'App para parar de beber: contador de dias | Sober Girl',
      description: 'App para parar de beber feito para mulheres: contador de dias sem álcool e de dinheiro economizado, ajuda com a vontade de beber. Sem conta, grátis.',
      keywords: ['app para parar de beber', 'contador de dias sem álcool', 'contador de sobriedade', 'app sobriedade', 'parar de beber'],
    },
    nav: { how: 'Como funciona', pricing: 'Preços', privacy: 'Privacidade', guides: 'Guias', faq: 'Perguntas', support: 'Ajuda' },
    hero: {
      eyebrow: 'App para parar de beber, feito para mulheres · iPhone e Android',
      h1a: 'Conte seus dias sem álcool.',
      h1b: 'Supere a vontade de beber.',
      sub: 'O Sober Girl conta seus dias sem álcool e o dinheiro que você guarda. Quando a vontade de beber chegar, toque em “Preciso de um momento”: 10 minutos de respiração, com o seu próprio motivo na tela.',
      ticks: ['Funções básicas grátis', 'Sem conta, sem anúncios', 'Seu diário fica no celular'],
      altHome: 'Tela inicial do Sober Girl com 92 dias sem álcool, check-in e dinheiro economizado',
      altSos: 'SOS do Sober Girl para a vontade de beber: círculo de respiração, timer de 10 minutos e o seu motivo',
    },
    facts: [
      ['10 minutos', 'SOS para a vontade de beber, com respiração e o seu motivo'],
      ['Dia 1 a 365', 'Nove conquistas, do primeiro dia a um ano'],
      ['Cada real', 'Dinheiro economizado, pelo que você gastava por semana'],
      ['Offline', 'Funciona sem internet. Sem conta para criar'],
    ],
    sos: {
      tag: 'Quando a vontade chega',
      h2: 'Dez minutos, uma respiração de cada vez',
      text: 'Toque em “Preciso de um momento” na tela inicial. Um círculo marca o ritmo da respiração, um timer de 10 minutos corre e logo abaixo aparece o motivo que você escreveu no primeiro dia. A vontade de beber sobe e desce como uma onda. O timer te dá algo para fazer enquanto ela passa.',
      ticks: ['Grátis, a um toque', 'Funciona offline', 'Suas palavras, não uma frase pronta'],
      alt: 'Tela SOS do Sober Girl com círculo de respiração, timer de 10 minutos e o seu motivo para parar de beber',
    },
    tree: {
      tag: 'Sua árvore',
      h2: 'Uma árvore que cresce quando você aparece',
      text: 'Você rega com o check-in de cada dia. A cada dia sem álcool ela muda de fase, de broto a árvore florida, e cada fase alcançada fica na sua coleção.',
      ticks: ['Grátis', 'Um check-in por dia', 'Um motivo para abrir o app que não é a vontade de beber'],
      alt: 'Tela da árvore do Sober Girl com uma árvore florida no dia 92',
    },
    ms: {
      tag: 'Conquistas',
      h2: 'Nove conquistas, do primeiro dia a um ano',
      text: `${MS_DAYS} e 365 dias. Cada uma libera um selo com uma nota curta sobre onde você está. Com o Plus, vira um card para salvar ou compartilhar, ou fica só para você.`,
      ticks: ['Selos grátis, cards com Plus', 'O contador continua depois de um ano'],
      altMs: 'Conquistas do Sober Girl de 1 a 365 dias, sete de nove liberadas',
      altShare: 'Card do Sober Girl de 90 dias sem álcool',
    },
    pricing: {
      tag: 'Preços',
      h2: 'Tudo que você precisa para ficar sem beber é grátis',
      free: 'Grátis',
      freePrice: 'R$ 0',
      plus: 'Plus',
      plusSub: 'Tudo do Grátis, e mais',
      freeItems: ['Contador de dias, dinheiro economizado, horas e semanas', 'Check-in diário', 'SOS para a vontade de beber (respiração, timer, seu motivo)', 'Selos de conquista, do dia 1 ao 365', 'Sua árvore: crescimento, rega, coleção de fases'],
      plusItems: ['Cards de conquista para compartilhar', 'Diário privado', 'Resumo de humor e check-ins', 'Flores do diário na sua árvore'],
      fine: 'Os preços do Plus aparecem no app e mudam de país para país. Cancele quando quiser. Na primeira abertura há uma opção vitalícia.',
    },
    privacy: {
      tag: 'Privacidade',
      h2: 'Sua sobriedade fica no seu celular',
      text: 'Ninguém precisa saber que você usa um app para parar de beber. Sem conta, sem perfil, nada guardado em servidor.',
      items: [
        ['Só no seu celular', 'Seu diário, check-ins e motivo nunca saem do seu aparelho.'],
        ['Sem conta nem cadastro', 'Abra o app e comece a contar.'],
        ['Funciona sem internet', 'Conte dias, escreva e use o SOS em qualquer lugar.'],
        ['Sem anúncios', 'Nada tentando te vender algo entre os seus dias.'],
      ],
    },
    faq: {
      tag: 'Perguntas',
      h2: 'Perguntas sobre o app para parar de beber',
      items: [
        { q: 'O que é um contador de sobriedade?', a: 'Um app que conta os dias desde o seu último copo, para você ver a sua sequência crescer e comemorar cada conquista. O Sober Girl também mostra horas, semanas e o dinheiro que você deixou de gastar com bebida.' },
        { q: 'O Sober Girl é grátis?', a: 'Sim. Contador de dias, dinheiro economizado, check-in diário, SOS para a vontade de beber e a sua árvore são grátis. O Plus acrescenta o diário privado, o resumo de humor e os cards de conquista.' },
        { q: 'O app me ajuda a parar de beber?', a: 'O Sober Girl acompanha você nos dias em que você escolhe não beber: uma sequência para proteger, o seu próprio motivo e um SOS com respiração e timer de 10 minutos. Não é tratamento médico. Se você bebia muito e tem medo da abstinência, fale antes com um médico.' },
        { q: 'Meus dados são privados?', a: 'Seu diário, sua sequência e seu motivo ficam no seu aparelho. Não são sincronizados nem compartilhados.' },
        { q: 'Como o app calcula o dinheiro economizado?', a: 'Você informa mais ou menos quanto gastava com bebida por semana. O Sober Girl soma isso a cada dia sem beber.' },
        { q: 'O app está em português?', a: 'Sim. O Sober Girl está em português do Brasil, na App Store para iPhone e no Google Play para Android.' },
      ],
    },
    cta: { h2: 'Hoje pode ser o dia um.', sub: 'Grátis para iPhone e Android. Sem conta, nada para configurar.' },
    footer: { tagline: 'Um app privado para parar de beber, feito para mulheres. Criado pela', privacy: 'Privacidade (EN)', terms: 'Termos (EN)', questions: 'Dúvidas?' },
  },
};

export function landingLang(locale: string): LandingLang {
  return (LANDING_LANGS as string[]).includes(locale) ? (locale as LandingLang) : 'en';
}

export function landingUrl(lang: LandingLang): string {
  return lang === 'en' ? 'https://shipailab.com/sobergirl' : `https://shipailab.com/${lang}/sobergirl`;
}
