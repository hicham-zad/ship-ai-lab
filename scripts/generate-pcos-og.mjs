// Generates 1200x630 Open Graph PNGs for the /pcos landing page, feature pages and guides.
// Usage: node scripts/generate-pcos-og.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT = path.resolve('public/pcos/og');
fs.mkdirSync(OUT, { recursive: true });

// Same tokens as app/[locale]/pcos/pcos-styles.ts
const C = { bg: '#F6F5FA', tint: '#E6F6EC', green: '#2F8F5B', ink: '#2E2A45', soft: '#5F5C70', line: '#E2E0EA', blob: '#CDEBDA' };
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Arial, sans-serif";

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(text, maxChars) {
  const lines = [];
  let cur = '';
  for (const w of text.split(' ')) {
    if ((cur + ' ' + w).trim().length > maxChars && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Pulls slug, h1 and first screenshot out of a data file without importing TypeScript. */
function parse(file, kindOf) {
  const src = fs.readFileSync(file, 'utf8');
  const out = [];
  for (const m of src.matchAll(/^    slug: '([^']+)'/gm)) {
    const next = src.indexOf("\n    slug: '", m.index + 10);
    const block = src.slice(m.index, next === -1 ? src.length : next);
    const h1 = /^    h1: \['([^']*)', '([^']*)'\]/m.exec(block);
    if (!h1) continue;
    const shot = /\{ file: '([^']+)'/.exec(block)?.[1] ?? 'home.png';
    out.push({ slug: m[1], title: (h1[1] + h1[2]).replace(/\s+/g, ' ').trim(), kicker: kindOf(block), shot });
  }
  return out;
}

const items = [
  ...parse('data/pcos/features.ts', () => 'App feature'),
  ...parse('data/pcos/guides.ts', (b) => (/kind: 'tool'/.test(b) ? 'Free tool' : /kind: 'compare'/.test(b) && /alternative|best-pcos-apps/.test(b.slice(0, 80)) ? 'Compared' : 'Guide')),
  { slug: 'pcos', title: 'A PCOS tracker app for PCOS and endometriosis', kicker: 'Free to log', shot: 'home.png' },
];

const FOOT = { 'App feature': 'Free to log. No account. Data stays on your phone.', 'Free tool': 'Free, runs in your browser, nothing is sent', Guide: 'Sourced from guidelines, NHS and NICE', Compared: 'Prices from the US App Store listings', 'Free to log': 'Cycle, pain, symptoms, food and blood sugar in one place' };

const shotCache = new Map();
async function phoneFor(file) {
  if (shotCache.has(file)) return shotCache.get(file);
  const base = file.replace(/\.(png|webp)$/, '');
  const srcFile = ['png', 'webp'].map((e) => path.resolve(`public/pcos/${base}.${e}`)).find((p) => fs.existsSync(p)) ?? path.resolve('public/pcos/home.png');
  const meta = await sharp(srcFile).metadata();
  const W = 340, H = Math.round((W * meta.height) / meta.width);
  const raw = await sharp(srcFile).resize(W, H).png().toBuffer();
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" rx="42" fill="#fff"/></svg>`);
  const VIS = Math.min(H, 630 - 60);
  const phone = await sharp(await sharp(raw).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer()).extract({ left: 0, top: 0, width: W, height: VIS }).png().toBuffer();
  const shadow = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W + 80}" height="${VIS + 40}"><rect x="40" y="50" width="${W}" height="${H}" rx="42" fill="${C.ink}" opacity="0.2" filter="url(#b)"/><defs><filter id="b"><feGaussianBlur stdDeviation="18"/></filter></defs></svg>`);
  const r = { phone, shadow, W };
  shotCache.set(file, r);
  return r;
}

const icon = await sharp(path.resolve('public/pcos-app-icon.png')).resize(56, 56)
  .composite([{ input: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56"><rect width="56" height="56" rx="15" fill="#fff"/></svg>'), blend: 'dest-in' }])
  .png().toBuffer();
const brand = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="560" height="60"><text x="0" y="42" font-family="${SERIF}" font-weight="800" font-size="38" fill="${C.ink}">PCOS &amp; Endo Tracker</text></svg>`);

async function card({ slug, title, kicker, shot }) {
  let size = 56, lines = wrap(title, 20);
  if (lines.length > 4) { size = 46; lines = wrap(title, 25); }
  if (lines.length > 5) { size = 40; lines = wrap(title, 29); }
  const lh = size * 1.14;
  const startY = 262;
  const kw = Math.max(120, kicker.length * 13 + 40);
  const tspans = lines.map((l, i) => `<text x="72" y="${startY + i * lh}" font-family="${SERIF}" font-weight="700" font-size="${size}" fill="${C.ink}" letter-spacing="-1">${esc(l)}</text>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${C.bg}"/>
    <circle cx="1060" cy="40" r="230" fill="${C.tint}"/>
    <circle cx="1180" cy="520" r="140" fill="${C.blob}" opacity="0.6"/>
    <circle cx="-30" cy="640" r="170" fill="${C.tint}"/>
    <g transform="translate(72 160)"><rect width="${kw}" height="38" rx="19" fill="#fff" stroke="${C.line}"/><text x="${kw / 2}" y="26" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="15" fill="${C.green}" letter-spacing="1.4">${esc(kicker.toUpperCase())}</text></g>
    ${tspans}
    <text x="72" y="${Math.min(startY + lines.length * lh + 22, 556)}" font-family="${SANS}" font-weight="600" font-size="23" fill="${C.soft}">${esc(FOOT[kicker])}</text>
    <text x="72" y="590" font-family="${SANS}" font-weight="600" font-size="20" fill="${C.soft}">shipailab.com/pcos</text>
  </svg>`;
  const { phone, shadow } = await phoneFor(shot);
  const px = 790, py = 60;
  await sharp(Buffer.from(svg))
    .composite([
      { input: shadow, left: px - 40, top: py - 40 },
      { input: phone, left: px, top: py },
      { input: icon, left: 72, top: 52 },
      { input: brand, left: 142, top: 48 },
    ])
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(path.join(OUT, `${slug}.png`));
}

for (const it of items) await card(it);
console.log(`Wrote ${items.length} cards to ${OUT}`);
