// Generates the 1200x900 info images at the top of the French Examen Civique guides (for Google Images and AI answers).
// Same method as generate-pcos-info.mjs: drawn in SVG, no stock or AI art. Every fact comes from the guide's own text in
// data/examen-civique/guides.ts (sources: justice.fr, service-public.fr, CCIP candidate pages, ministry question list).
// File names and alt text live in data/examen-civique/info-images.ts; keep both in sync when a page changes.
// Usage: node scripts/generate-examen-info.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT = path.resolve('public/examen-civique/info');
const ICON = 'data:image/png;base64,' + (await sharp(path.join(process.env.HOME, 'Desktop/examen-civique/assets/icon.png')).resize(160, 160).png().toBuffer()).toString('base64');
const shot = async (name) => 'data:image/png;base64,' + (await sharp(path.resolve('public/examen-civique/fr', name)).png().toBuffer()).toString('base64');
const SHOT_ANSWERS = await shot('answers.png');
const SHOT_MOCK = await shot('mock-exam.png');
const SHOT_SCORE = await shot('score.png');

/** A real app screenshot (720x1561 store image), cropped to the phone, in a box at x,y of width w and height h. */
let clipN = 0;
function phone(x, y, w, h, uri) {
  const id = 'ph' + clipN++;
  const sw = w + 40, sh = (sw * 1561) / 720, phoneTop = (380 / 1561) * sh;
  return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26"/></clipPath></defs>` +
    `<image x="${x - 20}" y="${y - phoneTop + 10}" width="${sw}" height="${sh}" href="${uri}" clip-path="url(#${id})"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="none" stroke="${C.line}" stroke-width="2"/>`;
}
fs.mkdirSync(OUT, { recursive: true });

