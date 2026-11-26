// Builds the free PDFs for /fr/examen-civique/examen-civique-pdf, plus page previews:
//   examen-civique-40-questions-corrigees.pdf   a full mock exam in real-exam proportions (28 official + 12 scenarios),
//                                               answer grid, then the correction with explanations
//   examen-civique-csp-questions-reponses.pdf   the whole official CSP list with answers
//   examen-civique-carte-de-resident-questions-reponses.pdf   the whole official CR list with answers
//   examen-civique-naturalisation-questions-reponses.pdf   the whole official naturalisation list with answers
// Data: data/examen-civique/official-qa.json + public/examen-civique/mock-bank.json (scenarios are ours, labelled).
// Rendered with the system Chrome through puppeteer-core (already in node_modules). Deterministic: same input, same PDF.
// Usage: node scripts/build-examen-pdfs.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const require = createRequire(import.meta.url);
const puppeteer = require('puppeteer-core');
const OUT = path.resolve('public/examen-civique/pdf');
fs.mkdirSync(OUT, { recursive: true });

const QA = JSON.parse(fs.readFileSync('data/examen-civique/official-qa.json', 'utf8'));
const BANK = JSON.parse(fs.readFileSync('public/examen-civique/mock-bank.json', 'utf8'));
const ICON = 'data:image/png;base64,' + (await sharp(path.join(os.homedir(), 'Desktop/examen-civique/assets/icon.png')).resize(120, 120).png().toBuffer()).toString('base64');
const PLAY = 'https://play.google.com/store/apps/details?id=app.examencivique&referrer=utm_source%3Dshipailab%26utm_medium%3Dpdf%26utm_campaign%3Dexamen-civique';
const SITE = 'https://shipailab.com/fr/examen-civique';
const TEST = `${SITE}/test-examen-civique-gratuit`;
const DATE = '26 novembre 2026';

const TOPICS = {
  principes: 'Principes et valeurs de la République',
  droits: 'Droits et devoirs',
  histoire: 'Histoire, géographie et culture',
  institutions: 'Système institutionnel et politique',
  societe: 'Vivre dans la société française',
};
// Real exam: knowledge + scenarios per theme (CCIP split; same as the app's src/config/exam.ts).
const SPLIT = [['principes', 5, 6], ['droits', 5, 6], ['histoire', 8, 0], ['institutions', 6, 0], ['societe', 4, 0]];
const L = ['A', 'B', 'C', 'D'];

