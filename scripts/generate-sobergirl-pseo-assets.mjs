// Generates every image for the Sober Girl programmatic pages (data/sobergirl/pseo):
//   public/sobergirl/<slug>-hero.svg, public/sobergirl/<slug>-og.png and public/sobergirl/pseo/*.svg
// The tree and badge art is ported from the app (src/components/tree, MilestoneBadge) so it matches.
// It reads the page data, so every figure a page references gets drawn, and an unknown one fails.
// Usage: node scripts/generate-sobergirl-pseo-assets.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import sharp from 'sharp';

const ROOT = path.resolve('.');
const require = createRequire(import.meta.url);
const jiti = require('jiti')(ROOT + '/', { alias: { '@': ROOT } });
const { PSEO_ARTICLES } = jiti('./data/sobergirl/pseo/index.ts');
const { DE_ARTICLES } = jiti('./data/sobergirl/de.ts');
// DE_ONLY=1 draws just the German guides' hero and OG images and leaves every other file untouched.
const DE_ONLY = process.env.DE_ONLY === '1';
// ONLY=slug1,slug2 draws just those pages (English or German) and leaves every other file untouched.
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;

const OUT = path.resolve('public/sobergirl');
const FIG = path.join(OUT, 'pseo');
fs.mkdirSync(FIG, { recursive: true });

const C = {
  cream: '#FCF6EF', blush: '#F9E8E3', petal: '#FFFAF6', plum: '#5A2A4C', plumSoft: '#7C4B6D',
  plumTint: '#EBDCE6', sage: '#8FAE8F', sageDeep: '#5E8262', sageTint: '#E4EEE1',
  rose: '#E8928E', roseDeep: '#D2716F', roseTint: '#FBE1DD', champagne: '#E9C98F', champagneDeep: '#C79A4A',
  ink: '#3A2235', inkSoft: '#6E5566', line: '#EFDDD6',
};
const T = {
  bark: '#8B5E5A', barkDeep: '#6F4A4A', leafDark: '#6F9470', leafMid: C.sage, leafLight: '#BAD2B3',
  blossom: C.rose, blossomCenter: C.champagne, gold: C.champagne, goldCenter: '#C79A4A',
  groundTop: '#A9C4A2', skyTop: '#F7DDE0', hillFar: '#DDE9D8', hillNear: '#C6DBC0',
};
const TIERS = {
  sprout: { base: C.sage, inner: C.sageTint, edge: C.sageDeep, ink: C.sageDeep },
  bloom: { base: C.rose, inner: C.roseTint, edge: C.roseDeep, ink: C.roseDeep },
  deep: { base: C.plumSoft, inner: C.plumTint, edge: C.plum, ink: C.plum },
  golden: { base: C.champagne, inner: '#FBF1DA', edge: C.champagneDeep, ink: '#9A6F27' },
};
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Arial, sans-serif";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const txt = (x, y, s, { size = 24, weight = 700, fill = C.ink, font = SANS, anchor = 'start', ls = 0 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" fill="${fill}"${ls ? ` letter-spacing="${ls}"` : ''}>${esc(s)}</text>`;

/* ------------------------------------------------------------------ tree, ported from the app */

const STAGES = {
  0: [0, 0, 0, 0, 0, 0], 1: [18, 3, 9, 2, 0, 0], 3: [38, 4.5, 16, 4, 0, 0], 7: [62, 7, 32, 9, 2, 0],
  14: [84, 10, 48, 15, 3, 0], 30: [102, 13, 62, 21, 3, 4], 60: [116, 15, 76, 27, 4, 10],
  90: [126, 17, 88, 33, 4, 16], 180: [134, 19, 98, 39, 5, 20], 365: [142, 22, 108, 45, 5, 26],
};
const STAGE_NAMES = { 1: 'Sprout', 3: 'Seedling', 7: 'Sapling', 14: 'Young tree', 30: 'Budding tree', 60: 'Blooming tree', 90: 'Flowering tree', 180: 'Grand tree', 365: 'Ancient tree' };
const TIER_OF = { 1: 'sprout', 3: 'sprout', 7: 'sprout', 14: 'bloom', 30: 'bloom', 60: 'bloom', 90: 'deep', 180: 'deep', 365: 'golden' };
const GOLDEN_ANGLE = 2.399963229728653;
const mulberry32 = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const spiral = (count, total, seed, radius) => {
  const random = mulberry32(seed);
  return Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / total;
    const r = Math.min(1, Math.max(0, radius(t) + (random() - 0.5) * 0.08));
    const theta = i * GOLDEN_ANGLE + (random() - 0.5) * 0.4;
    return { u: r * Math.cos(theta), v: r * Math.sin(theta), size: random(), angle: random() * 180 };
  });
};
const LEAF_SPOTS = spiral(60, 60, 23, (t) => 0.3 + 0.75 * Math.sqrt(t));
const BLOSSOM_SPOTS = spiral(40, 40, 37, (t) => 0.5 + 0.45 * Math.sqrt(t));
const FLOWER = (() => {
  const steps = 60;
  return `${Array.from({ length: steps + 1 }, (_, i) => {
    const a = (i / steps) * Math.PI * 2;
    const r = 0.72 + 0.28 * Math.cos(5 * a);
    return `${i === 0 ? 'M' : 'L'}${(r * Math.cos(a)).toFixed(3)} ${(r * Math.sin(a)).toFixed(3)}`;
  }).join(' ')}Z`;
})();
const BRANCHES = [
  { along: 0.62, lean: -52, length: 0.62 }, { along: 0.7, lean: 48, length: 0.66 }, { along: 0.82, lean: -24, length: 0.55 },
  { along: 0.88, lean: 26, length: 0.5 }, { along: 0.55, lean: 70, length: 0.5 },
];
const CX = 160, GROUND = 320, H = 360;

function shapeFor(days) {
  const [trunkHeight, trunkWidth, canopyRadius, blobs, branches, blossoms] = STAGES[days];
  // A daily check-in waters the tree once a day, and each watering adds a leaf (capped at 60).
  return { trunkHeight, trunkWidth, canopyRadius, blobs, branches, blossoms, leaves: Math.min(days, 60), golden: days === 365 };
}

function treeInner(sh) {
  let s = '';
  const h = sh.trunkHeight;
  if (h < 1) {
    s += `<ellipse cx="${CX}" cy="${GROUND - 3}" rx="6.5" ry="4.6" fill="${T.barkDeep}"/><ellipse cx="${CX - 1.6}" cy="${GROUND - 4.4}" rx="2.6" ry="1.6" fill="${T.bark}"/>`;
  } else {
    const w = sh.trunkWidth / 2, base = w * 1.35, top = w * 0.62, topY = GROUND - h;
    for (let i = 0; i < Math.min(sh.branches, BRANCHES.length); i++) {
      const b = BRANCHES[i];
      const y = GROUND - h * b.along, rad = (b.lean * Math.PI) / 180, reach = sh.canopyRadius * b.length * 1.1;
      const x2 = CX + Math.sin(rad) * reach, y2 = y - Math.cos(rad) * reach * 0.9;
      s += `<path d="M${CX} ${y} Q${CX + Math.sin(rad) * reach * 0.25} ${y - reach * 0.5} ${x2} ${y2}" stroke="${T.bark}" stroke-width="${Math.max(1.4, sh.trunkWidth * 0.32 - i * 0.4)}" stroke-linecap="round" fill="none"/>`;
    }
    s += `<path d="M${CX - base} ${GROUND} C${CX - base * 0.9} ${GROUND - h * 0.35} ${CX - top * 1.1} ${GROUND - h * 0.7} ${CX - top} ${topY} L${CX + top} ${topY} C${CX + top * 1.1} ${GROUND - h * 0.7} ${CX + base * 0.9} ${GROUND - h * 0.35} ${CX + base} ${GROUND} Z" fill="${T.bark}"/>`;
    s += `<path d="M${CX - top * 0.2} ${topY + 4} L${CX - base * 0.25} ${GROUND - 2}" stroke="${T.barkDeep}" stroke-opacity="0.35" stroke-width="${Math.max(0.8, w * 0.28)}" stroke-linecap="round"/>`;
    s += `<ellipse cx="${CX}" cy="${GROUND}" rx="${base * 1.7}" ry="2.6" fill="${T.barkDeep}" fill-opacity="0.25"/>`;
  }
  const R = sh.canopyRadius;
  if (R >= 2) {
    const cy = GROUND - h - R * 0.35, rx = R * 1.15, ry = R * 0.9;
    const blobs = spiral(sh.blobs, sh.blobs, 11, (t) => Math.sqrt(t) * 0.92).map((p) => ({ x: CX + p.u * rx * 0.82, y: cy + p.v * ry * 0.82, r: R * (0.26 + 0.14 * p.size) }));
    if (R >= 14) s += `<ellipse cx="${CX}" cy="${cy}" rx="${rx * 0.78}" ry="${ry * 0.74}" fill="${T.leafDark}"/>`;
    blobs.forEach((b) => { s += `<circle cx="${b.x}" cy="${b.y + b.r * 0.12}" r="${b.r * 1.04}" fill="${T.leafDark}"/>`; });
    blobs.forEach((b) => { s += `<circle cx="${b.x - b.r * 0.05}" cy="${b.y - b.r * 0.1}" r="${b.r * 0.9}" fill="${T.leafMid}"/>`; });
    blobs.forEach((b, i) => { if (i % 2 === 0) s += `<circle cx="${b.x - b.r * 0.3}" cy="${b.y - b.r * 0.38}" r="${b.r * 0.46}" fill="${T.leafLight}" fill-opacity="0.5"/>`; });
    LEAF_SPOTS.slice(0, sh.leaves).forEach((p) => {
      const x = CX + p.u * rx * 1.02, y = cy + p.v * ry * 1.02;
      s += `<ellipse cx="${x}" cy="${y}" rx="${R * 0.05 + 1}" ry="${R * 0.095 + 1.6}" transform="rotate(${p.angle} ${x} ${y})" fill="${T.leafLight}" fill-opacity="0.95"/>`;
    });
    BLOSSOM_SPOTS.slice(0, sh.blossoms).forEach((p) => {
      const x = CX + p.u * rx * 0.92, y = cy + p.v * ry * 0.92, size = R * 0.075 + 2.2;
      s += `<path d="${FLOWER}" transform="translate(${x} ${y}) scale(${size})" fill="${sh.golden ? T.gold : T.blossom}"/><circle cx="${x}" cy="${y}" r="${size * 0.3}" fill="${sh.golden ? T.goldCenter : T.blossomCenter}"/>`;
    });
  }
  return s;
}

/** The tree at a milestone, on its patch of grass, framed like the app's TreeArt. */
function tree(days, x, y, size) {
  const sh = shapeFor(days);
  const treeHeight = sh.trunkHeight + sh.canopyRadius * 1.25;
  const view = Math.min(H, Math.max(64, treeHeight * 1.15 + 28));
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${CX - view / 2} ${GROUND + 14 - view} ${view} ${view}">
<ellipse cx="${CX}" cy="${GROUND + 6}" rx="${view * 0.42}" ry="18" fill="${T.groundTop}"/>${treeInner(sh)}</svg>`;
}

/* ------------------------------------------------------------------ badge, ported from the app */

const ROSETTE = (() => {
  const pts = [];
  for (let i = 0; i <= 240; i++) {
    const a = (i / 240) * Math.PI * 2, r = 44 + 4.2 * Math.cos(12 * a);
    pts.push(`${i === 0 ? 'M' : 'L'}${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `${pts.join(' ')}Z`;
})();
let gradN = 0;
function badge(days, x, y, size, tier = TIER_OF[days], label = String(days)) {
  const p = TIERS[tier];
  const id = `bg${gradN++}`;
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 100 100">
<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.base}"/><stop offset="1" stop-color="${p.edge}"/></linearGradient></defs>
<path d="${ROSETTE}" fill="url(#${id})"/><circle cx="50" cy="50" r="34" fill="${p.inner}" stroke="${p.edge}" stroke-opacity="0.3" stroke-width="1.5"/>
<circle cx="50" cy="50" r="30" fill="none" stroke="${p.base}" stroke-opacity="0.55" stroke-width="1" stroke-dasharray="1.5 3.4" stroke-linecap="round"/>
<text x="50" y="${label.length >= 3 ? 59 : 61}" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="${label.length >= 3 ? 26 : 32}" fill="${p.ink}">${label}</text></svg>`;
}

function bloom(cx, cy, r, petal = C.rose, core = C.champagne) {
  let s = '';
  for (let i = 0; i < 8; i++) s += `<ellipse cx="${cx}" cy="${cy - r * 0.62}" rx="${r * 0.3}" ry="${r * 0.55}" fill="${petal}" opacity="0.92" transform="rotate(${i * 45} ${cx} ${cy})"/>`;
  return s + `<circle cx="${cx}" cy="${cy}" r="${r * 0.28}" fill="${core}"/>`;
}

/* ------------------------------------------------------------------ app facts used in drawings */

const APPS = {
  iamsober: { name: 'I Am Sober', cost: 'Free + Plus', around: 'Streak and community', color: C.plumSoft },
  reframe: { name: 'Reframe', cost: 'Subscription', around: '160-day program', color: C.roseDeep },
  sunflower: { name: 'Sunflower', cost: 'Free + paid', around: 'AI sponsor', color: C.champagneDeep },
  trydry: { name: 'Try Dry', cost: 'Free, no ads', around: 'Cut-back diary', color: C.sageDeep },
  sobergirl: { name: 'Sober Girl', cost: 'Free + Plus', around: 'Private, for women', color: C.plum },
};
const COMPARE_APPS = {
  'i-am-sober-alternative': ['iamsober', 'trydry', 'sunflower', 'reframe', 'sobergirl'],
  'reframe-alternative': ['reframe', 'trydry', 'iamsober', 'sunflower', 'sobergirl'],
  'sunflower-alternative': ['sunflower', 'iamsober', 'trydry', 'reframe', 'sobergirl'],
  'try-dry-alternative': ['trydry', 'iamsober', 'reframe', 'sunflower', 'sobergirl'],
  'i-am-sober-vs-reframe': ['iamsober', 'reframe'],
  'i-am-sober-vs-sunflower': ['iamsober', 'sunflower'],
  'reframe-vs-try-dry': ['reframe', 'trydry'],
  'sober-girl-vs-i-am-sober': ['sobergirl', 'iamsober'],
};

/* ------------------------------------------------------------------ backgrounds and frames */

const bg = (w, h, id = 'bg') => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.cream}"/><stop offset="1" stop-color="${C.blush}"/></linearGradient></defs>
<rect width="${w}" height="${h}" fill="url(#${id})"/>
<circle cx="${w * 0.85}" cy="${h * 0.12}" r="${h * 0.42}" fill="${C.rose}" opacity="0.13"/>
<circle cx="${w * 0.08}" cy="${h * 0.95}" r="${h * 0.34}" fill="${C.plumTint}" opacity="0.7"/>`;
const svg = (w, h, body, label) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const wordmark = (x, y) => bloom(x, y - 8, 18, C.rose, C.plum) + txt(x + 30, y, 'sober girl', { size: 24, font: SERIF, fill: C.plum });

/* ------------------------------------------------------------------ hero art (600 x 520 box) */

function milestoneArt(days) {
  return `<ellipse cx="300" cy="470" rx="250" ry="30" fill="${T.hillNear}" opacity="0.8"/>${tree(days, 110, 60, 420)}${badge(days, 410, 40, 170)}`;
}
function compareArt(keys) {
  let s = '';
  const n = keys.length, w = n === 2 ? 220 : 106, gap = n === 2 ? 40 : 10, total = n * w + (n - 1) * gap, x0 = 300 - total / 2;
  keys.forEach((k, i) => {
    const a = APPS[k], x = x0 + i * (w + gap), y = 110 + (n === 2 ? 0 : Math.abs(i - (n - 1) / 2) * 22);
    const hl = k === 'sobergirl';
    s += `<rect x="${x}" y="${y}" width="${w}" height="290" rx="26" fill="${hl ? C.plum : '#fff'}" stroke="${hl ? C.plum : C.line}" stroke-width="3"/>`;
    s += `<circle cx="${x + w / 2}" cy="${y + 70}" r="${n === 2 ? 40 : 30}" fill="${a.color}" opacity="${hl ? 1 : 0.85}"/>`;
    s += hl ? bloom(x + w / 2, y + 70, n === 2 ? 34 : 26, C.rose, C.champagne) : `<path d="M${x + w / 2 - 12} ${y + 70} l9 10 l17 -20" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += txt(x + w / 2, y + 160, a.name, { size: n === 2 ? 30 : 15, anchor: 'middle', fill: hl ? '#fff' : C.ink, font: SERIF });
    s += `<rect x="${x + (n === 2 ? 16 : 8)}" y="${y + 190}" width="${w - (n === 2 ? 32 : 16)}" height="34" rx="17" fill="${hl ? C.plumSoft : C.plumTint}"/>`;
    s += txt(x + w / 2, y + 213, a.cost, { size: n === 2 ? 17 : 11, anchor: 'middle', fill: hl ? '#fff' : C.plum, weight: 800 });
  });
  return s;
}
function phoneArt(inner) {
  return `<rect x="190" y="30" width="220" height="440" rx="36" fill="${C.plum}"/><rect x="204" y="48" width="192" height="404" rx="26" fill="${C.petal}"/><rect x="265" y="58" width="70" height="12" rx="6" fill="${C.plum}"/>${inner}`;
}
function monthGrid(x, y, year, month, { cell = 52, mark = {}, shadeDays = [], range = null, title = true } = {}) {
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const first = new Date(Date.UTC(year, month, 1)), days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const offset = (first.getUTCDay() + 6) % 7; // Monday first
  let s = title ? txt(x, y, `${names[month]} ${year}`, { size: cell * 0.5, font: SERIF, fill: C.plum }) : '';
  ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) => { s += txt(x + i * cell + cell / 2, y + cell * 0.75, d, { size: cell * 0.3, anchor: 'middle', fill: C.inkSoft, weight: 800 }); });
  for (let d = 1; d <= days; d++) {
    const idx = offset + d - 1, cx = x + (idx % 7) * cell + cell / 2, cy = y + cell * 1.35 + Math.floor(idx / 7) * cell;
    const wd = new Date(Date.UTC(year, month, d)).getUTCDay();
    const inRange = !range || range(d);
    const shade = shadeDays.includes(wd) && inRange;
    const fill = mark[d] ? mark[d].fill : !inRange ? C.petal : shade ? C.plumTint : C.sageTint;
    s += `<circle cx="${cx}" cy="${cy}" r="${cell * 0.42}" fill="${fill}" stroke="${inRange ? '#fff' : C.line}" stroke-width="2"/>`;
    s += txt(cx, cy + cell * 0.12, d, { size: cell * 0.32, anchor: 'middle', fill: mark[d]?.ink ?? (!inRange ? '#C9B7C0' : C.ink), weight: 700 });
  }
  return s;
}

