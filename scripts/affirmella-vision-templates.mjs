// Builds the free 2027 vision board templates for affirmella.shipailab.com/vision-board/how-to-make-a-vision-board.
// Output: public/affirmella/templates/*.png (+ small .webp previews). Run: node scripts/affirmella-vision-templates.mjs
// Palette = the app (manifest-app/lib/theme.ts). Layouts are empty labelled boxes: the reader fills them with their own photos.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT = path.join(process.cwd(), 'public/affirmella/templates');
fs.mkdirSync(OUT, { recursive: true });

const C = { cream: '#F8F3EF', plum: '#4A2C51', rose: '#C9557A', muted: '#7A6A7E', tints: ['#F6D9DF', '#E6DCF2', '#F9E0CD', '#DDE8D6', '#F8EDC8'] };
const FONT = "Outfit, 'Helvetica Neue', Arial, sans-serif";

/** tiles in grid cells; grid = {cols, rows}; box = drawing area */
function svg({ w, h, grid, tiles, title, sub, pad, gap, radius, titleSize }) {
  const top = pad + titleSize * 2.1;
  const areaW = w - pad * 2;
  const areaH = h - top - pad - titleSize * 0.6;
  const cw = (areaW - gap * (grid.cols - 1)) / grid.cols;
  const ch = (areaH - gap * (grid.rows - 1)) / grid.rows;
  const rects = tiles
    .map((t, i) => {
      const x = pad + t.x * (cw + gap);
      const y = top + t.y * (ch + gap);
      const tw = t.w * cw + (t.w - 1) * gap;
      const th = t.h * ch + (t.h - 1) * gap;
      const fs = Math.round(Math.min(tw, th) * 0.11 + titleSize * 0.12);
      return `<rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="${radius}" fill="${C.tints[i % 5]}"/>
<text x="${x + tw / 2}" y="${y + th / 2}" text-anchor="middle" dominant-baseline="middle" font-family="${FONT}" font-size="${fs}" font-weight="600" fill="${C.plum}" opacity="0.55">${t.label}</text>`;
    })
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<rect width="100%" height="100%" fill="${C.cream}"/>
<text x="${pad}" y="${pad + titleSize}" font-family="${FONT}" font-size="${titleSize}" font-weight="700" fill="${C.plum}">${title}</text>
<text x="${w - pad}" y="${pad + titleSize}" text-anchor="end" font-family="${FONT}" font-size="${titleSize * 0.42}" fill="${C.rose}">${sub}</text>
${rects}
<text x="${w / 2}" y="${h - pad * 0.45}" text-anchor="middle" font-family="${FONT}" font-size="${titleSize * 0.28}" fill="${C.muted}">affirmella.shipailab.com</text>
</svg>`;
}

const LIFE = ['Health', 'Money', 'Love', 'Career', 'Home', 'Travel', 'Me', 'Friends', 'Learn'];

const TEMPLATES = [
  {
    // Same 7-tile, 2:3 layout as the board in the app, stretched to a 9:16 lock screen.
    file: 'vision-board-2027-phone-wallpaper',
    w: 1080, h: 1920, pad: 64, gap: 22, radius: 34, titleSize: 76,
    title: 'My 2027', sub: 'phone wallpaper',
    grid: { cols: 6, rows: 9 },
    tiles: [
      { x: 0, y: 0, w: 3, h: 4 }, { x: 3, y: 0, w: 3, h: 2 }, { x: 3, y: 2, w: 3, h: 2 }, { x: 0, y: 4, w: 2, h: 2 },
      { x: 2, y: 4, w: 4, h: 3 }, { x: 0, y: 6, w: 2, h: 3 }, { x: 2, y: 7, w: 4, h: 2 },
    ].map((t, i) => ({ ...t, label: LIFE[i] })),
  },
  {
    // Printable: 2:3 portrait, 9 life areas.
    file: 'vision-board-2027-printable',
    w: 2400, h: 3600, pad: 140, gap: 48, radius: 60, titleSize: 170,
    title: 'My 2027', sub: 'vision board',
    grid: { cols: 3, rows: 3 },
    tiles: LIFE.map((label, i) => ({ x: i % 3, y: Math.floor(i / 3), w: 1, h: 1, label })),
  },
  {
    // Desktop wallpaper 16:9, 8 areas with a big centre word.
    file: 'vision-board-2027-desktop',
    w: 1920, h: 1080, pad: 60, gap: 20, radius: 28, titleSize: 64,
    title: 'My 2027', sub: 'desktop wallpaper',
    grid: { cols: 4, rows: 3 },
    tiles: [
      { x: 0, y: 0, w: 1, h: 1, label: 'Health' }, { x: 1, y: 0, w: 2, h: 1, label: 'Career' }, { x: 3, y: 0, w: 1, h: 2, label: 'Travel' },
      { x: 0, y: 1, w: 1, h: 2, label: 'Love' }, { x: 1, y: 1, w: 2, h: 1, label: 'Word of the year' }, { x: 1, y: 2, w: 1, h: 1, label: 'Money' },
      { x: 2, y: 2, w: 1, h: 1, label: 'Home' }, { x: 3, y: 2, w: 1, h: 1, label: 'Me' },
    ],
  },
];

for (const t of TEMPLATES) {
  const buf = Buffer.from(svg(t));
  await sharp(buf).png({ compressionLevel: 9 }).toFile(path.join(OUT, `${t.file}.png`));
  await sharp(buf).resize({ width: 480 }).webp({ quality: 82 }).toFile(path.join(OUT, `${t.file}-preview.webp`));
  console.log('wrote', t.file);
}