// Seeded PRNG so the PDF is stable between builds.
let seed = 20261126;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const pick = (arr, n) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
};
const order = (choices) => {
  const k = Math.floor(rnd() * choices.length);
  const rest = choices.slice(1);
  rest.splice(k, 0, choices[0]);
  return { list: rest, right: k };
};
const dot = (s) => (/[.!?…»)]$/.test(s.trim()) ? s : `${s}.`);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CSS = `
@page { size: A4; margin: 16mm 15mm 18mm; }
* { box-sizing: border-box; }
body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #1A2142; font-size: 10.4pt; line-height: 1.45; margin: 0; }
.cover { border-radius: 14px; background: #F4F7FD; border: 1px solid #DCE3F3; padding: 18px 20px; margin-bottom: 14px; position: relative; overflow: hidden; }
.cover:before { content: ''; position: absolute; left: 0; top: 0; right: 0; height: 5px; background: linear-gradient(90deg, #0055A4 33.3%, #fff 33.3% 66.6%, #EF4135 66.6%); }
.brand { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.brand img { width: 34px; height: 34px; border-radius: 9px; }
.brand b { font-size: 11.5pt; color: #1E3A8A; }
.brand span { font-size: 9pt; color: #55607F; display: block; }
h1 { font-family: Georgia, 'Times New Roman', serif; font-size: 22pt; line-height: 1.15; margin: 0 0 8px; color: #14204A; }
.lede { color: #55607F; margin: 0 0 10px; font-size: 10.6pt; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.chips span { background: #fff; border: 1px solid #DCE3F3; border-radius: 99px; padding: 3px 10px; font-size: 9pt; color: #1E3A8A; font-weight: 700; }
.howto { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 0 0 14px; }
.howto div { border: 1px solid #DCE3F3; border-radius: 10px; padding: 9px 11px; font-size: 9.4pt; color: #55607F; }
.howto b { color: #1A2142; display: block; font-size: 9.8pt; margin-bottom: 2px; }
h2 { font-size: 12.5pt; color: #1E3A8A; margin: 16px 0 8px; padding-bottom: 5px; border-bottom: 2px solid #E3E9F8; break-after: avoid; }
h2 small { color: #8791AE; font-weight: 400; font-size: 9.5pt; }
.q { border: 1px solid #DCE3F3; border-radius: 10px; padding: 9px 12px; margin: 0 0 7px; break-inside: avoid; }
.q p { margin: 0 0 6px; font-weight: 700; }
.q p i { font-style: normal; color: #8791AE; font-weight: 700; margin-right: 4px; }
.q .tag { font-size: 7.8pt; font-weight: 800; color: #A86A12; background: #FBEED8; border-radius: 99px; padding: 1px 7px; margin-left: 6px; letter-spacing: .3px; text-transform: uppercase; vertical-align: 1px; }
.q ol { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 3px 14px; }
.q li { font-size: 9.8pt; color: #33405F; padding-left: 20px; text-indent: -20px; }
.q li b { display: inline-block; width: 20px; text-indent: 0; color: #1E3A8A; }
.q.long ol { grid-template-columns: 1fr; }
.grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 5px; margin-bottom: 10px; }
.grid div { border: 1px solid #DCE3F3; border-radius: 7px; padding: 5px 7px; font-size: 9pt; color: #8791AE; }
.grid div b { color: #1A2142; margin-right: 6px; }
.key { display: grid; grid-template-columns: repeat(8, 1fr); gap: 4px; margin-bottom: 10px; }
.key div { background: #DCF1E4; border-radius: 6px; padding: 4px 6px; font-size: 9pt; text-align: center; color: #14512F; }
.key b { color: #14512F; }
.a { padding: 6px 0 7px; border-bottom: 1px solid #EEF2FA; break-inside: avoid; font-size: 9.8pt; }
.a b.ok { color: #1F7A4D; }
.a .n { color: #8791AE; font-weight: 700; margin-right: 4px; }
.a .t { font-weight: 700; color: #1A2142; }
.a .w { color: #55607F; }
.score { border: 1px solid #DCE3F3; border-radius: 10px; padding: 10px 12px; margin: 10px 0; font-size: 9.6pt; color: #55607F; break-inside: avoid; }
.score b { color: #1A2142; }
.cta { display: flex; gap: 12px; align-items: center; border-radius: 12px; background: #E8EEFB; border: 1px solid #CFDCF8; padding: 12px 14px; margin: 14px 0 0; break-inside: avoid; }
.cta img { width: 44px; height: 44px; border-radius: 11px; }
.cta b { color: #14204A; display: block; font-size: 10.6pt; }
.cta span { color: #55607F; font-size: 9.4pt; }
.cta a { color: #1E3A8A; font-weight: 700; }
.note { font-size: 8.4pt; color: #8791AE; margin-top: 10px; }
.pb { break-before: page; }
`;

const footer = `<div style="font-family: Helvetica, Arial, sans-serif; font-size: 7.5pt; color: #8791AE; width: 100%; padding: 0 15mm; display: flex; justify-content: space-between;">
  <span>Examen Civique Prépa · shipailab.com/fr/examen-civique · Gratuit, ne pas revendre</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`;