const W = 1200, H = 900;
const C = {
  bg: '#F4F7FD', card: '#FFFFFF', ink: '#1A2142', soft: '#55607F', faint: '#8791AE', line: '#DCE3F3',
  brand: '#1E3A8A', brandBg: '#E3E9F8', accent: '#5B83E8',
  green: '#1F7A4D', greenBg: '#DCF1E4', red: '#B4373F', redBg: '#F8DFE1', amber: '#A86A12', amberBg: '#FBEED8',
};
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Arial, sans-serif";
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (x, y, s, { size = 26, weight = 400, fill = C.ink, font = SANS, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const R = (x, y, w, h, fill, rx = 18, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="2"` : ''}/>`;
const check = (x, y, color) => `<path d="M${x} ${y} l8 8 l14 -16" stroke="${color}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (x, y, color) => `<path d="M${x} ${y - 8} l16 16 M${x + 16} ${y - 8} l-16 16" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`;

function frame({ kicker, title, body, source }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}">
  <defs><clipPath id="logo"><rect x="${W - 150}" y="52" width="80" height="80" rx="20"/></clipPath></defs>
  ${R(0, 0, W, H, C.bg, 0)}
  <rect x="0" y="0" width="${W / 3}" height="10" fill="#0055A4"/><rect x="${W / 3}" y="0" width="${W / 3}" height="10" fill="#FFFFFF"/><rect x="${(2 * W) / 3}" y="0" width="${W / 3}" height="10" fill="#EF4135"/>
  <image x="${W - 150}" y="52" width="80" height="80" href="${ICON}" clip-path="url(#logo)"/>
  ${T(70, 92, kicker.toUpperCase(), { size: 22, weight: 700, fill: C.accent })}
  ${T(70, 156, title, { size: 50, weight: 700, font: SERIF })}
  ${body}
  <line x1="70" y1="${H - 92}" x2="${W - 70}" y2="${H - 92}" stroke="${C.line}" stroke-width="2"/>
  ${T(70, H - 46, source, { size: 19, fill: C.faint })}
  ${T(W - 70, H - 54, 'Examen Civique Prépa', { size: 22, weight: 700, fill: C.brand, anchor: 'end' })}
  ${T(W - 70, H - 28, 'shipailab.com/fr/examen-civique', { size: 17, fill: C.soft, anchor: 'end' })}
</svg>`;
}

/** Stopwatch line illustration. */
const stopwatch = (cx, cy, r) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${C.brand}" stroke-width="8"/>` +
  `<rect x="${cx - 16}" y="${cy - r - 30}" width="32" height="22" rx="6" fill="${C.brand}"/>` +
  `<path d="M${cx} ${cy} L${cx} ${cy - r + 22}" stroke="${C.brand}" stroke-width="8" stroke-linecap="round"/>` +
  `<path d="M${cx} ${cy} L${cx + r * 0.5} ${cy + r * 0.3}" stroke="#EF4135" stroke-width="8" stroke-linecap="round"/>` +
  `<circle cx="${cx}" cy="${cy}" r="9" fill="${C.brand}"/>`;

/** Numbered steps as stacked rows. */
function steps(y0, items, gap = 104) {
  let b = '';
  items.forEach(([head, sub], i) => {
    const y = y0 + i * gap;
    b += R(70, y, W - 140, gap - 16, C.card, 16, C.line);
    b += `<circle cx="122" cy="${y + (gap - 16) / 2}" r="26" fill="${C.brand}"/>` + T(122, y + (gap - 16) / 2 + 10, String(i + 1), { size: 28, weight: 700, fill: '#fff', anchor: 'middle' });
    b += T(172, y + (sub ? 40 : 54), head, { size: 28, weight: 700 });
    if (sub) b += T(172, y + 74, sub, { size: 22, fill: C.soft });
  });
  return b;
}

/** Two-column yes/no checklist. */
function yesNo(y0, left, right, [lh, rh]) {
  let b = R(70, y0, 515, 64, C.greenBg, 16) + T(327, y0 + 42, lh, { size: 26, weight: 700, fill: C.green, anchor: 'middle' });
  b += R(615, y0, 515, 64, C.redBg, 16) + T(872, y0 + 42, rh, { size: 26, weight: 700, fill: C.red, anchor: 'middle' });
  const col = (items, x, mark, color) =>
    items.map(([a, s], i) => {
      const y = y0 + 84 + i * 112;
      return R(x, y, 515, 98, C.card, 16, C.line) + mark(x + 26, y + 44, color) + T(x + 66, y + (s ? 42 : 56), a, { size: 24, weight: 700 }) + (s ? T(x + 66, y + 74, s, { size: 19, fill: C.soft }) : '');
    }).join('');
  return b + col(left, 70, check, C.green) + col(right, 615, cross, C.red);
}

// Split from the CCIP candidate page (re-read 2026-11-26), same as the app's src/config/exam.ts.
const TOPICS = [
  ['Principes et valeurs', 'de la République', 11, 'dont 6 mises en situation'],
  ['Droits et devoirs', '', 11, 'dont 6 mises en situation'],
  ['Histoire, géographie', 'et culture', 8, ''],
  ['Système institutionnel', 'et politique', 6, ''],
  ['Vivre dans la', 'société française', 4, ''],
];

const IMAGES = [
  {
    file: 'examen-civique-2026-format-40-questions-45-minutes',
    svg: (() => {
      const cards = [['40', 'questions', 'à choix multiples'], ['45 min', 'au maximum', 'sur ordinateur'], ['32/40', 'pour réussir', 'soit 80 %'], ['4', 'choix', 'une seule bonne']];
      let b = '';
      cards.forEach(([big, a, s2], i) => {
        const x = 70 + (i % 2) * 330, y = 196 + Math.floor(i / 2) * 270;
        const hi = i === 2;
        b += R(x, y, 310, 250, hi ? C.greenBg : C.card, 22, hi ? undefined : C.line);
        b += T(x + 32, y + 104, big, { size: 64, weight: 700, font: SERIF, fill: hi ? C.green : C.brand });
        b += T(x + 32, y + 160, a, { size: 26, weight: 700 }) + T(x + 32, y + 196, s2, { size: 21, fill: C.soft });
      });
      b += T(70, 760, 'Depuis le 1er janvier 2026 : première CSP, carte de résident, naturalisation.', { size: 20, fill: C.soft });
      b += phone(770, 186, 360, 600, SHOT_MOCK);
      return frame({ kicker: 'Examen civique 2026', title: 'Le format de l’examen civique', source: 'Sources : ministère de l’Intérieur, Justice.fr, Service-Public.fr.', body: b });
    })(),
  },
  {
    file: 'examen-civique-naturalisation-etapes-avant-demande',
    svg: (() => {
      let b = steps(200, [
        ['Passer l’examen civique', 'Dans un centre agréé (CCIP ou France Éducation international)'],
        ['Obtenir au moins 32 bonnes réponses sur 40', '40 QCM en français, 45 minutes au maximum'],
        ['Télécharger l’attestation de réussite', 'Numérique, sans durée de validité'],
        ['Déposer la demande de naturalisation', 'L’attestation fait partie des pièces exigées'],
      ], 118);
      b += T(W / 2, 712, 'Pas d’examen civique pour la nationalité par déclaration (mariage, etc.).', { size: 23, fill: C.soft, anchor: 'middle' });
      return frame({ kicker: 'Examen civique naturalisation', title: 'Naturalisation : l’examen d’abord', source: 'Sources : ministère de l’Intérieur, Justice.fr, Service-Public.fr (2026).', body: b });
    })(),
  },
  {
    file: 'examen-civique-carte-de-resident-csp-qui-est-concerne',
    svg: frame({
      kicker: 'Examen civique carte de résident',
      title: 'CSP et CR : qui passe l’examen ?',
      source: 'Source : Justice.fr, mis à jour le 10 février 2026.',
      body:
        yesNo(196, [['Première carte de séjour', 'pluriannuelle (CSP)'], ['Première carte de résident', '(CR)'], ['Attestation mention CR', 'vaut aussi pour une CSP']],
          [['Renouvellement', 'd’une CSP ou d’une CR'], ['Plus de 65 ans', 'pour la CSP et la CR'], ['Carte temporaire', 'd’un an']], ['Concerné', 'Pas concerné']),
    }),
  },
  {
    file: 'inscription-examen-civique-etapes',
    svg: (() => {
      const b = steps(196, [
        ['Vérifier que vous êtes concerné', 'Première CSP ou CR, naturalisation, réintégration'],
        ['Choisir un centre agréé', 'CCIP ou France Éducation international'],
        ['S’inscrire en choisissant la bonne mention', 'CSP, carte de résident ou naturalisation'],
        ['Passer l’examen en centre', '40 questions, 45 minutes au maximum'],
        ['Garder l’attestation de réussite', 'Elle n’a pas de durée de validité'],
      ], 104);
      return frame({ kicker: 'Inscription examen civique', title: 'S’inscrire en 5 étapes', source: 'Sources : ministère de l’Intérieur, CCI Paris Île-de-France.', body: b });
    })(),
  },
  {
    file: 'documents-officiels-examen-civique-livret-du-citoyen',
    svg: (() => {
      const docs = [['Le livret du citoyen', 'Le document de référence'], ['La charte des droits et devoirs', 'du citoyen français'], ['Le programme de l’examen', 'Les thèmes et ce qu’ils couvrent'], ['La liste des questions', 'de connaissance, par mention']];
      let b = '';
      docs.forEach(([a, s], i) => {
        const x = 70 + (i % 2) * 540, y = 200 + Math.floor(i / 2) * 230;
        b += R(x, y, 520, 210, C.card, 22, C.line) + R(x + 34, y + 40, 64, 84, C.brandBg, 8) + R(x + 48, y + 60, 36, 6, C.brand, 3) + R(x + 48, y + 76, 36, 6, C.brand, 3) + R(x + 48, y + 92, 24, 6, C.brand, 3);
        b += T(x + 124, y + 82, a, { size: 25, weight: 700 }) + T(x + 124, y + 118, s, { size: 21, fill: C.soft });
      });
      b += R(70, 676, W - 140, 74, C.greenBg, 18) + T(W / 2, 722, 'Tous gratuits, sur le site du ministère de l’Intérieur.', { size: 25, weight: 700, fill: C.green, anchor: 'middle' });
      return frame({ kicker: 'Livret du citoyen', title: '4 documents officiels pour réviser', source: 'Source : ministère de l’Intérieur, immigration.interieur.gouv.fr.', body: b });
    })(),
  },
  {
    file: 'examen-civique-questions-repartition-par-theme',
    svg: (() => {
      let b = '';
      const x0 = 380, bw = 300, max = 11;
      TOPICS.forEach(([l1, l2, n, sub], i) => {
        const y = 196 + i * 112;
        b += T(70, y + 36, l1, { size: 23, weight: 700 }) + (l2 ? T(70, y + 64, l2, { size: 23, weight: 700 }) : '');
        if (sub) b += T(70, y + (l2 ? 92 : 64), sub, { size: 18, fill: C.accent, weight: 700 });
        b += R(x0, y + 14, bw, 56, C.card, 12, C.line) + R(x0, y + 14, (bw * n) / max, 56, n === 11 ? C.brand : C.accent, 12);
        b += T(x0 + (bw * n) / max - 16, y + 52, String(n), { size: 27, weight: 700, fill: '#fff', anchor: 'end' });
      });
      b += T(70, 772, '28 questions de connaissance + 12 mises en situation = 40.', { size: 20, fill: C.soft });
      b += phone(770, 186, 360, 600, SHOT_SCORE);
      return frame({ kicker: 'Questions examen civique', title: 'Les 40 questions par thème', source: 'Source : CCI Paris Île-de-France (organisme agréé), examen CSP et CR.', body: b });
    })(),
  },
  {
    file: 'exemple-question-examen-civique-14-juillet',
    svg: (() => {
      const ch = ['La fête nationale', 'La fête du Travail', 'L’armistice de 1918', 'Le jour de Noël'];
      const cw = 640;
      let b = R(70, 196, cw, 120, C.card, 18, C.line) + T(100, 248, 'À quoi correspond la date', { size: 30, weight: 700 }) + T(100, 288, 'du 14 juillet ?', { size: 30, weight: 700 });
      ch.forEach((c, i) => {
        const y = 334 + i * 82, ok = i === 0;
        b += R(70, y, cw, 68, ok ? C.greenBg : C.card, 16, ok ? undefined : C.line);
        b += T(104, y + 44, 'ABCD'[i], { size: 24, weight: 700, fill: ok ? C.green : C.faint }) + T(146, y + 44, c, { size: 25, weight: ok ? 700 : 400, fill: ok ? C.green : C.ink });
        if (ok) b += check(cw + 20, y + 32, C.green);
      });
      b += T(70, 700, 'Il rappelle la prise de la Bastille (1789)', { size: 21, fill: C.soft }) + T(70, 728, 'et la fête de la Fédération (1790).', { size: 21, fill: C.soft });
      // real screenshot of the app, cropped to the phone
      b += `<defs><clipPath id="ph"><rect x="760" y="186" width="370" height="610" rx="26"/></clipPath></defs>`;
      b += `<image x="740" y="-22" width="410" height="889" href="${SHOT_ANSWERS}" clip-path="url(#ph)" preserveAspectRatio="xMidYMin slice"/>`;
      b += `<rect x="760" y="186" width="370" height="610" rx="26" fill="none" stroke="${C.line}" stroke-width="2"/>`;
      return frame({ kicker: 'Exemple de question officielle', title: 'Question d’examen civique corrigée', source: 'Question : liste officielle CSP. Corrigé : Examen Civique Prépa.', body: b });
    })(),
  },
  {
    file: 'prix-examen-civique-remboursement-repassage',
    svg: (() => {
      const rows = [
        ['Qui fixe le prix', 'Chaque centre agréé, selon les recommandations du ministère', C.brand, C.brandBg],
        ['Absence justifiée', 'Nouvelle date possible sans frais, avec un justificatif', C.green, C.greenBg],
        ['Absence ou désistement', 'Pas de remboursement : l’inscription est ferme', C.red, C.redBg],
        ['Repasser après un échec', 'Nouvelle inscription payante, 1 jour d’attente minimum', C.amber, C.amberBg],
      ];
      let b = '';
      rows.forEach(([h, s, fill, bg], i) => {
        const y = 206 + i * 138;
        b += R(70, y, W - 140, 112, C.card, 18, C.line) + R(70, y, 14, 112, fill, 7) + R(110, y + 30, 52, 52, bg, 14);
        b += T(136, y + 66, '€', { size: 30, weight: 700, fill, anchor: 'middle' }) + T(190, y + 48, h, { size: 28, weight: 700 }) + T(190, y + 84, s, { size: 22, fill: C.soft });
      });
      return frame({ kicker: 'Prix examen civique', title: 'Prix : à savoir avant de payer', source: 'Sources : CCI Paris Île-de-France, Justice.fr. Aucun prix unique officiel.', body: b });
    })(),
  },
  {
    file: 'centre-examen-civique-trouver-jour-j',
    svg: (() => {
      let b = R(70, 196, 515, 250, C.brandBg, 22) + T(327, 262, 'CCI Paris Île-de-France', { size: 27, weight: 700, fill: C.brand, anchor: 'middle' }) + T(327, 300, '« Le français des affaires »', { size: 22, fill: C.soft, anchor: 'middle' }) + T(327, 380, 'francais.cci-paris-idf.fr', { size: 23, weight: 700, anchor: 'middle' }) + T(327, 412, 'espace candidat', { size: 20, fill: C.soft, anchor: 'middle' });
      b += R(615, 196, 515, 250, C.brandBg, 22) + T(872, 262, 'France Éducation', { size: 27, weight: 700, fill: C.brand, anchor: 'middle' }) + T(872, 300, 'international (FEI)', { size: 22, fill: C.soft, anchor: 'middle' }) + T(872, 380, 'france-education-international.fr', { size: 21, weight: 700, anchor: 'middle' }) + T(872, 412, 'carte des centres d’examen', { size: 20, fill: C.soft, anchor: 'middle' });
      b += T(70, 510, 'Le jour J', { size: 30, weight: 700, font: SERIF });
      [['Pièce d’identité valide (titre de séjour accepté)', true], ['Téléphone ou objet connecté allumé', false], ['Documents, notes ou aides', false]].forEach(([t, ok], i) => {
        const y = 540 + i * 66;
        b += R(70, y, W - 140, 54, C.card, 14, C.line) + (ok ? check(96, y + 26, C.green) : cross(96, y + 27, C.red)) + T(140, y + 36, t, { size: 23 });
      });
      return frame({ kicker: 'Centre examen civique', title: 'Trouver un centre agréé', source: 'Sources : Justice.fr, Service-Public.fr, CCI Paris Île-de-France.', body: b });
    })(),
  },
  {
    file: 'resultat-examen-civique-seuil-32-sur-40',
    svg: (() => {
      const x0 = 70, bw = W - 140, y = 220, cell = bw / 40;
      let b = '';
      for (let i = 0; i < 40; i++) b += R(x0 + i * cell + 2, y, cell - 4, 70, i < 32 ? C.green : C.line, 5);
      b += T(x0 + cell * 16, y + 118, '32 bonnes réponses : réussi', { size: 26, weight: 700, fill: C.green, anchor: 'middle' });
      b += T(x0 + cell * 36, y + 118, '8 erreurs max.', { size: 24, weight: 700, fill: C.soft, anchor: 'middle' });
      const cards = [['24 à 48 h', 'ouvrées pour le résultat', 'par e-mail'], ['Numérique', 'pas d’attestation papier', 'coffre-fort en ligne'], ['Illimitée', 'durée de validité', 'de l’attestation']];
      cards.forEach(([big, a, s], i) => {
        const x = 70 + i * 360;
        b += R(x, 400, 340, 240, C.card, 22, C.line) + T(x + 170, 490, big, { size: 46, weight: 700, font: SERIF, fill: C.brand, anchor: 'middle' });
        b += T(x + 170, 546, a, { size: 22, weight: 700, anchor: 'middle' }) + T(x + 170, 580, s, { size: 20, fill: C.soft, anchor: 'middle' });
      });
      b += T(W / 2, 704, 'Échec : repassez autant de fois que voulu, avec 1 jour d’attente. Pas de point négatif.', { size: 22, fill: C.soft, anchor: 'middle' });
      b = b.replace(/<text[^>]*>24 à 48 h<\/text>/, stopwatch(150, 478, 32) + T(206, 492, '24-48 h', { size: 42, weight: 700, fill: C.brand, font: SERIF }));
      return frame({ kicker: 'Résultat examen civique', title: 'Réussir : 32 sur 40, et après ?', source: 'Sources : CCI Paris Île-de-France, Justice.fr.', body: b });
    })(),
  },
  {
    file: 'dispense-examen-civique-qui-est-dispense',
    svg: frame({
      kicker: 'Dispense examen civique',
      title: 'Qui n’a pas à passer l’examen ?',
      source: 'Sources : Justice.fr, Service-Public.fr. Cas particuliers : voir la préfecture.',
      body:
        yesNo(196, [['Plus de 65 ans', 'CSP et carte de résident'], ['Santé ou handicap', 'si l’évaluation est impossible'], ['Renouvellement', 'et nationalité par déclaration']],
          [['Naturalisation', 'pas de dispense d’âge citée'], ['Certains réfugiés', 'pour la CR longue durée-UE'], ['Niveau de français', 'pas couvert par cette dispense']], ['Dispensé', 'Pas dispensé d’office']),
    }),
  },
  {
    file: 'timbre-fiscal-titre-de-sejour-2026-tarifs',
    svg: (() => {
      const rows = [
        ['Première carte', 'vie privée et familiale, carte de résident', '350 €', '300 € + 50 €', C.brand, C.brandBg],
        ['Renouvellement', 'carte de séjour temporaire', '250 €', '200 € + 50 €', C.brand, C.brandBg],
        ['Regroupement familial', 'première carte', '100 €', '50 € + 50 €', C.green, C.greenBg],
        ['Étudiant', 'visa long séjour ou carte 1 an / pluriannuelle', '100 € / 150 €', '', C.green, C.greenBg],
      ];
      let b = '';
      rows.forEach(([h, s, big, split, fill, bg], i) => {
        const y = 200 + i * 116;
        b += R(70, y, W - 140, 98, C.card, 18, C.line) + R(70, y, 14, 98, fill, 7);
        b += T(112, y + 44, h, { size: 28, weight: 700 }) + T(112, y + 76, s, { size: 21, fill: C.soft });
        b += R(W - 400, y + 16, 310, 66, bg, 16) + T(W - 245, y + 60, big, { size: big.length > 6 ? 32 : 38, weight: 700, fill, font: SERIF, anchor: 'middle' });
        if (split) b += T(W - 420, y + 60, split, { size: 20, fill: C.faint, anchor: 'end' });
      });
      b += R(70, 676, W - 140, 104, C.amberBg, 18) + T(102, 718, 'Ancien tarif : 225 €. Il n’est plus valable.', { size: 25, weight: 700, fill: C.amber });
      b += T(102, 754, 'Achat sur timbres.impots.gouv.fr (« Titre pour étranger ») · à remettre avec le titre', { size: 21, fill: C.ink });
      return frame({ kicker: 'Timbre fiscal titre de séjour 2026', title: 'Combien coûte votre titre ?', source: 'Source : Service-Public.fr, fiches vérifiées en 2026. Taxe + 50 € de droit de timbre.', body: b });
    })(),
  },
  {
    file: 'contrat-integration-republicaine-etapes',
    svg: frame({
      kicker: 'Contrat d’intégration républicaine',
      title: 'Le CIR, étape par étape',
      source: 'Source : Service-Public.fr (CIR), vérifié le 26 juin 2026.',
      body: steps(196, [
        ['Entretien à l’OFII + test de français', 'présentation du contrat, orientation'],
        ['Signature du CIR, pour 1 an', 'par vous et par le préfet'],
        ['Formation civique : 4 sessions, 24 h', 'les 5 thèmes de l’examen civique'],
        ['Français : 600 h si niveau inférieur à A2', 'en présentiel ou en ligne'],
        ['Examen civique : 32/40 pour réussir', 'obligatoire en plus depuis 2026 (CSP, CR)'],
      ], 116),
    }),
  },
  {
    file: 'renouvellement-carte-de-resident-2026',
    svg: frame({
      kicker: 'Renouvellement carte de résident',
      title: 'Renouveler sa carte de 10 ans',
      source: 'Sources : Service-Public.fr (F11217, F11201, A18881), ministère de l’Intérieur.',
      body: steps(196, [
        ['Déposer sur l’ANEF', 'entre 4 mois et 2 mois avant la fin de la carte'],
        ['Carte de 10 ans : pas d’examen civique', 'l’attestation n’est pas demandée au renouvellement'],
        ['Carte permanente : examen civique + B1', 'sauf plus de 65 ans ou certificat médical'],
        ['Timbre fiscal à la remise', '250 € (carte de 10 ans) · 350 € (carte permanente)'],
        ['Hors délai : + 180 €', 'droit de visa de régularisation, sauf force majeure'],
      ], 116),
    }),
  },
  {
    file: 'attestation-examen-civique-mention-demarche',
    svg: frame({
      kicker: 'Attestation examen civique',
      title: 'Quand faut-il l’attestation ?',
      source: 'Sources : ministère de l’Intérieur, Justice.fr, Service-Public.fr, CCI Paris Île-de-France.',
      body:
        yesNo(196, [['Première CSP', 'mention CSP ou carte de résident'], ['Première carte de résident', 'mention carte de résident'], ['Naturalisation, carte permanente', 'avant de déposer la demande']],
          [['Renouvellement CSP ou CR', 'déjà obtenue'], ['Plus de 65 ans', 'CSP, carte de résident'], ['Date d’expiration', 'l’attestation n’en a pas']], ['Attestation exigée', 'Pas exigée']),
    }),
  },
];

for (const im of IMAGES) {
  await sharp(Buffer.from(im.svg)).webp({ quality: 88 }).toFile(path.join(OUT, `${im.file}.webp`));
  console.log('wrote', im.file);
}