const HERO_ART = {};
for (const d of [1, 3, 7, 14, 30, 60, 90, 180, 365]) {
  const slug = { 1: '24-hours-sober', 3: '3-days-sober', 7: '1-week-sober', 14: '2-weeks-sober', 30: '30-days-sober', 60: '60-days-sober', 90: '90-days-sober', 180: '6-months-sober', 365: '1-year-sober' }[d];
  HERO_ART[slug] = () => milestoneArt(d);
}
for (const [slug, keys] of Object.entries(COMPARE_APPS)) HERO_ART[slug] = () => compareArt(keys);
HERO_ART['sobriety-app-android'] = () => phoneArt(['iamsober', 'sunflower', 'reframe', 'trydry', 'sobergirl'].map((k, i) => `<rect x="218" y="${92 + i * 70}" width="164" height="56" rx="14" fill="${k === 'sobergirl' ? C.plumTint : '#fff'}" stroke="${C.line}" stroke-width="2"/><circle cx="244" cy="${120 + i * 70}" r="14" fill="${APPS[k].color}"/>${txt(266, 126 + i * 70, APPS[k].name, { size: 15, fill: C.ink })}`).join('')) + bloom(500, 420, 44, C.sage, C.champagne);
HERO_ART['free-sobriety-tracker-app'] = () => `<path d="M120 150 h250 l70 70 l-70 70 h-250 z" fill="${C.sage}"/><circle cx="160" cy="220" r="16" fill="${C.cream}"/>${txt(270, 238, 'FREE', { size: 56, anchor: 'middle', fill: '#fff', font: SERIF })}<rect x="380" y="320" width="140" height="120" rx="20" fill="#fff" stroke="${C.line}" stroke-width="4"/><path d="M420 320 v-30 a30 30 0 0 1 60 0 v30" fill="none" stroke="${C.plumSoft}" stroke-width="10"/><circle cx="450" cy="375" r="12" fill="${C.plumSoft}"/>` + bloom(110, 400, 50, C.rose, C.champagne);
HERO_ART['private-sobriety-tracker'] = () => phoneArt(`<rect x="250" y="150" width="100" height="90" rx="16" fill="${C.plum}"/><path d="M265 150 v-26 a35 35 0 0 1 70 0 v26" fill="none" stroke="${C.plum}" stroke-width="12"/><circle cx="300" cy="190" r="12" fill="${C.champagne}"/>${tree(7, 230, 260, 140)}`);
HERO_ART['money-saved-not-drinking-calculator'] = () => `<path d="M200 140 h200 v40 q40 30 40 90 v150 q0 30 -30 30 h-220 q-30 0 -30 -30 v-150 q0 -60 40 -90 z" fill="#fff" stroke="${C.plumTint}" stroke-width="8"/><rect x="190" y="110" width="220" height="40" rx="14" fill="${C.plumSoft}"/>${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${300 + (i % 2 ? 30 : -30)}" cy="${420 - i * 34}" rx="70" ry="16" fill="${C.champagne}" stroke="${C.champagneDeep}" stroke-width="3"/>`).join('')}${txt(300, 290, '$', { size: 80, anchor: 'middle', font: SERIF, fill: C.plum })}` + bloom(500, 140, 44, C.rose, C.champagne);
HERO_ART['sobriety-app-with-journal'] = () => `<rect x="110" y="90" width="380" height="330" rx="24" fill="#fff" stroke="${C.plumTint}" stroke-width="8"/><line x1="300" y1="96" x2="300" y2="414" stroke="${C.plumTint}" stroke-width="6"/>${[0, 1, 2, 3].map((i) => `<line x1="140" y1="${170 + i * 50}" x2="${270 - (i === 3 ? 60 : 0)}" y2="${170 + i * 50}" stroke="${C.line}" stroke-width="6" stroke-linecap="round"/>`).join('')}${txt(140, 150, 'Day 12: calmer today.', { size: 15, fill: C.plum, font: SERIF })}${tree(30, 320, 140, 160)}` + bloom(480, 440, 38, C.rose, C.champagne);
HERO_ART['how-to-count-sober-days'] = () => `<line x1="60" y1="280" x2="540" y2="280" stroke="${C.plumTint}" stroke-width="12" stroke-linecap="round"/>${[['Last drink', C.roseDeep], ['Midnight', C.plumSoft], ['Day 1', C.sage], ['Day 2', C.sage], ['Day 3', C.sageDeep]].map(([t, f], i) => `<circle cx="${80 + i * 110}" cy="280" r="26" fill="${f}" stroke="#fff" stroke-width="5"/>${txt(80 + i * 110, i % 2 ? 350 : 230, t, { size: 19, anchor: 'middle', weight: 800 })}`).join('')}` + bloom(300, 440, 40, C.rose, C.champagne);
HERO_ART['sober-mom'] = () => `<rect x="60" y="360" width="480" height="20" rx="10" fill="${C.plumSoft}"/><path d="M200 250 h120 v90 q0 30 -30 30 h-60 q-30 0 -30 -30 z" fill="#fff" stroke="${C.plum}" stroke-width="7"/><path d="M320 270 q40 0 40 30 q0 30 -40 30" fill="none" stroke="${C.plum}" stroke-width="7"/>${[0, 1, 2].map((i) => `<path d="M${225 + i * 30} 230 q-10 -20 0 -40 q10 -20 0 -40" fill="none" stroke="${C.plumTint}" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="M440 60 a60 60 0 1 0 50 90 a48 48 0 1 1 -50 -90 z" fill="${C.champagne}"/><rect x="390" y="230" width="120" height="120" rx="10" fill="${C.roseTint}" transform="rotate(6 450 290)"/>${bloom(450, 290, 30, C.rose, C.champagne)}${tree(14, 70, 200, 160)}`;
HERO_ART['30-day-no-alcohol-challenge'] = () => { let s = ''; for (let i = 0; i < 30; i++) { const x = 80 + (i % 6) * 88, y = 80 + Math.floor(i / 6) * 80; s += `<circle cx="${x}" cy="${y}" r="30" fill="${i < 21 ? C.sage : C.sageTint}" stroke="#fff" stroke-width="4"/>${i < 21 ? `<path d="M${x - 10} ${y} l7 8 l14 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : txt(x, y + 7, i + 1, { size: 18, anchor: 'middle', fill: C.sageDeep })}`; } return s + bloom(520, 460, 40, C.rose, C.champagne); };
HERO_ART['dry-february'] = () => monthGrid(115, 70, 2027, 1, { cell: 53, mark: { 14: { fill: C.rose, ink: '#fff' } }, shadeDays: [0, 6] });
HERO_ART['alcohol-free-for-lent'] = () => monthGrid(10, 90, 2027, 1, { cell: 40, shadeDays: [0], range: (d) => d >= 10, mark: { 10: { fill: C.plumSoft, ink: '#fff' } } }) + monthGrid(310, 90, 2027, 2, { cell: 40, shadeDays: [0], range: (d) => d <= 28, mark: { 28: { fill: C.champagne, ink: C.plum } } });
HERO_ART['dry-july'] = () => monthGrid(115, 70, 2027, 6, { cell: 53, shadeDays: [0, 6], mark: { 31: { fill: C.roseDeep, ink: '#fff' } } });
HERO_ART['sober-september'] = () => monthGrid(115, 70, 2027, 8, { cell: 53, shadeDays: [0, 6], mark: { 6: { fill: C.champagne, ink: C.plum } } });
HERO_ART['sobriety-anniversary-messages'] = () => `<rect x="90" y="70" width="420" height="380" rx="24" fill="#fff" stroke="${C.plumTint}" stroke-width="6" transform="rotate(-3 300 260)"/>${badge(365, 225, 110, 150)}${txt(300, 320, 'A year of choosing', { size: 28, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(300, 356, 'yourself.', { size: 28, anchor: 'middle', font: SERIF, fill: C.plum })}` + bloom(480, 430, 40, C.rose, C.champagne);

/* ------------------------------------------------------------------ figures (data-rich, per page) */

function milestoneCard(days, label) {
  const tier = TIERS[TIER_OF[days]];
  let s = bg(1200, 675, 'fb');
  s += `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.skyTop}"/><stop offset="1" stop-color="${C.cream}"/></linearGradient></defs>`;
  s += `<rect x="600" y="40" width="560" height="595" rx="36" fill="url(#sky)" stroke="${C.line}" stroke-width="3"/>`;
  s += `<circle cx="1050" cy="130" r="46" fill="${C.champagne}" opacity="0.7"/><path d="M600 520 q140 -60 280 -10 t280 -20 v145 h-560 z" fill="${T.hillFar}"/><path d="M600 560 q160 -40 300 0 t260 -10 v85 h-560 z" fill="${T.hillNear}"/>`;
  s += tree(days, 660, 95, 440);
  s += badge(days, 70, 90, 230);
  s += txt(70, 400, `Day ${days}`, { size: 72, font: SERIF, fill: C.plum });
  s += txt(70, 450, label === `${days} days` ? 'in Sober Girl' : `${label} in Sober Girl`, { size: 28, fill: C.inkSoft, weight: 600 });
  s += `<rect x="70" y="490" width="${(STAGE_NAMES[days].length + 6) * 12.5 + 60}" height="48" rx="24" fill="${tier.inner}" stroke="${tier.edge}" stroke-opacity="0.4" stroke-width="2"/>`;
  s += txt(98, 522, `Tree: ${STAGE_NAMES[days]}`, { size: 22, fill: tier.ink, weight: 800 });
  s += wordmark(80, 610);
  return svg(1200, 675, s, `Day ${days} badge and the ${STAGE_NAMES[days]} tree in Sober Girl`);
}

function savingsChart(days, label) {
  const spends = [25, 50, 100], vals = spends.map((w) => (w / 7) * days), max = Math.max(...vals);
  let s = bg(1200, 600, 'sb');
  s += txt(70, 95, `Money saved by ${label} without alcohol`, { size: 40, font: SERIF, fill: C.plum });
  s += txt(70, 135, 'Weekly spend ÷ 7 × days. Illustrative.', { size: 22, fill: C.inkSoft, weight: 600 });
  spends.forEach((w, i) => {
    const y = 200 + i * 115, bw = Math.max(8, (vals[i] / max) * 760);
    s += txt(70, y + 46, `$${w} a week`, { size: 26, weight: 700 });
    s += `<rect x="290" y="${y}" width="800" height="70" rx="35" fill="${C.petal}" stroke="${C.line}" stroke-width="2"/>`;
    s += `<rect x="290" y="${y}" width="${bw + 40}" height="70" rx="35" fill="${[C.sage, C.rose, C.plumSoft][i]}"/>`;
    const v = `$${Math.round(vals[i]).toLocaleString('en-US')}`;
    s += bw > 160 ? txt(290 + bw + 16, y + 46, v, { size: 30, anchor: 'end', fill: '#fff', font: SERIF }) : txt(290 + bw + 60, y + 46, v, { size: 30, fill: C.plum, font: SERIF });
  });
  s += wordmark(80, 565);
  return svg(1200, 600, s, `Money saved after ${label} at $25, $50 and $100 a week`);
}

function compareCard(slug, title) {
  const keys = COMPARE_APPS[slug];
  const n = keys.length;
  let s = bg(1200, 675, 'cb');
  s += txt(70, 90, title.length > 52 ? title.slice(0, title.lastIndexOf(':') > 0 ? title.lastIndexOf(':') : 52) : title, { size: 36, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'From each app’s own store listings, October 2026', { size: 20, fill: C.inkSoft, weight: 600 });
  const rows = [['Cost', (a) => a.cost], ['Built around', (a) => a.around], ['Android', () => 'Yes'], ['iPhone', () => 'Yes']];
  const colW = (1200 - 140 - 200) / n, x0 = 270;
  keys.forEach((k, i) => {
    const a = APPS[k], x = x0 + i * colW, hl = k === 'sobergirl';
    s += `<rect x="${x + 6}" y="160" width="${colW - 12}" height="${80 + rows.length * 92}" rx="22" fill="${hl ? C.plumTint : '#fff'}" stroke="${hl ? C.plumSoft : C.line}" stroke-width="${hl ? 3 : 2}"/>`;
    s += `<circle cx="${x + colW / 2}" cy="205" r="18" fill="${a.color}"/>`;
    s += txt(x + colW / 2, 250, a.name, { size: n === 2 ? 30 : 20, anchor: 'middle', font: SERIF, fill: C.plum });
    rows.forEach(([, f], r) => {
      const v = f(a, k);
      s += txt(x + colW / 2, 318 + r * 92, v, { size: n === 2 ? 24 : v.length > 14 ? 14 : 17, anchor: 'middle', weight: 700, fill: v === 'Coming soon' ? C.roseDeep : C.ink });
    });
  });
  rows.forEach(([name], r) => { s += txt(70, 318 + r * 92, name, { size: 20, fill: C.inkSoft, weight: 800 }); });
  s += wordmark(80, 645);
  return svg(1200, 675, s, title);
}

function androidChart() {
  const rows = [['I Am Sober', '10M+', 7], ['Sunflower', '500K+', 5.7], ['Reframe', '500K+', 5.7], ['Try Dry', '100K+', 5], ['Sober Girl', 'New, Oct 2026', 0.7]];
  let s = bg(1200, 675, 'ab');
  s += txt(70, 95, 'Google Play downloads', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 135, 'Download bands from each listing, 10 October 2026. Bar length is on a log scale.', { size: 21, fill: C.inkSoft, weight: 600 });
  rows.forEach(([n, v, lg], i) => {
    const y = 190 + i * 88, w = (lg / 7) * 700;
    s += txt(70, y + 40, n, { size: 26 });
    s += `<rect x="300" y="${y}" width="${Math.max(w, 30)}" height="58" rx="29" fill="${n === 'Sober Girl' ? C.plum : [C.plumSoft, C.champagneDeep, C.roseDeep, C.sageDeep][i]}"/>`;
    s += txt(300 + Math.max(w, 30) + 20, y + 39, v, { size: 26, font: SERIF, fill: C.plum });
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Android sober apps by Google Play downloads');
}

function freeChart() {
  const rows = [['Try Dry', 1, 'Everything free'], ['I Am Sober', 0.7, 'Tracker free, Sober Plus paid'], ['Sober Girl', 0.7, 'Tracker free, Plus paid'], ['Sunflower', 0.6, 'Counter free, AI sponsor paid'], ['Reframe', 0.1, '7-day trial, then paid']];
  let s = bg(1200, 675, 'frb');
  s += txt(70, 95, 'How much of each app is free', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 135, 'A rough picture from each listing, 10 October 2026. Green is free, plum is paid.', { size: 21, fill: C.inkSoft, weight: 600 });
  rows.forEach(([n, f, note], i) => {
    const y = 185 + i * 90;
    s += txt(70, y + 40, n, { size: 26 });
    s += `<rect x="290" y="${y}" width="560" height="56" rx="28" fill="${C.plumSoft}"/><rect x="290" y="${y}" width="${560 * f}" height="56" rx="28" fill="${C.sage}"/>`;
    s += txt(870, y + 37, note, { size: 19, fill: C.ink, weight: 600 });
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'How much of each sober app is free');
}

function privacyGrid() {
  const rows = [['I Am Sober', true, true], ['Reframe', false, true], ['Sunflower', false, false], ['Try Dry', false, true], ['Sober Girl', false, true]];
  let s = bg(1200, 675, 'pb');
  s += txt(70, 95, 'What each Google Play label declares', { size: 40, font: SERIF, fill: C.plum });
  s += txt(70, 135, 'Developers’ own Data safety declarations, 10 October 2026.', { size: 21, fill: C.inkSoft, weight: 600 });
  s += txt(640, 190, 'Shares data with third parties', { size: 20, anchor: 'middle', fill: C.inkSoft, weight: 800 });
  s += txt(960, 190, 'Collects any data', { size: 20, anchor: 'middle', fill: C.inkSoft, weight: 800 });
  const chip = (cx, cy, yes) => `<rect x="${cx - 70}" y="${cy - 26}" width="140" height="52" rx="26" fill="${yes ? C.roseTint : C.sageTint}" stroke="${yes ? C.roseDeep : C.sageDeep}" stroke-opacity="0.5" stroke-width="2"/>${txt(cx, cy + 9, yes ? 'Yes' : 'No', { size: 24, anchor: 'middle', fill: yes ? C.roseDeep : C.sageDeep, weight: 800 })}`;
  rows.forEach(([n, share, collect], i) => {
    const y = 250 + i * 76;
    s += `<line x1="70" y1="${y + 38}" x2="1130" y2="${y + 38}" stroke="${C.line}" stroke-width="2"/>`;
    s += txt(70, y + 9, n, { size: 26 });
    s += chip(640, y, share) + chip(960, y, collect);
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Sober app privacy declarations on Google Play');
}

function moneyLines() {
  const spends = [[20, C.sage], [60, C.rose], [100, C.plumSoft]];
  let s = bg(1200, 600, 'mb');
  s += txt(70, 85, 'Money saved over a year without alcohol', { size: 38, font: SERIF, fill: C.plum });
  const X = (d) => 140 + (d / 365) * 800, Y = (v) => 520 - (v / 5214) * 360;
  [0, 1000, 2000, 3000, 4000, 5000].forEach((v) => { s += `<line x1="140" y1="${Y(v)}" x2="940" y2="${Y(v)}" stroke="${C.line}" stroke-width="2"/>${txt(126, Y(v) + 7, `$${v.toLocaleString('en-US')}`, { size: 17, anchor: 'end', fill: C.inkSoft, weight: 600 })}`; });
  [[30, '30 d'], [90, '90 d'], [182, '6 mo'], [365, '1 yr']].forEach(([d, t]) => { s += txt(X(d), 552, t, { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 700 }); });
  spends.forEach(([w, col]) => {
    const end = (w / 7) * 365;
    s += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(365)}" y2="${Y(end)}" stroke="${col}" stroke-width="8" stroke-linecap="round"/><circle cx="${X(365)}" cy="${Y(end)}" r="10" fill="${col}"/>`;
    s += txt(X(365) + 18, Y(end) + 8, `$${w}/wk: $${Math.round(end).toLocaleString('en-US')}`, { size: 18, fill: C.ink });
  });
  return svg(1200, 600, s, 'Money saved over a year at $20, $60 and $100 a week');
}

function journalCard() {
  let s = bg(1200, 675, 'jb');
  s += txt(70, 95, 'A journal line becomes a blossom', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 135, 'In Sober Girl Plus, each short entry adds a blossom to your tree.', { size: 22, fill: C.inkSoft, weight: 600 });
  s += `<rect x="70" y="200" width="460" height="300" rx="28" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
  s += txt(105, 255, 'Day 30', { size: 22, fill: C.inkSoft, weight: 800 });
  s += txt(105, 310, 'Calmer morning. Walked instead', { size: 26, font: SERIF, fill: C.ink });
  s += txt(105, 348, 'of the 6pm glass.', { size: 26, font: SERIF, fill: C.ink });
  s += `<rect x="105" y="390" width="150" height="46" rx="23" fill="${C.sageTint}"/>${txt(180, 421, 'Mood: good', { size: 19, anchor: 'middle', fill: C.sageDeep, weight: 800 })}`;
  s += txt(400, 470, '48 / 140', { size: 18, fill: C.inkSoft, weight: 700 });
  s += `<path d="M560 350 h90" stroke="${C.plumSoft}" stroke-width="8" stroke-linecap="round"/><path d="M640 330 l26 20 l-26 20" fill="none" stroke="${C.plumSoft}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += tree(30, 700, 150, 420);
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'A Sober Girl journal entry adding a blossom to the tree');
}

function countTimeline() {
  let s = bg(1200, 500, 'tb');
  s += txt(70, 80, 'From sober date to day count', { size: 38, font: SERIF, fill: C.plum });
  const pts = [['Fri 9pm', 'Last drink', C.roseDeep], ['Midnight', 'Sober date starts', C.plumSoft], ['Sat midnight', 'Day 1 complete', C.sage], ['Sun midnight', 'Day 2', C.sage], ['Mon midnight', 'Day 3', C.sageDeep]];
  s += `<line x1="120" y1="270" x2="1080" y2="270" stroke="${C.plumTint}" stroke-width="14" stroke-linecap="round"/>`;
  pts.forEach(([t, d, f], i) => {
    const x = 130 + i * 235;
    s += `<circle cx="${x}" cy="270" r="30" fill="${f}" stroke="#fff" stroke-width="6"/>`;
    s += txt(x, 200, t, { size: 22, anchor: 'middle', weight: 800 });
    s += txt(x, 345, d, { size: 20, anchor: 'middle', fill: C.inkSoft, weight: 600 });
  });
  s += txt(70, 440, 'Common convention: your sober date is the first full day without a drink.', { size: 21, fill: C.inkSoft, weight: 600 });
  return svg(1200, 500, s, 'Timeline from a last drink to day three');
}

function momCard() {
  let s = bg(1200, 675, 'mo');
  s += txt(70, 95, 'An alcohol-free evening routine', { size: 42, font: SERIF, fill: C.plum });
  const steps = [['Bedtime', 'Kids down'], ['New drink', 'Same glass, same chair'], ['Check in', 'One tap, ten seconds'], ['Your tree', 'Grows with every day']];
  steps.forEach(([t, d], i) => {
    const x = 70 + i * 275;
    s += `<rect x="${x}" y="170" width="245" height="380" rx="28" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
    s += txt(x + 122, 490, t, { size: 26, anchor: 'middle', font: SERIF, fill: C.plum });
    s += txt(x + 122, 525, d, { size: 17, anchor: 'middle', fill: C.inkSoft, weight: 600 });
  });
  s += `<path d="M230 230 a55 55 0 1 0 45 80 a44 44 0 1 1 -45 -80 z" fill="${C.champagne}"/>`;
  s += `<path d="M420 260 h100 v80 q0 26 -26 26 h-48 q-26 0 -26 -26 z" fill="${C.roseTint}" stroke="${C.plum}" stroke-width="6"/><path d="M520 280 q34 0 34 26 q0 26 -34 26" fill="none" stroke="${C.plum}" stroke-width="6"/>`;
  s += `<rect x="740" y="220" width="110" height="200" rx="20" fill="${C.plum}"/><rect x="750" y="234" width="90" height="172" rx="12" fill="${C.petal}"/><circle cx="795" cy="320" r="28" fill="${C.sage}"/><path d="M782 320 l9 10 l17 -20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += tree(60, 905, 190, 230);
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'An alcohol-free evening routine in four steps');
}

function calendarFigure(slug) {
  let s = bg(1200, 760, 'cal');
  const head = (t, sub) => txt(70, 90, t, { size: 40, font: SERIF, fill: C.plum }) + txt(70, 128, sub, { size: 21, fill: C.inkSoft, weight: 600 });
  if (slug === '30-day-no-alcohol-challenge') {
    s += head('30-day no alcohol challenge', 'Tick a circle each day. Start any day.');
    for (let i = 0; i < 30; i++) {
      const col = i % 7, row = Math.floor(i / 7), x = 230 + col * 120, y = 220 + row * 112;
      s += `<circle cx="${x}" cy="${y}" r="44" fill="${C.sageTint}" stroke="${C.sage}" stroke-width="3"/>${txt(x, y + 11, i + 1, { size: 30, anchor: 'middle', fill: C.sageDeep, font: SERIF })}`;
    }
    ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Finish'].forEach((w, r) => { s += txt(70, 228 + r * 112, w, { size: 22, fill: C.plum, weight: 800 }); });
    s += bloom(1060, 670, 50, C.rose, C.champagne);
  } else if (slug === 'dry-february') {
    s += head('Dry February 2027', 'Monday 1 to Sunday 28 February: exactly four weeks.');
    s += monthGrid(250, 190, 2027, 1, { cell: 96, title: false, shadeDays: [0, 6], mark: { 14: { fill: C.rose, ink: '#fff' } } });
    s += txt(1000, 700, '♥ 14 Feb', { size: 24, fill: C.roseDeep, weight: 800 });
  } else if (slug === 'alcohol-free-for-lent') {
    s += head('Lent 2027', 'Ash Wednesday 10 February to Holy Saturday 27 March. Sundays shaded.');
    s += monthGrid(70, 210, 2027, 1, { cell: 70, shadeDays: [0], range: (d) => d >= 10, mark: { 10: { fill: C.plumSoft, ink: '#fff' } } });
    s += monthGrid(640, 210, 2027, 2, { cell: 70, shadeDays: [0], range: (d) => d <= 27, mark: { 28: { fill: C.champagne, ink: C.plum } } });
    s += txt(640, 735, 'Easter Sunday 28 March', { size: 20, fill: C.champagneDeep, weight: 800 });
  } else if (slug === 'dry-july') {
    s += head('Dry July 2027', 'Thursday 1 to Saturday 31 July. Weekends shaded: five of them.');
    s += monthGrid(250, 175, 2027, 6, { cell: 96, title: false, shadeDays: [0, 6] });
  } else if (slug === 'sober-september') {
    s += head('Sober September 2027', 'Wednesday 1 to Thursday 30 September. Labor Day marked.');
    s += monthGrid(250, 175, 2027, 8, { cell: 96, title: false, shadeDays: [0, 6], mark: { 6: { fill: C.champagne, ink: C.plum } } });
  } else throw new Error(`No calendar for ${slug}`);
  return svg(1200, 760, s, `${slug} calendar`);
}

function anniversaryCard() {
  let s = bg(1200, 675, 'an');
  s += txt(70, 95, 'A message for every milestone', { size: 42, font: SERIF, fill: C.plum });
  const items = [[30, 'A whole month.', 'That is not luck, that is you.'], [90, 'Ninety days.', 'You have built something real.'], [180, 'Half a year.', 'Celebrate it loudly.'], [365, 'A year of choosing', 'yourself. So proud of you.']];
  items.forEach(([d, a, b], i) => {
    const x = 70 + i * 275;
    s += `<rect x="${x}" y="150" width="245" height="420" rx="28" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
    s += badge(d, x + 42, 180, 160);
    s += txt(x + 122, 410, a, { size: 22, anchor: 'middle', font: SERIF, fill: C.plum });
    s += txt(x + 122, 445, b, { size: 16, anchor: 'middle', fill: C.inkSoft, weight: 600 });
  });
  s += wordmark(80, 640);
  return svg(1200, 675, s, 'Sobriety anniversary messages by milestone');
}

/* ------------------------------------------------------------------ dispatch */

const MILESTONE_DAYS = { '24-hours-sober': [1, '24 hours'], '3-days-sober': [3, '3 days'], '1-week-sober': [7, '1 week'], '2-weeks-sober': [14, '2 weeks'], '30-days-sober': [30, '30 days'], '60-days-sober': [60, '60 days'], '90-days-sober': [90, '90 days'], '6-months-sober': [180, '6 months'], '1-year-sober': [365, '1 year'] };
const SINGLE = {
  'sobriety-app-android-card': androidChart,
  'free-sobriety-tracker-app-card': freeChart,
  'private-sobriety-tracker-card': privacyGrid,
  'money-saved-not-drinking-calculator-card': moneyLines,
  'sobriety-app-with-journal-card': journalCard,
  'how-to-count-sober-days-card': countTimeline,
  'sober-mom-card': momCard,
  'sobriety-anniversary-messages-card': anniversaryCard,
};


/* ------------------------------------------------------------------ golden pages (keyword research 2026-10-10) */

const TL = [['8 h', C.roseDeep], ['3 d', C.rose], ['1 w', C.champagne], ['2 w', C.sage], ['30 d', C.sageDeep], ['90 d', C.plumSoft], ['6 m', C.plum], ['1 y', C.champagneDeep]];

HERO_ART['what-happens-when-you-stop-drinking-alcohol'] = () =>
  `<path d="M60 330 C 160 250, 230 400, 320 300 S 480 200, 545 150" fill="none" stroke="${C.plumTint}" stroke-width="16" stroke-linecap="round"/>` +
  TL.map(([t, f], i) => { const x = 70 + i * 64, y = 330 - Math.sin(i / 7 * Math.PI) * 70 - i * 18; return `<circle cx="${x}" cy="${y}" r="24" fill="${f}" stroke="#fff" stroke-width="5"/>${txt(x, y + 6, t, { size: 15, anchor: 'middle', fill: '#fff', weight: 800 })}`; }).join('') +
  bloom(300, 450, 46, C.rose, C.champagne);

HERO_ART['sobriety-counter'] = () =>
  [['92', 'days'], ['04', 'hours'], ['17', 'min'], ['38', 'sec']].map(([n, l], i) => { const x = 60 + (i % 2) * 250, y = 90 + Math.floor(i / 2) * 190; return `<rect x="${x}" y="${y}" width="230" height="170" rx="26" fill="${C.plum}"/>${txt(x + 115, y + 98, n, { size: 78, anchor: 'middle', font: SERIF, fill: '#fff' })}${txt(x + 115, y + 140, l, { size: 20, anchor: 'middle', fill: C.plumTint, weight: 800, ls: 2 })}`; }).join('') +
  `<rect x="60" y="480" width="480" height="14" rx="7" fill="${C.plumTint}"/><rect x="60" y="480" width="250" height="14" rx="7" fill="${C.sage}"/>` + bloom(500, 70, 36, C.rose, C.champagne);

HERO_ART['lapse-vs-relapse'] = () =>
  `<path d="M70 400 H210 Q260 400 260 350 V300" fill="none" stroke="${C.plumTint}" stroke-width="18" stroke-linecap="round"/>` +
  `<circle cx="260" cy="290" r="26" fill="${C.champagne}" stroke="#fff" stroke-width="5"/>${txt(260, 297, '1', { size: 20, anchor: 'middle', weight: 800 })}` +
  `<path d="M260 264 Q 260 180 360 170 H520" fill="none" stroke="${C.rose}" stroke-width="16" stroke-linecap="round" stroke-dasharray="2 26" opacity="0.9"/>` +
  `<path d="M260 264 Q 260 380 360 395 H520" fill="none" stroke="${C.sage}" stroke-width="16" stroke-linecap="round"/>` +
  `<rect x="400" y="130" width="170" height="64" rx="32" fill="${C.roseTint}"/>${txt(485, 170, 'guilt', { size: 24, anchor: 'middle', fill: C.roseDeep, weight: 800 })}` +
  `<rect x="400" y="360" width="170" height="64" rx="32" fill="${C.sageTint}"/>${txt(485, 400, 'learn', { size: 24, anchor: 'middle', fill: C.sageDeep, weight: 800 })}` + bloom(110, 160, 40, C.rose, C.champagne);

HERO_ART['100-days-sober'] = () =>
  `<ellipse cx="300" cy="470" rx="250" ry="30" fill="${T.hillNear}" opacity="0.8"/>${tree(90, 110, 60, 420)}${badge(100, 410, 40, 170, 'deep', '100')}`;
for (const [slug, d, lab] of [['2-years-sober', 365, '2y'], ['3-years-sober', 365, '3y'], ['5-years-sober', 365, '5y']]) {
  HERO_ART[slug] = () => `<ellipse cx="300" cy="470" rx="250" ry="30" fill="${T.hillNear}" opacity="0.8"/>${tree(d, 110, 60, 420)}${badge(365, 410, 40, 170, 'golden', lab)}`;
}
HERO_ART['months-sober'] = () =>
  [2, 3, 4, 5, 9, 18].map((m, i) => { const x = 60 + (i % 3) * 170, y = 130 + Math.floor(i / 3) * 190; return `<rect x="${x}" y="${y}" width="150" height="160" rx="24" fill="#fff" stroke="${C.line}" stroke-width="3"/>${txt(x + 75, y + 78, m, { size: 64, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(x + 75, y + 118, 'months', { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 800 })}`; }).join('') + bloom(300, 60, 30, C.rose, C.champagne);
HERO_ART['years-sober'] = () =>
  `<ellipse cx="300" cy="470" rx="250" ry="30" fill="${T.hillNear}" opacity="0.8"/>${tree(365, 160, 40, 420)}` +
  [4, 7, 10].map((y, i) => badge(365, 30 + i * 120, 330 + (i === 1 ? -20 : 0), 110, 'golden', `${y}y`)).join('');
HERO_ART['mindful-drinking'] = () =>
  `<path d="M220 200 h160 q6 120 -80 150 q-86 -30 -80 -150 z" fill="${C.petal}" stroke="${C.plum}" stroke-width="8"/><path d="M232 280 h136 q-14 52 -68 70 q-54 -18 -68 -70 z" fill="${C.rose}" opacity="0.85"/><line x1="300" y1="350" x2="300" y2="440" stroke="${C.plum}" stroke-width="10" stroke-linecap="round"/><ellipse cx="300" cy="446" rx="64" ry="12" fill="${C.plum}"/>` +
  [[130, 120], [250, 70], [400, 90], [480, 170], [90, 230]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="30" fill="${C.plumTint}"/>${txt(x, y + 11, '?', { size: 34, anchor: 'middle', font: SERIF, fill: C.plum })}`).join('');
HERO_ART['alcohol-face'] = () =>
  `<ellipse cx="300" cy="260" rx="150" ry="190" fill="${C.roseTint}" stroke="${C.plum}" stroke-width="8"/><circle cx="240" cy="270" r="30" fill="${C.rose}" opacity="0.55"/><circle cx="360" cy="270" r="30" fill="${C.rose}" opacity="0.55"/><path d="M250 340 Q300 380 350 340" fill="none" stroke="${C.plum}" stroke-width="8" stroke-linecap="round"/><circle cx="250" cy="210" r="10" fill="${C.plum}"/><circle cx="350" cy="210" r="10" fill="${C.plum}"/>` +
  `<circle cx="470" cy="110" r="46" fill="${C.champagne}"/>${txt(470, 128, '?', { size: 60, anchor: 'middle', font: SERIF, fill: C.plum })}` + bloom(110, 440, 34, C.sage, C.champagne);

function timelineFigure() {
  let s = bg(1200, 560, 'tl');
  s += txt(70, 85, 'What is documented after you stop drinking', { size: 40, font: SERIF, fill: C.plum });
  s += txt(70, 122, 'Each stage has its own page. Sources are on the guide.', { size: 21, fill: C.inkSoft, weight: 600 });
  const labels = ['Withdrawal can start', 'Symptoms peak', 'Sleep shifts', 'Mood may settle', 'One month studied', 'Initial stage ends', 'Early stage', 'Sustained stage'];
  s += `<line x1="110" y1="300" x2="1090" y2="300" stroke="${C.plumTint}" stroke-width="14" stroke-linecap="round"/>`;
  TL.forEach(([t, f], i) => {
    const x = 120 + i * 137, up = i % 2 === 0;
    s += `<circle cx="${x}" cy="300" r="34" fill="${f}" stroke="#fff" stroke-width="6"/>${txt(x, 310, t, { size: 21, anchor: 'middle', fill: '#fff', weight: 800 })}`;
    s += txt(x, up ? 225 : 385, labels[i], { size: 17, anchor: 'middle', fill: C.ink, weight: 700 });
  });
  s += wordmark(80, 520);
  return svg(1200, 560, s, 'Timeline of what is documented after you stop drinking alcohol');
}

function counterFigure() {
  let s = bg(1200, 560, 'cf');
  s += txt(70, 85, 'A live sober counter', { size: 40, font: SERIF, fill: C.plum });
  [['92', 'days'], ['04', 'hours'], ['17', 'minutes'], ['38', 'seconds']].forEach(([n, l], i) => {
    const x = 70 + i * 265;
    s += `<rect x="${x}" y="150" width="245" height="200" rx="30" fill="${C.plum}"/>${txt(x + 122, 270, n, { size: 100, anchor: 'middle', font: SERIF, fill: '#fff' })}${txt(x + 122, 322, l.toUpperCase(), { size: 20, anchor: 'middle', fill: C.plumTint, weight: 800, ls: 3 })}`;
  });
  s += `<rect x="70" y="400" width="1060" height="22" rx="11" fill="${C.plumTint}"/><rect x="70" y="400" width="${1060 * ((92 - 90) / 90 + 0.02)}" height="22" rx="11" fill="${C.sage}"/>`;
  s += txt(70, 460, 'Next badge in the app: day 180', { size: 22, fill: C.inkSoft, weight: 700 });
  s += wordmark(80, 530);
  return svg(1200, 560, s, 'Sobriety counter showing 92 days, 4 hours, 17 minutes and 38 seconds');
}

function relapseFigure() {
  let s = bg(1200, 560, 'rl');
  s += txt(70, 85, 'After a slip, the reaction matters', { size: 40, font: SERIF, fill: C.plum });
  s += txt(70, 122, 'Relapse prevention model, NIAAA journal, 1999', { size: 21, fill: C.inkSoft, weight: 600 });
  s += `<rect x="70" y="240" width="250" height="110" rx="26" fill="${C.champagne}"/>${txt(195, 305, 'A lapse', { size: 34, anchor: 'middle', font: SERIF, fill: C.plum })}`;
  s += `<path d="M330 295 C 420 295 440 190 520 190" fill="none" stroke="${C.rose}" stroke-width="10" stroke-linecap="round"/><path d="M330 295 C 420 295 440 400 520 400" fill="none" stroke="${C.sage}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<rect x="520" y="140" width="560" height="110" rx="26" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-opacity="0.4" stroke-width="2"/>${txt(548, 186, '“I am a failure”', { size: 28, font: SERIF, fill: C.roseDeep })}${txt(548, 224, 'Guilt, then more drinking to escape it', { size: 20, fill: C.ink, weight: 600 })}`;
  s += `<rect x="520" y="350" width="560" height="110" rx="26" fill="${C.sageTint}" stroke="${C.sageDeep}" stroke-opacity="0.4" stroke-width="2"/>${txt(548, 396, '“That situation beat my plan”', { size: 28, font: SERIF, fill: C.sageDeep })}${txt(548, 434, 'Learn from it and carry on', { size: 20, fill: C.ink, weight: 600 })}`;
  s += wordmark(80, 530);
  return svg(1200, 560, s, 'Two paths after a slip: guilt and more drinking, or learning and continuing');
}

function day100Card() {
  const tier = TIERS.deep;
  let s = bg(1200, 675, 'd1');
  s += `<defs><linearGradient id="sky100" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.skyTop}"/><stop offset="1" stop-color="${C.cream}"/></linearGradient></defs>`;
  s += `<rect x="600" y="40" width="560" height="595" rx="36" fill="url(#sky100)" stroke="${C.line}" stroke-width="3"/><circle cx="1050" cy="130" r="46" fill="${C.champagne}" opacity="0.7"/><path d="M600 520 q140 -60 280 -10 t280 -20 v145 h-560 z" fill="${T.hillFar}"/><path d="M600 560 q160 -40 300 0 t260 -10 v85 h-560 z" fill="${T.hillNear}"/>`;
  s += tree(90, 660, 95, 440);
  s += badge(100, 70, 90, 230, 'deep', '100');
  s += txt(70, 400, 'Day 100', { size: 72, font: SERIF, fill: C.plum });
  s += txt(70, 450, 'Between the 90 and 180 day badges', { size: 26, fill: C.inkSoft, weight: 600 });
  s += `<rect x="70" y="490" width="420" height="48" rx="24" fill="${tier.inner}" stroke="${tier.edge}" stroke-opacity="0.4" stroke-width="2"/>${txt(98, 522, 'Tree: Flowering until day 180', { size: 22, fill: tier.ink, weight: 800 })}`;
  s += wordmark(80, 610);
  return svg(1200, 675, s, 'Day 100: a Flowering tree between the 90-day and 180-day badges');
}

function monthsFigure() {
  let s = bg(1200, 500, 'mf');
  s += txt(70, 80, 'Months to days, and the nearest badge', { size: 38, font: SERIF, fill: C.plum });
  const items = [[2, 60, '60'], [3, 90, '90'], [4, 120, '90'], [5, 150, '90'], [9, 270, '180'], [18, 540, '365']];
  items.forEach(([m, d, b], i) => {
    const x = 70 + i * 178;
    s += `<rect x="${x}" y="130" width="160" height="290" rx="26" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
    s += txt(x + 80, 215, m, { size: 72, anchor: 'middle', font: SERIF, fill: C.plum });
    s += txt(x + 80, 250, 'months', { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 800 });
    s += txt(x + 80, 310, `${d} days`, { size: 26, anchor: 'middle', weight: 700 });
    s += `<rect x="${x + 16}" y="350" width="128" height="40" rx="20" fill="${C.plumTint}"/>${txt(x + 80, 377, `badge ${b}`, { size: 18, anchor: 'middle', fill: C.plum, weight: 800 })}`;
  });
  s += txt(70, 462, 'Using 30-day months. Sober Girl badges: 1, 3, 7, 14, 30, 60, 90, 180, 365.', { size: 19, fill: C.inkSoft, weight: 600 });
  return svg(1200, 500, s, 'Months sober converted to days with the nearest Sober Girl badge');
}

function mindfulCard() {
  let s = bg(1200, 675, 'mc');
  s += txt(70, 90, 'Five questions before you pour', { size: 42, font: SERIF, fill: C.plum });
  const qs = ['Do I want this, or is it 6pm?', 'What am I feeling right now?', 'How many, and when will I stop?', 'Would I want it alcohol-free?', 'How will I feel tomorrow?'];
  qs.forEach((q, i) => {
    const y = 150 + i * 92;
    s += `<rect x="70" y="${y}" width="1060" height="74" rx="37" fill="#fff" stroke="${C.line}" stroke-width="3"/><circle cx="116" cy="${y + 37}" r="26" fill="${[C.rose, C.champagne, C.sage, C.plumSoft, C.roseDeep][i]}"/>${txt(116, y + 47, i + 1, { size: 28, anchor: 'middle', fill: '#fff', font: SERIF })}${txt(170, y + 47, q, { size: 29, fill: C.ink, font: SERIF })}`;
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Five questions to ask before you pour a drink');
}

SINGLE['what-happens-when-you-stop-drinking-alcohol-timeline'] = timelineFigure;
SINGLE['sobriety-counter-card'] = counterFigure;
SINGLE['lapse-vs-relapse-card'] = relapseFigure;
SINGLE['100-days-sober-card'] = day100Card;
SINGLE['months-sober-card'] = monthsFigure;
SINGLE['mindful-drinking-card'] = mindfulCard;
Object.assign(MILESTONE_DAYS, { '100-days-sober': [100, '100 days'], '2-years-sober': [730, '2 years'], '3-years-sober': [1095, '3 years'], '5-years-sober': [1825, '5 years'] });


/* ------------------------------------------------------------------ evidence pages, batch 2 */

const glass = (cx, base, fill, rim = C.plum, scale = 1) =>
  `<g transform="translate(${cx} ${base}) scale(${scale})"><path d="M-80 -250 h160 q6 120 -80 150 q-86 -30 -80 -150 z" fill="${C.petal}" stroke="${rim}" stroke-width="8"/><path d="M-68 -170 h136 q-14 52 -68 70 q-54 -18 -68 -70 z" fill="${fill}" opacity="0.88"/><line x1="0" y1="-100" x2="0" y2="-10" stroke="${rim}" stroke-width="10" stroke-linecap="round"/><ellipse cx="0" cy="-4" rx="64" ry="12" fill="${rim}"/></g>`;

HERO_ART['non-alcoholic-wine'] = () =>
  glass(250, 470, C.rose) + `<rect x="360" y="150" width="190" height="250" rx="22" fill="#fff" stroke="${C.line}" stroke-width="4"/>${txt(455, 235, '0.0', { size: 74, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(455, 280, '% ABV', { size: 22, anchor: 'middle', fill: C.inkSoft, weight: 800 })}<rect x="385" y="320" width="140" height="44" rx="22" fill="${C.sageTint}"/>${txt(455, 350, 'alcohol free', { size: 17, anchor: 'middle', fill: C.sageDeep, weight: 800 })}` + bloom(110, 110, 34, C.sage, C.champagne);
HERO_ART['alcohol-belly-and-bloating'] = () =>
  [['calories', C.champagne, '98', 'kcal / drink'], ['belly fat', C.rose, '?', 'mixed evidence'], ['swelling', C.roseDeep, '!', 'see a doctor']].map(([t, f, n, l], i) => { const x = 40 + i * 180; return `<rect x="${x}" y="140" width="165" height="270" rx="26" fill="#fff" stroke="${C.line}" stroke-width="3"/><circle cx="${x + 82}" cy="215" r="44" fill="${f}"/>${txt(x + 82, 232, n, { size: n.length > 1 ? 34 : 54, anchor: 'middle', font: SERIF, fill: '#fff' })}${txt(x + 82, 305, t, { size: 24, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(x + 82, 340, l, { size: 15, anchor: 'middle', fill: C.inkSoft, weight: 700 })}`; }).join('') + bloom(300, 70, 30, C.rose, C.champagne);
HERO_ART['alcohol-and-hair-loss'] = () =>
  [[1.40, 0.95, 2.06, 'all studies'], [1.31, 0.85, 2.01, 'men only'], [1.93, 1.32, 2.82, 'cross-sectional'], [1.69, 1.33, 2.14, 'case-control']].map(([or, lo, hi, l], i) => { const X = (v) => 250 + ((v - 0.5) / 2.5) * 290, y = 150 + i * 80; return `<line x1="${X(lo)}" y1="${y}" x2="${X(hi)}" y2="${y}" stroke="${C.plumSoft}" stroke-width="8" stroke-linecap="round"/><circle cx="${X(or)}" cy="${y}" r="14" fill="${C.rose}" stroke="#fff" stroke-width="4"/>${txt(20, y + 6, l, { size: 17, fill: C.inkSoft, weight: 800 })}`; }).join('') +
  `<line x1="${250 + (0.5 / 2.5) * 290}" y1="110" x2="${250 + (0.5 / 2.5) * 290}" y2="440" stroke="${C.plum}" stroke-width="4" stroke-dasharray="8 8"/>${txt(250 + (0.5 / 2.5) * 290, 470, 'no effect', { size: 18, anchor: 'middle', fill: C.plum, weight: 800 })}`;
HERO_ART['is-red-wine-good-for-you'] = () =>
  glass(200, 460, '#9C3D5B') + [['34.4', 0.62], ['31.6', 0.57], ['33.5', 0.6], ['37.4', 0.68]].map(([v, h], i) => `<rect x="${340 + i * 56}" y="${430 - h * 300}" width="42" height="${h * 300}" rx="10" fill="${[C.sage, C.sage, C.sage, C.plumSoft][i]}"/>${txt(361 + i * 56, 420 - h * 300, v, { size: 14, anchor: 'middle', weight: 800 })}`).join('') + txt(450, 470, 'deaths over 9 years, %', { size: 16, anchor: 'middle', fill: C.inkSoft, weight: 700 });
HERO_ART['alcohol-and-adhd'] = () =>
  `<circle cx="230" cy="270" r="130" fill="${C.plumSoft}" opacity="0.8"/><circle cx="370" cy="270" r="130" fill="${C.rose}" opacity="0.7"/>${txt(170, 280, 'ADHD', { size: 30, anchor: 'middle', fill: '#fff', weight: 800 })}${txt(430, 280, 'alcohol', { size: 28, anchor: 'middle', fill: '#fff', weight: 800 })}${txt(300, 285, '?', { size: 64, anchor: 'middle', font: SERIF, fill: '#fff' })}` + bloom(300, 80, 34, C.sage, C.champagne);
HERO_ART['alcohol-flush-reaction'] = () =>
  `<ellipse cx="220" cy="270" rx="120" ry="160" fill="${C.roseTint}" stroke="${C.plum}" stroke-width="8"/><circle cx="170" cy="300" r="34" fill="${C.roseDeep}" opacity="0.6"/><circle cx="270" cy="300" r="34" fill="${C.roseDeep}" opacity="0.6"/><circle cx="185" cy="240" r="9" fill="${C.plum}"/><circle cx="255" cy="240" r="9" fill="${C.plum}"/><path d="M185 350 Q220 372 255 350" fill="none" stroke="${C.plum}" stroke-width="7" stroke-linecap="round"/>` +
  [['alcohol', C.champagne], ['acetaldehyde', C.roseDeep], ['acetate', C.sage]].map(([t, f], i) => `<rect x="400" y="${140 + i * 100}" width="170" height="64" rx="32" fill="${f}"/>${txt(485, 181 + i * 100, t, { size: 21, anchor: 'middle', fill: '#fff', weight: 800 })}`).join('') +
  `<path d="M485 206 v28 M485 306 v28" stroke="${C.plum}" stroke-width="5" stroke-linecap="round"/>`;

function labelCard() {
  let s = bg(1200, 675, 'lb');
  s += txt(70, 90, 'What the words mean on a US beer label', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'TTB rules for malt beverages. Wine under 7% follows FDA food labeling rules.', { size: 21, fill: C.inkSoft, weight: 600 });
  const items = [
    ['Non-alcoholic', 'Under 0.5% alcohol by volume', 'with the statement beside it', C.champagne],
    ['Alcohol free', 'Contains no alcohol', 'the only wording that promises none', C.sage],
    ['Low alcohol', 'Under 2.5% alcohol by volume', 'also “reduced alcohol”', C.rose],
  ];
  items.forEach(([t, a, b, f], i) => {
    const x = 70 + i * 360;
    s += `<rect x="${x}" y="190" width="330" height="360" rx="30" fill="#fff" stroke="${C.line}" stroke-width="3"/><circle cx="${x + 165}" cy="270" r="50" fill="${f}"/>`;
    s += `<path d="M${x + 143} 270 l16 18 l30 -34" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += txt(x + 165, 372, t, { size: 32, anchor: 'middle', font: SERIF, fill: C.plum });
    s += txt(x + 165, 430, a, { size: 22, anchor: 'middle', fill: C.ink, weight: 700 });
    s += txt(x + 165, 466, b, { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 600 });
  });
  s += wordmark(80, 640);
  return svg(1200, 675, s, 'What non-alcoholic, alcohol free and low alcohol mean on a US beer label');
}

function bellyCard() {
  let s = bg(1200, 560, 'bl');
  s += txt(70, 85, 'Alcohol belly: three different questions', { size: 40, font: SERIF, fill: C.plum });
  const cards = [
    ['Calories', C.champagne, 'About 98 kcal per standard drink', 'from the alcohol alone (7 kcal per gram)'],
    ['Belly fat', C.rose, 'Evidence is mixed', 'Inadequate at under 500 mL beer a day; inconsistent in women'],
    ['Swelling', C.roseDeep, 'Can be gastritis or ascites', 'Persistent swelling, pain or jaundice: see a provider'],
  ];
  cards.forEach(([t, f, a, b], i) => {
    const x = 70 + i * 360;
    s += `<rect x="${x}" y="130" width="330" height="330" rx="30" fill="#fff" stroke="${C.line}" stroke-width="3"/><rect x="${x}" y="130" width="330" height="14" rx="7" fill="${f}"/>`;
    s += txt(x + 28, 205, t, { size: 34, font: SERIF, fill: C.plum });
    wrap(a, 24).forEach((l, j) => { s += txt(x + 28, 270 + j * 28, l, { size: 21, fill: C.ink, weight: 800 }); });
    wrap(b, 30).forEach((l, j) => { s += txt(x + 28, 345 + j * 26, l, { size: 18, fill: C.inkSoft, weight: 600 }); });
  });
  s += wordmark(80, 520);
  return svg(1200, 560, s, 'Alcohol belly split into calories, belly fat and swelling');
}

function hairCard() {
  let s = bg(1200, 560, 'hr');
  s += txt(70, 85, 'Alcohol and androgenetic alopecia', { size: 40, font: SERIF, fill: C.plum });
  s += txt(70, 122, 'Odds ratios with 95% confidence intervals, 2024 meta-analysis of six studies', { size: 20, fill: C.inkSoft, weight: 600 });
  const rows = [['All six studies', 1.40, 0.95, 2.06], ['Men only', 1.31, 0.85, 2.01], ['Cross-sectional', 1.93, 1.32, 2.82], ['Case-control', 1.69, 1.33, 2.14]];
  const X = (v) => 400 + ((v - 0.5) / 2.6) * 700;
  [0.5, 1, 1.5, 2, 2.5, 3].forEach((v) => { s += `<line x1="${X(v)}" y1="165" x2="${X(v)}" y2="430" stroke="${v === 1 ? C.plum : C.line}" stroke-width="${v === 1 ? 4 : 2}" ${v === 1 ? 'stroke-dasharray="8 8"' : ''}/>${txt(X(v), 458, v, { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 700 })}`; });
  s += txt(X(1), 150, 'no effect', { size: 18, anchor: 'middle', fill: C.plum, weight: 800 });
  rows.forEach(([l, or, lo, hi], i) => {
    const y = 215 + i * 62, crosses = lo <= 1;
    s += txt(70, y + 7, l, { size: 24, weight: 700 });
    s += `<line x1="${X(lo)}" y1="${y}" x2="${X(hi)}" y2="${y}" stroke="${crosses ? C.plumSoft : C.roseDeep}" stroke-width="10" stroke-linecap="round"/><circle cx="${X(or)}" cy="${y}" r="16" fill="${crosses ? C.plum : C.rose}" stroke="#fff" stroke-width="5"/>`;
    s += txt(X(hi) + 18, y + 7, `${or.toFixed(2)}`, { size: 20, fill: C.ink, weight: 800 });
  });
  s += wordmark(80, 530);
  return svg(1200, 560, s, 'Forest plot of four odds ratios for alcohol and androgenetic alopecia');
}

function redWineCard() {
  let s = bg(1200, 560, 'rw');
  s += txt(70, 85, 'Does more resveratrol mean living longer?', { size: 40, font: SERIF, fill: C.plum });
  s += txt(70, 122, 'Deaths over 9 years by quartile of urinary resveratrol. 783 adults aged 65 and over.', { size: 20, fill: C.inkSoft, weight: 600 });
  [['Lowest', 34.4], ['Second', 31.6], ['Third', 33.5], ['Highest', 37.4]].forEach(([l, v], i) => {
    const x = 110 + i * 250, h = v * 7.5;
    s += `<rect x="${x}" y="${440 - h}" width="170" height="${h}" rx="18" fill="${i === 3 ? C.plumSoft : C.sage}"/>${txt(x + 85, 430 - h, `${v}%`, { size: 30, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(x + 85, 480, l, { size: 20, anchor: 'middle', fill: C.inkSoft, weight: 700 })}`;
  });
  s += txt(1130, 520, 'Differences are not significant (P = .67)', { size: 22, anchor: 'end', fill: C.plum, weight: 800 });
  s += wordmark(80, 535);
  return svg(1200, 560, s, 'Deaths over nine years by quartile of urinary resveratrol, not significant');
}

function adhdCard() {
  let s = bg(1200, 560, 'ad');
  s += txt(70, 85, 'ADHD and alcohol problems: two meta-analyses', { size: 40, font: SERIF, fill: C.plum });
  s += `<rect x="70" y="140" width="520" height="320" rx="30" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
  s += txt(330, 250, '1.35', { size: 100, anchor: 'middle', font: SERIF, fill: C.plum });
  s += txt(330, 305, 'odds ratio', { size: 24, anchor: 'middle', fill: C.inkSoft, weight: 800 });
  s += txt(330, 350, 'childhood ADHD → alcohol use', { size: 22, anchor: 'middle', weight: 700 });
  s += txt(330, 380, 'disorder by young adulthood', { size: 22, anchor: 'middle', weight: 700 });
  s += txt(330, 425, '95% CI 1.11 to 1.64, 13 studies', { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 600 });
  s += `<rect x="610" y="140" width="520" height="320" rx="30" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
  s += txt(870, 250, '23.1%', { size: 100, anchor: 'middle', font: SERIF, fill: C.roseDeep });
  s += txt(870, 305, 'of people with a substance', { size: 22, anchor: 'middle', weight: 700 });
  s += txt(870, 335, 'use disorder met criteria', { size: 22, anchor: 'middle', weight: 700 });
  s += txt(870, 365, 'for comorbid ADHD', { size: 22, anchor: 'middle', weight: 700 });
  s += txt(870, 425, '95% CI 19.4 to 27.2, 29 studies', { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 600 });
  s += wordmark(80, 520);
  return svg(1200, 560, s, 'Two meta-analysis results linking ADHD and alcohol problems');
}

function flushCard() {
  let s = bg(1200, 560, 'fl');
  s += txt(70, 85, 'The alcohol flush reaction', { size: 40, font: SERIF, fill: C.plum });
  const steps = [['Alcohol', C.champagne, 'ADH enzyme'], ['Acetaldehyde', C.roseDeep, 'ALDH2 enzyme'], ['Acetate', C.sage, 'cleared']];
  steps.forEach(([t, f, e], i) => {
    const x = 70 + i * 380;
    s += `<rect x="${x}" y="150" width="300" height="110" rx="55" fill="${f}"/>${txt(x + 150, 217, t, { size: 32, anchor: 'middle', font: SERIF, fill: '#fff' })}`;
    if (i < 2) s += `<path d="M${x + 310} 205 h56" stroke="${C.plum}" stroke-width="7" stroke-linecap="round"/><path d="M${x + 350} 188 l18 17 l-18 17" fill="none" stroke="${C.plum}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${txt(x + 340, 280, e, { size: 16, anchor: 'middle', fill: C.inkSoft, weight: 800 })}`;
  });
  s += `<rect x="70" y="330" width="330" height="150" rx="26" fill="#fff" stroke="${C.line}" stroke-width="3"/>${txt(235, 405, '36%', { size: 70, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(235, 445, 'of East Asians flush', { size: 20, anchor: 'middle', fill: C.inkSoft, weight: 700 })}`;
  s += `<rect x="435" y="330" width="330" height="150" rx="26" fill="#fff" stroke="${C.line}" stroke-width="3"/>${txt(600, 405, '540M', { size: 70, anchor: 'middle', font: SERIF, fill: C.roseDeep })}${txt(600, 445, 'ALDH2-deficient, worldwide', { size: 20, anchor: 'middle', fill: C.inkSoft, weight: 700 })}`;
  s += `<rect x="800" y="330" width="330" height="150" rx="26" fill="${C.plumTint}"/>${txt(965, 385, 'Linked to a higher', { size: 22, anchor: 'middle', weight: 800 })}${txt(965, 415, 'esophageal cancer risk', { size: 22, anchor: 'middle', weight: 800 })}${txt(965, 450, 'from alcohol', { size: 22, anchor: 'middle', weight: 800 })}`;
  s += txt(70, 530, 'Brooks et al., PLoS Medicine 2009', { size: 17, fill: C.inkSoft, weight: 600 });
  return svg(1200, 560, s, 'Alcohol breaks down to acetaldehyde then acetate; flushing is common in ALDH2 deficiency');
}

SINGLE['non-alcoholic-wine-card'] = labelCard;
SINGLE['alcohol-belly-and-bloating-card'] = bellyCard;
SINGLE['alcohol-and-hair-loss-card'] = hairCard;
SINGLE['is-red-wine-good-for-you-card'] = redWineCard;
SINGLE['alcohol-and-adhd-card'] = adhdCard;
SINGLE['alcohol-flush-reaction-card'] = flushCard;

/* ------------------------------------------------------------------ batch 3: mocktails, NA beer, menopause, antidepressants, moderation */

const tall = (cx, base, fill, h = 260, w = 110) =>
  `<g><rect x="${cx - w / 2}" y="${base - h}" width="${w}" height="${h}" rx="14" fill="${C.petal}" stroke="${C.plum}" stroke-width="7"/><rect x="${cx - w / 2 + 10}" y="${base - h + 50}" width="${w - 20}" height="${h - 62}" rx="8" fill="${fill}" opacity="0.85"/>` +
  [0, 1, 2].map((i) => `<rect x="${cx - 30 + i * 18}" y="${base - h + 70 + i * 34}" width="26" height="26" rx="6" fill="#fff" opacity="0.6" transform="rotate(${i * 14 - 10} ${cx} ${base - h / 2})"/>`).join('') +
  `<circle cx="${cx + w / 2 - 6}" cy="${base - h + 18}" r="26" fill="${C.sage}" opacity="0.9"/><line x1="${cx + 12}" y1="${base - h - 40}" x2="${cx - 8}" y2="${base - 30}" stroke="${C.plum}" stroke-width="7" stroke-linecap="round"/></g>`;
const beerGlass = (cx, base, scale = 1) =>
  `<g transform="translate(${cx} ${base}) scale(${scale})"><path d="M-70 -300 h140 l-14 290 h-112 z" fill="${C.petal}" stroke="${C.plum}" stroke-width="8" stroke-linejoin="round"/><path d="M-60 -230 h120 l-11 214 h-98 z" fill="${C.champagne}" opacity="0.9"/><path d="M-72 -300 q20 -40 50 -18 q22 -30 50 -6 q30 -20 44 24 z" fill="#fff" stroke="${C.plum}" stroke-width="6"/>${[[-30, -150], [10, -100], [30, -180], [-15, -60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff" opacity="0.7"/>`).join('')}</g>`;

HERO_ART['easy-mocktails'] = () =>
  tall(170, 470, C.sage) + tall(300, 450, C.rose, 300, 120) + tall(430, 470, C.champagne) + bloom(300, 80, 30, C.rose, C.champagne);
HERO_ART['non-alcoholic-beer'] = () =>
  beerGlass(200, 470) + [['< 0.5%', C.champagne, 'non-alcoholic'], ['0.0', C.sage, 'alcohol free'], ['?', C.roseDeep, 'read the can']].map(([n, f, l], i) => `<rect x="350" y="${110 + i * 120}" width="220" height="96" rx="24" fill="#fff" stroke="${C.line}" stroke-width="3"/><circle cx="398" cy="${158 + i * 120}" r="30" fill="${f}"/>${txt(440, 152 + i * 120, n, { size: 26, font: SERIF, fill: C.plum })}${txt(440, 180 + i * 120, l, { size: 16, fill: C.inkSoft, weight: 800 })}`).join('');
HERO_ART['alcohol-and-menopause'] = () =>
  `<rect x="90" y="80" width="70" height="300" rx="35" fill="#fff" stroke="${C.plum}" stroke-width="8"/><rect x="108" y="170" width="34" height="200" rx="17" fill="${C.roseDeep}"/><circle cx="125" cy="410" r="56" fill="${C.roseDeep}" stroke="${C.plum}" stroke-width="8"/>` +
  `<path d="M330 120 a110 110 0 1 0 110 160 a90 90 0 1 1 -110 -160 z" fill="${C.plumSoft}"/>` + glass(470, 470, C.rose, C.plum, 0.7) + txt(470, 250, '?', { size: 70, anchor: 'middle', font: SERIF, fill: C.plum }) + bloom(250, 440, 30, C.sage, C.champagne);
HERO_ART['alcohol-and-antidepressants'] = () =>
  `<rect x="60" y="140" width="220" height="280" rx="26" fill="#fff" stroke="${C.plum}" stroke-width="7"/>` +
  [0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${115 + (i % 2) * 110}" cy="${200 + Math.floor(i / 2) * 80}" rx="34" ry="22" fill="${i < 2 ? C.plumTint : C.sageTint}" stroke="${C.plumSoft}" stroke-width="4"/>`).join('') +
  `<path d="M300 200 l40 -70 l40 70 z" fill="${C.champagne}" stroke="${C.plum}" stroke-width="6" stroke-linejoin="round"/>${txt(340, 192, '!', { size: 40, anchor: 'middle', font: SERIF, fill: C.plum })}` + glass(470, 460, C.rose, C.plum, 0.8) + bloom(340, 380, 28, C.rose, C.champagne);
HERO_ART['moderation-management'] = () =>
  ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => { const x = 30 + i * 80, drink = [1, 4, 5].includes(i); return `<rect x="${x}" y="150" width="68" height="220" rx="20" fill="${drink ? C.roseTint : C.sageTint}" stroke="${C.line}" stroke-width="3"/>${txt(x + 34, 190, d, { size: 22, anchor: 'middle', fill: C.plum, weight: 800 })}${drink ? [0, 1, 2].map((j) => `<rect x="${x + 22}" y="${220 + j * 46}" width="24" height="36" rx="5" fill="${C.rose}"/>`).join('') : bloom(x + 34, 280, 20, C.sage, C.champagne)}`; }).join('') +
  txt(300, 440, 'up to 9 a week · 3 per day · 4 days off', { size: 22, anchor: 'middle', fill: C.plum, weight: 800 });

function mocktailFormula() {
  let s = bg(1200, 675, 'mf');
  s += txt(70, 90, 'The easy mocktail formula', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'Sour + sweet + long + garnish, over ice. One tall glass.', { size: 22, fill: C.inkSoft, weight: 600 });
  const layers = [['Garnish', C.sage, 'mint · basil · rosemary · citrus peel'], ['Long', '#CFE3EA', 'soda · ginger ale · ginger beer · tonic'], ['Sweet', C.champagne, 'honey · maple · orange or pineapple juice'], ['Sour', C.rose, 'lime · lemon · grapefruit']];
  s += `<rect x="150" y="170" width="220" height="440" rx="22" fill="${C.petal}" stroke="${C.plum}" stroke-width="8"/>`;
  layers.forEach(([t, f, ex], i) => {
    const y = 190 + i * 102;
    s += `<rect x="166" y="${y}" width="188" height="92" rx="${i === 0 ? 46 : 10}" fill="${f}" opacity="0.92"/>`;
    s += `<line x1="380" y1="${y + 46}" x2="470" y2="${y + 46}" stroke="${C.plumSoft}" stroke-width="4" stroke-dasharray="6 6"/>`;
    s += txt(490, y + 40, t, { size: 34, font: SERIF, fill: C.plum });
    s += txt(490, y + 74, ex, { size: 22, fill: C.ink, weight: 700 });
  });
  s += wordmark(880, 640);
  return svg(1200, 675, s, 'A tall glass split into sour, sweet, long and garnish layers with examples');
}

function halloweenCard() {
  let s = bg(1200, 675, 'hw');
  s += txt(70, 90, 'Three Halloween mocktails', { size: 44, font: SERIF, fill: C.plum });
  const drinks = [['Witch’s brew', '#9CC27E', 'lime · green apple · soda'], ['Blood orange punch', '#D9534F', 'orange · cranberry · ginger ale'], ['Black cherry fizz', '#5A2A4C', 'cherry · lime · cola']];
  drinks.forEach(([t, f, ex], i) => {
    const cx = 230 + i * 370;
    s += tall(cx, 520, f, 300, 130);
    s += txt(cx, 575, t, { size: 30, anchor: 'middle', font: SERIF, fill: C.plum });
    s += txt(cx, 610, ex, { size: 20, anchor: 'middle', fill: C.inkSoft, weight: 700 });
  });
  s += `<ellipse cx="1080" cy="150" rx="70" ry="56" fill="#E8913B"/><rect x="1072" y="80" width="16" height="30" rx="6" fill="${C.sageDeep}"/><path d="M1050 140 l12 -14 l12 14 z M1086 140 l12 -14 l12 14 z" fill="${C.plum}"/><path d="M1045 170 q35 26 70 0" fill="none" stroke="${C.plum}" stroke-width="6" stroke-linecap="round"/>`;
  return svg(1200, 675, s, 'Three Halloween mocktails with their ingredients and a small pumpkin');
}

function naBeerScale() {
  let s = bg(1200, 675, 'nb');
  s += txt(70, 90, 'Where NA beer sits on the alcohol scale', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'US beer label terms (TTB). Alcohol by volume.', { size: 22, fill: C.inkSoft, weight: 600 });
  const X = (v) => 110 + (v / 6) * 980;
  s += `<rect x="${X(0)}" y="330" width="${X(6) - X(0)}" height="34" rx="17" fill="${C.plumTint}"/>`;
  s += `<rect x="${X(0)}" y="330" width="${X(0.5) - X(0)}" height="34" rx="17" fill="${C.sage}"/><rect x="${X(0.5)}" y="330" width="${X(2.5) - X(0.5)}" height="34" fill="${C.champagne}"/>`;
  [0, 0.5, 1, 2, 2.5, 3, 4, 5, 6].forEach((v) => { s += `<line x1="${X(v)}" y1="372" x2="${X(v)}" y2="388" stroke="${C.plumSoft}" stroke-width="3"/>${txt(X(v), 414, `${v}%`, { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 700 })}`; });
  const marks = [[0, 'Alcohol free', 'no alcohol', C.sageDeep, 230], [0.5, 'Non-alcoholic', 'under 0.5%, stated', C.plum, 500], [2.5, 'Low alcohol', 'under 2.5%', C.champagneDeep, 230]];
  marks.forEach(([v, t, l, f, y]) => {
    const up = y < 330;
    s += `<line x1="${X(v)}" y1="${up ? y + 40 : 364}" x2="${X(v)}" y2="${up ? 330 : y - 50}" stroke="${f}" stroke-width="4"/><circle cx="${X(v)}" cy="347" r="12" fill="#fff" stroke="${f}" stroke-width="5"/>`;
    s += txt(X(v) + (v === 0 ? 0 : 0), y, t, { size: 30, anchor: v === 0 ? 'start' : 'middle', font: SERIF, fill: f });
    s += txt(X(v), y + 30, l, { size: 20, anchor: v === 0 ? 'start' : 'middle', fill: C.inkSoft, weight: 700 });
  });
  s += `<rect x="${X(4.2)}" y="470" width="240" height="80" rx="20" fill="#fff" stroke="${C.line}" stroke-width="3"/>${txt(X(4.2) + 120, 505, 'Regular beer', { size: 24, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(X(4.2) + 120, 535, 'well above 2.5%', { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 700 })}`;
  s += wordmark(80, 640);
  return svg(1200, 675, s, 'Alcohol scale from 0 to 6 percent marking alcohol free, non-alcoholic under 0.5 and low alcohol under 2.5');
}

function menopauseCard() {
  let s = bg(1200, 675, 'mp');
  s += txt(70, 90, 'Alcohol and bothersome hot flashes', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'Odds vs lifelong non-drinkers, 4,164 Korean women aged 42 to 52 (Kwon 2022)', { size: 21, fill: C.inkSoft, weight: 600 });
  const rows = [['< 10 g/day', 1.42], ['10–19 g', 1.99], ['20–39 g', 2.06], ['40 g +', 3.52]];
  rows.forEach(([l, v], i) => {
    const x = 110 + i * 170, h = v * 105;
    s += `<rect x="${x}" y="${560 - h}" width="120" height="${h}" rx="16" fill="${[C.rose, C.rose, C.roseDeep, C.plumSoft][i]}"/>${txt(x + 60, 548 - h, v.toFixed(2), { size: 30, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(x + 60, 595, l, { size: 19, anchor: 'middle', fill: C.inkSoft, weight: 700 })}`;
  });
  s += `<line x1="100" y1="${560 - 105}" x2="770" y2="${560 - 105}" stroke="${C.plum}" stroke-width="3" stroke-dasharray="8 8"/>${txt(775, 560 - 98, '1.0', { size: 18, fill: C.plum, weight: 800 })}`;
  s += `<rect x="830" y="190" width="300" height="300" rx="28" fill="#fff" stroke="${C.line}" stroke-width="3"/>${txt(980, 260, 'But a US study', { size: 26, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(980, 300, 'of midlife women', { size: 26, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(980, 355, 'linked current drinking', { size: 20, anchor: 'middle', weight: 800 })}${txt(980, 385, 'to fewer hot flashes', { size: 20, anchor: 'middle', weight: 800 })}${txt(980, 440, 'Schilling 2007', { size: 17, anchor: 'middle', fill: C.inkSoft, weight: 600 })}`;
  s += wordmark(880, 640);
  return svg(1200, 675, s, 'Odds ratios for bothersome hot flashes rising with alcohol intake, beside a US study that found the opposite');
}

function antidepressantCard() {
  let s = bg(1200, 675, 'ad3');
  s += txt(70, 90, 'Alcohol with depression medicines', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'Possible reactions listed by NIAAA (Harmful Interactions)', { size: 22, fill: C.inkSoft, weight: 600 });
  const cards = [['Drowsiness, dizziness', 'all the medicines listed', C.champagne], ['Overdose risk', 'increased, all listed', C.roseDeep], ['Worse depression', 'or hopelessness, all listed', C.plumSoft], ['MAOIs', 'heart effects; tyramine in beer and red wine', C.rose]];
  cards.forEach(([t, l, f], i) => {
    const x = 70 + (i % 2) * 540, y = 170 + Math.floor(i / 2) * 210;
    s += `<rect x="${x}" y="${y}" width="510" height="180" rx="28" fill="#fff" stroke="${C.line}" stroke-width="3"/><rect x="${x}" y="${y}" width="16" height="180" rx="8" fill="${f}"/>`;
    s += txt(x + 44, y + 78, t, { size: 34, font: SERIF, fill: C.plum });
    wrap(l, 40).forEach((ln, j) => { s += txt(x + 44, y + 120 + j * 28, ln, { size: 21, fill: C.inkSoft, weight: 700 }); });
  });
  s += txt(70, 630, 'Not a full list. Ask your prescriber about your own medicine.', { size: 20, fill: C.plum, weight: 800 });
  return svg(1200, 675, s, 'Four cards listing possible reactions when alcohol is mixed with depression medicines');
}

function moderationCard() {
  let s = bg(1200, 675, 'mm');
  s += txt(70, 90, 'Moderation Management limits, one week', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'Women: up to 9 a week, 3 per occasion, drinking on 3 to 4 days at most', { size: 22, fill: C.inkSoft, weight: 600 });
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d, i) => {
    const x = 70 + i * 152, drink = [2, 4, 5].includes(i);
    s += `<rect x="${x}" y="170" width="136" height="360" rx="24" fill="${drink ? '#fff' : C.sageTint}" stroke="${C.line}" stroke-width="3"/>${txt(x + 68, 215, d, { size: 26, anchor: 'middle', font: SERIF, fill: C.plum })}`;
    if (drink) [0, 1, 2].forEach((j) => { s += `<rect x="${x + 44}" y="${250 + j * 86}" width="48" height="70" rx="10" fill="${C.rose}"/>`; });
    else s += bloom(x + 68, 340, 34, C.sage, C.champagne) + txt(x + 68, 440, 'alcohol-free', { size: 17, anchor: 'middle', fill: C.sageDeep, weight: 800 });
  });
  s += txt(70, 590, '3 days × 3 drinks = 9, the weekly limit. MM calls these limits, not targets.', { size: 22, fill: C.ink, weight: 800 });
  s += wordmark(880, 645);
  return svg(1200, 675, s, 'A week with three drinking days of three drinks and four alcohol-free days');
}

SINGLE['easy-mocktails-card'] = mocktailFormula;
SINGLE['easy-mocktails-halloween'] = halloweenCard;
SINGLE['non-alcoholic-beer-card'] = naBeerScale;
SINGLE['alcohol-and-menopause-card'] = menopauseCard;
SINGLE['alcohol-and-antidepressants-card'] = antidepressantCard;
SINGLE['moderation-management-card'] = moderationCard;

/* ------------------------------------------------------------------ batch 4: wine numbers, days 5 and 10, quotes */

const bottle = (cx, base, fill = '#9C3D5B', scale = 1) =>
  `<g transform="translate(${cx} ${base}) scale(${scale})"><path d="M-22 -400 h44 v90 q50 30 50 100 v200 q0 10 -10 10 h-124 q-10 0 -10 -10 v-200 q0 -70 50 -100 z" fill="${C.petal}" stroke="${C.plum}" stroke-width="8" stroke-linejoin="round"/><path d="M-62 -190 h124 v170 h-124 z" fill="${fill}" opacity="0.85"/><rect x="-46" y="-170" width="92" height="70" rx="8" fill="#fff" opacity="0.9"/><rect x="-26" y="-420" width="52" height="28" rx="6" fill="${C.plum}"/></g>`;

HERO_ART['is-a-bottle-of-wine-a-day-too-much'] = () =>
  bottle(110, 480) + ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `<rect x="${220 + i * 54}" y="200" width="46" height="230" rx="14" fill="${C.roseTint}" stroke="${C.line}" stroke-width="3"/><rect x="${226 + i * 54}" y="${430 - 200}" width="34" height="194" rx="10" fill="${C.roseDeep}" opacity="0.85"/>${txt(243 + i * 54, 190, d, { size: 18, anchor: 'middle', fill: C.plum, weight: 800 })}`).join('') + `<line x1="210" y1="${430 - 44}" x2="600" y2="${430 - 44}" stroke="${C.sageDeep}" stroke-width="5" stroke-dasharray="10 8"/>${txt(600, 470, 'heavy-drinking line', { size: 18, anchor: 'end', fill: C.sageDeep, weight: 800 })}`;
const dayArt = (days, prev, next) =>
  `<ellipse cx="250" cy="470" rx="230" ry="28" fill="${T.hillNear}" opacity="0.8"/>${tree(days < 3 ? 1 : days < 7 ? 3 : days < 14 ? 7 : 14, 40, 80, 400)}` + badge(prev, 400, 60, 110, TIER_OF[prev]) + badge(next, 470, 330, 110, TIER_OF[next]) +
  `<path d="M455 175 q60 60 70 150" fill="none" stroke="${C.plumSoft}" stroke-width="5" stroke-dasharray="8 8"/><circle cx="490" cy="250" r="34" fill="${C.plum}"/>${txt(490, 262, days, { size: 32, anchor: 'middle', font: SERIF, fill: '#fff' })}`;
HERO_ART['2-days-without-alcohol'] = () => dayArt(2, 1, 3);
HERO_ART['4-days-without-alcohol'] = () => dayArt(4, 3, 7);
HERO_ART['6-days-without-alcohol'] = () => dayArt(6, 3, 7);
HERO_ART['5-days-sober'] = () => dayArt(5, 3, 7);
HERO_ART['10-days-sober'] = () => dayArt(10, 7, 14);
HERO_ART['21-days-without-alcohol'] = () => dayArt(21, 14, 30);
HERO_ART['sobriety-quotes'] = () =>
  [['One evening', 'at a time.', C.roseTint, C.roseDeep, -8], ['Clear head,', 'full heart.', C.sageTint, C.sageDeep, 4], ['Choosing', 'myself, daily.', C.plumTint, C.plum, -2]].map(([a, b, f, ink, r], i) => `<g transform="rotate(${r} ${130 + i * 170} 300)"><rect x="${40 + i * 170}" y="${150 + (i % 2) * 40}" width="180" height="230" rx="22" fill="${f}" stroke="#fff" stroke-width="6"/>${txt(130 + i * 170, 220 + (i % 2) * 40, '“', { size: 60, anchor: 'middle', font: SERIF, fill: ink })}${txt(130 + i * 170, 280 + (i % 2) * 40, a, { size: 24, anchor: 'middle', font: SERIF, fill: ink })}${txt(130 + i * 170, 312 + (i % 2) * 40, b, { size: 24, anchor: 'middle', font: SERIF, fill: ink })}</g>`).join('') + bloom(300, 80, 30, C.rose, C.champagne);

function weeklyCard() {
  let s = bg(1200, 675, 'wk');
  s += txt(70, 90, 'Standard drinks a week from wine', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'NIAAA heavy drinking for women: 8 or more drinks a week', { size: 22, fill: C.inkSoft, weight: 600 });
  const rows = [['A 5 oz glass a night', 7, C.sage], ['Half a bottle a night (13.5%)', 20, C.rose], ['A bottle a night (12%)', 35, C.roseDeep], ['A bottle a night (14.5%)', 43, C.plumSoft]];
  const X = (v) => 520 + (v / 45) * 600;
  rows.forEach(([l, v, f], i) => {
    const y = 190 + i * 100;
    s += txt(70, y + 42, l, { size: 24, weight: 700 });
    s += `<rect x="520" y="${y}" width="${X(v) - 520}" height="60" rx="30" fill="${f}"/>${txt(X(v) - 18, y + 41, v, { size: 28, anchor: 'end', font: SERIF, fill: '#fff' })}`;
  });
  s += `<line x1="${X(8)}" y1="170" x2="${X(8)}" y2="590" stroke="${C.plum}" stroke-width="4" stroke-dasharray="10 8"/>${txt(X(8) + 10, 610, '8 a week', { size: 20, fill: C.plum, weight: 800 })}`;
  s += wordmark(880, 650);
  return svg(1200, 675, s, 'Weekly standard drinks for four wine habits against an 8-drink weekly line');
}

function dayCard(days, prev, next, stage) {
  const tier = TIERS[TIER_OF[prev]];
  let s = bg(1200, 675, `dc${days}`);
  s += `<defs><linearGradient id="skyd${days}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.skyTop}"/><stop offset="1" stop-color="${C.cream}"/></linearGradient></defs>`;
  s += `<rect x="600" y="40" width="560" height="595" rx="36" fill="url(#skyd${days})" stroke="${C.line}" stroke-width="3"/><circle cx="1050" cy="130" r="46" fill="${C.champagne}" opacity="0.7"/><path d="M600 520 q140 -60 280 -10 t280 -20 v145 h-560 z" fill="${T.hillFar}"/><path d="M600 560 q160 -40 300 0 t260 -10 v85 h-560 z" fill="${T.hillNear}"/>`;
  s += tree(prev, 660, 95, 440);
  s += badge(prev, 70, 100, 150, TIER_OF[prev]) + badge(next, 360, 100, 150, TIER_OF[next]);
  s += `<path d="M230 175 h120" stroke="${C.plumSoft}" stroke-width="5" stroke-dasharray="8 8"/><circle cx="290" cy="175" r="30" fill="${C.plum}"/>${txt(290, 186, days, { size: 28, anchor: 'middle', font: SERIF, fill: '#fff' })}`;
  s += txt(70, 400, `Day ${days}`, { size: 72, font: SERIF, fill: C.plum });
  s += txt(70, 450, `Between the ${prev}-day and ${next}-day badges`, { size: 26, fill: C.inkSoft, weight: 600 });
  s += `<rect x="70" y="490" width="${(stage.length + 6) * 12.5 + 60}" height="48" rx="24" fill="${tier.inner}" stroke="${tier.edge}" stroke-opacity="0.4" stroke-width="2"/>${txt(98, 522, `Tree: ${stage}`, { size: 22, fill: tier.ink, weight: 800 })}`;
  s += wordmark(80, 610);
  return svg(1200, 675, s, `Day ${days} between the ${prev}-day and ${next}-day badges, with the ${stage} tree`);
}

function quoteCard(lines, f, ink, label) {
  let s = `<rect width="1080" height="1080" fill="${f}"/><circle cx="900" cy="160" r="260" fill="#fff" opacity="0.25"/><circle cx="120" cy="980" r="220" fill="#fff" opacity="0.2"/>`;
  s += txt(120, 330, '“', { size: 220, font: SERIF, fill: ink });
  lines.forEach((l, i) => { s += txt(120, 470 + i * 96, l, { size: 78, font: SERIF, fill: ink }); });
  s += bloom(140, 940, 28, C.rose, C.champagne) + txt(185, 950, 'sober girl', { size: 34, font: SERIF, fill: ink });
  return svg(1080, 1080, s, label);
}

SINGLE['is-a-bottle-of-wine-a-day-too-much-card'] = weeklyCard;
SINGLE['2-days-without-alcohol-card'] = () => dayCard(2, 1, 3, 'Sprout until day 3');
SINGLE['4-days-without-alcohol-card'] = () => dayCard(4, 3, 7, 'Seedling until day 7');
SINGLE['6-days-without-alcohol-card'] = () => dayCard(6, 3, 7, 'Seedling until day 7');
SINGLE['21-days-without-alcohol-card'] = () => dayCard(21, 14, 30, 'Young tree until day 30');
SINGLE['5-days-sober-card'] = () => dayCard(5, 3, 7, 'Seedling until day 7');
SINGLE['10-days-sober-card'] = () => dayCard(10, 7, 14, 'Sapling until day 14');
SINGLE['sobriety-quotes-card-1'] = () => quoteCard(['The craving is', 'a wave.', 'I am the shore.'], C.roseTint, C.plum, 'The craving is a wave. I am the shore.');
SINGLE['sobriety-quotes-card-2'] = () => quoteCard(['I can want it', 'and still not', 'have it.'], C.sageTint, C.sageDeep, 'I can want it and still not have it.');
SINGLE['sobriety-quotes-card-3'] = () => quoteCard(['I am becoming', 'someone', 'I trust.'], C.plum, '#fff', 'I am becoming someone I trust.');
Object.assign(MILESTONE_DAYS, { '5-days-sober': [5, '5 days'], '10-days-sober': [10, '10 days'] });


const CHIP_SET = [['24 h', '#D9DCE1', '#9AA0AB', '#4A4F5A'], ['30 d', '#E5757A', '#B5484E', '#fff'], ['60 d', '#E9C98F', '#C79A4A', '#6B4A12'], ['90 d', '#7FAF86', '#4F8059', '#fff'], ['6 m', '#3F5F9A', '#2A4272', '#fff'], ['9 m', '#8A5FA0', '#64407A', '#fff'], ['1 y', '#B98557', '#8A5E38', '#fff']];
const chipRow = (x0, y, r, gap) => CHIP_SET.map(([l, f, e, ink], i) => { const cx = x0 + i * gap; return `<circle cx="${cx}" cy="${y}" r="${r}" fill="${e}"/><circle cx="${cx}" cy="${y}" r="${r * 0.9}" fill="${f}"/><circle cx="${cx}" cy="${y}" r="${r * 0.78}" fill="none" stroke="${ink}" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>${txt(cx, y + r * 0.14, l, { size: r * 0.42, anchor: 'middle', font: SERIF, fill: ink })}`; }).join('');
HERO_ART['sobriety-chips'] = () => chipRow(75, 230, 42, 75).replace(/$/, '') + badge(365, 230, 330, 140, 'golden') + bloom(110, 440, 36, C.rose, C.champagne);
SINGLE['sobriety-chips-colors'] = () => {
  let s = bg(1200, 675, 'chp');
  s += txt(70, 95, 'Typical sobriety chip colors', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 135, 'Colors and intervals vary by group. Illustrative.', { size: 22, fill: C.inkSoft, weight: 600 });
  s += chipRow(150, 330, 70, 150);
  [['24 hours', 0], ['30 days', 1], ['60 days', 2], ['90 days', 3], ['6 months', 4], ['9 months', 5], ['1 year', 6]].forEach(([l, i]) => { s += txt(150 + i * 150, 460, l, { size: 24, anchor: 'middle', weight: 800 }); });
  ['Silver', 'Red', 'Gold', 'Green', 'Dark blue', 'Purple', 'Bronze'].forEach((l, i) => { s += txt(150 + i * 150, 495, l, { size: 20, anchor: 'middle', fill: C.inkSoft, weight: 600 }); });
  s += wordmark(80, 610);
  return svg(1200, 675, s, 'Seven sobriety chips from silver at 24 hours to bronze at 1 year');
};

/* ---- wave 2 pages: pink cloud, white knuckling, AA alternatives, 30 days before and after */
const cloud = (cx, cy, k = 1) => `<g transform="translate(${cx} ${cy}) scale(${k})" fill="${C.roseTint}" stroke="${C.rose}" stroke-width="4"><circle cx="-70" cy="10" r="46"/><circle cx="-18" cy="-24" r="58"/><circle cx="50" cy="-8" r="50"/><circle cx="98" cy="18" r="36"/><rect x="-100" y="10" width="230" height="46" rx="23" stroke="none"/></g><g transform="translate(${cx} ${cy}) scale(${k})" fill="${C.roseTint}"><rect x="-100" y="8" width="226" height="44" rx="22"/></g>`;
HERO_ART['pink-cloud-sobriety'] = () => `<ellipse cx="300" cy="470" rx="250" ry="28" fill="${T.hillNear}" opacity="0.8"/>${cloud(300, 150, 1.5)}${tree(7, 190, 190, 250)}<path d="M60 400 q60 -150 130 -60 t140 90 t120 -50" fill="none" stroke="${C.plumSoft}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 12"/>` + bloom(510, 420, 36, C.rose, C.champagne);
const toolTile = (x, y, label, fill) => `<rect x="${x}" y="${y}" width="150" height="110" rx="22" fill="${fill}" stroke="#fff" stroke-width="5"/>${txt(x + 75, y + 66, label, { size: 22, anchor: 'middle', font: SERIF, fill: C.plum })}`;
HERO_ART['white-knuckling-sobriety'] = () => `<rect x="60" y="150" width="110" height="280" rx="30" fill="#fff" stroke="${C.line}" stroke-width="4"/><rect x="72" y="380" width="86" height="38" rx="14" fill="${C.roseDeep}"/>${txt(115, 135, 'willpower', { size: 20, anchor: 'middle', fill: C.inkSoft, weight: 800 })}${toolTile(230, 150, 'breathe', C.sageTint)}${toolTile(400, 150, '10 min', C.plumTint)}${toolTile(230, 290, 'call', C.roseTint)}${toolTile(400, 290, 'walk', '#FBF1DA')}` + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['aa-alternatives'] = () => [[210, 210, C.sage], [390, 210, C.rose], [210, 370, C.plumSoft], [390, 370, C.champagneDeep]].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="110" fill="${f}" opacity="0.75" stroke="#fff" stroke-width="5"/>`).join('') + bloom(300, 290, 56, '#fff', C.plum);
const frame = (x, y, w, h, label) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#fff" stroke="${C.line}" stroke-width="4"/><circle cx="${x + w / 2}" cy="${y + h * 0.42}" r="${w * 0.2}" fill="${C.plumTint}"/><path d="M${x + w * 0.2} ${y + h * 0.9} q${w * 0.3} -${h * 0.3} ${w * 0.6} 0" fill="${C.plumTint}"/>${txt(x + w / 2, y + h + 38, label, { size: 24, anchor: 'middle', font: SERIF, fill: C.plum })}`;
HERO_ART['30-days-no-alcohol-before-and-after'] = () => frame(50, 90, 230, 300, 'Day 1') + frame(320, 90, 230, 300, 'Day 30') + `<path d="M285 240 h30" stroke="${C.plumSoft}" stroke-width="5" stroke-linecap="round"/>` + bloom(300, 470, 28, C.rose, C.champagne);
SINGLE['pink-cloud-sobriety-mood'] = () => {
  let s = bg(1200, 675, 'pcm');
  s += txt(70, 90, 'An example mood log', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 130, 'Illustrative only. Your own log is the only curve that matters.', { size: 22, fill: C.inkSoft, weight: 600 });
  s += `<rect x="90" y="170" width="1020" height="400" rx="26" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
  s += `<path d="M130 330 C260 170, 340 200, 430 260 S 600 470, 700 440 S 880 330, 1070 300" fill="none" stroke="${C.rose}" stroke-width="10" stroke-linecap="round"/>`;
  s += `<ellipse cx="300" cy="215" rx="120" ry="38" fill="${C.roseTint}" opacity="0.9"/>` + txt(300, 222, 'early high', { size: 22, anchor: 'middle', fill: C.roseDeep, weight: 800 });
  s += txt(670, 530, 'a flatter stretch', { size: 22, anchor: 'middle', fill: C.inkSoft, weight: 800 }) + txt(960, 270, 'settling', { size: 22, anchor: 'middle', fill: C.sageDeep, weight: 800 });
  s += txt(100, 600, 'week 1', { size: 20, fill: C.inkSoft, weight: 700 }) + txt(1100, 600, 'week 12', { size: 20, anchor: 'end', fill: C.inkSoft, weight: 700 });
  s += wordmark(80, 650);
  return svg(1200, 675, s, 'An example mood line that rises early, dips in the middle and settles, drawn as an illustration');
};
SINGLE['white-knuckling-sobriety-triggers'] = () => {
  let s = bg(1200, 675, 'wkt');
  s += txt(70, 90, 'What most slips have in common', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 130, 'Share of relapse episodes, minimum reported (Marlatt, 1996, via NIAAA)', { size: 22, fill: C.inkSoft, weight: 600 });
  [['Negative emotions and conflict', 50, C.rose, 'more than 50%'], ['Social pressure', 20, C.plumSoft, 'more than 20%']].forEach(([l, v, f, t], i) => {
    const y = 210 + i * 170, w = (v / 60) * 700;
    s += txt(70, y + 50, l, { size: 28, weight: 700 });
    s += `<rect x="470" y="${y}" width="680" height="76" rx="38" fill="${C.petal}" stroke="${C.line}" stroke-width="2"/><rect x="470" y="${y}" width="${w + 40}" height="76" rx="38" fill="${f}"/>`;
    s += txt(470 + w + 20, y + 51, t, { size: 30, anchor: 'end', fill: '#fff', font: SERIF });
  });
  s += txt(70, 600, 'These are situations a plan can cover, not a test of willpower.', { size: 26, fill: C.plum, font: SERIF });
  s += wordmark(80, 650);
  return svg(1200, 675, s, 'Two bars: negative emotions and conflict behind more than half of relapse episodes, social pressure behind more than 20 percent');
};
SINGLE['aa-alternatives-options'] = () => {
  let s = bg(1200, 675, 'aao');
  s += txt(70, 90, 'Four ways to get support besides AA', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 130, 'From each organization’s own site, 20 October 2026', { size: 22, fill: C.inkSoft, weight: 600 });
  [['SMART Recovery', 'Free groups', 'Online and in person', C.sageTint, C.sageDeep], ['Women for Sobriety', 'Free, women over 18', '95+ weekly meetings', C.roseTint, C.roseDeep], ['LifeRing', 'Secular, no prayer', 'Online and in person', C.plumTint, C.plum], ['A doctor', 'Assessment and medication', 'Start here if you drink heavily', '#FBF1DA', '#9A6F27']].forEach(([n, a, b, f, ink], i) => {
    const x = 70 + i * 272;
    s += `<rect x="${x}" y="190" width="250" height="340" rx="28" fill="${f}" stroke="#fff" stroke-width="5"/>` + txt(x + 125, 270, n, { size: 26, anchor: 'middle', font: SERIF, fill: ink });
    s += txt(x + 125, 360, a, { size: 20, anchor: 'middle', weight: 700 }) + txt(x + 125, 400, b, { size: 17, anchor: 'middle', fill: C.inkSoft, weight: 600 });
  });
  s += wordmark(80, 625);
  return svg(1200, 675, s, 'Four option cards: SMART Recovery, Women for Sobriety, LifeRing and a doctor');
};
SINGLE['30-days-no-alcohol-before-and-after-checklist'] = () => {
  let s = bg(1200, 675, 'chk');
  s += txt(70, 90, 'Your own before and after', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 130, 'Fill in the Day 1 column today. Fill in Day 30 in a month.', { size: 22, fill: C.inkSoft, weight: 600 });
  s += txt(640, 190, 'Day 1', { size: 26, anchor: 'middle', font: SERIF, fill: C.plum }) + txt(900, 190, 'Day 30', { size: 26, anchor: 'middle', font: SERIF, fill: C.plum });
  ['Photo (same light)', 'Sleep (hours, wake-ups)', 'Mood (one word)', 'Weight (if you track it)', 'Blood pressure (if you have a cuff)', 'Liver test (ask a doctor)', 'Weekly spend'].forEach((l, i) => {
    const y = 215 + i * 56;
    s += `<rect x="70" y="${y}" width="1060" height="46" rx="14" fill="${i % 2 ? C.petal : '#fff'}" stroke="${C.line}" stroke-width="2"/>` + txt(90, y + 31, l, { size: 22, weight: 700 }) + `<line x1="560" y1="${y + 34}" x2="720" y2="${y + 34}" stroke="${C.plumTint}" stroke-width="3"/><line x1="820" y1="${y + 34}" x2="980" y2="${y + 34}" stroke="${C.plumTint}" stroke-width="3"/>`;
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'A two-column checklist for day 1 and day 30 covering photo, sleep, mood, weight, blood pressure, liver test and spend');
};

const sideCard = (x, y, w, name, fill, ink, lines) => `<rect x="${x}" y="${y}" width="${w}" height="290" rx="26" fill="${fill}" stroke="${C.line}" stroke-width="3"/>${txt(x + w / 2, y + 60, name, { size: 30, anchor: 'middle', font: SERIF, fill: ink })}${lines.map((l, i) => txt(x + w / 2, y + 120 + i * 40, l, { size: 19, anchor: 'middle', fill: ink, weight: 700 })).join('')}`;
HERO_ART['sunnyside-app-review'] = () => sideCard(40, 110, 240, 'Sunnyside', '#fff', C.ink, ['Coaching', 'Paid plan', 'Cut back or quit']) + sideCard(320, 110, 240, 'Sober Girl', C.plum, '#fff', ['Day counter', 'Free to start', 'No account']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['drinking-problem-quiz'] = () =>
  [0, 1, 2].map((r) => `<rect x="60" y="${90 + r * 130}" width="480" height="104" rx="22" fill="#fff" stroke="${C.line}" stroke-width="3"/><rect x="88" y="${116 + r * 130}" width="${220 - r * 30}" height="14" rx="7" fill="${C.plumTint}"/>` + [0, 1, 2, 3, 4].map((c) => `<circle cx="${100 + c * 44}" cy="${166 + r * 130}" r="14" fill="${c === (r + 1) % 4 ? C.plum : '#fff'}" stroke="${C.plumSoft}" stroke-width="3"/>`).join('')).join('') + bloom(480, 480, 30, C.rose, C.champagne);
HERO_ART['reframe-app-reviews'] = () => sideCard(40, 110, 240, 'Reframe', '#fff', C.ink, ['160-day course', 'Paid after trial', 'Community']) + sideCard(320, 110, 240, 'Sober Girl', C.plum, '#fff', ['Day counter', 'Free to start', 'No account']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['sober-sidekick-app-review'] = () => sideCard(40, 110, 240, 'Sober Sidekick', '#fff', C.ink, ['Sober community', 'Free', '24/7 meetings']) + sideCard(320, 110, 240, 'Sober Girl', C.plum, '#fff', ['Day counter', 'Private', 'No account']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['newform-app-review'] = () => sideCard(40, 110, 240, 'NewForm', '#fff', C.ink, ['Sober events', 'Free groups', 'The Phoenix']) + sideCard(320, 110, 240, 'Sober Girl', C.plum, '#fff', ['Day counter', 'Private', 'No account']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['drinkcontrol-app-review'] = () => sideCard(40, 110, 240, 'DrinkControl', '#fff', C.ink, ['Drink log', 'Units, calories', 'iPhone only']) + sideCard(320, 110, 240, 'Sober Girl', C.plum, '#fff', ['Day counter', 'Free to start', 'No account']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['california-sober'] = () => sideCard(40, 110, 240, 'California sober', '#fff', C.ink, ['No alcohol', 'Cannabis kept', 'Harm reduction']) + sideCard(320, 110, 240, 'Sober', C.plum, '#fff', ['No alcohol', 'No drugs', 'Abstinence']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['sober-companion'] = () => sideCard(40, 110, 240, 'Companion', '#fff', C.ink, ['Hired helper', '$900+ a day', 'Unregulated']) + sideCard(320, 110, 240, 'Free support', C.plum, '#fff', ['Sponsor', 'Peer apps', 'Day counter']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['drunk-words-sober-thoughts'] = () => sideCard(40, 110, 240, 'Drunk words', '#fff', C.ink, ['Louder', 'Less filter', 'Less judgment']) + sideCard(320, 110, 240, 'Sober thoughts', C.plum, '#fff', ['Considered', 'Clear morning', 'Your call']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['aa-apps'] = () => sideCard(40, 110, 240, 'Meeting Guide', '#fff', C.ink, ['Find meetings', 'Free, from AA', '150,000+ listed']) + sideCard(320, 110, 240, 'Everything AA', C.plum, '#fff', ['Big Book, audio', 'Daily Reflection', 'Day counter']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['sober-dating-apps'] = () => sideCard(40, 110, 240, 'Loosid', '#fff', C.ink, ['Sober singles', 'Free to join', 'Paid plans']) + sideCard(320, 110, 240, 'Bumble', C.plum, '#fff', ['Sober badge', 'Big pool', 'Say it up front']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['sobriety-gifts'] = () => `<rect x="150" y="200" width="300" height="230" rx="18" fill="${C.roseTint}" stroke="${C.rose}" stroke-width="6"/><rect x="130" y="160" width="340" height="60" rx="14" fill="${C.rose}"/><rect x="285" y="160" width="30" height="270" fill="${C.plum}"/><path d="M300 160 q-70 -80 -90 -20 q20 30 90 20 q70 10 90 -20 q-20 -60 -90 20" fill="none" stroke="${C.plum}" stroke-width="10" stroke-linecap="round"/><circle cx="300" cy="300" r="62" fill="${C.champagne}" stroke="${C.plum}" stroke-width="6"/>${txt(300, 318, '1', { size: 56, anchor: 'middle', font: SERIF, fill: C.plum })}` + bloom(470, 450, 28, C.rose, C.champagne);
HERO_ART['sober-time-app-review'] = () => sideCard(40, 110, 240, 'Sober Time', '#fff', C.ink, ['Live counter', 'Free with ads', 'Premium plan']) + sideCard(320, 110, 240, 'Sober Girl', C.plum, '#fff', ['Day counter', 'No ads', 'No account']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['nomo-app-review'] = () => sideCard(40, 110, 240, 'Nomo', '#fff', C.ink, ['Many clocks', 'Free on iPhone', 'Partners']) + sideCard(320, 110, 240, 'Sober Girl', C.plum, '#fff', ['Day counter', 'Free to start', 'No account']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['sunflower-app-review'] = () => sideCard(40, 110, 240, 'Sunflower', '#fff', C.ink, ['AI sponsor', 'Community feed', 'Paid plans']) + sideCard(320, 110, 240, 'Sober Girl', C.plum, '#fff', ['Day counter', 'Free to start', 'No account']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['try-dry-app-review'] = () => sideCard(40, 110, 240, 'Try Dry', '#fff', C.ink, ['Drink diary', 'Free, no ads', 'Charity app']) + sideCard(320, 110, 240, 'Sober Girl', C.plum, '#fff', ['Day counter', 'Free to start', 'No account']) + bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['i-am-sober-app-reviews'] = () => sideCard(40, 110, 240, 'I Am Sober', '#fff', C.ink, ['Day counter', 'Daily pledge', 'Community']) + sideCard(320, 110, 240, 'Sober Girl', C.plum, '#fff', ['Day counter', 'Free to start', 'No account']) + bloom(300, 470, 30, C.rose, C.champagne);
SINGLE['sunnyside-app-review-compare'] = () => {
  let s = bg(1200, 675, 'sun');
  s += txt(70, 90, 'Sunnyside and Sober Girl side by side', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 130, 'Sunnyside from its listing and site, 20 October 2026. Sober Girl is our own app.', { size: 22, fill: C.inkSoft, weight: 600 });
  const rows = [['Built for', 'Cutting back or quitting', 'Staying sober, for women'], ['Cost', 'Paid membership after trial', 'Free to start, Plus optional'], ['Account', 'Phone number and profile shared', 'No account needed'], ['Coaching', 'Coaching from real people', 'None. Counter and Craving SOS']];
  s += txt(640, 200, 'Sunnyside', { size: 28, anchor: 'middle', font: SERIF, fill: C.plum }) + txt(930, 200, 'Sober Girl', { size: 28, anchor: 'middle', font: SERIF, fill: C.plum });
  rows.forEach(([l, a, b], i) => {
    const y = 225 + i * 90;
    s += `<rect x="70" y="${y}" width="1060" height="74" rx="18" fill="${i % 2 ? C.petal : '#fff'}" stroke="${C.line}" stroke-width="2"/>` + txt(95, y + 46, l, { size: 24, weight: 800, fill: C.plumSoft }) + txt(640, y + 46, a, { size: 21, anchor: 'middle', weight: 700 }) + txt(930, y + 46, b, { size: 21, anchor: 'middle', weight: 700 });
  });
  s += wordmark(80, 625);
  return svg(1200, 675, s, 'Comparison card of Sunnyside and Sober Girl by purpose, cost, account and coaching');
};

HERO_ART['sober-meaning'] = () => `<rect x="90" y="80" width="420" height="300" rx="28" fill="#fff" stroke="${C.plumTint}" stroke-width="6"/>${txt(130, 160, 'sober', { size: 64, font: SERIF, fill: C.plum })}${txt(130, 205, 'adj.  /ˈsoʊ.bɚ/', { size: 22, fill: C.inkSoft, weight: 600 })}${['1  not drunk', '2  not drinking, by choice', '3  serious, self-controlled'].map((l, i) => txt(130, 262 + i * 40, l, { size: 24, weight: 700 })).join('')}${tree(3, 330, 300, 230)}` + bloom(90, 450, 34, C.rose, C.champagne);
SINGLE['sober-meaning-senses'] = () => {
  let s = bg(1200, 675, 'smn');
  s += txt(70, 90, 'The three senses people usually mean', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 130, 'Summarised from Wiktionary. Illustrative.', { size: 22, fill: C.inkSoft, weight: 600 });
  [['1', 'Not drunk', 'right now', C.sageTint, C.sageDeep], ['2', 'Not drinking', 'as an ongoing choice', C.roseTint, C.roseDeep], ['3', 'Serious', 'and self-controlled', C.plumTint, C.plum]].forEach(([n, a, b, f, ink], i) => {
    const x = 70 + i * 360;
    s += `<rect x="${x}" y="190" width="330" height="360" rx="30" fill="${f}" stroke="#fff" stroke-width="5"/>` + txt(x + 165, 300, n, { size: 110, anchor: 'middle', font: SERIF, fill: ink }) + txt(x + 165, 400, a, { size: 32, anchor: 'middle', font: SERIF, fill: ink }) + txt(x + 165, 445, b, { size: 22, anchor: 'middle', fill: C.inkSoft, weight: 700 });
  });
  s += wordmark(80, 625);
  return svg(1200, 675, s, 'Three cards showing the main senses of sober: not drunk right now, not drinking as a choice, and serious or self-controlled');
};

/* ------------------------------------------------------------------ wave 3 (2026-10-23): competitor app-intent pages */

const tag = (x, y, w, label, fill, ink) => `<path d="M${x} ${y} h${w - 40} l40 45 l-40 45 h-${w - 40} z" fill="${fill}" stroke="#fff" stroke-width="5"/><circle cx="${x + w - 28}" cy="${y + 45}" r="9" fill="#fff"/>${txt(x + 30, y + 58, label, { size: 36, font: SERIF, fill: ink })}`;
const clock = (cx, cy, r, fill, hand) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${fill}" stroke-width="10"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r * 0.62}" stroke="${C.plum}" stroke-width="8" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${cx + r * hand}" y2="${cy + r * 0.2}" stroke="${C.plumSoft}" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="9" fill="${C.plum}"/>`;
const counterCard = (x, y, n, label) => `<rect x="${x}" y="${y}" width="200" height="150" rx="24" fill="#fff" stroke="${C.line}" stroke-width="3"/>${txt(x + 100, y + 82, n, { size: 54, anchor: 'middle', font: SERIF, fill: C.plum })}${txt(x + 100, y + 120, label, { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 700 })}`;

HERO_ART['i-am-sober-app-cost'] = () => tag(60, 120, 300, 'Free', C.sageTint, C.sageDeep) + tag(140, 260, 260, 'Plus', C.plumTint, C.plum) + counterCard(340, 380, '42', 'days') + bloom(110, 470, 34, C.rose, C.champagne);
HERO_ART['sober-time-alternative'] = () => clock(170, 210, 120, C.roseDeep, 0.55) + txt(170, 380, '00:00:42', { size: 30, anchor: 'middle', font: SERIF, fill: C.plum }) + counterCard(340, 90, '12', 'days') + counterCard(340, 260, '3', 'weeks') + counterCard(340, 430, '1', 'year');
HERO_ART['nomo-alternative'] = () => clock(120, 170, 80, C.sage, 0.5) + clock(300, 170, 80, C.rose, -0.4) + clock(480, 170, 80, C.champagneDeep, 0.3) + `<circle cx="160" cy="400" r="90" fill="${C.champagne}" stroke="${C.champagneDeep}" stroke-width="8"/>${txt(160, 418, '30', { size: 54, anchor: 'middle', font: SERIF, fill: '#9A6F27' })}` + counterCard(320, 330, '30', 'days sober');
HERO_ART['reframe-vs-sunnyside'] = () => sideCard(40, 110, 240, 'Reframe', '#fff', C.ink, ['160-day course', 'Cut back or quit', 'iPhone + Android']) + sideCard(320, 110, 240, 'Sunnyside', '#fff', C.ink, ['Weekly plan', 'Moderation', 'Text coaching']) + bloom(300, 470, 30, C.rose, C.champagne);

SINGLE['i-am-sober-app-cost-plans'] = () => {
  const rows = [['Monthly, 12 x $9.99', 119.88], ['Six-monthly, 2 x $27.49', 54.98], ['Yearly, higher price', 39.99], ['Yearly, lower price', 29.99]];
  let s = bg(1200, 675, 'iac');
  s += txt(70, 90, 'What Sober Plus costs over a year', { size: 44, font: SERIF, fill: C.plum });
  s += txt(70, 130, 'From the US App Store in-app purchase list, 23 October 2026. The app itself is free.', { size: 22, fill: C.inkSoft, weight: 600 });
  rows.forEach(([l, v], i) => {
    const y = 190 + i * 100, w = (v / 120) * 560;
    s += txt(70, y + 44, l, { size: 24 });
    s += `<rect x="420" y="${y}" width="${w}" height="64" rx="32" fill="${[C.roseDeep, C.plumSoft, C.sageDeep, C.sage][i]}"/>`;
    s += txt(420 + w + 20, y + 44, `$${v.toFixed(2)}`, { size: 30, font: SERIF, fill: C.plum });
  });
  s += wordmark(80, 625);
  return svg(1200, 675, s, 'Bar chart of the yearly cost of I Am Sober Plus: $119.88 billed monthly, $54.98 six-monthly, and $39.99 or $29.99 yearly');
};

const gridCard = (title, sub, cols, rows, label) => {
  let s = bg(1200, 675, 'gc' + cols.length);
  s += txt(70, 90, title, { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 128, sub, { size: 20, fill: C.inkSoft, weight: 600 });
  const colW = (1200 - 140 - 200) / cols.length, x0 = 270;
  cols.forEach((name, i) => {
    const x = x0 + i * colW, hl = name === 'Sober Girl';
    s += `<rect x="${x + 6}" y="160" width="${colW - 12}" height="${80 + rows.length * 92}" rx="22" fill="${hl ? C.plumTint : '#fff'}" stroke="${hl ? C.plumSoft : C.line}" stroke-width="${hl ? 3 : 2}"/>`;
    s += txt(x + colW / 2, 220, name, { size: cols.length === 2 ? 30 : 20, anchor: 'middle', font: SERIF, fill: C.plum });
    rows.forEach(([, vals], r) => {
      const v = vals[i];
      s += txt(x + colW / 2, 300 + r * 92, v, { size: cols.length === 2 ? 24 : v.length > 14 ? 14 : 17, anchor: 'middle', weight: 700 });
    });
  });
  rows.forEach(([name], r) => { s += txt(70, 300 + r * 92, name, { size: 20, fill: C.inkSoft, weight: 800 }); });
  s += wordmark(80, 645);
  return svg(1200, 675, s, label);
};
SINGLE['sober-time-alternative-card'] = () => gridCard('Sober Time and four alternatives', 'From each app’s own store listings, October 2026', ['Sober Time', 'I Am Sober', 'Nomo', 'Try Dry', 'Sober Girl'], [
  ['Cost', ['Free + Premium', 'Free + Plus', 'Free', 'Free', 'Free + Plus']],
  ['Ads', ['On Android', 'None listed', 'On Android', 'None', 'None']],
  ['Built around', ['Precise counter', 'Pledge, community', 'Clocks, partners', 'Cut-back diary', 'Private, women']],
  ['Habits', ['Many', 'Many on Plus', 'Many', 'Alcohol', 'Alcohol']],
], 'Comparison card of Sober Time, I Am Sober, Nomo, Try Dry and Sober Girl by cost, ads, focus and habits tracked');
SINGLE['nomo-alternative-card'] = () => gridCard('Nomo and four alternatives', 'From each app’s own store listings, October 2026', ['Nomo', 'Sober Time', 'I Am Sober', 'Try Dry', 'Sober Girl'], [
  ['Cost', ['Free', 'Free + Premium', 'Free + Plus', 'Free', 'Free + Plus']],
  ['People', ['Partners', 'Forum', 'Community', 'None central', 'None']],
  ['Built around', ['Clocks, chips', 'Precise counter', 'Pledge, review', 'Cut-back diary', 'Private, women']],
  ['Habits', ['Many', 'Many', 'Many on Plus', 'Alcohol', 'Alcohol']],
], 'Comparison card of Nomo, Sober Time, I Am Sober, Try Dry and Sober Girl by cost, people features, focus and habits tracked');
SINGLE['reframe-vs-sunnyside-card'] = () => gridCard('Reframe vs Sunnyside', 'From the US App Store listings, October 2026', ['Reframe', 'Sunnyside'], [
  ['Approach', ['160-day course', 'Weekly drink plan']],
  ['Goal', ['Cut back or quit', 'Moderation']],
  ['Main price', ['$79.99 a year', '$99.99 membership']],
  ['Devices', ['iPhone, Android', 'iPhone only']],
], 'Comparison card of Reframe and Sunnyside by approach, goal, main price and devices');

/* Data charts from live US App Store data read on 26 October 2026 (iTunes lookup API and customer-reviews feed). */
SINGLE['app-ratings-volume-chart'] = () => {
  const rows = [['I Am Sober', 189706, '4.88'], ['Reframe', 45307, '4.73'], ['Sober Time', 43012, '4.85'], ['Nomo', 16803, '4.79'], ['Sunflower', 6365, '4.84'], ['Try Dry', 2959, '4.82']];
  let s = bg(1200, 675, 'arv');
  s += txt(70, 90, 'How many people rated each app', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'US App Store rating counts and average, read 26 October 2026', { size: 20, fill: C.inkSoft, weight: 600 });
  const x0 = 260, maxW = 700, max = 189706;
  rows.forEach(([name, n, avg], i) => {
    const y = 175 + i * 72, w = Math.max(6, (n / max) * maxW);
    s += txt(x0 - 20, y + 36, name, { size: 24, anchor: 'end', font: SERIF, fill: C.plum });
    s += `<rect x="${x0}" y="${y}" width="${w}" height="52" rx="14" fill="${C.sage}"/>`;
    s += txt(x0 + w + 16, y + 28, n.toLocaleString('en-US'), { size: 22 });
    s += txt(x0 + w + 16, y + 48, `average ${avg} stars`, { size: 16, fill: C.inkSoft, weight: 600 });
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Bar chart of US App Store rating counts: I Am Sober 189,706, Reframe 45,307, Sober Time 43,012, Nomo 16,803 and Sunflower 6,365 and Try Dry 2,959, with averages between 4.73 and 4.88');
};
SINGLE['app-review-stars-chart'] = () => {
  const rows = [['Nomo', 500, [2, 1, 2, 9, 486]], ['I Am Sober', 500, [42, 13, 34, 40, 371]], ['Sober Time', 500, [45, 21, 25, 28, 381]], ['Sunflower', 268, [38, 5, 5, 5, 215]], ['Reframe', 500, [157, 23, 15, 16, 289]], ['Try Dry', 151, [17, 16, 22, 17, 79]]];
  const col = [C.roseDeep, C.rose, C.champagne, C.sageTint, C.sageDeep];
  let s = bg(1200, 675, 'ars');
  s += txt(70, 90, 'What the most recent written reviews say', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'Share of the latest written US App Store reviews by stars, read 26 October 2026', { size: 20, fill: C.inkSoft, weight: 600 });
  const x0 = 260, W = 840;
  rows.forEach(([name, n, st], i) => {
    const y = 170 + i * 64;
    s += txt(x0 - 20, y + 30, name, { size: 24, anchor: 'end', font: SERIF, fill: C.plum });
    s += txt(x0 - 20, y + 50, `${n} reviews`, { size: 14, anchor: 'end', fill: C.inkSoft, weight: 600 });
    let x = x0;
    st.forEach((c, k) => {
      const w = (c / n) * W;
      if (w <= 0) return;
      s += `<rect x="${x}" y="${y}" width="${w}" height="44" fill="${col[k]}"/>`;
      if (w > 46) s += txt(x + w / 2, y + 28, `${Math.round((c / n) * 100)}%`, { size: 18, anchor: 'middle', fill: k === 4 || k === 0 ? '#fff' : C.ink });
      x += w;
    });
    s += `<rect x="${x0}" y="${y}" width="${W}" height="44" rx="10" fill="none" stroke="${C.line}" stroke-width="2"/>`;
  });
  ['1 star', '2', '3', '4', '5 stars'].forEach((l, k) => {
    s += `<rect x="${x0 + k * 130}" y="565" width="22" height="22" rx="5" fill="${col[k]}"/>` + txt(x0 + k * 130 + 30, 583, l, { size: 17, fill: C.inkSoft, weight: 700 });
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Stacked bars of the star split in the latest written US App Store reviews: Nomo 97% five-star, I Am Sober 74%, Sober Time 76%, Sunflower 80%, Reframe 58% and Try Dry 52%, with one-star shares of 0%, 8%, 9%, 14%, 31% and 11%');
};

SINGLE['app-play-downloads-chart'] = () => {
  const rows = [['I Am Sober', 10e6, '10M+', '4.7', '143K'], ['Sober Time', 1e6, '1M+', '4.8', '66.1K'], ['Sunflower', 5e5, '500K+', '4.7', '6.5K'], ['Reframe', 5e5, '500K+', '4.5', '6K'], ['Try Dry', 1e5, '100K+', '4.7', '4.3K'], ['Nomo', 1e5, '100K+', '4.9', '2.07K']];
  let s = bg(1200, 675, 'apd');
  s += txt(70, 90, 'Downloads on Google Play', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'Download band, rating and review count on the US Play listing, read 26 October 2026', { size: 20, fill: C.inkSoft, weight: 600 });
  const x0 = 260, maxW = 640, lo = Math.log10(5e4), hi = Math.log10(1e7);
  rows.forEach(([name, n, band, rate, rev], i) => {
    const y = 170 + i * 64, w = 40 + ((Math.log10(n) - lo) / (hi - lo)) * (maxW - 40);
    s += txt(x0 - 20, y + 32, name, { size: 24, anchor: 'end', font: SERIF, fill: C.plum });
    s += `<rect x="${x0}" y="${y}" width="${w}" height="44" rx="12" fill="${C.sage}"/>`;
    s += txt(x0 + w + 16, y + 20, band, { size: 22 });
    s += txt(x0 + w + 16, y + 40, `${rate} stars, about ${rev} reviews`, { size: 15, fill: C.inkSoft, weight: 600 });
  });
  s += txt(x0, 590, 'Bar length is on a log scale, because the top app has about 100 times the downloads of the bottom two.', { size: 16, fill: C.inkSoft, weight: 600 });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Bar chart of Google Play download bands on a log scale: I Am Sober 10M+, Sober Time 1M+, Sunflower 500K+, Reframe 500K+, Try Dry 100K+ and Nomo 100K+, with ratings from 4.5 to 4.9');
};

SINGLE['reframe-reviews-by-month-chart'] = () => {
  // [month, 1-2 stars, 3-4 stars, 5 stars] from the 500 latest US App Store reviews of Reframe, read 26 Oct 2026.
  const rows = [['Feb', 20, 3, 8], ['Mar', 13, 2, 15], ['Apr', 17, 2, 29], ['May', 22, 2, 29], ['Jun', 21, 2, 16], ['Jul', 16, 3, 13], ['Aug', 23, 4, 20], ['Sep', 30, 8, 79], ['Oct', 18, 5, 80]];
  let s = bg(1200, 675, 'rrm');
  s += txt(70, 90, 'Reframe reviews, month by month', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'Share of the 500 latest US App Store written reviews by star band, 3 Feb to 24 Oct 2026', { size: 20, fill: C.inkSoft, weight: 600 });
  const x0 = 110, colW = 112, top = 190, H = 330;
  rows.forEach(([mo, lo, mid, hi], i) => {
    const n = lo + mid + hi, x = x0 + i * colW + 14, w = colW - 28;
    let y = top;
    [[lo, C.roseDeep], [mid, C.champagne], [hi, C.sageDeep]].forEach(([c, col], k) => {
      const h = (c / n) * H;
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"/>`;
      if (k !== 1 && h > 26) s += txt(x + w / 2, y + h / 2 + 7, `${Math.round((c / n) * 100)}%`, { size: 19, anchor: 'middle', fill: '#fff' });
      y += h;
    });
    s += `<rect x="${x}" y="${top}" width="${w}" height="${H}" rx="8" fill="none" stroke="${C.line}" stroke-width="2"/>`;
    s += txt(x + w / 2, top + H + 30, mo, { size: 22, anchor: 'middle', font: SERIF, fill: C.plum });
    s += txt(x + w / 2, top + H + 52, `${n} reviews`, { size: 14, anchor: 'middle', fill: C.inkSoft, weight: 600 });
  });
  [['1 or 2 stars', C.roseDeep], ['3 or 4 stars', C.champagne], ['5 stars', C.sageDeep]].forEach(([l, col], k) => {
    s += `<rect x="${110 + k * 190}" y="592" width="22" height="22" rx="5" fill="${col}"/>` + txt(110 + k * 190 + 30, 610, l, { size: 17, fill: C.inkSoft, weight: 700 });
  });
  s += wordmark(800, 645);
  return svg(1200, 675, s, 'Stacked columns of Reframe review star bands by month: the share of 1 or 2 star reviews was 65% in February, 43% in March, 35% in April, 42% in May, 54% in June, 50% in July, 49% in August, 26% in September and 17% in October 2026');
};

SINGLE['iamsober-reviews-by-month-chart'] = () => {
  // [month, 1-2 stars, 3-4 stars, 5 stars] from the 500 latest US App Store reviews of I Am Sober, read 26 Oct 2026.
  const rows = [['Jan', 2, 3, 5], ['Feb', 5, 10, 41], ['Mar', 6, 9, 43], ['Apr', 5, 5, 49], ['May', 6, 7, 46], ['Jun', 12, 9, 36], ['Jul', 11, 12, 37], ['Aug', 2, 7, 41], ['Sep', 2, 4, 31], ['Oct', 4, 8, 42]];
  let s = bg(1200, 675, 'iam');
  s += txt(70, 90, 'I Am Sober reviews, month by month', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'Share of the 500 latest US App Store written reviews by star band, 27 Jan to 24 Oct 2026', { size: 20, fill: C.inkSoft, weight: 600 });
  const x0 = 70, colW = 106, top = 190, H = 330;
  rows.forEach(([mo, lo, mid, hi], i) => {
    const n = lo + mid + hi, x = x0 + i * colW + 12, w = colW - 24;
    let y = top;
    [[lo, C.roseDeep], [mid, C.champagne], [hi, C.sageDeep]].forEach(([c, col], k) => {
      const h = (c / n) * H;
      s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"/>`;
      if (k !== 1 && h > 26) s += txt(x + w / 2, y + h / 2 + 7, `${Math.round((c / n) * 100)}%`, { size: 18, anchor: 'middle', fill: '#fff' });
      y += h;
    });
    s += `<rect x="${x}" y="${top}" width="${w}" height="${H}" rx="8" fill="none" stroke="${C.line}" stroke-width="2"/>`;
    s += txt(x + w / 2, top + H + 30, mo, { size: 22, anchor: 'middle', font: SERIF, fill: C.plum });
    s += txt(x + w / 2, top + H + 52, `${n} reviews`, { size: 14, anchor: 'middle', fill: C.inkSoft, weight: 600 });
  });
  [['1 or 2 stars', C.roseDeep], ['3 or 4 stars', C.champagne], ['5 stars', C.sageDeep]].forEach(([l, col], k) => {
    s += `<rect x="${110 + k * 190}" y="592" width="22" height="22" rx="5" fill="${col}"/>` + txt(110 + k * 190 + 30, 610, l, { size: 17, fill: C.inkSoft, weight: 700 });
  });
  s += wordmark(800, 645);
  return svg(1200, 675, s, 'Stacked columns of I Am Sober review star bands by month: the share of 1 or 2 star reviews was 9% in February, 10% in March, 8% in April, 10% in May, 21% in June, 18% in July, 4% in August, 5% in September and 7% in October 2026');
};

SINGLE['paid-complaints-chart'] = () => {
  // [app, reviews mentioning a payment complaint, written reviews read] from the US App Store feed, 26 Oct 2026.
  const rows = [['Try Dry', 0, 151], ['Nomo', 2, 500], ['Sober Time', 8, 500], ['I Am Sober', 29, 500], ['Sunflower', 16, 268], ['Reframe', 62, 500]];
  let s = bg(1200, 675, 'pcc');
  s += txt(70, 90, 'How often reviewers say it is not really free', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'Share of written US App Store reviews that mention a paywall or an unexpected charge, read 26 October 2026', { size: 20, fill: C.inkSoft, weight: 600 });
  const x0 = 260, maxW = 640, max = 14;
  rows.forEach(([name, n, tot], i) => {
    const pct = (n / tot) * 100, y = 170 + i * 66, w = Math.max(6, (pct / max) * maxW);
    s += txt(x0 - 20, y + 32, name, { size: 24, anchor: 'end', font: SERIF, fill: C.plum });
    s += `<rect x="${x0}" y="${y}" width="${w}" height="46" rx="12" fill="${pct > 10 ? C.roseDeep : pct > 5 ? C.rose : C.sage}"/>`;
    s += txt(x0 + w + 16, y + 22, `${pct.toFixed(1)}%`, { size: 22 });
    s += txt(x0 + w + 16, y + 42, `${n} of ${tot} reviews`, { size: 15, fill: C.inkSoft, weight: 600 });
  });
  s += txt(x0, 590, 'Keyword count of reviewers’ own claims, not verified. Fewer is better.', { size: 16, fill: C.inkSoft, weight: 600 });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Bar chart of the share of written App Store reviews that mention a paywall or unexpected charge: Try Dry 0.0%, Nomo 0.4%, Sober Time 1.6%, I Am Sober 5.8%, Sunflower 6.0% and Reframe 12.4%');
};

// Keyword-named WebP copies of the data charts, for image search (pages reference these through webpFigure).
SINGLE['sober-apps-app-store-rating-counts-2026'] = SINGLE['app-ratings-volume-chart'];
SINGLE['sober-apps-review-star-split-2026'] = SINGLE['app-review-stars-chart'];
SINGLE['sober-apps-google-play-downloads-2026'] = SINGLE['app-play-downloads-chart'];
SINGLE['reframe-app-reviews-by-month-2026'] = SINGLE['reframe-reviews-by-month-chart'];
SINGLE['i-am-sober-app-reviews-by-month-2026'] = SINGLE['iamsober-reviews-by-month-chart'];
SINGLE['sober-apps-paywall-complaints-in-reviews-2026'] = SINGLE['paid-complaints-chart'];

SINGLE['reframe-vs-try-dry-store-data-2026'] = () => gridCard('Reframe vs Try Dry in the store data', 'US App Store and written reviews, read 26 October 2026', ['Reframe', 'Try Dry'], [
  ['Cost a year', ['$79.99', 'Free']],
  ['App Store rating', ['4.73 from 45,307', '4.82 from 2,959']],
  ['One-star reviews', ['31% of 500', '11% of 151']],
  ['Paywall or charge', ['12.4% of reviews', '0% of reviews']],
], 'Head-to-head card of Reframe and Try Dry: yearly cost $79.99 against free, App Store rating 4.73 from 45,307 against 4.82 from 2,959, one-star written reviews 31% of 500 against 11% of 151, and reviews mentioning a paywall or charge 12.4% against 0%');
SINGLE['i-am-sober-alternatives-store-data-2026'] = () => gridCard('I Am Sober and four alternatives', 'US App Store, Google Play and written reviews, read 26 October 2026', ['I Am Sober', 'Try Dry', 'Sunflower', 'Reframe', 'Nomo'], [
  ['Paid plan', ['$39.99 a year', 'None', '$8.95 a month', '$79.99 a year', 'None']],
  ['One-star reviews', ['8%', '11%', '14%', '31%', 'under 1%']],
  ['Paywall mentions', ['5.8%', '0%', '6.0%', '12.4%', '0.4%']],
  ['Ads on Android', ['No', 'No', 'No', 'No', 'Yes']],
], 'Comparison card of I Am Sober, Try Dry, Sunflower, Reframe and Nomo: paid plan, share of one-star written reviews (8%, 11%, 14%, 31%, under 1%), share of reviews mentioning a paywall or charge (5.8%, 0%, 6.0%, 12.4%, 0.4%) and ads on Android (only Nomo)');
SINGLE['sunflower-app-low-star-review-themes-2026'] = () => {
  // Our reading of all 43 one and two star written US App Store reviews of Sunflower, read 26 Oct 2026. Themes can overlap.
  const rows = [['Payment, paywall or charges', 30], ['Crashes, resets, lost data or account', 8], ['The AI chat', 5], ['Rated 1 star but praise the app', 2], ['Needs a newer iPhone', 1]];
  let s = bg(1200, 675, 'sft');
  s += txt(70, 90, 'Why people give Sunflower 1 or 2 stars', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 128, 'Our reading of all 43 low-rated written US App Store reviews, 26 October 2026. Themes can overlap.', { size: 20, fill: C.inkSoft, weight: 600 });
  const x0 = 420, maxW = 560, max = 43;
  rows.forEach(([name, n], i) => {
    const y = 175 + i * 76, w = Math.max(10, (n / max) * maxW);
    s += txt(x0 - 20, y + 32, name, { size: 21, anchor: 'end', font: SERIF, fill: C.plum });
    s += `<rect x="${x0}" y="${y}" width="${w}" height="48" rx="12" fill="${i === 0 ? C.roseDeep : C.rose}"/>`;
    s += txt(x0 + w + 16, y + 24, `${n} of 43`, { size: 22 });
    s += txt(x0 + w + 16, y + 44, `${Math.round((n / 43) * 100)}%`, { size: 15, fill: C.inkSoft, weight: 600 });
  });
  s += txt(70, 590, 'Reviewers’ own claims, read and grouped by us. We could not verify them.', { size: 16, fill: C.inkSoft, weight: 600 });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Bar chart of why people give Sunflower 1 or 2 stars in 43 written App Store reviews: 30 mention payment, the paywall or charges, 8 crashes, resets, lost data or an account problem, 5 the AI chat, 2 are rated 1 star but praise the app, and 1 needs a newer iPhone');
};

/* ---- 2026-11-07: quit drinking weight loss calculator */
const wlScale = (x, y) => `<path d="M${x} ${y + 250} h220" stroke="${C.plumSoft}" stroke-width="8" stroke-linecap="round"/><path d="M${x + 110} ${y + 250} V${y + 40}" stroke="${C.plumSoft}" stroke-width="8"/><path d="M${x + 10} ${y + 70} L${x + 210} ${y + 30}" stroke="${C.plum}" stroke-width="8" stroke-linecap="round"/><path d="M${x - 20} ${y + 150} q50 30 100 0 L${x + 30} ${y + 70} z" fill="${C.roseTint}" stroke="${C.rose}" stroke-width="5"/><path d="M${x + 140} ${y + 110} q50 30 100 0 L${x + 190} ${y + 30} z" fill="${C.sageTint}" stroke="${C.sage}" stroke-width="5"/>`;
const wineGlass = (x, y) => `<path d="M${x} ${y} h56 q0 60 -28 70 q-28 -10 -28 -70 z" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-width="5"/><path d="M${x + 6} ${y + 22} h44 q-2 36 -22 44 q-20 -8 -22 -44 z" fill="${C.rose}"/><path d="M${x + 28} ${y + 70} v38 M${x + 10} ${y + 110} h36" stroke="${C.roseDeep}" stroke-width="5" stroke-linecap="round"/>`;
HERO_ART['alcohol-weight-loss-calculator'] = () =>
  wlScale(60, 60) + wineGlass(50, 40) +
  `<rect x="330" y="80" width="230" height="290" rx="26" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
  txt(445, 130, 'weight', { size: 26, anchor: 'middle', font: SERIF, fill: C.plum }) +
  `<path d="M360 170 C410 190, 440 260, 480 300 S 540 330, 545 332" fill="none" stroke="${C.sageDeep}" stroke-width="9" stroke-linecap="round"/>` +
  txt(360, 355, 'stop', { size: 18, fill: C.inkSoft, weight: 700 }) + txt(545, 355, 'yr 3', { size: 18, anchor: 'end', fill: C.inkSoft, weight: 700 }) +
  bloom(300, 470, 32, C.rose, C.champagne);
SINGLE['alcohol-weight-loss-calculator-timeline'] = () => {
  // 250 kcal a day (2 glasses of red wine a night): eventual about 10.4 kg; about half at 1 year, about 95% by 3 years (Hall et al. 2011).
  const W = 10.4, x0 = 150, x1 = 1110, y0 = 540, y1 = 190, yr = (t) => x0 + (t / 4) * (x1 - x0), kgY = (k) => y0 - (k / 11) * (y0 - y1);
  const frac = (t) => (t <= 1 ? 0.5 * t * (2 - t * 0.35) / 1.65 : t <= 3 ? 0.5 + 0.45 * (1 - Math.pow(1 - (t - 1) / 2, 1.8)) : 0.95 + 0.05 * (1 - Math.exp(-(t - 3))));
  let s = bg(1200, 675, 'wlt');
  s += txt(70, 90, 'Weight loss after stopping slows, then levels off', { size: 42, font: SERIF, fill: C.plum });
  s += txt(70, 130, 'Stopping 2 glasses of red wine a night (about 250 calories a day). Hall et al. rule of thumb. Illustrative.', { size: 21, fill: C.inkSoft, weight: 600 });
  s += `<rect x="90" y="160" width="1060" height="430" rx="26" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
  [0, 5, 10].forEach((k) => { s += `<line x1="${x0}" y1="${kgY(k)}" x2="${x1}" y2="${kgY(k)}" stroke="${C.line}" stroke-width="2"/>` + txt(x0 - 14, kgY(k) + 7, `${k} kg`, { size: 18, anchor: 'end', fill: C.inkSoft, weight: 700 }); });
  [0, 1, 2, 3, 4].forEach((t) => { s += txt(yr(t), y0 + 34, t === 0 ? 'stop' : `year ${t}`, { size: 18, anchor: 'middle', fill: C.inkSoft, weight: 700 }); });
  const pts = Array.from({ length: 81 }, (_, i) => i / 20).map((t) => `${yr(t).toFixed(1)},${kgY(W * frac(t)).toFixed(1)}`);
  s += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.sageDeep}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  [[1, 0.5, 'about 5 kg (11.5 lb) after 1 year'], [3, 0.95, 'about 10 kg (23 lb) by about year 3']].forEach(([t, f, l]) => {
    s += `<circle cx="${yr(t)}" cy="${kgY(W * f)}" r="13" fill="${C.rose}" stroke="#fff" stroke-width="4"/>` + (t === 1 ? txt(yr(t) + 22, kgY(W * f) + 34, l, { size: 22, fill: C.plum, weight: 800 }) : txt(1100, kgY(W * f) + 62, l, { size: 22, anchor: 'end', fill: C.plum, weight: 800 }));
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'A curve of estimated weight lost after stopping 2 glasses of wine a night: about 5 kg after 1 year, levelling off near 10 kg by about 3 years');
};

// German-only hub without an English twin (keyed by its own slug).
HERO_ART['leberwerte-ohne-alkohol'] = () =>
  `<rect x="80" y="70" width="70" height="250" rx="35" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/><rect x="86" y="190" width="58" height="124" rx="29" fill="${C.rose}"/>` +
  `<rect x="200" y="80" width="340" height="300" rx="26" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
  [0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${222 + i * 44}" y="110" width="34" height="34" rx="8" fill="${i < 5 ? C.sageTint : C.petal}" stroke="${C.sage}" stroke-width="3"/>`).join('') +
  `<path d="M230 190 C300 200, 330 300, 400 320 S 500 335, 515 336" fill="none" stroke="${C.sageDeep}" stroke-width="9" stroke-linecap="round"/>` +
  txt(230, 365, 'GGT', { size: 22, fill: C.plum, weight: 800 }) + txt(515, 365, 'Tag 21', { size: 18, anchor: 'end', fill: C.inkSoft, weight: 700 }) +
  bloom(110, 440, 34, C.rose, C.champagne);

/* ---- 2026-11-07: wave 4 (withdrawal timeline, alcohol in your system, liver recovery) */
const clockArt = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/>` +
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const a = (i * Math.PI) / 6; return `<circle cx="${(cx + Math.sin(a) * r * 0.8).toFixed(1)}" cy="${(cy - Math.cos(a) * r * 0.8).toFixed(1)}" r="4" fill="${C.plumSoft}"/>`; }).join('') +
  `<path d="M${cx} ${cy} V${cy - r * 0.6} M${cx} ${cy} L${cx + r * 0.42} ${cy + r * 0.18}" stroke="${C.plum}" stroke-width="8" stroke-linecap="round"/>`;
HERO_ART['alcohol-withdrawal-timeline'] = () =>
  clockArt(150, 170, 110) +
  `<rect x="300" y="90" width="270" height="290" rx="26" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
  [['Day 1', C.sageTint, C.sage], ['Day 2', C.roseTint, C.roseDeep], ['Day 3', C.roseTint, C.roseDeep]].map(([d, f, st], i) =>
    `<rect x="325" y="${115 + i * 82}" width="220" height="64" rx="16" fill="${f}" stroke="${st}" stroke-width="4"/>` + txt(345, 157 + i * 82, d, { size: 26, font: SERIF, fill: C.plum }) + (i ? txt(525, 157 + i * 82, 'peak', { size: 18, anchor: 'end', fill: C.roseDeep, weight: 800 }) : '')).join('') +
  bloom(120, 440, 34, C.rose, C.champagne);
HERO_ART['how-long-does-alcohol-stay-in-your-system'] = () =>
  `<path d="M70 70 h150 M70 370 h150" stroke="${C.plum}" stroke-width="9" stroke-linecap="round"/><path d="M85 75 q0 110 60 145 q-60 35 -60 145 h120 q0 -110 -60 -145 q60 -35 60 -145 z" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/><path d="M110 120 h70 q-10 60 -35 85 q-25 -25 -35 -85 z M145 260 q-40 30 -45 95 h90 q-5 -65 -45 -95 z" fill="${C.champagne}"/>` +
  `<rect x="270" y="80" width="300" height="300" rx="26" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
  `<path d="M300 130 C360 140, 380 230, 440 270 S 530 320, 545 322" fill="none" stroke="${C.sageDeep}" stroke-width="9" stroke-linecap="round"/>` +
  txt(300, 355, 'BAC', { size: 22, fill: C.plum, weight: 800 }) + txt(545, 355, 'hours', { size: 18, anchor: 'end', fill: C.inkSoft, weight: 700 }) +
  [0, 1, 2].map((i) => `<rect x="${300 + i * 90}" y="410" width="34" height="90" rx="17" fill="#fff" stroke="${C.plumSoft}" stroke-width="5"/><rect x="${305 + i * 90}" y="450" width="24" height="46" rx="12" fill="${[C.sage, C.champagne, C.rose][i]}"/>`).join('') +
  bloom(110, 460, 32, C.rose, C.champagne);
HERO_ART['liver-recovery-after-quitting-alcohol'] = () =>
  `<rect x="80" y="70" width="70" height="250" rx="35" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/><rect x="86" y="170" width="58" height="144" rx="29" fill="${C.roseDeep}"/>` +
  `<rect x="200" y="80" width="340" height="300" rx="26" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
  [0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${222 + i * 44}" y="110" width="34" height="34" rx="8" fill="${C.sageTint}" stroke="${C.sage}" stroke-width="3"/><path d="M${229 + i * 44} 127 l7 7 l12 -14" fill="none" stroke="${C.sageDeep}" stroke-width="4" stroke-linecap="round"/>`).join('') +
  `<path d="M230 185 C290 195, 320 290, 390 315 S 500 332, 515 333" fill="none" stroke="${C.sageDeep}" stroke-width="9" stroke-linecap="round"/>` +
  txt(230, 365, 'GGT', { size: 22, fill: C.plum, weight: 800 }) + txt(515, 365, 'week 3', { size: 18, anchor: 'end', fill: C.inkSoft, weight: 700 }) +
  bloom(110, 440, 34, C.rose, C.champagne);

// Horizontal range chart shared by the three wave-4 figures. rows: [label, start, end, solidEnd?, note, colour]
function rangeChart(id, title, sub, ticks, scale, rows, foot, label) {
  const x0 = 380, x1 = 1110, X = (v) => x0 + scale(v) * (x1 - x0);
  let s = bg(1200, 675, id);
  s += txt(70, 90, title, { size: 40, font: SERIF, fill: C.plum });
  s += txt(70, 130, sub, { size: 20, fill: C.inkSoft, weight: 600 });
  s += `<rect x="60" y="160" width="1090" height="420" rx="26" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
  const top = 190, rowH = Math.min(84, 320 / rows.length), bottom = top + rows.length * rowH;
  ticks.forEach(([v, l]) => { s += `<line x1="${X(v)}" y1="${top - 6}" x2="${X(v)}" y2="${bottom}" stroke="${C.line}" stroke-width="2"/>` + txt(X(v), bottom + 30, l, { size: 17, anchor: 'middle', fill: C.inkSoft, weight: 700 }); });
  rows.forEach(([name, a, b, solid, note, col], i) => {
    const y = top + i * rowH + 10, h = rowH - 34;
    s += txt(x0 - 20, y + h / 2 + 8, name, { size: 21, anchor: 'end', font: SERIF, fill: C.plum });
    s += `<rect x="${X(a)}" y="${y}" width="${Math.max(8, X(b) - X(a))}" height="${h}" rx="${h / 2}" fill="${col}" opacity="0.35"/>`;
    s += `<rect x="${X(a)}" y="${y}" width="${Math.max(8, X(solid ?? b) - X(a))}" height="${h}" rx="${h / 2}" fill="${col}"/>`;
    s += txt(X(a) + 4, y + h + 20, note, { size: 15, fill: C.ink, weight: 700 });
  });
  s += txt(70, 610, foot, { size: 15, fill: C.inkSoft, weight: 600 });
  s += wordmark(80, 650);
  return svg(1200, 675, s, label);
}
SINGLE['alcohol-withdrawal-timeline-chart'] = () => rangeChart('awt', 'The first three days carry the most risk', 'Hours after the last drink. MedlinePlus and American Family Physician. Bands are typical, not a prediction.',
  [[0, 'last drink'], [24, '24 h'], [48, '48 h'], [72, '72 h'], [96, '96 h'], [120, 'day 5 and on']], (h) => h / 132,
  [['First symptoms', 6, 24, null, 'usually 6 to 24 hours', C.sage],
   ['Peak', 24, 72, null, 'usually 24 to 72 hours', C.rose],
   ['Seizure risk', 24, 72, null, 'can occur at 24 to 72 hours', C.roseDeep],
   ['Delirium tremens', 48, 132, 96, 'usually 48 to 96 hours, can start up to 7 to 10 days', C.plum]],
  'Sleep changes, mood swings and fatigue can last for months. A seizure, fever, confusion or hallucinations: call emergency services.',
  'Range chart of alcohol withdrawal timing after the last drink: first symptoms 6 to 24 hours, peak 24 to 72 hours, seizure risk 24 to 72 hours, delirium tremens usually 48 to 96 hours and sometimes up to 7 to 10 days');
const logH = (h) => Math.log10(h) / Math.log10(2000);
SINGLE['how-long-does-alcohol-stay-in-your-system-tests'] = () => rangeChart('hla', 'From hours to weeks, depending on the test', 'How long after drinking each test can still detect it. Log scale. From published reviews.',
  [[1, '1 h'], [6, '6 h'], [24, '1 day'], [72, '3 days'], [168, '1 week'], [1440, '2 months']], logH,
  [['Breath, blood', 1, 12, null, 'the last several hours', C.sage],
   ['Urine EtS', 1, 36, null, 'up to about 36 hours', C.champagne],
   ['Urine EtG', 1, 120, 72, '1 to 3 days at common cutoffs, up to 5 days', C.rose],
   ['Blood PEth', 1, 1440, 168, '1 to 7 days; 60 days or more after heavy drinking', C.plum]],
  'Windows depend on how much was drunk and on the test cutoff. Sources: Leickly 2015, Reisfield 2020.',
  'Log-scale chart of alcohol detection windows: breath and blood alcohol several hours, urine EtS up to 36 hours, urine EtG 1 to 5 days, blood PEth 1 to 7 days and up to 60 days or more after long-term heavy drinking');
SINGLE['liver-recovery-after-quitting-alcohol-markers'] = () => rangeChart('lrm', 'Each marker has its own clock', 'Weeks after the last drink until a raised result usually settles. Review of alcohol biomarkers and a small detox study.',
  [[0, 'stop'], [2, '2 wk'], [4, '1 mo'], [8, '2 mo'], [13, '3 mo'], [17.4, '4 mo']], (w) => w / 18,
  [['AST', 0, 1.43, null, 'fell clearly by day 10 (small detox study)', C.sage],
   ['GGT', 0, 3, 2, 'usually normal in 2 to 3 weeks', C.rose],
   ['MCV (blood count)', 0, 17.4, 8.7, 'usually normal in 2 to 4 months', C.plum]],
  'Illustrative. Other causes, such as fatty liver linked to overweight, can keep results raised. Check with your doctor.',
  'Timeline bars for blood tests after quitting alcohol: AST fell clearly by day 10 in a small detox study, GGT usually normal in 2 to 3 weeks, MCV usually normal in 2 to 4 months');

/* ---- 2026-11-07: wave 5 (medicines, blood pressure, Blackout Wednesday) */
const pillBottle = (x, y, col) => `<rect x="${x}" y="${y}" width="96" height="30" rx="8" fill="${C.plum}"/><rect x="${x + 6}" y="${y + 30}" width="84" height="150" rx="18" fill="#fff" stroke="${C.plumSoft}" stroke-width="5"/><rect x="${x + 6}" y="${y + 70}" width="84" height="60" fill="${col}"/>`;
HERO_ART['naltrexone-for-alcohol'] = () =>
  pillBottle(60, 120, C.sageTint) + pillBottle(190, 120, C.roseTint) + pillBottle(320, 120, C.champagne) +
  wineGlass(470, 140) + `<path d="M450 140 L546 270" stroke="${C.roseDeep}" stroke-width="8" stroke-linecap="round"/>` +
  bloom(110, 420, 34, C.rose, C.champagne);
HERO_ART['alcohol-and-blood-pressure'] = () =>
  `<circle cx="170" cy="190" r="120" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/>` +
  [-60, -30, 0, 30, 60].map((d) => { const a = (d * Math.PI) / 180; return `<path d="M${(170 + Math.sin(a) * 95).toFixed(1)} ${(190 - Math.cos(a) * 95).toFixed(1)} L${(170 + Math.sin(a) * 110).toFixed(1)} ${(190 - Math.cos(a) * 110).toFixed(1)}" stroke="${C.plumSoft}" stroke-width="5"/>`; }).join('') +
  `<path d="M170 190 L230 120" stroke="${C.roseDeep}" stroke-width="9" stroke-linecap="round"/><circle cx="170" cy="190" r="12" fill="${C.plum}"/>` +
  `<path d="M170 310 q0 60 60 70 h80" fill="none" stroke="${C.plumSoft}" stroke-width="8" stroke-linecap="round"/>` +
  `<rect x="340" y="90" width="230" height="290" rx="26" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
  `<path d="M365 150 C420 160, 440 250, 490 290 S 545 320, 550 322" fill="none" stroke="${C.sageDeep}" stroke-width="9" stroke-linecap="round"/>` +
  txt(365, 355, 'BP', { size: 22, fill: C.plum, weight: 800 }) + txt(550, 355, '4 wk', { size: 18, anchor: 'end', fill: C.inkSoft, weight: 700 }) +
  bloom(90, 430, 32, C.rose, C.champagne);
HERO_ART['blackout-wednesday'] = () =>
  `<rect x="60" y="70" width="250" height="290" rx="26" fill="#fff" stroke="${C.line}" stroke-width="4"/><rect x="60" y="70" width="250" height="70" rx="26" fill="${C.plum}"/><rect x="60" y="110" width="250" height="30" fill="${C.plum}"/>` +
  txt(185, 120, 'NOVEMBER', { size: 24, anchor: 'middle', fill: '#fff', weight: 800 }) + txt(185, 270, '25', { size: 120, anchor: 'middle', font: SERIF, fill: C.plum }) + txt(185, 330, 'Wednesday', { size: 24, anchor: 'middle', fill: C.inkSoft, weight: 700 }) +
  `<path d="M380 120 h120 l-14 220 h-92 z" fill="${C.sageTint}" stroke="${C.sage}" stroke-width="6"/><circle cx="470" cy="135" r="30" fill="${C.champagne}" stroke="${C.sageDeep}" stroke-width="5"/><path d="M470 105 v60 M440 135 h60" stroke="${C.sageDeep}" stroke-width="3"/>` +
  [0, 1, 2, 3].map((i) => `<circle cx="${415 + (i % 2) * 40}" cy="${230 + i * 25}" r="7" fill="#fff" stroke="${C.sage}" stroke-width="3"/>`).join('') +
  bloom(470, 440, 32, C.rose, C.champagne);

// Simple horizontal bar chart. rows: [label, value, valueLabel, colour]
function barChart(id, title, sub, rows, max, foot, label) {
  const x0 = 470, maxW = 600;
  let s = bg(1200, 675, id);
  s += txt(70, 90, title, { size: 40, font: SERIF, fill: C.plum });
  s += txt(70, 130, sub, { size: 20, fill: C.inkSoft, weight: 600 });
  s += `<rect x="60" y="160" width="1090" height="420" rx="26" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
  const rowH = Math.min(96, 360 / rows.length);
  rows.forEach(([name, v, vl, col], i) => {
    const y = 190 + i * rowH, h = rowH - 34, w = Math.max(10, (v / max) * maxW);
    s += txt(x0 - 20, y + h / 2 + 8, name, { size: 22, anchor: 'end', font: SERIF, fill: C.plum });
    s += `<rect x="${x0}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${col}"/>`;
    s += txt(x0 + w + 14, y + h / 2 + 8, vl, { size: 21, fill: C.ink, weight: 800 });
  });
  s += txt(70, 610, foot, { size: 15, fill: C.inkSoft, weight: 600 });
  s += wordmark(80, 650);
  return svg(1200, 675, s, label);
}
SINGLE['naltrexone-for-alcohol-nnt'] = () => barChart('nnt', 'How many people need to take it for one to benefit', 'Number needed to treat versus placebo. Lower means more effective. Jonas et al., JAMA 2014.',
  [['Acamprosate: any drinking', 12, 'treat 12', C.sage], ['Naltrexone: any drinking', 20, 'treat 20', C.rose], ['Naltrexone: heavy drinking', 12, 'treat 12', C.roseDeep]], 24,
  'Meta-analysis of 122 randomized trials. Oral naltrexone 50 mg a day. Head-to-head, the two did not differ significantly.',
  'Bar chart of numbers needed to treat: acamprosate 12 to prevent one return to any drinking, oral naltrexone 20 for any drinking and 12 for heavy drinking');
SINGLE['alcohol-and-blood-pressure-dose'] = () => barChart('bpd', 'More drinks a day, higher blood pressure', 'Average systolic rise linked to daily drinking. Di Federico et al., Hypertension 2023, scaled to 14 g US drinks.',
  [['1 drink a day', 1.46, 'about 1.5 mm Hg', C.sage], ['2 drinks a day', 2.92, 'about 2.9 mm Hg', C.champagne], ['3 drinks a day', 4.38, 'about 4.4 mm Hg', C.rose], ['A bottle of wine a day', 7.29, 'about 7.3 mm Hg', C.roseDeep]], 9,
  'Our arithmetic from the average slope (1.25 mm Hg per 12 g a day). An average across people, not a prediction. Illustrative.',
  'Bar chart of the average systolic blood pressure rise linked to daily drinking: about 1.5 mm Hg at 1 drink a day, 2.9 at 2, 4.4 at 3 and 7.3 at a bottle of wine');
SINGLE['blackout-wednesday-plan'] = () => {
  let s = bg(1200, 675, 'bwp');
  s += txt(70, 90, 'Four decisions to make before you go out', { size: 40, font: SERIF, fill: C.plum });
  s += txt(70, 130, 'Wednesday 25 November 2026, the night before Thanksgiving.', { size: 20, fill: C.inkSoft, weight: 600 });
  [['Eat first', 'Food slows the rise in blood alcohol', C.sageTint, C.sage], ['Your order', 'Soda and lime, NA beer, a mocktail', C.champagne, C.sageDeep], ['Exit time', 'Tell one friend when you leave', C.roseTint, C.rose], ['Ride home', 'Booked before the first round', C.petal, C.roseDeep]].forEach(([h, t, f, st], i) => {
    const x = 70 + i * 265;
    s += `<rect x="${x}" y="190" width="240" height="320" rx="26" fill="${f}" stroke="${st}" stroke-width="4"/>`;
    s += `<circle cx="${x + 60}" cy="260" r="34" fill="#fff" stroke="${st}" stroke-width="4"/>` + txt(x + 60, 272, String(i + 1), { size: 34, anchor: 'middle', font: SERIF, fill: C.plum });
    s += txt(x + 28, 350, h, { size: 30, font: SERIF, fill: C.plum });
    wrap(t, 20).forEach((l, j) => { s += txt(x + 28, 395 + j * 30, l, { size: 20, fill: C.ink, weight: 600 }); });
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Four-step plan for the night before Thanksgiving: eat first, decide your non-alcoholic order, set an exit time, book your ride home');
};

/* ---- 2026-11-07: wave 6 (kombucha, high functioning, holiday heart, shakes, cholesterol) */
// Card figure: [heading, text, fill, stroke][], 3 or 4 cards.
function cardFigure(id, title, sub, cards, foot, label) {
  let s = bg(1200, 675, id);
  s += txt(70, 90, title, { size: 40, font: SERIF, fill: C.plum });
  s += txt(70, 130, sub, { size: 20, fill: C.inkSoft, weight: 600 });
  const n = cards.length, gap = 25, w = (1060 - gap * (n - 1)) / n;
  cards.forEach(([h, t, f, st], i) => {
    const x = 70 + i * (w + gap);
    s += `<rect x="${x}" y="180" width="${w}" height="340" rx="26" fill="${f}" stroke="${st}" stroke-width="4"/>`;
    const ts = n > 4 ? 25 : 30, bs = n > 4 ? 18 : 20;
    wrap(h, Math.min(n > 3 ? 12 : 18, Math.floor((w - 50) / (ts * 0.56)))).forEach((l, j) => { s += txt(x + 24, 240 + j * (ts + 8), l, { size: ts, font: SERIF, fill: C.plum }); });
    wrap(t, Math.min(n > 3 ? 20 : 27, Math.floor((w - 44) / (bs * 0.52)))).forEach((l, j) => { s += txt(x + 24, 340 + j * (bs + 10), l, { size: bs, fill: C.ink, weight: 600 }); });
  });
  s += txt(70, 570, foot, { size: 15, fill: C.inkSoft, weight: 600 });
  s += wordmark(80, 640);
  return svg(1200, 675, s, label);
}
HERO_ART['does-kombucha-have-alcohol'] = () =>
  `<rect x="150" y="60" width="60" height="40" rx="8" fill="${C.plum}"/><path d="M150 100 h60 v30 q50 30 50 90 v170 q0 20 -20 20 h-120 q-20 0 -20 -20 v-170 q0 -60 50 -90 z" fill="${C.champagne}" stroke="${C.plumSoft}" stroke-width="6"/>` +
  `<rect x="120" y="250" width="120" height="90" rx="12" fill="#fff"/><path d="M180 270 q-25 20 0 50 q25 -30 0 -50 z" fill="${C.sage}"/>` +
  `<rect x="340" y="90" width="230" height="290" rx="26" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
  [[0.5, C.sage, '0.5%'], [2, C.rose, '2%'], [5, C.roseDeep, '5%']].map(([v, c, l], i) => `<rect x="${370 + i * 65}" y="${350 - v * 45}" width="45" height="${v * 45}" rx="10" fill="${c}"/>` + txt(392 + i * 65, 338 - v * 45, l, { size: 18, anchor: 'middle', fill: C.plum, weight: 800 })).join('') +
  bloom(470, 450, 30, C.rose, C.champagne);
HERO_ART['high-functioning-alcoholic'] = () =>
  `<rect x="60" y="250" width="500" height="20" rx="10" fill="${C.plumSoft}"/>` +
  `<rect x="110" y="90" width="260" height="160" rx="16" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/><rect x="130" y="110" width="220" height="120" rx="8" fill="${C.sageTint}"/>` +
  [0, 1, 2].map((i) => `<rect x="150" y="${130 + i * 30}" width="${170 - i * 40}" height="12" rx="6" fill="${C.sage}"/>`).join('') +
  `<rect x="400" y="170" width="120" height="80" rx="10" fill="${C.champagne}" stroke="${C.sageDeep}" stroke-width="4"/>` +
  wineGlass(530, 165) +
  bloom(120, 400, 32, C.rose, C.champagne);
HERO_ART['holiday-heart-syndrome'] = () =>
  `<path d="M200 330 C80 250 60 150 120 110 C170 80 200 120 200 140 C200 120 230 80 280 110 C340 150 320 250 200 330 z" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-width="7"/>` +
  `<path d="M60 210 h90 l20 -40 l25 90 l20 -110 l25 120 l15 -60 h40 l15 30 l15 -50 l20 40 h120" fill="none" stroke="${C.plum}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>` +
  `<path d="M440 110 h70 q0 70 -35 80 q-35 -10 -35 -80 z" fill="${C.champagne}" stroke="${C.plumSoft}" stroke-width="5"/><path d="M475 190 v60 M450 252 h50" stroke="${C.plumSoft}" stroke-width="5" stroke-linecap="round"/>` +
  [0, 1, 2].map((i) => `<circle cx="${462 + i * 10}" cy="${150 - i * 14}" r="4" fill="#fff"/>`).join('') +
  bloom(470, 420, 32, C.rose, C.champagne);
HERO_ART['alcohol-shakes'] = () =>
  `<path d="M160 150 h220 v150 q0 70 -70 70 h-80 q-70 0 -70 -70 z" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><path d="M380 190 q60 0 60 50 q0 50 -60 50" fill="none" stroke="${C.plumSoft}" stroke-width="7"/>` +
  `<ellipse cx="270" cy="165" rx="100" ry="14" fill="${C.champagne}"/>` +
  [0, 1, 2].map((i) => `<path d="M${200 + i * 40} 165 q15 -10 30 0" fill="none" stroke="${C.plum}" stroke-width="3" opacity="0.6"/>`).join('') +
  [[110, 200], [100, 260], [480, 200], [490, 260]].map(([x, y], i) => `<path d="M${x} ${y} q${i < 2 ? -20 : 20} 15 0 30" fill="none" stroke="${C.roseDeep}" stroke-width="6" stroke-linecap="round"/>`).join('') +
  `<rect x="140" y="390" width="280" height="16" rx="8" fill="${C.line}"/>` +
  bloom(500, 440, 30, C.rose, C.champagne);
HERO_ART['alcohol-and-cholesterol'] = () =>
  `<rect x="80" y="70" width="70" height="250" rx="35" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/><rect x="86" y="150" width="58" height="164" rx="29" fill="${C.roseDeep}"/>` +
  `<rect x="200" y="80" width="360" height="300" rx="26" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
  txt(230, 130, 'Lipid panel', { size: 28, font: SERIF, fill: C.plum }) +
  [['HDL', 150, C.sage], ['LDL', 200, C.champagne], ['Triglycerides', 120, C.rose]].map(([l, w, c], i) => txt(230, 190 + i * 65, l, { size: 20, fill: C.inkSoft, weight: 700 }) + `<rect x="230" y="${202 + i * 65}" width="${w + 80}" height="16" rx="8" fill="${c}"/>`).join('') +
  bloom(110, 430, 32, C.rose, C.champagne);
SINGLE['does-kombucha-have-alcohol-abv'] = () => barChart('kab', 'Kombucha is low, but not always as low as the label', 'Alcohol by volume. TTB rule, Talebi et al. 2017 lab test, NIAAA.',
  [['Kombucha legal limit', 0.5, 'under 0.5%', C.sage], ['Store kombucha, low', 1.12, '1.12%', C.champagne], ['Store kombucha, high', 2.0, '2.0%', C.rose], ['Regular beer', 5, 'about 5%', C.roseDeep]], 6,
  'Alcohol in kombucha can rise during storage, even in the fridge (Talebi et al. 2017).',
  'Bar chart of alcohol by volume: kombucha legal limit under 0.5%, tested commercial kombucha 1.12% to 2.0%, regular beer about 5%');
SINGLE['high-functioning-alcoholic-subtypes'] = () => barChart('hfa', 'Most dependent drinkers are not the stereotype', 'Five subtypes among 1,484 US adults with alcohol dependence. Moss et al. 2007, NESARC.',
  [['Young adult', 31, 'about 31%', C.sage], ['Young antisocial', 21, 'about 21%', C.champagne], ['Functional', 19.5, '19.5%', C.roseDeep], ['Intermediate familial', 19, 'about 19%', C.rose], ['Chronic severe', 9, 'about 9%', C.plum]], 38,
  'NIAAA describes the functional subtype as typically middle-aged, well-educated, with stable jobs and families.',
  'Bar chart of five subtypes of alcohol dependence: young adult about 31%, young antisocial about 21%, functional 19.5%, intermediate familial about 19%, chronic severe about 9%');
SINGLE['holiday-heart-syndrome-recurrence'] = () => barChart('hhs', 'Cutting alcohol meant fewer AFib returns', 'Atrial fibrillation came back within 6 months. Randomized trial, Voskoboinik et al., NEJM 2020.',
  [['Kept drinking as usual', 73, '73%', C.roseDeep], ['Asked to abstain', 53, '53%', C.sage]], 90,
  '140 adults with atrial fibrillation who drank 10 or more drinks a week. The abstain group cut from about 17 drinks a week to 2.',
  'Bar chart: atrial fibrillation came back within 6 months in 73% of regular drinkers who kept drinking and 53% of those asked to abstain');
SINGLE['alcohol-shakes-signs'] = () => cardFigure('ash', 'Three kinds of shaking, three different answers', 'What shaky hands after drinking can mean.',
  [['Morning shakes', 'After regular heavy drinking, 6 to 24 hours from the last drink: early withdrawal. Talk to a doctor.', C.sageTint, C.sage],
   ['Call 911', 'Shaking with a seizure, fever, severe confusion, hallucinations or an irregular heartbeat.', C.roseTint, C.roseDeep],
   ['Calmed by a drink?', 'A tremor that alcohol briefly settles can be essential tremor. See a doctor, not the bar.', C.champagne, C.sageDeep]],
  'Sources: American Family Physician 2013, MedlinePlus, Mostile and Jankovic 2010. Not medical advice.',
  'Three cards: morning shakes after heavy drinking usually mean early withdrawal; shaking with seizure, fever, confusion or hallucinations needs 911; a tremor that a drink calms may be essential tremor');
SINGLE['alcohol-and-cholesterol-panel'] = () => cardFigure('acp', 'Alcohol moves your numbers in different directions', 'What the evidence says about drinking and your lipid panel.',
  [['HDL goes up a little', 'About 0.094 mmol/L (3.6 mg/dL) on average in intervention studies, more with more alcohol.', C.sageTint, C.sage],
   ['Triglycerides rise', 'Excessive drinking raises them; limiting alcohol is a standard way to bring them down.', C.roseTint, C.rose],
   ['Heart risk falls', 'People genetically inclined to drink less had 10% lower odds of coronary heart disease.', C.champagne, C.sageDeep]],
  'Sources: Brien et al. BMJ 2011, MedlinePlus, Holmes et al. BMJ 2014.',
  'Three cards: HDL rises a little with alcohol; excessive drinking raises triglycerides; people who drink less have lower heart disease risk');


/* ------------------------------------------------------------------ wave 7 */
HERO_ART['delirium-tremens'] = () =>
  `<rect x="90" y="240" width="300" height="150" rx="18" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/><rect x="110" y="260" width="260" height="30" rx="10" fill="${C.plumTint}"/>` +
  `<circle cx="470" cy="150" r="70" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><path d="M470 100 v52 l32 20" fill="none" stroke="${C.plum}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M170 60 l70 120 h-140 z" fill="${C.champagne}" stroke="${C.roseDeep}" stroke-width="7" stroke-linejoin="round"/><path d="M170 100 v40" stroke="${C.plum}" stroke-width="9" stroke-linecap="round"/><circle cx="170" cy="160" r="6" fill="${C.plum}"/>` +
  `<rect x="440" y="300" width="60" height="90" rx="14" fill="${C.sageTint}" stroke="${C.sageDeep}" stroke-width="5"/>` +
  bloom(300, 450, 30, C.rose, C.champagne);
HERO_ART['acamprosate-for-alcohol'] = () =>
  `<rect x="70" y="140" width="460" height="170" rx="24" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/>` +
  [0, 1, 2].map((i) => `<rect x="${95 + i * 145}" y="165" width="125" height="120" rx="16" fill="${C.sageTint}" stroke="${C.sageDeep}" stroke-width="4"/><ellipse cx="${157 + i * 145}" cy="225" rx="34" ry="18" fill="${C.champagne}" stroke="${C.champagneDeep}" stroke-width="4"/>` + txt(157 + i * 145, 275, ['am', 'noon', 'pm'][i], { size: 18, anchor: 'middle', fill: C.plum, weight: 800 })).join('') +
  `<path d="M170 340 h70 v70 q0 20 -20 20 h-30 q-20 0 -20 -20 z" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-width="5"/>` +
  bloom(430, 400, 32, C.rose, C.champagne);
HERO_ART['antabuse'] = () =>
  `<rect x="80" y="120" width="250" height="150" rx="20" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/><ellipse cx="205" cy="195" rx="60" ry="30" fill="${C.champagne}" stroke="${C.champagneDeep}" stroke-width="5"/><path d="M150 195 h110" stroke="${C.champagneDeep}" stroke-width="4"/>` +
  wineGlass(400, 130) +
  `<path d="M385 120 L475 330" stroke="${C.roseDeep}" stroke-width="9" stroke-linecap="round"/><circle cx="430" cy="225" r="86" fill="none" stroke="${C.roseDeep}" stroke-width="9"/>` +
  bloom(150, 400, 30, C.rose, C.champagne);
HERO_ART['hangover-cure'] = () =>
  `<rect x="70" y="330" width="460" height="22" rx="11" fill="${C.line}"/>` +
  `<path d="M120 190 h90 v110 q0 30 -30 30 h-30 q-30 0 -30 -30 z" fill="${C.roseTint}" stroke="${C.plumSoft}" stroke-width="6"/><path d="M130 235 h70 v62 q0 20 -20 20 h-30 q-20 0 -20 -20 z" fill="${C.sageTint}"/>` +
  `<rect x="260" y="230" width="80" height="100" rx="14" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/><rect x="270" y="205" width="60" height="28" rx="8" fill="${C.plum}"/><rect x="278" y="262" width="44" height="22" rx="6" fill="${C.champagne}"/>` +
  `<circle cx="450" cy="190" r="72" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><path d="M450 140 v52 l-28 18" fill="none" stroke="${C.plum}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
  bloom(300, 430, 30, C.rose, C.champagne);
SINGLE['delirium-tremens-signs'] = () => cardFigure('dts', 'The DTs in three lines', 'Severe alcohol withdrawal: when it starts, what to watch for, what treats it.',
  [['48 to 96 hours', 'Delirium tremens most often starts 48 to 96 hours after the last drink, and can start up to 7 to 10 days after.', C.sageTint, C.sage],
   ['Call 911', 'Confusion, hallucinations, fever, a racing heart or a seizure. It is a medical emergency.', C.roseTint, C.roseDeep],
   ['Hospital care', 'Monitoring and sedating medicines until the DTs pass. It cannot be treated at home.', C.champagne, C.sageDeep]],
  'Sources: MedlinePlus (delirium tremens), American Family Physician 2013. Not medical advice.',
  'Three cards: delirium tremens usually starts 48 to 96 hours after the last drink; confusion, hallucinations, fever or a seizure mean call 911; treatment needs a hospital stay');
SINGLE['acamprosate-for-alcohol-nnt'] = () => barChart('acn', 'About 1 in 11 gets the extra benefit', 'Number needed to treat versus placebo. Lower means more effective. McPheeters et al., JAMA 2023.',
  [['Acamprosate: any drinking', 11, '11', C.sage], ['Oral naltrexone: any drinking', 18, '18', C.champagne], ['Oral naltrexone: heavy drinking', 11, '11', C.rose]], 22,
  'The confidence interval for acamprosate is wide (1 to 32). Reviewed 118 trials, 20,976 people.',
  'Bar chart of the number needed to treat: acamprosate 11 and oral naltrexone 18 to prevent any return to drinking, oral naltrexone 11 to prevent heavy drinking');
SINGLE['antabuse-reaction'] = () => cardFigure('abr', 'The Antabuse reaction on a clock', 'What disulfiram does if you drink, and for how long.',
  [['About 10 minutes', 'After alcohol enters the body: flushing, headache, nausea, chest pain, sweating, anxiety.', C.roseTint, C.roseDeep],
   ['An hour or more', 'The reaction lasts at least an hour. A severe one needs emergency care.', C.champagne, C.sageDeep],
   ['Up to 2 weeks', 'A reaction can still happen for up to 2 weeks after the last tablet.', C.sageTint, C.sage]],
  'Source: MedlinePlus (disulfiram). Not medical advice.',
  'Three cards: about 10 minutes after alcohol the reaction starts; it lasts an hour or more; it can occur for up to 2 weeks after the last tablet');
SINGLE['hangover-cure-evidence'] = () => cardFigure('hce', 'Eight remedies, three small wins', 'What systematic reviews found for hangover cures.',
  [['8 trials, 3 wins', 'Eight remedies tested; only tolfenamic acid, borage and a yeast preparation beat the comparison.', C.champagne, C.sageDeep],
   ['Partial relief', 'A 2017 update: a few products eased tiredness, nausea or stomachache. None helped every symptom.', C.sageTint, C.sage],
   ['What works', 'Drinking less, or not at all. Hangovers also get worse the more often you have them.', C.roseTint, C.roseDeep]],
  'Sources: Pittler et al. BMJ 2005, Jayawardena et al. 2017, Risnita et al. 2025.',
  'Three cards: eight trials tested eight remedies and three beat the comparison; a 2017 update found some products helped some symptoms but none helped all; moderation or abstinence is the reliable way to avoid a hangover');


/* ------------------------------------------------------------------ wave 8 */
HERO_ART['alcohol-poisoning-symptoms'] = () =>
  `<rect x="150" y="60" width="190" height="330" rx="34" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><rect x="170" y="100" width="150" height="230" rx="14" fill="${C.roseTint}"/>` +
  `<circle cx="245" cy="190" r="48" fill="${C.roseDeep}"/><path d="M245 162 v32 M245 206 v4" stroke="#fff" stroke-width="10" stroke-linecap="round"/>` +
  txt(245, 290, '911', { size: 44, anchor: 'middle', font: SERIF, fill: C.plum }) +
  `<circle cx="245" cy="360" r="12" fill="${C.line}"/>` +
  `<path d="M400 140 h90 v110 q0 36 -45 36 q-45 0 -45 -36 z" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/><path d="M406 190 h78 v58 q0 28 -39 28 q-39 0 -39 -28 z" fill="${C.sageTint}"/>` +
  `<path d="M350 340 l45 -80 l45 80 z" fill="${C.champagne}" stroke="${C.roseDeep}" stroke-width="6" stroke-linejoin="round"/><path d="M395 290 v22" stroke="${C.plum}" stroke-width="8" stroke-linecap="round"/><circle cx="395" cy="328" r="5" fill="${C.plum}"/>` +
  bloom(480, 430, 30, C.rose, C.champagne);
HERO_ART['gabapentin-for-alcohol'] = () =>
  `<rect x="90" y="120" width="150" height="230" rx="28" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><rect x="85" y="95" width="160" height="50" rx="18" fill="${C.plum}"/><rect x="110" y="190" width="110" height="90" rx="12" fill="${C.sageTint}" stroke="${C.sageDeep}" stroke-width="4"/>` +
  txt(165, 245, 'Rx', { size: 40, anchor: 'middle', font: SERIF, fill: C.sageDeep }) +
  `<rect x="300" y="120" width="260" height="200" rx="22" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
  [['No heavy days', 27, 9], ['Abstinent', 18, 4]].map(([l, a, b], i) => txt(325, 168 + i * 80, l, { size: 17, fill: C.inkSoft, weight: 700 }) + `<rect x="325" y="${178 + i * 80}" width="${a * 6}" height="18" rx="9" fill="${C.sage}"/><rect x="325" y="${200 + i * 80}" width="${b * 6}" height="14" rx="7" fill="${C.line}"/>`).join('') +
  `<ellipse cx="300" cy="400" rx="50" ry="24" fill="${C.champagne}" stroke="${C.champagneDeep}" stroke-width="5"/>` +
  bloom(470, 410, 32, C.rose, C.champagne);
HERO_ART['sinclair-method'] = () =>
  `<ellipse cx="170" cy="190" rx="70" ry="34" fill="${C.champagne}" stroke="${C.champagneDeep}" stroke-width="6"/><path d="M110 190 h120" stroke="${C.champagneDeep}" stroke-width="5"/>` +
  `<circle cx="320" cy="190" r="80" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><path d="M320 130 v62 l36 22" fill="none" stroke="${C.plum}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M300 250 q20 -22 40 0" fill="none" stroke="${C.sageDeep}" stroke-width="5"/>` +
  `<path d="M70 300 h280" stroke="${C.line}" stroke-width="6" stroke-linecap="round"/><path d="M110 300 l40 0" stroke="${C.sage}" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M440 120 h90 q0 80 -45 90 q-45 -10 -45 -90 z" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-width="6"/><path d="M485 210 v70 M455 282 h60" stroke="${C.roseDeep}" stroke-width="6" stroke-linecap="round"/>` +
  bloom(300, 400, 32, C.rose, C.champagne);
HERO_ART['does-alcohol-cause-cancer'] = () =>
  `<path d="M120 120 h100 q0 90 -50 100 q-50 -10 -50 -100 z" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-width="7"/><path d="M170 220 v90 M135 312 h70" stroke="${C.roseDeep}" stroke-width="7" stroke-linecap="round"/>` +
  `<rect x="290" y="90" width="260" height="260" rx="26" fill="#fff" stroke="${C.line}" stroke-width="4"/>` +
  [60, 105, 150, 205].map((h, i) => `<rect x="${315 + i * 58}" y="${330 - h}" width="40" height="${h}" rx="10" fill="${[C.sage, C.champagne, C.rose, C.roseDeep][i]}"/>`).join('') +
  `<path d="M470 150 q30 -20 50 10 q10 22 -20 36 q-24 -6 -30 -46 z" fill="${C.plumTint}" stroke="${C.plumSoft}" stroke-width="5"/><path d="M500 186 v34" stroke="${C.plumSoft}" stroke-width="6" stroke-linecap="round"/>` +
  bloom(190, 420, 30, C.rose, C.champagne);
HERO_ART['alcoholic-ketoacidosis'] = () =>
  `<rect x="130" y="60" width="100" height="150" rx="22" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><rect x="146" y="120" width="68" height="76" rx="12" fill="${C.sageTint}"/><path d="M180 210 v90 q0 20 20 20 h40" fill="none" stroke="${C.plumSoft}" stroke-width="6" stroke-linecap="round"/><circle cx="250" cy="320" r="8" fill="${C.sage}"/>` +
  `<circle cx="440" cy="170" r="76" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><path d="M440 118 v56 l-30 22" fill="none" stroke="${C.plum}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<circle cx="360" cy="380" r="64" fill="#fff" stroke="${C.line}" stroke-width="5"/><path d="M330 380 h60" stroke="${C.line}" stroke-width="5"/>` +
  `<path d="M300 60 l50 90 h-100 z" fill="${C.champagne}" stroke="${C.roseDeep}" stroke-width="6" stroke-linejoin="round"/><path d="M300 90 v30" stroke="${C.plum}" stroke-width="8" stroke-linecap="round"/><circle cx="300" cy="136" r="5" fill="${C.plum}"/>` +
  bloom(500, 420, 30, C.rose, C.champagne);
SINGLE['alcohol-poisoning-symptoms-act'] = () => cardFigure('aps', 'Alcohol poisoning in three lines', 'What to do if you suspect an alcohol overdose.',
  [['Call 911', 'As soon as you suspect it. Do not wait for every symptom. A person who has passed out can die.', C.roseTint, C.roseDeep],
   ['Stay and turn them', 'Do not leave them alone. If unconscious, roll them onto one side with an ear toward the ground.', C.sageTint, C.sage],
   ['Skip the myths', 'Cold showers, coffee and walking do not reverse it. Do not let them sleep it off.', C.champagne, C.sageDeep]],
  'Source: NIAAA, Understanding the Dangers of Alcohol Overdose. Not medical advice.',
  'Three cards: call 911 as soon as you suspect alcohol poisoning; stay with the person and roll them onto their side if they are unconscious; cold showers, coffee and walking do not help');
SINGLE['gabapentin-for-alcohol-trial'] = () => barChart('gat', 'Gabapentin beat placebo, in a small trial', 'Share of adults over 16 weeks. Anton et al., JAMA Internal Medicine 2020.',
  [['No heavy drinking: gabapentin', 27, '27%', C.sage], ['No heavy drinking: placebo', 9, '9%', C.line], ['Abstinent: gabapentin', 18, '18%', C.sage], ['Abstinent: placebo', 4, '4%', C.line]], 34,
  '90 evaluable adults with alcohol use disorder and recent withdrawal symptoms; gabapentin up to 1,200 mg a day.',
  'Bar chart of a 2020 trial: no heavy drinking days in 27% on gabapentin versus 9% on placebo, and total abstinence in 18% versus 4%');
SINGLE['sinclair-method-evidence'] = () => barChart('sme', 'The strongest result came with coping skills', 'No relapse to heavy drinking over 32 weeks. Heinälä et al., 2001.',
  [['Naltrexone + coping skills', 27, '27%', C.sage], ['Placebo + coping skills', 3, '3%', C.line]], 34,
  '121 non-abstinent outpatients; medication daily for 12 weeks, then only when craving. No benefit over placebo with supportive therapy alone.',
  'Bar chart from a 2001 trial: 27% of people on naltrexone with coping-skills therapy had no relapse to heavy drinking over 32 weeks versus 3% on placebo');
SINGLE['does-alcohol-cause-cancer-absolute'] = () => barChart('dac', 'Each daily drink adds a few cases per 100', 'Alcohol-related cancers per 100 people. Surgeon General advisory, via the National Cancer Institute.',
  [['Women, under 1 drink a week', 17, 'about 17', C.line], ['Women, 1 drink a day', 19, 'about 19', C.rose], ['Women, 2 drinks a day', 22, 'about 22', C.roseDeep], ['Men, under 1 drink a week', 10, '10', C.line], ['Men, 1 drink a day', 11, '11', C.sage], ['Men, 2 drinks a day', 13, '13', C.sageDeep]], 26,
  'Australian data recalculated for US standard drinks (14 g of alcohol). These are absolute risks, not relative risks.',
  'Bar chart of alcohol-related cancers per 100 people: women about 17 at under one drink a week, 19 at one a day and 22 at two a day; men 10, 11 and 13');
SINGLE['alcoholic-ketoacidosis-signs'] = () => cardFigure('aka', 'Alcoholic ketoacidosis in three lines', 'A serious complication of very heavy drinking with little food.',
  [['Who gets it', 'Most often a malnourished person who drinks large amounts of alcohol every day.', C.champagne, C.sageDeep],
   ['What you notice', 'Vomiting, abdominal pain, deep fast breathing, confusion, fatigue, dehydration.', C.sageTint, C.sage],
   ['What to do', 'Seek emergency care. Treatment is in hospital, often intensive care, with IV fluids.', C.roseTint, C.roseDeep]],
  'Sources: MedlinePlus (reviewed May 2025); Sidlak 2026. Not medical advice.',
  'Three cards: alcoholic ketoacidosis follows very heavy drinking with little food; symptoms include vomiting, abdominal pain and deep fast breathing; it needs emergency hospital care');


/* ------------------------------------------------------------------ wave 9 */
HERO_ART['alcohol-and-diabetes'] = () =>
  `<rect x="90" y="140" width="190" height="250" rx="30" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><rect x="112" y="170" width="146" height="90" rx="14" fill="${C.sageTint}"/>` +
  txt(185, 232, '96', { size: 52, anchor: 'middle', font: SERIF, fill: C.sageDeep }) +
  `<circle cx="185" cy="320" r="26" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-width="5"/><path d="M185 380 q0 40 -30 60" fill="none" stroke="${C.plumSoft}" stroke-width="5" stroke-linecap="round"/>` +
  `<path d="M360 130 h100 q0 90 -50 100 q-50 -10 -50 -100 z" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-width="7"/><path d="M410 230 v90 M375 322 h70" stroke="${C.roseDeep}" stroke-width="7" stroke-linecap="round"/>` +
  `<ellipse cx="450" cy="400" rx="80" ry="30" fill="#fff" stroke="${C.line}" stroke-width="5"/><circle cx="420" cy="396" r="14" fill="${C.sage}"/><circle cx="460" cy="392" r="12" fill="${C.champagne}"/>` +
  bloom(300, 460, 28, C.rose, C.champagne);
HERO_ART['paws-alcohol'] = () =>
  `<circle cx="450" cy="150" r="76" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><path d="M450 98 v54 l30 22" fill="none" stroke="${C.plum}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M70 400 C150 380 180 300 260 290 C340 280 360 240 420 230 C470 222 500 200 540 190" fill="none" stroke="${C.sage}" stroke-width="9" stroke-linecap="round"/>` +
  [[90, 392], [190, 330], [290, 288], [400, 238], [520, 196]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.sageDeep}"/>`).join('') +
  `<rect x="90" y="90" width="130" height="150" rx="20" fill="#fff" stroke="${C.line}" stroke-width="5"/><path d="M115 130 h80 M115 160 h80 M115 190 h50" stroke="${C.plumSoft}" stroke-width="6" stroke-linecap="round"/>` +
  bloom(300, 470, 30, C.rose, C.champagne);
HERO_ART['alcohol-tolerance'] = () =>
  [0, 1, 2, 3].map((i) => { const h = 80 + i * 36, x = 70 + i * 82; return `<path d="M${x} ${330 - h} h62 l-6 ${h} q-1 12 -13 12 h-24 q-12 0 -13 -12 z" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-width="5" opacity="${0.6 + i * 0.13}"/><path d="M${x + 5} ${330 - h * 0.6} h52 l-4 ${h * 0.6} q-1 8 -9 8 h-26 q-8 0 -9 -8 z" fill="${C.rose}" opacity="${0.5 + i * 0.12}"/>`; }).join('') +
  `<path d="M60 350 h340" stroke="${C.line}" stroke-width="8" stroke-linecap="round"/>` +
  `<rect x="440" y="110" width="110" height="250" rx="22" fill="#fff" stroke="${C.plumSoft}" stroke-width="6"/><rect x="487" y="140" width="16" height="190" rx="8" fill="${C.line}"/><rect x="487" y="210" width="16" height="120" rx="8" fill="${C.roseDeep}"/><circle cx="495" cy="205" r="15" fill="${C.champagne}" stroke="${C.champagneDeep}" stroke-width="4"/>` +
  `<path d="M70 410 h340" stroke="${C.sage}" stroke-width="8" stroke-linecap="round"/>` +
  bloom(300, 470, 28, C.rose, C.champagne);
HERO_ART['how-to-taper-off-alcohol'] = () =>
  `<path d="M120 90 h140 l-14 270 q-1 20 -21 20 h-70 q-20 0 -21 -20 z" fill="#fff" stroke="${C.plumSoft}" stroke-width="7"/><path d="M128 190 h124 l-8 160 q0 14 -14 14 h-80 q-14 0 -14 -14 z" fill="${C.roseTint}"/>` +
  [150, 210, 270, 330].map((y, i) => `<path d="M270 ${y} h${40 - i * 8}" stroke="${C.plumSoft}" stroke-width="4" stroke-linecap="round"/>`).join('') +
  `<path d="M340 120 L540 300" stroke="${C.sage}" stroke-width="9" stroke-linecap="round"/><path d="M340 120 h60 M340 120 v60" stroke="${C.sage}" stroke-width="0"/>` +
  [[340, 120], [400, 168], [460, 222], [520, 284]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${C.sageDeep}"/>`).join('') +
  `<rect x="400" y="340" width="140" height="80" rx="40" fill="${C.roseDeep}"/>` + txt(470, 392, 'help', { size: 30, anchor: 'middle', font: SERIF, fill: '#fff' }) +
  bloom(200, 450, 28, C.rose, C.champagne);
HERO_ART['alcohol-and-gout'] = () =>
  `<path d="M90 110 h100 l-10 40 q40 20 40 80 v120 q0 20 -20 20 h-120 q-20 0 -20 -20 v-120 q0 -60 40 -80 z" fill="${C.champagne}" stroke="${C.plumSoft}" stroke-width="6"/><rect x="110" y="170" width="100" height="40" rx="10" fill="#fff" opacity="0.7"/>` +
  `<path d="M300 110 h80 q0 90 -40 100 q-40 -10 -40 -100 z" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-width="6"/><path d="M340 210 v60 M312 272 h56" stroke="${C.roseDeep}" stroke-width="6" stroke-linecap="round"/>` +
  `<rect x="400" y="170" width="140" height="190" rx="22" fill="#fff" stroke="${C.line}" stroke-width="5"/>` +
  [60, 90, 120, 150].map((h, i) => `<rect x="${418 + i * 28}" y="${340 - h}" width="20" height="${h}" rx="8" fill="${[C.sage, C.champagne, C.rose, C.roseDeep][i]}"/>`).join('') +
  bloom(240, 440, 28, C.rose, C.champagne);
SINGLE['alcohol-and-diabetes-low-sugar'] = () => cardFigure('adl', 'Why a drink can drop your sugar', 'Alcohol and diabetes, in three lines.',
  [['The liver pauses', 'While it breaks down alcohol, your liver stops releasing glucose, so blood sugar can drop.', C.roseTint, C.roseDeep],
   ['It lasts for hours', 'The low-sugar risk stays for hours after the last drink, including overnight.', C.champagne, C.sageDeep],
   ['Food and checks', 'Drink only with food, and check glucose before bed. Ask your provider about your medicines.', C.sageTint, C.sage]],
  'Source: MedlinePlus, Diabetes and alcohol. Not medical advice.',
  'Three cards: alcohol makes the liver stop releasing glucose so blood sugar can drop; the low-sugar risk lasts for hours after the last drink; drink only with food and check your glucose before bed');
SINGLE['paws-alcohol-craving'] = () => barChart('pcr', 'Craving falls fastest in the first month', 'Average craving score after stopping. Lower is better. Gallus et al., 2023.',
  [['At the start', 24.2, '24.2', C.roseDeep], ['After 1 week', 18.8, '18.8', C.rose], ['After 1 month', 10.3, '10.3', C.champagne], ['After 3 months', 9.7, '9.7', C.sage]], 28,
  'Obsessive Compulsive Drinking Scale, pooled from 102 studies. Sleep scores stayed about the same over the same period.',
  'Bar chart of average craving scores after stopping drinking: 24.2 at the start, 18.8 after one week, 10.3 after one month and 9.7 after three months');
SINGLE['alcohol-tolerance-signs'] = () => cardFigure('ats', 'Tolerance in three lines', 'What needing more alcohol means.',
  [['It takes more', 'Needing markedly more alcohol for the same effect, or feeling much less from the same amount.', C.champagne, C.sageDeep],
   ['It is a criterion', 'One of 11 criteria doctors use to diagnose alcohol use disorder, with withdrawal and craving.', C.sageTint, C.sage],
   ['Not protection', 'It can change how drunk you feel, not whether alcohol can harm you or cause an overdose.', C.roseTint, C.roseDeep]],
  'Sources: American Family Physician 2021, NIAAA. Not medical advice.',
  'Three cards: tolerance means needing more alcohol for the same effect; it is one of 11 diagnostic criteria for alcohol use disorder; it does not protect you from overdose or long-term harm');
SINGLE['how-to-taper-off-alcohol-guidance'] = () => cardFigure('hta', 'Taper guidance in three lines', 'What published NHS guidance stresses.',
  [['Check risk first', 'Over 15 UK units a day, past withdrawal, or drinking soon after waking: plan with a doctor.', C.champagne, C.sageDeep],
   ['Go gradually', 'Reduce at a pace that causes no symptoms. If symptoms appear, slow down or go back up and ask for help.', C.sageTint, C.sage],
   ['Know the red flags', 'Seizure, confusion, hallucinations, double vision or unsteadiness: call an ambulance.', C.roseTint, C.roseDeep]],
  'Sources: University Hospitals Sussex NHS, NHS Borders. Not medical advice and not a schedule.',
  'Three cards: check whether you are at risk of withdrawal before you start; reduce gradually and slow down or go back up if symptoms appear; call an ambulance for a seizure, confusion or hallucinations');
SINGLE['alcohol-and-gout-dose'] = () => barChart('agd', 'More alcohol, more gout risk', 'Risk of gout compared with not drinking. Choi et al., The Lancet 2004.',
  [['10 to 15 g a day', 1.32, '1.32 times', C.champagne], ['15 to 30 g a day', 1.49, '1.49 times', C.rose], ['30 to 50 g a day', 1.96, '1.96 times', C.roseDeep], ['50 g or more a day', 2.53, '2.53 times', C.plum]], 3,
  '47,150 men followed for 12 years. One US standard drink is 14 g of alcohol. The lowest band could be chance.',
  'Bar chart of gout risk compared with not drinking: 1.32 times at 10 to 15 grams of alcohol a day, 1.49 at 15 to 30 grams, 1.96 at 30 to 50 grams and 2.53 at 50 grams or more');

/* ---- 2026-11-13: wave 14 (emotional sobriety, recovery quotes, symbols, alternatives, reasons, sober buddy) */
const circleTri = (cx, cy, r, col = C.plum, w = 8) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}"/><path d="M${cx} ${cy - r * 0.86} L${cx + r * 0.745} ${cy + r * 0.43} L${cx - r * 0.745} ${cy + r * 0.43} Z" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`;
const butterfly = (cx, cy, k = 1, f1 = C.rose, f2 = C.roseTint) => `<g transform="translate(${cx} ${cy}) scale(${k})"><ellipse cx="-30" cy="-22" rx="30" ry="36" fill="${f1}" transform="rotate(-25 -30 -22)"/><ellipse cx="30" cy="-22" rx="30" ry="36" fill="${f1}" transform="rotate(25 30 -22)"/><ellipse cx="-22" cy="26" rx="20" ry="24" fill="${f2}" stroke="${f1}" stroke-width="4" transform="rotate(20 -22 26)"/><ellipse cx="22" cy="26" rx="20" ry="24" fill="${f2}" stroke="${f1}" stroke-width="4" transform="rotate(-20 22 26)"/><rect x="-5" y="-40" width="10" height="84" rx="5" fill="${C.plum}"/><path d="M-3 -40 q-12 -18 -20 -22 M3 -40 q12 -18 20 -22" stroke="${C.plum}" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const lotus = (cx, cy, k = 1) => `<g transform="translate(${cx} ${cy}) scale(${k})">${[-60, -30, 0, 30, 60].map((a) => `<path d="M0 30 q-22 -40 0 -78 q22 38 0 78 z" fill="${a === 0 ? C.rose : C.roseTint}" stroke="${C.roseDeep}" stroke-width="3" transform="rotate(${a} 0 30)"/>`).join('')}<path d="M-56 38 q56 22 112 0" stroke="${C.sageDeep}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const phoenix = (cx, cy, k = 1) => `<g transform="translate(${cx} ${cy}) scale(${k})"><path d="M0 50 q-50 -20 -60 -70 q30 20 40 10 q-20 -30 -5 -60 q15 25 25 25 q10 0 25 -25 q15 30 -5 60 q10 10 40 -10 q-10 50 -60 70 z" fill="${C.champagne}" stroke="${C.champagneDeep}" stroke-width="4" stroke-linejoin="round"/><path d="M0 50 v-40" stroke="${C.champagneDeep}" stroke-width="4" stroke-linecap="round"/></g>`;
const semicolon = (cx, cy, size = 120, fill = C.plum) => txt(cx, cy + size * 0.32, ';', { size, anchor: 'middle', font: SERIF, fill });
const miniChip = (cx, cy, r, f = '#E5757A', e = '#B5484E', label = '30 d') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${e}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.9}" fill="${f}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.76}" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="2" stroke-dasharray="2 7"/>${txt(cx, cy + r * 0.15, label, { size: r * 0.42, anchor: 'middle', font: SERIF, fill: '#fff' })}`;
const bubble = (x, y, w, text, fill, ink, tailLeft = true) => `<rect x="${x}" y="${y}" width="${w}" height="54" rx="22" fill="${fill}"/><path d="M${tailLeft ? x + 18 : x + w - 18} ${y + 50} l${tailLeft ? -10 : 10} 16 l${tailLeft ? 22 : -22} -12 z" fill="${fill}"/>${txt(x + 20, y + 35, text, { size: 18, fill: ink, weight: 700 })}`;
const head = (s, id, title, sub) => s + txt(70, 90, title, { size: 40, font: SERIF, fill: C.plum }) + txt(70, 130, sub, { size: 20, fill: C.inkSoft, weight: 600 });

HERO_ART['emotional-sobriety'] = () =>
  `<path d="M30 250 q35 -110 70 0 t70 0 q30 -70 60 0 t60 0 q25 -30 50 0 t50 0 q20 -10 40 0 t40 0 h80" fill="none" stroke="${C.roseDeep}" stroke-width="10" stroke-linecap="round"/>` +
  `<path d="M30 250 q35 -110 70 0 t70 0" fill="none" stroke="${C.plum}" stroke-width="3" opacity="0.25" transform="translate(0 16)"/>` +
  txt(70, 120, 'storm', { size: 22, fill: C.roseDeep, weight: 800 }) + txt(480, 200, 'calm', { size: 22, fill: C.sageDeep, weight: 800 }) +
  tree(30, 380, 240, 200) + bloom(100, 430, 34, C.rose, C.champagne);
HERO_ART['recovery-quotes'] = () =>
  `<rect x="60" y="80" width="300" height="340" rx="26" fill="#fff" stroke="${C.plumTint}" stroke-width="6" transform="rotate(-6 210 250)"/>` + txt(110, 240, '“', { size: 180, font: SERIF, fill: C.rose }) +
  `<rect x="250" y="120" width="300" height="320" rx="26" fill="${C.plum}" transform="rotate(5 400 280)"/>` +
  [['One day', 220], ['at a', 262], ['time.', 304]].map(([l, y]) => txt(300, y, l, { size: 38, font: SERIF, fill: '#fff' })).join('') +
  bloom(110, 460, 36, C.rose, C.champagne);
HERO_ART['sobriety-symbols'] = () =>
  circleTri(300, 250, 110, C.plum, 10) +
  butterfly(110, 120, 0.9) + lotus(500, 130, 0.8) + txt(110, 430, ';', { size: 130, anchor: 'middle', font: SERIF, fill: C.plumSoft }) + tree(14, 420, 340, 150) +
  bloom(300, 470, 26, C.rose, C.champagne);
HERO_ART['alcohol-alternatives'] = () =>
  tall(150, 440, '#CFE6F0', 280, 120) +
  `<path d="M300 300 h130 v90 q0 50 -50 50 h-30 q-50 0 -50 -50 z" fill="#fff" stroke="${C.plum}" stroke-width="7"/><path d="M430 320 q40 0 40 30 q0 30 -40 30" fill="none" stroke="${C.plum}" stroke-width="7"/><rect x="312" y="318" width="106" height="20" rx="8" fill="${C.champagne}"/>` +
  [0, 1, 2].map((i) => `<path d="M${330 + i * 30} 285 q-10 -20 0 -40 q10 -20 0 -40" fill="none" stroke="${C.plumTint}" stroke-width="5" stroke-linecap="round"/>`).join('') +
  glass(500, 450, C.rose, C.plum, 0.62) + bloom(70, 470, 28, C.rose, C.champagne);
HERO_ART['reasons-to-stay-sober'] = () =>
  `<rect x="110" y="70" width="380" height="390" rx="22" fill="#fff" stroke="${C.line}" stroke-width="4" transform="rotate(-3 300 265)"/><circle cx="300" cy="78" r="14" fill="${C.roseDeep}"/>` +
  txt(150, 160, 'My reasons', { size: 40, font: SERIF, fill: C.plum }) +
  [0, 1, 2].map((i) => `<circle cx="168" cy="${228 + i * 72}" r="20" fill="${[C.sage, C.rose, C.champagne][i]}"/>${txt(168, 236 + i * 72, String(i + 1), { size: 22, anchor: 'middle', font: SERIF, fill: '#fff' })}<line x1="205" y1="${236 + i * 72}" x2="${440 - i * 40}" y2="${236 + i * 72}" stroke="${C.plumTint}" stroke-width="7" stroke-linecap="round"/>`).join('') +
  `<path d="M500 420 C470 395 462 372 478 360 C490 351 500 360 500 368 C500 360 510 351 522 360 C538 372 530 395 500 420 z" fill="${C.roseDeep}"/>` + bloom(90, 450, 30, C.rose, C.champagne);
HERO_ART['sober-buddy'] = () =>
  [[60, 'You up?', 'here, with you'], [340, '', '']].map(([x]) => `<rect x="${x}" y="60" width="200" height="400" rx="32" fill="${C.plum}"/><rect x="${x + 12}" y="78" width="176" height="364" rx="22" fill="${C.petal}"/>`).join('') +
  bubble(84, 130, 150, 'Rough night.', C.plumTint, C.plum) + bubble(364, 210, 150, 'Here. Call?', C.sageTint, C.sageDeep, false) +
  bubble(84, 290, 150, 'Yes please', C.plumTint, C.plum) + bubble(364, 370, 150, 'Ringing now', C.sageTint, C.sageDeep, false) +
  `<path d="M270 260 q30 -30 60 0" fill="none" stroke="${C.rose}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 12"/>` + bloom(300, 480, 26, C.rose, C.champagne);

SINGLE['emotional-sobriety-vs-dry-drunk'] = () => {
  let s = head(bg(1200, 675, 'esd'), 'esd', 'Dry drunk vs emotional sobriety', 'Both are sober. The difference is what happens with the feelings.');
  const rows = [['Drinking', 'No', 'No'], ['Cravings', 'Fought with willpower', 'Noticed, ridden out'], ['Moods', 'Swing hard, fine or awful', 'Come and go'], ['Old escapes', 'Swapped for scrolling, shopping', 'Small kind habits instead'], ['Hard moments', 'Blames others', 'Names the feeling, owns her part']];
  s += txt(560, 200, 'Dry drunk', { size: 28, anchor: 'middle', font: SERIF, fill: C.roseDeep }) + txt(900, 200, 'Emotional sobriety', { size: 28, anchor: 'middle', font: SERIF, fill: C.sageDeep });
  rows.forEach(([l, a, b], i) => {
    const y = 222 + i * 74;
    s += `<rect x="70" y="${y}" width="1060" height="62" rx="18" fill="${i % 2 ? C.petal : '#fff'}" stroke="${C.line}" stroke-width="2"/>`;
    s += txt(95, y + 40, l, { size: 22, weight: 800, fill: C.plumSoft }) + txt(560, y + 40, a, { size: 20, anchor: 'middle', weight: 700 }) + txt(900, y + 40, b, { size: 20, anchor: 'middle', weight: 700, fill: C.sageDeep });
  });
  s += wordmark(80, 640);
  return svg(1200, 675, s, 'Two columns comparing a dry drunk with emotional sobriety across drinking, cravings, moods, old escapes and hard moments');
};
SINGLE['emotional-sobriety-daily-practice'] = () => cardFigure('esp', 'Emotional sobriety in five minutes', 'Once a day, or whenever a feeling hits hard.',
  [['1 Name it', 'One word: angry, lonely, flat, scared.', C.roseTint, C.roseDeep],
   ['2 Rate it', 'From 1 to 10. Watch it fall.', '#FBF1DA', C.champagneDeep],
   ['3 The need', 'Hungry, angry, lonely or tired?', C.sageTint, C.sage],
   ['4 One kind act', 'Eat, rest, text, walk.', C.plumTint, C.plumSoft],
   ['5 One line', 'What happened, what helped.', '#fff', C.line]],
  'Emotional literacy, turning feelings into words, is the core skill in Tian Dayton’s Emotional Sobriety (2007).',
  'Five cards: name the feeling, rate it from 1 to 10, check hungry angry lonely or tired, do one kind thing, write one line');
SINGLE['recovery-quotes-craving-card'] = () => quoteCard(['A craving is loud.', 'It is not', 'in charge.'], C.sageTint, C.sageDeep, 'A craving is loud. It is not in charge.');
SINGLE['recovery-quotes-slip-card'] = () => quoteCard(['I am not back', 'at the start. I am', 'back at the decision.'], C.plum, '#fff', 'I am not back at the start. I am back at the decision.');
SINGLE['recovery-quotes-milestone-card'] = () => quoteCard(['A year ago this', 'was a hope. Today', 'it is a habit.'], C.roseTint, C.plum, 'A year ago this was a hope. Today it is a habit.');
SINGLE['sobriety-symbols-meanings'] = () => {
  let s = head(bg(1200, 675, 'ssm'), 'ssm', 'Sobriety symbols and what they mean', 'Only the circle and triangle has a meaning set out by AA. The rest are popular readings.');
  const cells = [
    [circleTri(0, 0, 52, C.plum, 7), 'Circle and triangle', 'Recovery, unity, service'],
    [miniChip(0, 0, 52), 'Chip', 'Time sober'],
    [butterfly(0, 6, 0.85), 'Butterfly', 'Change'],
    [lotus(0, 8, 0.85), 'Lotus', 'Clean out of mud'],
    [phoenix(0, 0, 0.85), 'Phoenix', 'Rising again'],
    [semicolon(0, -14, 140, C.plumSoft), 'Semicolon', 'The story goes on'],
    [`<rect x="-70" y="-30" width="140" height="60" rx="14" fill="#fff" stroke="${C.plumTint}" stroke-width="4"/>` + txt(0, 10, 'XIII·XI', { size: 26, anchor: 'middle', font: SERIF, fill: C.plum }), 'Sobriety date', 'Your own start'],
    [tree(60, -60, -66, 120), 'Tree', 'Slow growth'],
  ];
  cells.forEach(([art, name, mean], i) => {
    const x = 70 + (i % 4) * 268, y = 165 + Math.floor(i / 4) * 225;
    s += `<rect x="${x}" y="${y}" width="248" height="205" rx="24" fill="${i === 0 ? C.plumTint : '#fff'}" stroke="${C.line}" stroke-width="3"/>`;
    s += `<g transform="translate(${x + 124} ${y + 78})">${art}</g>`;
    s += txt(x + 124, y + 160, name, { size: 22, anchor: 'middle', font: SERIF, fill: C.plum }) + txt(x + 124, y + 188, mean, { size: 17, anchor: 'middle', fill: C.inkSoft, weight: 700 });
  });
  s += wordmark(80, 655);
  return svg(1200, 675, s, 'Eight sobriety symbols with meanings: circle and triangle, chip, butterfly, lotus, phoenix, semicolon, sobriety date and tree');
};
SINGLE['aa-circle-triangle-history'] = () => {
  let s = head(bg(1200, 675, 'act'), 'act', 'The AA circle and triangle, 1955 to today', 'From AA’s Box 4-5-9 newsletter (August–September 1993) and aa.org.');
  s += `<g transform="translate(1040 90)">${circleTri(0, 0, 44, C.plum, 6)}</g>`;
  s += `<line x1="120" y1="370" x2="1080" y2="370" stroke="${C.plumTint}" stroke-width="12" stroke-linecap="round"/>`;
  [['1955', 'Accepted as AA’s symbol', 'and registered as a mark', C.sage], ['1986', 'AA asks outside firms', 'to stop using it', C.champagneDeep], ['1993', 'AA lets go of it', 'as a legal mark', C.rose], ['Today', 'No official AA use;', 'members still wear it', C.plum]].forEach(([yr, a, b, col], i) => {
    const x = 160 + i * 290;
    s += `<circle cx="${x}" cy="370" r="30" fill="${col}" stroke="#fff" stroke-width="6"/>` + txt(x, 300, yr, { size: 40, anchor: 'middle', font: SERIF, fill: C.plum });
    s += txt(x, 450, a, { size: 21, anchor: 'middle', weight: 800 }) + txt(x, 482, b, { size: 21, anchor: 'middle', weight: 600, fill: C.inkSoft });
  });
  s += txt(70, 570, 'Bill W.: the circle stands for the whole world of AA; the triangle for Recovery, Unity and Service.', { size: 19, fill: C.inkSoft, weight: 600 });
  s += wordmark(80, 640);
  return svg(1200, 675, s, 'Timeline of the AA circle and triangle: adopted and registered in 1955, enforcement from 1986, legal protection given up in 1993, no official AA use today');
};
SINGLE['alcohol-alternatives-by-moment'] = () => {
  let s = head(bg(1200, 675, 'aam'), 'aam', 'What to drink instead, moment by moment', 'Match the swap to the job the drink used to do.');
  [['After work', 'Sparkling water, lime', C.sageTint, C.sage], ['With dinner', 'NA wine or beer, if safe for you', C.roseTint, C.rose], ['Friday night', 'A real mocktail', '#FBF1DA', C.champagneDeep], ['At a party', 'Soda and lime', C.plumTint, C.plumSoft], ['Stressed', 'Hot drink, then a walk', C.sageTint, C.sageDeep], ['Nightcap', 'Chamomile tea', C.roseTint, C.roseDeep]].forEach(([m, d, f, st], i) => {
    const x = 70 + (i % 3) * 360, y = 170 + Math.floor(i / 3) * 210;
    s += `<rect x="${x}" y="${y}" width="340" height="190" rx="24" fill="${f}" stroke="${st}" stroke-width="4"/>`;
    s += txt(x + 28, y + 58, m, { size: 30, font: SERIF, fill: C.plum }) + `<path d="M${x + 28} ${y + 92} h40 l-12 -10 m12 10 l-12 10" stroke="${st}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    wrap(d, 22).forEach((l, j) => { s += txt(x + 84, y + 100 + j * 30, l, { size: 22, weight: 700 }); });
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Six swaps: after work sparkling water with lime, with dinner non-alcoholic wine or beer, Friday a mocktail, at a party soda and lime, stressed a hot drink and a walk, nightcap chamomile tea');
};
SINGLE['non-alcoholic-vs-alcohol-free-labels'] = () => cardFigure('nal', 'Non-alcoholic vs alcohol-free', 'What US beer labels are allowed to mean.',
  [['Alcohol free, 0.0%', 'No alcohol at all. The only label that means zero.', C.sageTint, C.sage],
   ['Non-alcoholic', 'Less than 0.5% alcohol by volume. Small, but not zero.', '#FBF1DA', C.champagneDeep],
   ['Kombucha', 'Can reach 0.5% or more in the bottle. Then it counts as alcohol.', C.roseTint, C.roseDeep]],
  'Sources: 27 CFR 7.65 (malt beverage labels); TTB guidance on kombucha. Wine and spirits follow other rules.',
  'Three cards: alcohol free 0.0 percent means none; non-alcoholic means less than 0.5 percent; kombucha can reach 0.5 percent or more and then counts as alcohol');
SINGLE['reasons-to-stay-sober-decision-matrix'] = () => {
  let s = head(bg(1200, 675, 'rdm'), 'rdm', 'A decision matrix for the next drink', 'From relapse-prevention therapy (Marlatt). Fill in your own on a calm day.');
  s += txt(520, 195, 'Right away', { size: 24, anchor: 'middle', font: SERIF, fill: C.plum }) + txt(900, 195, 'Later', { size: 24, anchor: 'middle', font: SERIF, fill: C.plum });
  [['Drink', ['Relief, warmth', 'an easier evening'], ['Hangover, guilt, poor sleep,', 'money, the count resets'], C.roseTint, C.roseDeep], ['Stay sober', ['A hard hour,', 'an awkward moment'], ['Better sleep, trust,', 'savings, the next milestone'], C.sageTint, C.sageDeep]].forEach(([n, a, b, f, st], r) => {
    const y = 220 + r * 180;
    s += txt(95, y + 95, n, { size: 30, font: SERIF, fill: st });
    [[a, 340], [b, 720]].forEach(([lines, x]) => { s += `<rect x="${x}" y="${y}" width="360" height="160" rx="22" fill="${f}" stroke="${st}" stroke-width="4"/>` + lines.map((l, j) => txt(x + 180, y + 70 + j * 34, l, { size: 22, anchor: 'middle', weight: 700 })).join(''); });
  });
  s += wordmark(80, 645);
  return svg(1200, 675, s, 'Decision matrix: drinking brings relief right away but later a hangover, guilt, poor sleep and a reset count; staying sober is a hard hour right away but later better sleep, trust and savings');
};
SINGLE['my-three-reasons-to-stay-sober'] = () => {
  let s = bg(1200, 675, 'm3r');
  s += `<rect x="180" y="60" width="840" height="540" rx="30" fill="#fff" stroke="${C.line}" stroke-width="4"/>`;
  s += txt(240, 150, 'My three reasons to stay sober', { size: 44, font: SERIF, fill: C.plum });
  s += txt(240, 190, 'One sentence each. Present tense. Read them when it is hard.', { size: 20, fill: C.inkSoft, weight: 600 });
  [0, 1, 2].forEach((i) => {
    const y = 280 + i * 100;
    s += `<circle cx="262" cy="${y - 10}" r="26" fill="${[C.sage, C.rose, C.champagne][i]}"/>` + txt(262, y, String(i + 1), { size: 28, anchor: 'middle', font: SERIF, fill: '#fff' });
    s += `<line x1="310" y1="${y + 8}" x2="960" y2="${y + 8}" stroke="${C.plumTint}" stroke-width="4"/>`;
  });
  s += txt(310, 280, 'I wake up without the 3 am panic.', { size: 26, font: SERIF, fill: C.plumSoft });
  s += bloom(940, 540, 30, C.rose, C.champagne) + wordmark(230, 560);
  return svg(1200, 675, s, 'A card titled My three reasons to stay sober with three numbered lines; the first reads I wake up without the 3 am panic');
};
SINGLE['sober-buddy-agreement'] = () => cardFigure('sba', 'What to agree with a sober buddy', 'Five minutes in the first conversation.',
  [['How we reach', 'Text, call or app, and what if nobody answers.', C.plumTint, C.plumSoft],
   ['When we check in', 'Daily or weekly, even on good days.', C.sageTint, C.sage],
   ['After a slip', 'We tell each other. No lectures.', C.roseTint, C.roseDeep],
   ['What stays private', 'What we share stays between us.', '#FBF1DA', C.champagneDeep]],
  'Our checklist. A buddy is an informal arrangement; agree what suits you both.',
  'Four cards: how we reach each other, when we check in, what happens after a slip, and what stays private');
SINGLE['sober-buddy-apps-compared'] = () => gridCard('Sober buddy apps, side by side', 'US App Store listings, 13 November 2026. All free to download. We make Sober Girl.',
  ['Sober Sidekick', 'Rise Again', 'Sobers', 'Sobr', 'Sober Girl'],
  [['Connects you', ['Community', 'Buddies, calls', 'Invite code', 'Buddy + sponsor', 'No chat']], ['US ratings', ['8,111', '9', '9', '1', 'Private app']], ['Stars', ['4.83', '5.0', '4.56', '5.0', 'Not social']]],
  'Comparison card of five apps by how they connect you and their US App Store ratings: Sober Sidekick 4.83 from 8,111, Rise Again 5.0 from 9, Sobers 4.56 from 9, Sobr 5.0 from 1, and Sober Girl, a private app with no chat');

/* ------------------------------------------------------------------ wave 14 info heroes (2026-11-13)
   Full 1200x630 heroes that answer the query on their own, for the top of the page and Google Images.
   Written as webp under public/sobergirl/pseo/<article.heroImage>.webp; the OG image is the same picture. */
const HERO_INFO = {};
const infoFrame = (id, title, sub, body, foot) => {
  let s = bg(1200, 630, id) + txt(70, 82, title, { size: 44, font: SERIF, fill: C.plum });
  if (sub) s += txt(70, 122, sub, { size: 21, fill: C.inkSoft, weight: 600 });
  s += body + wordmark(80, 598);
  if (foot) s += txt(1130, 598, foot, { size: 15, fill: C.inkSoft, weight: 600, anchor: 'end' });
  return s;
};
HERO_INFO['sober-buddy'] = () => {
  const cols = [['Sober buddy', C.sageTint, C.sageDeep], ['AA sponsor', C.plumTint, C.plum], ['Sober companion', '#FBF1DA', '#9A6F27']];
  const rows = [
    ['Who', ['A peer at a similar stage', 'AA member with longer sobriety', 'A paid helper']],
    ['Cost', ['Free', 'Free', 'Paid, often by the day']],
    ['Rules', ['Whatever you two agree', 'AA’s sponsorship pamphlet', 'Set by the contract']],
    ['Best for', ['Everyday accountability', 'Working an AA program', 'Short, intensive support']],
  ];
  const x0 = 250, cw = 290, gap = 14;
  let b = '';
  cols.forEach(([h, f, ink], i) => {
    const x = x0 + i * (cw + gap);
    b += `<rect x="${x}" y="160" width="${cw}" height="380" rx="24" fill="${i === 0 ? '#fff' : C.petal}" stroke="${i === 0 ? C.sage : C.line}" stroke-width="${i === 0 ? 5 : 3}"/>`;
    b += `<rect x="${x}" y="160" width="${cw}" height="62" rx="24" fill="${f}"/><rect x="${x}" y="196" width="${cw}" height="26" fill="${f}"/>`;
    b += txt(x + cw / 2, 201, h, { size: 26, font: SERIF, fill: ink, anchor: 'middle' });
  });
  rows.forEach(([label, cells], r) => {
    const y = 268 + r * 76;
    b += txt(70, y + 6, label, { size: 22, fill: C.plum, weight: 800 });
    if (r) b += `<line x1="70" y1="${y - 38}" x2="1130" y2="${y - 38}" stroke="${C.line}" stroke-width="2"/>`;
    cells.forEach((c, i) => wrap(c, 24).forEach((l, j, arr) => { b += txt(x0 + i * (cw + gap) + cw / 2, y + 6 + (j - (arr.length - 1) / 2) * 26, l, { size: 20, fill: C.ink, weight: 600, anchor: 'middle' }); }));
  });
  return infoFrame('hsb', 'Sober buddy vs sponsor vs sober companion', 'Three kinds of support, side by side.', b, 'shipailab.com/sobergirl/sober-buddy');
};
HERO_INFO['sobriety-symbols'] = () => {
  const cx = 330, cy = 360, r = 190;
  const A = [cx, cy - r * 0.86], B = [cx + r * 0.745, cy + r * 0.43], D = [cx - r * 0.745, cy + r * 0.43];
  let b = circleTri(cx, cy, r, C.plum, 12);
  const side = (P, Q, nx, ny, label, fill) => {
    const mx = (P[0] + Q[0]) / 2 + nx * 30, my = (P[1] + Q[1]) / 2 + ny * 30;
    const ang = (Math.atan2(Q[1] - P[1], Q[0] - P[0]) * 180) / Math.PI;
    return `<g transform="translate(${mx.toFixed(1)} ${my.toFixed(1)}) rotate(${ang.toFixed(1)})">${txt(0, 8, label, { size: 24, weight: 800, fill, anchor: 'middle', ls: 2 })}</g>`;
  };
  b += side(D, A, -0.866, -0.5, 'RECOVERY', C.roseDeep) + side(A, B, 0.866, -0.5, 'UNITY', C.sageDeep);
  b += txt(cx, B[1] + 42, 'SERVICE', { size: 24, weight: 800, fill: '#9A6F27', anchor: 'middle', ls: 2 });
  const pts = [
    ['Circle', 'the whole world of AA'],
    ['Triangle', 'Recovery, Unity and Service'],
    ['1955', 'adopted at AA’s 20th-anniversary convention'],
    ['1993', 'AA gave up the legal mark'],
  ];
  pts.forEach(([k, v], i) => {
    const y = 200 + i * 96;
    b += `<circle cx="640" cy="${y - 8}" r="9" fill="${[C.plum, C.roseDeep, C.sage, C.champagne][i]}"/>`;
    b += txt(664, y, k, { size: 28, font: SERIF, fill: C.plum });
    wrap(v, 44).forEach((l, j) => { b += txt(664, y + 32 + j * 26, l, { size: 21, fill: C.ink, weight: 600 }); });
  });
  return infoFrame('hsy', 'The AA circle and triangle: what it means', 'Bill W., 1955, as quoted in AA’s Box 4-5-9 (Aug–Sep 1993).', b, 'shipailab.com/sobergirl/sobriety-symbols');
};
const dIcon = {
  tumbler: (x, y) => `<path d="M${x - 34} ${y - 50} h68 l-8 92 h-52 z" fill="${C.petal}" stroke="${C.plum}" stroke-width="5"/><path d="M${x - 30} ${y - 22} h60 l-5 60 h-50 z" fill="#D7EAF2"/><circle cx="${x + 26}" cy="${y - 50}" r="16" fill="${C.sage}"/>${[0, 1, 2].map((i) => `<circle cx="${x - 12 + i * 12}" cy="${y + 20 - i * 14}" r="4" fill="#fff"/>`).join('')}`,
  coupe: (x, y) => `<path d="M${x - 50} ${y - 44} h100 q-6 44 -50 50 q-44 -6 -50 -50 z" fill="${C.roseTint}" stroke="${C.roseDeep}" stroke-width="5"/><path d="M${x} ${y + 6} v34 M${x - 24} ${y + 42} h48" stroke="${C.roseDeep}" stroke-width="5" stroke-linecap="round"/><circle cx="${x + 34}" cy="${y - 48}" r="10" fill="${C.champagne}"/>`,
  bottle: (x, y) => `<path d="M${x - 10} ${y - 70} h20 v26 q22 12 22 36 v58 q0 8 -8 8 h-48 q-8 0 -8 -8 v-58 q0 -24 22 -36 z" fill="${C.champagne}" stroke="${C.champagneDeep}" stroke-width="5"/><rect x="${x - 22}" y="${y - 6}" width="44" height="30" rx="5" fill="#fff"/>${txt(x, y + 15, '0.0', { size: 15, anchor: 'middle', fill: C.plum, weight: 800 })}`,
  iced: (x, y) => `<rect x="${x - 28}" y="${y - 60}" width="56" height="112" rx="8" fill="${C.petal}" stroke="${C.plum}" stroke-width="5"/><rect x="${x - 22}" y="${y - 34}" width="44" height="80" rx="5" fill="#E7B98A"/><rect x="${x - 14}" y="${y - 26}" width="18" height="18" rx="4" fill="#fff" opacity="0.6"/><path d="M${x + 6} ${y - 80} l-6 120" stroke="${C.plum}" stroke-width="5" stroke-linecap="round"/>`,
  mug: (x, y) => `<rect x="${x - 38}" y="${y - 30}" width="66" height="72" rx="12" fill="#fff" stroke="${C.plum}" stroke-width="5"/><path d="M${x + 28} ${y - 14} q26 0 26 22 q0 22 -26 22" fill="none" stroke="${C.plum}" stroke-width="5"/><rect x="${x - 30}" y="${y - 20}" width="50" height="10" rx="5" fill="${C.champagne}"/>${[0, 1, 2].map((i) => `<path d="M${x - 22 + i * 16} ${y - 40} q-8 -12 0 -24 q8 -12 0 -24" fill="none" stroke="${C.inkSoft}" stroke-width="3" opacity="0.5"/>`).join('')}`,
  jar: (x, y) => `<rect x="${x - 34}" y="${y - 54}" width="68" height="104" rx="14" fill="#F3E3C0" stroke="${C.roseDeep}" stroke-width="5"/><rect x="${x - 38}" y="${y - 66}" width="76" height="16" rx="6" fill="${C.roseDeep}"/><path d="M${x - 16} ${y - 4} h32" stroke="${C.roseDeep}" stroke-width="5" stroke-linecap="round"/><path d="M${x} ${y - 20} v32" stroke="${C.roseDeep}" stroke-width="5" stroke-linecap="round" transform="rotate(45 ${x} ${y - 4})"/><path d="M${x} ${y - 20} v32" stroke="${C.roseDeep}" stroke-width="5" stroke-linecap="round" transform="rotate(-45 ${x} ${y - 4})"/>`,
};
HERO_INFO['alcohol-alternatives'] = () => {
  const items = [
    ['tumbler', 'Sparkling water', 'with lime, in your usual glass', C.sageTint, C.sage],
    ['coupe', 'Mocktail', 'for Friday night', C.roseTint, C.roseDeep],
    ['bottle', 'Alcohol-free beer', '0.0%, if it is not a trigger', '#FBF1DA', C.champagneDeep],
    ['iced', 'Iced tea or a shrub', 'while you cook', C.petal, C.line],
    ['mug', 'Herbal tea', 'as a nightcap', C.plumTint, C.plumSoft],
    ['jar', 'Kombucha: careful', 'can reach 0.5% or more', '#fff', C.roseDeep],
  ];
  let b = '';
  items.forEach(([ic, name, note, f, st], i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 70 + col * 360, y = 160 + row * 200;
    b += `<rect x="${x}" y="${y}" width="340" height="182" rx="24" fill="${f}" stroke="${st}" stroke-width="4"${ic === 'jar' ? ' stroke-dasharray="10 8"' : ''}/>`;
    b += dIcon[ic](x + 72, y + 100);
    const nl = wrap(name, 13);
    nl.forEach((l, j) => { b += txt(x + 140, y + 60 + j * 28, l, { size: 24, font: SERIF, fill: C.plum }); });
    wrap(note, 17).forEach((l, j) => { b += txt(x + 140, y + 74 + nl.length * 28 + j * 25, l, { size: 18, fill: C.ink, weight: 600 }); });
  });
  return infoFrame('hal', 'Alcohol alternatives: what to drink instead', 'Match the swap to the moment you used to drink.', b, 'shipailab.com/sobergirl/alcohol-alternatives');
};
HERO_INFO['reasons-to-stay-sober'] = () => {
  const groups = [
    ['Your body', C.sageTint, C.sage, ['Real sleep', 'Lower cancer risk', 'No hangovers']],
    ['Your mind', C.plumTint, C.plumSoft, ['No 3 am dread', 'You remember it all', 'You trust yourself']],
    ['Your people', C.roseTint, C.roseDeep, ['You are fully there', 'They can count on you', 'No more hiding']],
    ['Time and money', '#FBF1DA', C.champagneDeep, ['$2,600 a year at $50 a week', 'Longer evenings', 'You can always drive']],
    ['Future you', '#fff', C.line, ['The count keeps growing', 'Easier than restarting', 'See what next year holds']],
  ];
  const w = 200, gap = 15;
  let b = '';
  groups.forEach(([h, f, st, rs], i) => {
    const x = 70 + i * (w + gap);
    b += `<rect x="${x}" y="160" width="${w}" height="370" rx="24" fill="${f}" stroke="${st}" stroke-width="4"/>`;
    wrap(h, 13).forEach((l, j) => { b += txt(x + 20, 206 + j * 30, l, { size: 25, font: SERIF, fill: C.plum }); });
    let y = 280;
    rs.forEach((r) => {
      b += `<circle cx="${x + 26}" cy="${y - 6}" r="6" fill="${st === C.line ? C.rose : st}"/>`;
      const ls = wrap(r, 15);
      ls.forEach((l, j) => { b += txt(x + 40, y + j * 25, l, { size: 19, fill: C.ink, weight: 600 }); });
      y += ls.length * 25 + 24;
    });
  });
  return infoFrame('hrs', 'Reasons to stay sober', '15 of the 25 in this guide. The ones you write yourself work best.', b, 'shipailab.com/sobergirl/reasons-to-stay-sober');
};
HERO_INFO['emotional-sobriety'] = () => {
  let b = `<rect x="70" y="160" width="1060" height="130" rx="24" fill="#fff" stroke="${C.line}" stroke-width="3"/>`;
  ['Feeling a hard feeling, naming it and riding it out,', 'without a drink or a new escape.'].forEach((l, j) => { b += txt(600, 216 + j * 44, l, { size: 32, font: SERIF, fill: C.plum, anchor: 'middle' }); });
  const rows = [['Not drinking', 'Not needing anything to get through a feeling'], ['Counted in days', 'Shows up in how you handle one hard hour'], ['Starts on day one', 'Grows over months and years']];
  b += `<rect x="70" y="316" width="330" height="48" rx="16" fill="${C.plumTint}"/><rect x="420" y="316" width="710" height="48" rx="16" fill="${C.sageTint}"/>`;
  b += txt(92, 348, 'Physical sobriety', { size: 22, fill: C.plum, weight: 800 }) + txt(442, 348, 'Emotional sobriety', { size: 22, fill: C.sageDeep, weight: 800 });
  rows.forEach(([a, c], i) => {
    const y = 404 + i * 50;
    b += txt(92, y, a, { size: 22, fill: C.ink, weight: 600 }) + `<path d="M360 ${y - 7} h40 m-12 -9 l12 9 l-12 9" stroke="${C.rose}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + txt(442, y, c, { size: 22, fill: C.ink, weight: 600 });
  });
  return infoFrame('hes', 'What is emotional sobriety?', 'The idea comes from Bill W., AA Grapevine, January 1958.', b, 'shipailab.com/sobergirl/emotional-sobriety');
};
HERO_INFO['recovery-quotes'] = () => {
  const qs = [
    ['“We claim spiritual progress rather than spiritual perfection.”', 'Alcoholics Anonymous, Big Book p. 60', C.sageTint, C.sageDeep],
    ['“Fall down seven times, get up eight.”', 'Japanese proverb (nana korobi ya oki)', C.plum, '#fff'],
    ['“Almost everything will work again if you unplug it for a few minutes, including you.”', 'Anne Lamott, 2015', C.roseTint, C.plum],
    ['“A journey of a thousand miles starts with a single step.”', 'Laozi, Tao Te Ching, ch. 64', '#FBF1DA', C.plum],
  ];
  let b = '';
  qs.forEach(([q, who, f, ink], i) => {
    const x = 70 + (i % 2) * 540, y = 155 + Math.floor(i / 2) * 200;
    b += `<rect x="${x}" y="${y}" width="520" height="184" rx="24" fill="${f}"/>`;
    const ls = wrap(q, 34);
    ls.forEach((l, j) => { b += txt(x + 30, y + 52 + j * 34, l, { size: 25, font: SERIF, fill: ink }); });
    b += txt(x + 30, y + 160, who, { size: 17, fill: ink, weight: 700 });
  });
  return infoFrame('hrq', 'Recovery quotes, with real sources', 'Every line in the guide is checked against where it first appeared.', b, 'shipailab.com/sobergirl/recovery-quotes');
};

/* ------------------------------------------------------------------ info heroes for ranking pages (2026-11-13)
   Same rules as wave 14: the picture answers the main query on its own. Facts copied from each page's own tables. */
const para = (x, y, text, max, o = {}, lh = (o.size ?? 20) + 8) => wrap(text, max).map((l, j) => txt(x, y + j * lh, l, { size: 20, fill: C.ink, weight: 600, ...o })).join('');
const nLines = (text, max) => wrap(text, max).length;
const box = (x, y, w, h, f, st = C.line, sw = 3, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${f}" stroke="${st}" stroke-width="${sw}"${extra}/>`;
const pill = (x, y, label, f, ink) => `<rect x="${x}" y="${y}" width="${label.length * 11 + 30}" height="34" rx="17" fill="${f}"/>` + txt(x + 15, y + 23, label, { size: 17, fill: ink, weight: 800 });

HERO_INFO['how-much-alcohol-is-too-much-for-women'] = () => {
  let b = box(70, 160, 430, 175, C.roseTint, C.roseDeep, 4) + txt(100, 205, 'Binge drinking', { size: 26, font: SERIF, fill: C.plum }) + txt(100, 262, '4+ drinks', { size: 48, font: SERIF, fill: C.roseDeep }) + txt(100, 300, 'in about 2 hours', { size: 21, fill: C.ink, weight: 700 });
  b += box(70, 355, 430, 175, '#FBF1DA', C.champagneDeep, 4) + txt(100, 400, 'Heavy drinking', { size: 26, font: SERIF, fill: C.plum }) + txt(100, 457, '4+ a day', { size: 48, font: SERIF, fill: '#9A6F27' }) + txt(100, 495, 'or 8+ drinks in a week', { size: 21, fill: C.ink, weight: 700 });
  b += txt(540, 190, 'The binge line, in real drinks', { size: 24, font: SERIF, fill: C.plum });
  const rows = [['Shots (1.5 oz, 40%)', '4 shots'], ['Small wine (5 oz, 12%)', '4 glasses'], ['Large wine (250 mL)', '3 glasses'], ['Bottle of wine (12%)', '4/5 of a bottle'], ['Cans of beer (5%)', '4 cans'], ['Pints of beer (5%)', '3 pints']];
  rows.forEach(([d, v], i) => { const y = 214 + i * 53; b += `<rect x="540" y="${y}" width="590" height="45" rx="14" fill="${i % 2 ? C.petal : '#fff'}"/>` + txt(560, y + 30, d, { size: 19, fill: C.ink, weight: 600 }) + txt(1112, y + 30, v, { size: 21, fill: C.roseDeep, weight: 800, anchor: 'end' }); });
  return infoFrame('ia1', 'How much alcohol is too much for a woman?', 'NIAAA lines for women. One US standard drink = 14 g of alcohol.', b, 'shipailab.com/sobergirl/how-much-alcohol-is-too-much-for-women');
};
HERO_INFO['alcohol-flush-reaction'] = () => {
  const face = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="92" fill="#F6D7C8" stroke="${C.plum}" stroke-width="5"/><ellipse cx="${cx - 48}" cy="${cy + 22}" rx="30" ry="20" fill="${C.roseDeep}" opacity="0.7"/><ellipse cx="${cx + 48}" cy="${cy + 22}" rx="30" ry="20" fill="${C.roseDeep}" opacity="0.7"/><circle cx="${cx - 30}" cy="${cy - 14}" r="7" fill="${C.plum}"/><circle cx="${cx + 30}" cy="${cy - 14}" r="7" fill="${C.plum}"/><path d="M${cx - 22} ${cy + 46} q22 -14 44 0" fill="none" stroke="${C.plum}" stroke-width="5" stroke-linecap="round"/>`;
  let b = face(180, 400);
  const steps = [['Alcohol', '#fff', C.line], ['Acetaldehyde', C.roseTint, C.roseDeep], ['Acetate', C.sageTint, C.sage]];
  steps.forEach(([t, f, st], i) => { const x = 340 + i * 270; b += box(x, 175, 230, 70, f, st, 4) + txt(x + 115, 220, t, { size: 25, font: SERIF, fill: C.plum, anchor: 'middle' }); if (i < 2) b += `<path d="M${x + 236} 210 h28 m-10 -9 l10 9 l-10 9" stroke="${C.plum}" stroke-width="4" fill="none" stroke-linecap="round"/>`; });
  b += txt(340, 282, 'Acetaldehyde builds up when the ALDH2 enzyme is weak, and the face goes red.', { size: 19, fill: C.roseDeep, weight: 800 });
  const stats = [['about 36%', 'of East Asians flush'], ['540 million', 'people are ALDH2-deficient'], ['Higher risk', 'of esophageal cancer if they drink']];
  stats.forEach(([n, l], i) => { const x = 340 + i * 270; b += box(x, 320, 250, 200, C.petal) + txt(x + 24, 380, n, { size: 34, font: SERIF, fill: C.plum }) + para(x + 24, 420, l, 20, { size: 19 }); });
  return infoFrame('ia2', 'Why your face goes red when you drink', 'The alcohol flush reaction, from a review in PLoS Medicine.', b, 'shipailab.com/sobergirl/alcohol-flush-reaction');
};
HERO_INFO['reframe-app-cost'] = () => {
  let b = box(70, 160, 1060, 96, '#fff', C.line) + txt(100, 220, 'No. Free to download with a 7-day trial, then a subscription.', { size: 30, font: SERIF, fill: C.plum });
  const cards = [['Reframe Access', 'monthly', '$13.99', 'a month', C.roseTint, C.roseDeep], ['Reframe Access', 'yearly', '$79.99', 'a year, about $6.67 a month', C.roseTint, C.roseDeep], ['I Am Sober', 'Sober Plus', '$9.99', 'a month, or $39.99 a year', C.sageTint, C.sage], ['I Am Sober', 'basic', 'Free', 'day tracker and pledge', C.sageTint, C.sage]];
  cards.forEach(([app, plan, p, sub, f, st], i) => { const x = 70 + i * 270; b += box(x, 280, 250, 250, f, st, 4) + txt(x + 24, 322, app, { size: 22, font: SERIF, fill: C.plum }) + txt(x + 24, 350, plan, { size: 18, fill: C.inkSoft, weight: 700 }) + txt(x + 24, 425, p, { size: 54, font: SERIF, fill: C.plum }) + para(x + 24, 465, sub, 22, { size: 18 }); });
  return infoFrame('ia3', 'Is the Reframe app free?', 'US App Store listings, re-checked 30 October 2026. Prices change.', b, 'shipailab.com/sobergirl/reframe-app-cost');
};
const appGrid = (apps, y0 = 160, h = 370) => {
  const n = apps.length, gap = 16, w = (1060 - gap * (n - 1)) / n;
  return apps.map(([name, what, cost, hi], i) => { const x = 70 + i * (w + gap); return box(x, y0, w, h, hi ? C.sageTint : '#fff', hi ? C.sage : C.line, hi ? 5 : 3) + para(x + 20, y0 + 44, name, 13, { size: 25, font: SERIF, fill: C.plum }, 30) + para(x + 20, y0 + 44 + nLines(name, 13) * 30 + 22, what, 17, { size: 18 }, 25) + `<line x1="${x + 20}" y1="${y0 + h - 100}" x2="${x + w - 20}" y2="${y0 + h - 100}" stroke="${C.line}" stroke-width="2"/>` + para(x + 20, y0 + h - 66, cost, 17, { size: 18, fill: C.roseDeep, weight: 800 }, 25); }).join('');
};
HERO_INFO['i-am-sober-alternative'] = () => infoFrame('ia4', 'I Am Sober alternatives, compared', 'What each app is built around, and what it costs. US listings, October 2026.',
  appGrid([['I Am Sober', 'Day tracker with a daily pledge and milestones', 'Free. Plus $9.99 a month'], ['Try Dry', 'Dry days, units and money, to cut down or stop', 'Free, no in-app purchases'], ['Sunflower', 'A sunflower per sober day and an AI sponsor', 'Free download, $8.95 a month'], ['Reframe', 'A 160-day education program', '7-day trial, $79.99 a year'], ['Sober Girl', 'A calm, private tracker for women with a growing tree', 'Core tools free', true]]), 'shipailab.com/sobergirl/i-am-sober-alternative');
HERO_INFO['best-sober-tracker-apps'] = () => infoFrame('ia5', 'Best sober tracker apps in 2026', 'Pick by what you want. US App Store data, 26 October 2026.',
  appGrid([['I Am Sober', 'The biggest community: 4.88 from 189,706 ratings', 'Free, Plus from $9.99'], ['Try Dry', 'Cutting down or a month off', 'Free, no purchases'], ['Reframe', 'A structured 160-day course', '$79.99 a year after trial'], ['Sunflower', 'An AI companion at any hour', 'From $8.95 a month'], ['Sober Girl', 'A quiet, private tracker for women', 'Core tools free', true]]), 'shipailab.com/sobergirl/best-sober-tracker-apps');
HERO_INFO['i-am-sober-vs-reframe'] = () => {
  const rows = [['Approach', 'Day tracker with a daily pledge', '160-day education program'], ['Best for', 'Stopping and keeping a streak', 'Cutting back, learning why you drink'], ['Cost', 'Free. Plus $9.99 a month', '7-day trial, then $13.99 a month or $79.99 a year'], ['App Store', '4.9 from 189K ratings', '4.7 from 45K ratings'], ['1–2 star reviews', '11% in our sample', '36% in our sample']];
  let b = `<rect x="330" y="160" width="390" height="56" rx="18" fill="${C.sageTint}"/><rect x="740" y="160" width="390" height="56" rx="18" fill="${C.roseTint}"/>` + txt(525, 197, 'I Am Sober', { size: 26, font: SERIF, fill: C.sageDeep, anchor: 'middle' }) + txt(935, 197, 'Reframe', { size: 26, font: SERIF, fill: C.roseDeep, anchor: 'middle' });
  rows.forEach(([k, a, r], i) => { const y = 228 + i * 66; b += `<rect x="70" y="${y}" width="1060" height="58" rx="14" fill="${i % 2 ? C.petal : '#fff'}"/>` + txt(92, y + 36, k, { size: 20, fill: C.plum, weight: 800 }) + para(350, y + (nLines(a, 34) > 1 ? 24 : 36), a, 34, { size: 19 }, 24) + para(760, y + (nLines(r, 34) > 1 ? 24 : 36), r, 34, { size: 19 }, 24); });
  return infoFrame('ia6', 'I Am Sober vs Reframe', 'A free tracker or a paid program. US listings, October 2026.', b, 'shipailab.com/sobergirl/i-am-sober-vs-reframe');
};
const CHIP = { Silver: ['#CDD2D8', '#8E959E'], Red: ['#E5757A', '#B5484E'], Gold: ['#E9C98F', '#B88A3C'], Green: ['#8FAE8F', '#5E8262'], Purple: ['#9B7BB0', '#6E4F86'], Pink: ['#F2A7B8', '#C97489'], 'Dark blue': ['#4A6491', '#2A3F63'], Copper: ['#C9825A', '#94532F'], Bronze: ['#B8875A', '#7E5631'] };
HERO_INFO['sobriety-chips'] = () => {
  const seq = [['24 hrs', 'Silver'], ['1 mo', 'Red'], ['2 mo', 'Gold'], ['3 mo', 'Green'], ['4 mo', 'Purple'], ['5 mo', 'Pink'], ['6 mo', 'Dark blue'], ['7 mo', 'Copper'], ['8 mo', 'Red'], ['9 mo', 'Purple'], ['10 mo', 'Gold'], ['11 mo', 'Green'], ['1 year', 'Bronze']];
  let b = '';
  seq.forEach(([t, c], i) => { const row = i < 7 ? 0 : 1, col = row ? i - 7 : i, n = row ? 6 : 7, cw = 1060 / 7, x = 70 + cw / 2 + col * cw + (row ? cw / 2 : 0), y = row ? 435 : 245; const [f, e] = CHIP[c]; b += miniChip(x, y, 56, f, e, t) + txt(x, y + 90, c, { size: 20, fill: C.plum, weight: 800, anchor: 'middle' }); void n; });
  return infoFrame('ia7', 'Sobriety chip colors: the first year', 'The typical twelve-step sequence. Groups differ, and every year after the first is bronze.', b, 'shipailab.com/sobergirl/sobriety-chips');
};
HERO_INFO['sobriety-quotes'] = () => {
  const qs = [['My hangover and I broke up. It is not getting the house.', C.roseTint, C.plum], ['Turns out I am not a morning person. I was just a hungover person.', C.plum, '#fff'], ['Still the life of the party. Now I also remember the party.', C.sageTint, C.sageDeep], ['My new drink order is a sparkling water and a smug expression.', '#FBF1DA', C.plum]];
  let b = '';
  qs.forEach(([q, f, ink], i) => { const x = 70 + (i % 2) * 540, y = 155 + Math.floor(i / 2) * 200; b += `<rect x="${x}" y="${y}" width="520" height="184" rx="24" fill="${f}"/>` + txt(x + 28, y + 62, '“', { size: 60, font: SERIF, fill: ink }) + para(x + 70, y + 60, q, 30, { size: 25, font: SERIF, fill: ink, weight: 700 }, 34); });
  return infoFrame('ia8', 'Funny sobriety quotes', 'Original lines from the Sober Girl team. Free to share.', b, 'shipailab.com/sobergirl/sobriety-quotes');
};
HERO_INFO['sobriety-anniversary-messages'] = () => {
  const ms = [['30 days', 'A whole month. That is not luck, that is you.', C.roseTint, C.roseDeep], ['90 days', 'Ninety days. You have built something real.', C.sageTint, C.sage], ['6 months', 'Half a year. I love watching you become more you.', C.plumTint, C.plumSoft], ['1 year', 'A year of choosing yourself. I am so proud of you.', '#FBF1DA', C.champagneDeep]];
  let b = '';
  ms.forEach(([t, m, f, st], i) => { const x = 70 + i * 270; b += box(x, 160, 250, 300, f, st, 4) + txt(x + 24, 210, t, { size: 30, font: SERIF, fill: C.plum }) + para(x + 24, 262, `“${m}”`, 19, { size: 21, font: SERIF, fill: C.ink, weight: 700 }, 30); });
  b += txt(70, 512, 'The formula: name the milestone + what you have noticed + that you are there for them.', { size: 21, fill: C.plum, weight: 800 });
  return infoFrame('ia9', 'Sobriety anniversary messages', 'What to write for a soberversary, by milestone.', b, 'shipailab.com/sobergirl/sobriety-anniversary-messages');
};
HERO_INFO['how-to-count-sober-days'] = () => {
  const days = [['Friday', 'Last drink, in the evening', C.roseTint, C.roseDeep], ['Saturday', 'Day 1: your sober date', C.sageTint, C.sage], ['Sunday', 'Day 2', '#fff', C.line], ['Monday', 'Day 3', '#fff', C.line]];
  let b = `<line x1="120" y1="300" x2="1080" y2="300" stroke="${C.plumSoft}" stroke-width="5" stroke-linecap="round"/>`;
  days.forEach(([d, t, f, st], i) => { const x = 70 + i * 270; b += `<circle cx="${x + 125}" cy="300" r="16" fill="${i === 0 ? C.roseDeep : i === 1 ? C.sageDeep : C.plumSoft}"/>` + txt(x + 125, 250, d, { size: 28, font: SERIF, fill: C.plum, anchor: 'middle' }) + box(x, 340, 250, 100, f, st, 4) + para(x + 125, 382, t, 20, { size: 20, anchor: 'middle' }, 26); });
  b += txt(70, 500, 'Twelve-step groups often mark 24 hours, then 30, 60 and 90 days, then 1 year.', { size: 21, fill: C.plum, weight: 800 });
  return infoFrame('ia10', 'How to count sober days', 'The common way: day one is the first whole day without a drink.', b, 'shipailab.com/sobergirl/how-to-count-sober-days');
};
HERO_INFO['sobriety-calculator'] = () => {
  const ms = [['1 week', '7'], ['1 month', '28–31'], ['60 days', '60'], ['3 months', '90'], ['100 days', '100'], ['6 months', '181–184'], ['1 year', '365']];
  let b = '';
  ms.forEach(([m, d], i) => { const col = i % 4, row = Math.floor(i / 4), x = 70 + col * 270, y = 160 + row * 190; b += box(x, y, 250, 170, row ? C.sageTint : '#fff', row ? C.sage : C.line, 4) + txt(x + 24, y + 48, m, { size: 24, font: SERIF, fill: C.plum }) + txt(x + 24, y + 118, d, { size: d.length > 4 ? 46 : 58, font: SERIF, fill: C.roseDeep }) + txt(x + 24, y + 150, 'days sober', { size: 18, fill: C.inkSoft, weight: 700 }); });
  b += box(880, 350, 250, 170, C.plum, C.plum, 4) + para(904, 400, 'Enter your sober date to see your exact count', 18, { size: 21, fill: '#fff', weight: 700 }, 28);
  return infoFrame('ia11', 'How many days sober is that?', 'Common sober milestones in days. Count from your last drink to today.', b, 'shipailab.com/sobergirl/sobriety-calculator');
};
HERO_INFO['best-app-to-quit-drinking'] = () => {
  const rows = [['Stop completely', 'A day counter, a craving tool and your reason', 'I Am Sober, Sober Girl', C.sageTint, C.sage], ['Cut down', 'Unit tracking and goals', 'Try Dry', '#FBF1DA', C.champagneDeep], ['Take a month off', 'A simple streak and a calendar', 'Try Dry', C.plumTint, C.plumSoft], ['Follow a program', 'A multi-week course, optional coaching', 'Reframe', C.roseTint, C.roseDeep], ['You drink heavily', 'A person first, not an app', 'NIAAA or SAMHSA helpline', '#fff', C.roseDeep]];
  let b = txt(92, 180, 'Your goal', { size: 18, fill: C.inkSoft, weight: 800 }) + txt(392, 180, 'Look for', { size: 18, fill: C.inkSoft, weight: 800 }) + txt(842, 180, 'Examples', { size: 18, fill: C.inkSoft, weight: 800 });
  rows.forEach(([g, l, e, f, st], i) => { const y = 196 + i * 70; b += box(70, y, 1060, 60, f, st, 3) + txt(92, y + 38, g, { size: 23, font: SERIF, fill: C.plum }) + txt(392, y + 38, l, { size: 19, fill: C.ink, weight: 600 }) + txt(842, y + 38, e, { size: 19, fill: C.plum, weight: 800 }); });
  return infoFrame('ia12', 'The best app to quit drinking, by goal', 'An app is a support tool, not treatment.', b, 'shipailab.com/sobergirl/best-app-to-quit-drinking');
};
HERO_INFO['easy-mocktails'] = () => {
  const parts = [['Sour', '20–30 mL', 'lime, lemon, grapefruit', C.sageTint, C.sage], ['Sweet', '1–2 tsp or 60 mL juice', 'honey, orange, pineapple', '#FBF1DA', C.champagneDeep], ['Long', 'top up, about 150 mL', 'soda, ginger ale, tonic', '#E3F0F5', '#7FA9BA'], ['Garnish', 'something to smell', 'mint, rosemary, peel', C.roseTint, C.roseDeep]];
  let b = '';
  parts.forEach(([p, amt, ex, f, st], i) => { const x = 70 + i * 228; b += box(x, 170, 200, 260, f, st, 4) + txt(x + 100, 228, p, { size: 32, font: SERIF, fill: C.plum, anchor: 'middle' }) + para(x + 100, 290, amt, 16, { size: 19, anchor: 'middle', weight: 800, fill: C.plum }, 25) + para(x + 100, 365, ex, 16, { size: 18, anchor: 'middle' }, 25); if (i < 3) b += txt(x + 214, 310, '+', { size: 40, fill: C.plumSoft, weight: 800, anchor: 'middle' }); });
  b += txt(985, 310, '=', { size: 46, fill: C.plumSoft, weight: 800, anchor: 'middle' }) + dIcon.coupe(1075, 300) + txt(1075, 400, 'Mocktail', { size: 22, font: SERIF, fill: C.plum, anchor: 'middle' });
  b += txt(70, 490, 'Pour over ice. Five minutes, no special kit. 12 recipes in the guide.', { size: 21, fill: C.plum, weight: 800 });
  return infoFrame('ia13', 'Easy mocktail formula', 'Sour + sweet + long + garnish, and you have a drink.', b, 'shipailab.com/sobergirl/easy-mocktails');
};
const labelCards = (items) => items.map(([lab, abv, note, f, st], i) => { const x = 70 + i * 360; return box(x, 165, 340, 300, f, st, 4) + txt(x + 28, 215, lab, { size: 28, font: SERIF, fill: C.plum }) + txt(x + 28, 300, abv, { size: abv.length > 6 ? 42 : 58, font: SERIF, fill: C.roseDeep }) + para(x + 28, 350, note, 26, { size: 19 }, 26); }).join('');
HERO_INFO['non-alcoholic-beer'] = () => infoFrame('ia14', 'Non-alcoholic beer: what the label means', 'US beer label rules (TTB).',
  labelCards([['Alcohol free', '0%', 'Allowed only on products with no alcohol at all.', C.sageTint, C.sage], ['Non-alcoholic', '< 0.5%', 'Must say “contains less than 0.5% alcohol by volume”. Small, but not zero.', '#FBF1DA', C.champagneDeep], ['Low alcohol', '< 2.5%', 'Still alcohol. Not an option if your goal is none.', C.roseTint, C.roseDeep]]) + txt(70, 510, 'If you want zero, look for “alcohol free” or 0.0% on the can.', { size: 21, fill: C.plum, weight: 800 }), 'shipailab.com/sobergirl/non-alcoholic-beer');
HERO_INFO['non-alcoholic-wine'] = () => infoFrame('ia15', 'Non-alcoholic wine: what the label means', 'The clear US rules are for beer. Wine is looser.',
  labelCards([['Alcohol free', '0%', 'The only wording that means no alcohol (beer rule).', C.sageTint, C.sage], ['Non-alcoholic', '< 0.5%', 'Up to just under 0.5% (beer rule). Read the ABV on the bottle.', '#FBF1DA', C.champagneDeep], ['Wine under 7%', 'FDA', 'Wine under 7% follows FDA food labels, not the wine label rules.', C.roseTint, C.roseDeep]]) + txt(70, 510, 'Check the ABV number, not the name on the front.', { size: 21, fill: C.plum, weight: 800 }), 'shipailab.com/sobergirl/non-alcoholic-wine');
HERO_INFO['is-a-bottle-of-wine-a-day-too-much'] = () => {
  const rows = [['1 glass a night (5 oz, 12%)', 7], ['Half a bottle a night (13.5%)', 20], ['2 large glasses a night (13.5%)', 25], ['A bottle a night (12%)', 35], ['A bottle a night (14.5%)', 43]];
  const x0 = 440, sc = 12;
  let b = '';
  rows.forEach(([l, v], i) => { const y = 180 + i * 64; b += txt(70, y + 32, l, { size: 20, fill: C.ink, weight: 600 }) + `<rect x="${x0}" y="${y + 6}" width="${v * sc}" height="40" rx="10" fill="${v > 8 ? C.roseDeep : C.sage}"/>` + txt(Math.max(x0 + v * sc, x0 + 8 * sc) + 14, y + 34, `${v} drinks a week`, { size: 19, fill: C.plum, weight: 800 }); });
  b += `<line x1="${x0 + 8 * sc}" y1="170" x2="${x0 + 8 * sc}" y2="505" stroke="${C.plum}" stroke-width="4" stroke-dasharray="8 6"/>` + txt(x0 + 8 * sc + 10, 520, 'Heavy drinking for women: 8+ a week', { size: 18, fill: C.plum, weight: 800 });
  return infoFrame('ia16', 'Is a bottle of wine a day too much?', 'Yes. A 750 mL bottle of 12% wine is about 5 standard drinks.', b, 'shipailab.com/sobergirl/is-a-bottle-of-wine-a-day-too-much');
};
HERO_INFO['gray-area-drinking'] = () => {
  let b = `<defs><linearGradient id="gad" x1="0" x2="1"><stop offset="0" stop-color="${C.sageTint}"/><stop offset="0.5" stop-color="#D9D4D8"/><stop offset="1" stop-color="${C.roseTint}"/></linearGradient></defs><rect x="70" y="175" width="1060" height="90" rx="45" fill="url(#gad)" stroke="${C.line}" stroke-width="3"/>`;
  b += txt(110, 230, 'Occasional', { size: 24, font: SERIF, fill: C.sageDeep }) + txt(600, 230, 'Gray area', { size: 28, font: SERIF, fill: C.plum, anchor: 'middle' }) + txt(1090, 230, 'Dependence', { size: 24, font: SERIF, fill: C.roseDeep, anchor: 'end' });
  const facts = [['Not a diagnosis', 'A popular label, made known by Jolene Park.'], ['Binge, for women', '4+ drinks in about 2 hours (NIAAA).'], ['Heavy, for women', '4+ on any day, or 8+ a week (NIAAA).'], ['A real screen', 'AUDIT-C: 3+ for women is worth a talk with a doctor.']];
  facts.forEach(([h, t], i) => { const x = 70 + i * 270; b += box(x, 300, 250, 210, '#fff', C.line) + para(x + 24, 345, h, 14, { size: 24, font: SERIF, fill: C.plum }, 30) + para(x + 24, 345 + nLines(h, 14) * 30 + 16, t, 21, { size: 19 }, 26); });
  return infoFrame('ia17', 'Gray area drinking: what it means', 'Between occasional drinking and dependence. Here are the lines that can be measured.', b, 'shipailab.com/sobergirl/gray-area-drinking');
};
HERO_INFO['dry-february'] = () => {
  let b = '';
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d, i) => { b += txt(70 + i * 110 + 50, 180, d, { size: 18, fill: C.inkSoft, weight: 800, anchor: 'middle' }); });
  for (let d = 1; d <= 28; d++) { const i = (d - 1) % 7, r = Math.floor((d - 1) / 7), x = 70 + i * 110, y = 196 + r * 88; b += box(x, y, 100, 78, d === 14 ? C.roseTint : '#fff', d === 14 ? C.roseDeep : C.line, 3) + txt(x + 14, y + 30, String(d), { size: 20, font: SERIF, fill: C.plum }) + `<circle cx="${x + 72}" cy="${y + 50}" r="13" fill="none" stroke="${C.sage}" stroke-width="3"/>`; }
  b += box(860, 196, 270, 342, C.sageTint, C.sage, 4) + txt(884, 245, '28 days', { size: 40, font: SERIF, fill: C.plum }) + para(884, 290, 'Monday 1 to Sunday 28 February 2027. Tick a circle for each dry day.', 20, { size: 19 }, 27) + para(884, 440, 'Canada: Dry Feb is a Canadian Cancer Society fundraiser.', 20, { size: 17, fill: C.sageDeep, weight: 700 }, 24);
  return infoFrame('ia18', 'Dry February 2027 tracker', 'No alcohol from 1 to 28 February.', b, 'shipailab.com/sobergirl/dry-february');
};

HERO_INFO['dry-january-tracker'] = () => {
  let b = '';
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d, i) => { b += txt(70 + i * 110 + 50, 180, d, { size: 18, fill: C.inkSoft, weight: 800, anchor: 'middle' }); });
  for (let d = 1; d <= 31; d++) { const i = (d - 1 + 4) % 7, r = Math.floor((d - 1 + 4) / 7), x = 70 + i * 110, y = 192 + r * 74; b += box(x, y, 100, 66, d === 1 ? C.roseTint : '#fff', d === 1 ? C.roseDeep : C.line, 3) + txt(x + 14, y + 27, String(d), { size: 20, font: SERIF, fill: C.plum }) + `<circle cx="${x + 72}" cy="${y + 43}" r="11" fill="none" stroke="${C.sage}" stroke-width="3"/>`; }
  b += box(860, 192, 270, 364, C.sageTint, C.sage, 4) + txt(884, 241, '31 days', { size: 40, font: SERIF, fill: C.plum }) + para(884, 286, 'Friday 1 to Sunday 31 January 2027. Tick a circle for each dry day.', 20, { size: 19 }, 27) + para(884, 440, 'Day 1 is a Friday. Plan the five weekends first.', 20, { size: 17, fill: C.sageDeep, weight: 700 }, 24);
  return infoFrame('ia19', 'Dry January 2027 tracker', 'No alcohol from 1 to 31 January.', b, 'shipailab.com/sobergirl/dry-january-tracker');
};

const vsHero = (id, title, sub, cols, rows, slug) => {
  let b = '';
  cols.forEach((c, i) => { b += txt(290 + i * 420 + 200, 190, c, { size: 26, font: SERIF, fill: C.plum, anchor: 'middle' }); });
  rows.forEach(([h, l, r], i) => {
    const y = 210 + i * 92;
    b += txt(70, y + 48, h, { size: 20, fill: C.inkSoft, weight: 800 });
    [l, r].forEach((t, j) => { const x = 290 + j * 420; b += box(x, y, 400, 82, j === 0 ? C.plumTint : '#fff', j === 0 ? C.plumSoft : C.line, 3) + para(x + 18, y + 33, t, 34, { size: 19, weight: 700 }, 25); });
  });
  return infoFrame(id, title, sub, b, 'shipailab.com/sobergirl/' + slug);
};
HERO_INFO['nomo-vs-sober-time'] = () => vsHero('ia20', 'Nomo vs Sober Time', 'Two free sobriety counters. US App Store, 9 November 2026.', ['Nomo', 'Sober Time'], [['Price', 'Free, no in-app purchases', 'Free with ads; Premium from $29.99/yr'], ['Rating', '4.79 from 16,959', '4.85 from 43,359'], ['Low reviews', '5 of latest 500', '66 of 500; 45 about ads'], ['Extras', 'Partners, clocks, tokens', 'Daily messages, forum, widget']], 'nomo-vs-sober-time');
HERO_INFO['sober-girl-vs-nomo'] = () => vsHero('ia21', 'Sober Girl vs Nomo', 'Two private day counters. Facts from each listing.', ['Sober Girl', 'Nomo'], [['People', 'None: no feed or groups', 'Optional partners and wall'], ['Cravings', 'Craving SOS and 10-min timer', 'Refocus exercises'], ['Progress', 'Tree with ten stages', 'Milestone tokens'], ['Cost', 'Core free; Plus adds journal', 'Free; Android has ads']], 'sober-girl-vs-nomo');
HERO_INFO['sober-girl-vs-sober-time'] = () => vsHero('ia22', 'Sober Girl vs Sober Time', 'Ads, price and features. US App Store, 9 November 2026.', ['Sober Girl', 'Sober Time'], [['Ads', 'None', 'Yes; 45 of 66 low reviews'], ['Cost', 'Core free; Plus adds journal', 'Premium $4.99/mo or $29.99+/yr'], ['Data', 'On your phone, no account', 'Identifiers used to track you'], ['Extras', 'Craving SOS, tree', 'Daily messages, forum, widget']], 'sober-girl-vs-sober-time');

HERO_INFO['sunflower-vs-reframe'] = () => vsHero('ia23', 'Sunflower vs Reframe', 'A counter with an AI sponsor vs a daily program.', ['Sunflower', 'Reframe'], [['What it is', 'Day counter + AI sponsor', 'Daily readings + course'], ['Cost', 'Free; purchases $2.95-$44.95', '$13.99/mo or $79.99/yr'], ['Low reviews', '16% of 272', '36% of 500'], ['Money complaints', '32 of 43 low reviews', 'About two in three']], 'sunflower-vs-reframe');
HERO_INFO['sober-girl-vs-sunflower'] = () => vsHero('ia24', 'Sober Girl vs Sunflower', 'Quiet and private vs AI sponsor and feed.', ['Sober Girl', 'Sunflower'], [['Support', 'Craving SOS, 10-min timer', 'Sam, an AI sponsor'], ['People', 'None', 'Community feed'], ['Cost', 'Core free; Plus adds journal', 'Free; purchases to $44.95'], ['Account', 'No ads, no account', 'Paywall prompts']], 'sober-girl-vs-sunflower');
HERO_INFO['sober-girl-vs-reframe'] = () => vsHero('ia25', 'Sober Girl vs Reframe', 'A free day counter vs a paid program.', ['Sober Girl', 'Reframe'], [['What it is', 'Private day counter', 'Daily program and course'], ['Cost', 'Core free', '$13.99/mo or $79.99/yr'], ['Cravings', 'Craving SOS in one tap', 'Readings and course'], ['Account', 'No ads, no account', 'Subscription']], 'sober-girl-vs-reframe');

/* ------------------------------------------------------------------ wave 15 info heroes (2026-11-13) */
HERO_INFO['standard-drink-calculator'] = () => {
  const items = [['coupe', null], ['bottle', null], ['mug', null]];
  void items;
  const one = [
    [(x, y) => `<rect x="${x - 30}" y="${y - 62}" width="60" height="112" rx="10" fill="#F3E3C0" stroke="${C.champagneDeep}" stroke-width="5"/><rect x="${x - 30}" y="${y - 62}" width="60" height="22" rx="8" fill="#fff"/>`, '12 oz beer', '5%'],
    [(x, y) => `<path d="M${x - 40} ${y - 60} h80 q4 56 -40 70 q-44 -14 -40 -70 z" fill="${C.petal}" stroke="${C.plum}" stroke-width="5"/><path d="M${x - 34} ${y - 30} h68 q-6 32 -34 40 q-28 -8 -34 -40 z" fill="${C.rose}"/><path d="M${x} ${y + 10} v36 M${x - 22} ${y + 48} h44" stroke="${C.plum}" stroke-width="5" stroke-linecap="round"/>`, '5 oz wine', '12%'],
    [(x, y) => `<path d="M${x - 26} ${y - 30} h52 l-6 76 h-40 z" fill="${C.petal}" stroke="${C.plum}" stroke-width="5"/><path d="M${x - 23} ${y - 4} h46 l-4 46 h-38 z" fill="${C.champagne}"/>`, '1.5 oz shot', '40%'],
  ];
  let b = box(70, 160, 600, 380, '#fff', C.line) + txt(100, 205, '= 1 US standard drink each', { size: 24, font: SERIF, fill: C.plum });
  one.forEach(([ic, l, abv], i) => { const x = 170 + i * 200; b += ic(x, 320) + txt(x, 420, l, { size: 21, fill: C.ink, weight: 800, anchor: 'middle' }) + txt(x, 448, abv, { size: 19, fill: C.roseDeep, weight: 800, anchor: 'middle' }); if (i < 2) b += txt(x + 100, 330, '=', { size: 40, fill: C.plumSoft, weight: 800, anchor: 'middle' }); });
  b += txt(370, 510, '14 g of pure alcohol (NIAAA)', { size: 20, fill: C.inkSoft, weight: 700, anchor: 'middle' });
  const big = [['Bottle of wine', '750 mL, 12%', '5.1'], ['Bottle of vodka', '750 mL, 40%', '16.9'], ['Handle of vodka', '1.75 L, 40%', '39.5']];
  big.forEach(([h, s, v], i) => { const y = 160 + i * 130; b += box(700, y, 430, 116, C.roseTint, C.roseDeep, 3) + txt(726, y + 46, h, { size: 24, font: SERIF, fill: C.plum }) + txt(726, y + 80, s, { size: 18, fill: C.ink, weight: 600 }) + txt(1104, y + 74, v, { size: 46, font: SERIF, fill: C.roseDeep, anchor: 'end' }); });
  b += txt(1104, 568, 'US standard drinks', { size: 17, fill: C.inkSoft, weight: 700, anchor: 'end' });
  return infoFrame('iw15a', 'What counts as one standard drink?', 'Size × ABV × 0.789 ÷ 14 = US standard drinks.', b, 'shipailab.com/sobergirl/standard-drink-calculator');
};
const deTimeline = (id, day) => {
  const x0 = 110, x1 = 1090, H = 120, px = (h) => x0 + (h / H) * (x1 - x0);
  let b = `<line x1="${x0}" y1="400" x2="${x1}" y2="400" stroke="${C.plumSoft}" stroke-width="5" stroke-linecap="round"/>`;
  for (let d = 0; d <= 5; d++) b += `<line x1="${px(d * 24)}" y1="390" x2="${px(d * 24)}" y2="410" stroke="${C.plumSoft}" stroke-width="4"/>` + txt(px(d * 24), 444, d === 0 ? 'letzter Drink' : `Tag ${d}`, { size: 19, fill: C.plum, weight: 800, anchor: 'middle' });
  const band = (h0, h1, y, f, st, label) => `<rect x="${px(h0)}" y="${y}" width="${px(h1) - px(h0)}" height="58" rx="16" fill="${f}" stroke="${st}" stroke-width="3"/>` + txt(px(h0) + 16, y + 37, label, { size: 19, fill: C.ink, weight: 700 });
  b += band(0, 8, 170, C.sageTint, C.sage, '') + txt(px(8) + 12, 207, 'Entzugszeichen beginnen meist bis 8 Std.', { size: 19, fill: C.sageDeep, weight: 700 });
  b += band(24, 72, 240, C.roseTint, C.roseDeep, 'Am stärksten: 24 bis 72 Std.');
  b += band(48, 96, 310, '#FBF1DA', C.champagneDeep, 'Delirium tremens: meist 48 bis 96 Std.');
  const x = px(day * 24);
  b += `<circle cx="${x}" cy="400" r="16" fill="${C.plum}"/>` + `<rect x="${Math.min(x - 110, 1130 - 220)}" y="478" width="220" height="46" rx="23" fill="${C.plum}"/>` + txt(Math.min(x, 1020), 508, `Du bist hier: ${day * 24} Std.`, { size: 19, fill: '#fff', weight: 800, anchor: 'middle' });
  return b;
};
HERO_INFO['2-tage-ohne-alkohol'] = () => infoFrame('iw15b', '2 Tage ohne Alkohol: wo du stehst', 'Für Menschen, die viel getrunken haben (MedlinePlus). Notruf bei Krampf, Fieber, Verwirrtheit: 112.', deTimeline('b', 2), 'shipailab.com/de/sobergirl/2-tage-ohne-alkohol');
HERO_INFO['3-tage-ohne-alkohol'] = () => infoFrame('iw15c', '3 Tage ohne Alkohol: wo du stehst', 'Für Menschen, die viel getrunken haben (MedlinePlus). Notruf bei Krampf, Fieber, Verwirrtheit: 112.', deTimeline('c', 3), 'shipailab.com/de/sobergirl/3-tage-ohne-alkohol');
HERO_INFO['4-tage-ohne-alkohol'] = () => infoFrame('iw15d', '4 Tage ohne Alkohol: wo du stehst', 'Für Menschen, die viel getrunken haben (MedlinePlus). Notruf bei Krampf, Fieber, Verwirrtheit: 112.', deTimeline('d', 4), 'shipailab.com/de/sobergirl/4-tage-ohne-alkohol');
HERO_INFO['10-tage-ohne-alkohol'] = () => {
  const pts = [['Tag 10', 'AST deutlich gesunken, GGT im Mittel (kleine Studie, Männer im Entzug)', C.sage, C.sageTint], ['2 bis 3 Wochen', 'Erhöhter GGT-Wert meist wieder normal', C.champagneDeep, '#FBF1DA'], ['1 Monat', 'GGT bei moderaten Trinkern gesunken', C.roseDeep, C.roseTint], ['2 bis 4 Monate', 'MCV (Größe der roten Blutkörperchen) normal', C.plumSoft, C.plumTint]];
  let b = `<line x1="110" y1="250" x2="1090" y2="250" stroke="${C.plumSoft}" stroke-width="5" stroke-linecap="round"/>`;
  pts.forEach(([t, d, st, f], i) => { const x = 70 + i * 270; b += `<circle cx="${x + 125}" cy="250" r="${i === 0 ? 20 : 14}" fill="${st}"/>` + txt(x + 125, 210, t, { size: 26, font: SERIF, fill: C.plum, anchor: 'middle' }) + box(x, 290, 250, 200, f, st, i === 0 ? 5 : 3) + para(x + 22, 336, d, 20, { size: 19 }, 27); });
  b += txt(70, 530, 'Für einen Vergleich: Leberwerte nach 3 bis 4 Wochen messen lassen.', { size: 20, fill: C.plum, weight: 800 });
  return infoFrame('iw15e', '10 Tage ohne Alkohol: Leberwerte', 'Was es zu Tag 10 und danach an Messwerten gibt.', b, 'shipailab.com/de/sobergirl/10-tage-ohne-alkohol');
};

/* wave 15b German weeks/months/year heroes (2026-11-13). Numbers copied from de-wochen.ts. */
const tileGrid = (tiles, cols, y0, h) => {
  const gap = 18, w = (1060 - gap * (cols - 1)) / cols;
  return tiles.map(([t, big, d, f, st], i) => { const x = 70 + (i % cols) * (w + gap), y = y0 + Math.floor(i / cols) * (h + gap); return box(x, y, w, h, f, st, 3) + txt(x + 22, y + 38, t, { size: 21, fill: C.plum, weight: 800 }) + txt(x + 22, y + 92, big, { size: 40, font: SERIF, fill: st }) + para(x + 22, y + 128, d, Math.floor((w - 40) / 10), { size: 17 }, 23); }).join('');
};
HERO_INFO['1-jahr-ohne-alkohol'] = () => infoFrame('iw15f', '1 Jahr ohne Alkohol: vorher und nachher', 'Was Studien messen. Wie viel sich ändert, hängt davon ab, wie viel du vorher getrunken hast.',
  tileGrid([
    ['Leber: GGT', 'normal', 'erhöhter Wert meist nach 2 bis 3 Wochen normal', C.sageTint, C.sageDeep],
    ['Blutbild: MCV', 'normal', 'Größe der roten Blutkörperchen nach 2 bis 4 Monaten', C.sageTint, C.sageDeep],
    ['Gehirn', 'dicker', 'Hirnrinde in den meisten Regionen, gemessen bis 7,3 Monate', C.plumTint, C.plum],
    ['Blutdruck', 'sinkt', 'bei mehr als 2 Drinks am Tag vorher, am stärksten bei 6+', C.roseTint, C.roseDeep],
    ['Gewicht', '≈ 2,9 kg', 'Rechnung: 7 Flaschen Bier pro Woche weniger, Hall-Modell', '#FBF1DA', '#9A6F27'],
    ['Geld', '1.304 €', 'bei 25 € pro Woche, 2.607 € bei 50 €', '#FBF1DA', '#9A6F27'],
  ], 3, 152, 192), 'shipailab.com/de/sobergirl/1-jahr-ohne-alkohol');
HERO_INFO['3-wochen-ohne-alkohol'] = () => {
  const x0 = 110, x1 = 1090, D = 42, px = (d) => x0 + (d / D) * (x1 - x0);
  let b = `<line x1="${x0}" y1="420" x2="${x1}" y2="420" stroke="${C.plumSoft}" stroke-width="5" stroke-linecap="round"/>`;
  for (let w = 0; w <= 6; w++) b += `<line x1="${px(w * 7)}" y1="410" x2="${px(w * 7)}" y2="430" stroke="${C.plumSoft}" stroke-width="4"/>` + txt(px(w * 7), 464, w === 0 ? 'Start' : `Woche ${w}`, { size: 19, fill: C.plum, weight: 800, anchor: 'middle' });
  const band = (d0, d1, y, f, st, label) => `<rect x="${px(d0)}" y="${y}" width="${px(d1) - px(d0)}" height="62" rx="16" fill="${f}" stroke="${st}" stroke-width="3"/>` + txt(px(d0) + 16, y + 40, label, { size: 20, fill: C.ink, weight: 700 });
  b += band(0, 21, 170, C.roseTint, C.roseDeep, 'GGT sinkt') + txt(px(21) + 14, 210, 'meist normal nach 2 bis 3 Wochen', { size: 20, fill: C.roseDeep, weight: 800 });
  b += band(0, 42, 255, C.plumTint, C.plumSoft, 'MCV braucht 2 bis 4 Monate, läuft weiter');
  b += band(7, 30, 340, C.sageTint, C.sage, 'Gehirn: schnellste Erholung bis Monat 1');
  const x = px(21);
  b += `<circle cx="${x}" cy="420" r="16" fill="${C.plum}"/><rect x="${x - 190}" y="486" width="380" height="48" rx="24" fill="${C.plum}"/>` + txt(x, 517, 'Woche 3: jetzt Leberwerte messen', { size: 20, fill: '#fff', weight: 800, anchor: 'middle' });
  return infoFrame('iw15g', '3 Wochen ohne Alkohol: Leberwerte', 'Wenn Alkohol die Ursache war. Bleibt GGT hoch: ärztlich klären lassen.', b, 'shipailab.com/de/sobergirl/3-wochen-ohne-alkohol');
};
HERO_INFO['6-wochen-ohne-alkohol'] = () => {
  let b = txt(70, 180, 'Nach 1 Monat Pause, Studie mit 94 Menschen (BMJ Open):', { size: 21, fill: C.plum, weight: 800 });
  [['Insulinresistenz', '−25,9 %'], ['Blutdruck (systolisch)', '−6,6 %'], ['Gewicht', '−1,5 %']].forEach(([l, v], i) => { const x = 70 + i * 360; b += box(x, 200, 340, 160, C.roseTint, C.roseDeep, 4) + txt(x + 26, 290, v, { size: 56, font: SERIF, fill: C.roseDeep }) + txt(x + 26, 335, l, { size: 21, fill: C.ink, weight: 700 }); });
  b += txt(70, 410, 'Leberwerte nach 6 Wochen:', { size: 21, fill: C.plum, weight: 800 });
  b += box(70, 428, 520, 100, C.sageTint, C.sage, 3) + txt(96, 470, 'GGT: meist normal', { size: 26, font: SERIF, fill: C.sageDeep }) + txt(96, 505, 'braucht 2 bis 3 Wochen', { size: 19, fill: C.ink, weight: 600 });
  b += box(610, 428, 520, 100, C.plumTint, C.plumSoft, 3) + txt(636, 470, 'MCV: auf dem Weg', { size: 26, font: SERIF, fill: C.plum }) + txt(636, 505, 'braucht 2 bis 4 Monate', { size: 19, fill: C.ink, weight: 600 });
  return infoFrame('iw15h', '6 Wochen ohne Alkohol: was sich messen lässt', 'Bei 70 kg sind 1,5 % etwa 1 kg. Kein Versprechen für dich.', b, 'shipailab.com/de/sobergirl/6-wochen-ohne-alkohol');
};
HERO_INFO['2-monate-ohne-alkohol'] = () => {
  const x0 = 110, x1 = 1090, D = 260, px = (d) => x0 + (d / D) * (x1 - x0), yb = 470, yt = 190;
  const curve = (d) => yb - (yb - yt) * (1 - Math.exp(-d / 30));
  let path = '';
  for (let d = 0; d <= D; d += 4) path += `${d ? 'L' : 'M'}${px(d).toFixed(1)} ${curve(d).toFixed(1)} `;
  let b = `<rect x="${px(18)}" y="${yt - 20}" width="${px(254) - px(18)}" height="${yb - yt + 20}" rx="12" fill="${C.sageTint}" opacity="0.6"/>`;
  b += `<line x1="${x0}" y1="${yb}" x2="${x1}" y2="${yb}" stroke="${C.plumSoft}" stroke-width="4"/><path d="${path}" fill="none" stroke="${C.plum}" stroke-width="6" stroke-linecap="round"/>`;
  [0, 60, 66, 120, 180, 254].forEach((d) => { b += `<line x1="${px(d)}" y1="${yb - 8}" x2="${px(d)}" y2="${yb + 8}" stroke="${C.plumSoft}" stroke-width="4"/>`; });
  [[0, 'Tag 0'], [120, 'Tag 120'], [180, 'Tag 180'], [254, 'Tag 254']].forEach(([d, l]) => { b += txt(px(d), yb + 34, l, { size: 18, fill: C.plum, weight: 700, anchor: 'middle' }); });
  b += `<circle cx="${px(60)}" cy="${curve(60)}" r="15" fill="${C.roseDeep}"/>` + txt(px(60) - 20, curve(60) - 26, 'Tag 60: du', { size: 21, fill: C.roseDeep, weight: 800, anchor: 'end' });
  b += `<line x1="${px(66)}" y1="${curve(66)}" x2="${px(66)}" y2="${yb}" stroke="${C.sageDeep}" stroke-width="3" stroke-dasharray="6 6"/>` + txt(px(66) + 14, yb - 20, 'Mittel: 66 Tage', { size: 21, fill: C.sageDeep, weight: 800 });
  b += txt(px(254) - 10, yb - 20, 'Spanne: 18 bis 254 Tage', { size: 19, fill: C.sageDeep, weight: 800, anchor: 'end' });
  b += txt(70, 550, 'Wie automatisch fühlt sich eine neue Gewohnheit an? Studie mit 96 Menschen, nicht zu Alkohol.', { size: 18, fill: C.inkSoft, weight: 700 });
  return infoFrame('iw15i', '2 Monate ohne Alkohol: Gewohnheit', 'Lally et al. 2010: im Mittel 66 Tage, bis sich ein neues Verhalten automatisch anfühlt.', b, 'shipailab.com/de/sobergirl/2-monate-ohne-alkohol');
};


function renderFigure(name, article) {
  if (SINGLE[name]) return SINGLE[name]();
  const m = name.match(/^(.*)-(card|savings|calendar)$/);
  if (!m) throw new Error(`Unknown figure ${name}`);
  const [, slug, kind] = m;
  if (MILESTONE_DAYS[slug]) {
    const [d, label] = MILESTONE_DAYS[slug];
    return kind === 'card' ? milestoneCard(d, label) : savingsChart(d, label);
  }
  if (COMPARE_APPS[slug] && kind === 'card') return compareCard(slug, article.h1);
  if (kind === 'calendar') return calendarFigure(slug);
  throw new Error(`Unknown figure ${name}`);
}

/* ------------------------------------------------------------------ hero and OG, same layout as the other guides */

function wrap(text, max) {
  const lines = [];
  let cur = '';
  for (const w of text.split(' ')) {
    if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  return [...lines, cur];
}
const hero = (art, label) => svg(1200, 630, `${bg(1200, 630)}<g transform="translate(${600 - 300 * 1.05} ${315 - 270 * 1.05}) scale(1.05)">${art}</g>`, label);
const og = (a, art, tagline = 'Sourced guides from the Sober Girl team') => {
  const title = a.metaTitle.split(/[:(]/)[0].trim();
  const lines = wrap(title, 17).slice(0, 4);
  const size = lines.length > 3 ? 52 : 60;
  const text = lines.map((l, i) => txt(72, 250 + i * (size + 10), l, { size, font: SERIF, fill: C.ink })).join('');
  const kicker = a.kicker.toUpperCase();
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">${bg(1200, 630)}
<rect x="72" y="118" width="${kicker.length * 15 + 36}" height="38" rx="19" fill="${C.plumTint}"/>${txt(90, 144, kicker, { size: 17, weight: 800, ls: 2.5, fill: C.plum })}
${text}${txt(150, 560, 'sober girl', { size: 30, font: SERIF, fill: C.plum })}${txt(150, 590, tagline, { size: 18, weight: 400, fill: C.plumSoft })}
<g transform="translate(640 110) scale(0.9)">${art}</g></svg>`;
};

const icon = await sharp(path.resolve('public/sobergirl-icon.png')).resize(64, 64).png().toBuffer();
let figures = 0;
for (const a of DE_ONLY ? [] : PSEO_ARTICLES.filter((x) => !ONLY || ONLY.has(x.slug))) {
  const artFn = HERO_ART[a.slug] ?? (a.heroImage ? () => '' : null);
  if (!artFn) throw new Error(`No hero art for ${a.slug}`);
  const art = artFn();
  if (a.heroImage) {
    // Info hero: one picture for the page top, Google Images and the OG card.
    if (!HERO_INFO[a.slug]) throw new Error(`No info hero for ${a.slug}`);
    const info = svg(1200, 630, HERO_INFO[a.slug](), a.heroAlt);
    await sharp(Buffer.from(info)).webp({ quality: 86, effort: 6 }).toFile(path.join(FIG, `${a.heroImage}.webp`));
    await sharp(Buffer.from(info)).png({ palette: true, colours: 256, dither: 1, effort: 10, compressionLevel: 9 }).toFile(path.join(OUT, `${a.slug}-og.png`));
  } else fs.writeFileSync(path.join(OUT, `${a.slug}-hero.svg`), hero(art, a.heroAlt));
  const png = a.heroImage ? null : await sharp(Buffer.from(og(a, art))).png().toBuffer();
  if (png) await sharp(png).composite([{ input: icon, left: 72, top: 538 }]).png({ palette: true, colours: 256, dither: 1, effort: 10, compressionLevel: 9 }).toFile(path.join(OUT, `${a.slug}-og.png`)); // palette PNG: ~40-100 KB instead of ~570 KB
  for (const b of a.sections.flatMap((s) => s.blocks)) {
    if (b.t !== 'figure') continue;
    const name = path.basename(b.src).replace(/\.(svg|webp)$/, '');
    const out = renderFigure(name, a);
    if (!out.includes(`viewBox="0 0 ${b.w} ${b.h}"`)) throw new Error(`${name}: size in data (${b.w}x${b.h}) does not match the drawing`);
    if (b.src.endsWith('.webp')) await sharp(Buffer.from(out)).webp({ quality: 82, effort: 6 }).toFile(path.join(FIG, `${name}.webp`));
    else fs.writeFileSync(path.join(FIG, `${name}.svg`), out);
    figures++;
  }
}
// Core guides (data/sobergirl/articles.ts) with an info hero: webp + OG card here; scripts/generate-sobergirl-assets.mjs skips them.
{
  const { ARTICLES } = jiti('./data/sobergirl/articles.ts');
  const pseo = new Set(PSEO_ARTICLES.map((x) => x.slug));
  for (const a of DE_ONLY ? [] : ARTICLES.filter((x) => !x.lang && x.heroImage && !pseo.has(x.slug) && (!ONLY || ONLY.has(x.slug)))) {
    if (!HERO_INFO[a.slug]) throw new Error(`No info hero for ${a.slug}`);
    const info = svg(1200, 630, HERO_INFO[a.slug](), a.heroAlt);
    await sharp(Buffer.from(info)).webp({ quality: 86, effort: 6 }).toFile(path.join(FIG, `${a.heroImage}.webp`));
    await sharp(Buffer.from(info)).png({ palette: true, colours: 256, dither: 1, effort: 10, compressionLevel: 9 }).toFile(path.join(OUT, `${a.slug}-og.png`));
    figures++;
  }
}
// German guides reuse the art of their English twin; the OG title and tagline are German.
for (const a of DE_ARTICLES.filter((x) => !ONLY || ONLY.has(x.slug))) {
  if (a.heroImage) {
    if (!HERO_INFO[a.slug]) throw new Error(`No info hero for ${a.slug}`);
    const info = svg(1200, 630, HERO_INFO[a.slug](), a.heroAlt);
    await sharp(Buffer.from(info)).webp({ quality: 86, effort: 6 }).toFile(path.join(FIG, `${a.heroImage}.webp`));
    await sharp(Buffer.from(info)).png({ palette: true, colours: 256, dither: 1, effort: 10, compressionLevel: 9 }).toFile(path.join(OUT, `${a.slug}-og.png`));
    continue;
  }
  const artFn = HERO_ART[a.enSlug ?? a.slug];
  if (!artFn) throw new Error(`No hero art for ${a.slug} (enSlug ${a.enSlug})`);
  const art = artFn();
  fs.writeFileSync(path.join(OUT, `${a.slug}-hero.svg`), hero(art, a.heroAlt));
  const png = await sharp(Buffer.from(og(a, art, 'Ratgeber mit Quellen vom Sober-Girl-Team'))).png().toBuffer();
  await sharp(png).composite([{ input: icon, left: 72, top: 538 }]).png({ palette: true, colours: 256, dither: 1, effort: 10, compressionLevel: 9 }).toFile(path.join(OUT, `${a.slug}-og.png`)); // palette PNG: ~40-100 KB instead of ~570 KB
}
console.log(DE_ONLY ? `Wrote ${DE_ARTICLES.length} German heroes and OG images` : `Wrote ${PSEO_ARTICLES.length} heroes, ${PSEO_ARTICLES.length} OG images and ${figures} figures, plus ${DE_ARTICLES.length} German`);