const brand = `<div class="brand"><img src="${ICON}" alt=""><div><b>Examen Civique Prépa</b><span>shipailab.com/fr/examen-civique · mis à jour le ${DATE}</span></div></div>`;
const cta = `<div class="cta"><img src="${ICON}" alt=""><div><b>Révisez toute la liste dans l’application</b><span>Examens blancs illimités, score par thème, vos erreurs reproposées jusqu’à les savoir. Hors ligne, en français, anglais et arabe. <a href="${PLAY}">Télécharger sur Google Play</a> · <a href="${TEST}">Test gratuit en ligne</a></span></div></div>`;
const disclaimer = `<p class="note">Document gratuit et indépendant, non affilié au ministère de l’Intérieur. Questions de connaissance tirées mot pour mot des listes officielles publiées par le ministère de l’Intérieur (formation-civique.interieur.gouv.fr pour la CSP et la CR, immigration.interieur.gouv.fr pour la naturalisation). Le ministère ne publie ni les réponses ni les mises en situation : réponses, explications et mises en situation sont rédigées par Ship AI Lab. Vérifiez les règles de l’examen sur les sites officiels.</p>`;

function questionBlock(n, q, choices, scenario) {
  const long = choices.some((c) => c.length > 46);
  return `<div class="q${long ? ' long' : ''}"><p><i>${n}.</i>${esc(q)}${scenario ? '<span class="tag">Mise en situation</span>' : ''}</p><ol>${choices.map((c, i) => `<li><b>${L[i]}</b>${esc(c)}</li>`).join('')}</ol></div>`;
}

// ---------- PDF 1: 40-question mock exam
function mockExam() {
  const rows = [];
  for (const [t, know, sc] of SPLIT) {
    const k = pick(QA.filter((x) => x.topic === t && x.lists.includes('csp')), know).map((x) => ({ t, q: x.q, choices: x.choices, why: x.why, sc: false }));
    const s = pick(BANK.scenarios[t] ?? [], sc).map(([, q, choices, why]) => ({ t, q, choices, why, sc: true }));
    rows.push(...k, ...s);
  }
  const items = rows.map((r) => ({ ...r, ...order(r.choices) }));
  let n = 0;
  const body = Object.keys(TOPICS)
    .map((t) => {
      const these = items.filter((x) => x.t === t);
      return `<h2>${TOPICS[t]} <small>· ${these.length} questions${these.some((x) => x.sc) ? `, dont ${these.filter((x) => x.sc).length} mises en situation` : ''}</small></h2>` + these.map((x) => questionBlock(++n, x.q, x.list, x.sc)).join('');
    })
    .join('');
  const grid = items.map((_, i) => `<div><b>${i + 1}</b>A · B · C · D</div>`).join('');
  const key = items.map((x, i) => `<div><b>${i + 1}</b> ${L[x.right]}</div>`).join('');
  const corr = items
    .map((x, i) => `<div class="a"><span class="n">${i + 1}.</span><span class="t">${esc(x.q)}</span><br><b class="ok">${L[x.right]}. ${esc(dot(x.list[x.right]))}</b> <span class="w">${esc(x.why)}</span></div>`)
    .join('');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Examen civique 2026 : 40 questions corrigées (PDF gratuit)</title><style>${CSS}</style></head><body>
  <div class="cover">${brand}<h1>Examen civique 2026 : 40 questions corrigées</h1>
  <p class="lede">Un examen blanc complet, dans les proportions de l’examen réel : 28 questions de la liste officielle CSP et 12 mises en situation. Feuille de réponses, corrigé express et correction expliquée à la fin.</p>
  <div class="chips"><span>40 questions</span><span>45 minutes</span><span>32/40 pour réussir</span><span>1 seule bonne réponse</span></div></div>
  <div class="howto"><div><b>1. Chronométrez 45 minutes</b>Comme le jour de l’examen, sans document ni téléphone.</div><div><b>2. Notez vos réponses</b>Sur la feuille de réponses, page suivant les questions.</div><div><b>3. Corrigez-vous</b>Avec le corrigé express, puis lisez l’explication de chaque erreur.</div><div><b>4. Visez 34 ou plus</b>Le seuil est 32 : gardez une marge avant de vous inscrire.</div></div>
  ${body}
  <h2 class="pb">Feuille de réponses <small>· entourez une lettre par question</small></h2><div class="grid">${grid}</div>
  <div class="score"><b>Votre score : ____ / 40.</b> Réussite à partir de 32 bonnes réponses. Pas de point négatif : à l’examen, répondez à toutes les questions.</div>
  ${cta}
  <h2 class="pb">Corrigé express <small>· à ne regarder qu’après le test</small></h2><div class="key">${key}</div>
  <h2>Correction expliquée</h2>${corr}
  ${cta}${disclaimer}</body></html>`;
}

// ---------- PDF 2 and 3: full official lists with answers
function fullList(list) {
  const name = { csp: 'carte de séjour pluriannuelle (CSP)', cr: 'carte de résident (CR)', nat: 'naturalisation' }[list];
  const short = { csp: 'CSP', cr: 'carte de résident', nat: 'naturalisation' }[list];
  const items = QA.filter((x) => x.lists.includes(list));
  let n = 0;
  const body = Object.keys(TOPICS)
    .map((t) => {
      const these = items.filter((x) => x.topic === t);
      return `<h2>${TOPICS[t]} <small>· ${these.length} questions</small></h2>` +
        these.map((x) => `<div class="a"><span class="n">${++n}.</span><span class="t">${esc(x.q)}</span><br><b class="ok">${esc(dot(x.choices[0]))}</b> <span class="w">${esc(x.why)}</span></div>`).join('');
    })
    .join('');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Examen civique ${short} : ${items.length} questions officielles et réponses</title><style>${CSS}</style></head><body>
  <div class="cover">${brand}<h1>Examen civique ${short} : les ${items.length} questions officielles avec réponses</h1>
  <p class="lede">Toute la liste officielle des questions de connaissance pour la ${name}, classée par thème, avec la bonne réponse et une explication courte. À l’examen s’ajoutent 12 mises en situation, non publiées.</p>
  <div class="chips"><span>${items.length} questions</span><span>5 thèmes</span><span>Réponse + explication</span></div></div>
  <div class="howto"><div><b>Lisez la question, cachez la réponse</b>Une feuille posée sur la ligne verte suffit.</div><div><b>Un thème par jour</b>Puis passez un examen blanc complet pour vérifier.</div></div>
  ${body}${cta}${disclaimer}</body></html>`;
}

const DOCS = [
  ['examen-civique-40-questions-corrigees', mockExam()],
  ['examen-civique-csp-questions-reponses', fullList('csp')],
  ['examen-civique-carte-de-resident-questions-reponses', fullList('cr')],
  ['examen-civique-naturalisation-questions-reponses', fullList('nat')],
];

const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
const page = await browser.newPage();
for (const [file, html] of DOCS) {
  await page.setContent(html, { waitUntil: 'load' });
  await page.pdf({ path: path.join(OUT, `${file}.pdf`), format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: footer, margin: { top: '16mm', bottom: '18mm', left: '15mm', right: '15mm' }, tagged: true });
  // Preview of the first page for the landing page (A4 ratio, 794x1123 CSS px).
  await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 1.5 });
  await page.addStyleTag({ content: 'html, body { background: #fff; } body { padding: 16mm 15mm; }' });
  const png = await page.screenshot({ clip: { x: 0, y: 0, width: 794, height: 1123 } });
  await sharp(png).flatten({ background: '#ffffff' }).resize(720).webp({ quality: 86 }).toFile(path.join(OUT, `${file}.webp`));
  console.log('wrote', file, `${(fs.statSync(path.join(OUT, `${file}.pdf`)).size / 1024).toFixed(0)} KB`);
}
await browser.close();
