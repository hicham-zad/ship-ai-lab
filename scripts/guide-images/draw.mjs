// Hand-drawn (sketchnote) images for the Affirmella + SNLE Prep guide pages, same format as the TikoNote blog images
// (~/Desktop/tiko-note/seo-batch/images: lib.mjs strokes, Chalkboard SE headings, Avenir body, yellow highlighter title,
// tinted boxes with wobbly outlines, source line bottom-left, brand mark bottom-right, 1600x900).
// Run: node scripts/guide-images/draw.mjs && node scripts/guide-images/render.mjs
// Facts drawn here come from the page sources (app code for Affirmella, SCFHS SNLE guideline Sept 2025 for SNLE Prep).
import fs from 'node:fs';
import * as L from './lib.mjs';
const { out, line, arrow, text, OR, BL, GR, PU, K } = L;
const ROOT = new URL('../../', import.meta.url).pathname;
const OUT = `${ROOT}scripts/guide-images/out/`;
fs.mkdirSync(OUT, { recursive: true });

const hl = (x, y, w) => out.push(`<path d="M${x} ${y} Q${x + w / 2} ${y - 8} ${x + w} ${y} L${x + w} ${y + 18} Q${x + w / 2} ${y + 24} ${x} ${y + 16} Z" fill="#FFD84D" opacity=".85"/>`);
const rect = (x, y, w, h, o) => { for (const [a, b, c, d] of [[x, y, x + w, y], [x + w, y, x + w, y + h], [x + w, y + h, x, y + h], [x, y + h, x, y]]) line(a, b, c, d, { rough: 0.8, ...o }); };
const fill = (x, y, w, h, c) => out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c}"/>`);
const F = { [BL]: '#e3edff', [OR]: '#ffe9dc', [PU]: '#efe4fb', [GR]: '#e2f4e8' };
const C4 = [BL, OR, PU, GR];
const t = (x, y, s, z, c = K, a = 'start') => text(x, y, s, z, c, 'bold', a);
const n = (x, y, s, z = 28, c = '#555', a = 'start') => text(x, y, s, z, c, 'normal', a);
const head = (title, sub, w) => { hl(60, 96, w); t(56, 88, title, 62); if (sub) n(58, 146, sub, 30, '#444'); };
const box = (x, y, w, h, c) => { fill(x, y, w, h, F[c]); rect(x, y, w, h, { c, w: 4, pass: 1 }); };

const BRANDS = {
  aff: { logo: `${ROOT}public/affirmella/logo-64.webp`, name: 'Affirmella' },
  np: { logo: `${ROOT}public/nurseprep/logo-64.webp`, name: 'SNLE Prep' },
};
let brand = BRANDS.aff;
const page = (w, h) => {
  const nameW = brand.name.length * 15;
  return L.html(w, h).replace(
    '</svg>',
    `<image href="${brand.logo}" x="${w - nameW - 110}" y="${h - 62}" width="40" height="40"/><text x="${w - nameW - 60}" y="${h - 32}" font-size="28" font-weight="700" fill="#1b1b1b" font-family="'Chalkboard SE','Marker Felt',sans-serif">${brand.name}</text></svg>`,
  );
};
const save = (name, draw, w = 1600, h = 900) => { out.length = 0; draw(w, h); fs.writeFileSync(`${OUT}${name}.html`, page(w, h)); };
const src = (s, h = 900) => n(60, h - 32, s, 26, '#777');

// ===================== Affirmella =====================
brand = BRANDS.aff;

// --- how to make a vision board: 7 steps
const STEPS = [['Pick areas', '5 to 9 parts of life'], ['One sentence', 'per area, present tense'], ['One picture', 'per sentence'], ['Pick a base', 'paper or phone'], ['Big goal', 'in the biggest box'], ['Add words', 'a date, a number'], ['See it daily', 'lock screen, mirror']];
save('vision-board-7-steps', () => {
  head('How to make a vision board', '7 steps, about an hour', 840);
  STEPS.forEach(([a, b], i) => {
    const col = i % 4, row = Math.floor(i / 4), x = 70 + col * 380 + row * 190, y = 200 + row * 320, c = C4[i % 4];
    box(x, y, 330, 250, c); t(x + 30, y + 60, String(i + 1), 48, c); t(x + 165, y + 140, a, 42, K, 'middle'); n(x + 165, y + 195, b, 28, '#333', 'middle');
    if (i < 6 && col < 3 && !(row === 1 && col === 2)) arrow([[x + 335, y + 125], [x + 375, y + 125]], { c: K, w: 4 });
  });
  arrow([[1370, 455], [1370, 490], [1200, 510]], { c: K, w: 4 });
  src('Diagram only. Steps from this guide.');
});

// --- what to put on it: the 7-box board with ideas
const AREAS = [['Health', 'a walk, a class, sleep time'], ['Money', 'the savings number'], ['Love', 'people, a place to go'], ['Career', 'the job title or grade'], ['Home', 'one finished room'], ['Travel', 'one real trip + month'], ['You', 'a hobby, a book list']];
const TILES = [[0, 0, 3, 4], [3, 0, 3, 2], [3, 2, 3, 2], [0, 4, 2, 2], [2, 4, 4, 3], [0, 6, 2, 3], [2, 7, 4, 2]];
save('vision-board-what-to-put-on-it', () => {
  head('What to put on a vision board', 'one picture per life area, big goal = big box', 960);
  const x0 = 80, y0 = 190, cw = 70, ch = 70;
  TILES.forEach(([x, y, w, h], i) => { const c = C4[i % 4]; box(x0 + x * cw + 6, y0 + y * ch + 6, w * cw - 12, h * ch - 12, c); t(x0 + (x + w / 2) * cw, y0 + (y + h / 2) * ch + 12, AREAS[i][0], w > 2 ? 34 : 28, K, 'middle'); });
  AREAS.forEach(([a, b], i) => { const y = 225 + i * 86, c = C4[i % 4]; t(620, y, a, 36, c); n(800, y, b, 32, K); });
  src('Diagram only. Same 7-box, 2:3 layout as the board in the Affirmella app.');
});

// --- free 2027 templates (sketch style, usable: empty labelled boxes)
const tpl = (name, w, h, grid, tiles, title, sub, scale) => save(name, () => {
  const pad = 60 * scale, top = 150 * scale, cw = (w - pad * 2) / grid[0], ch = (h - top - 110 * scale) / grid[1];
  hl(pad, 96 * scale, 380 * scale); t(pad - 4, 88 * scale, title, 62 * scale); n(w - pad, 88 * scale, sub, 28 * scale, OR, 'end');
  tiles.forEach(([x, y, tw, th, label], i) => { const c = C4[i % 4]; const bx = pad + x * cw + 10 * scale, by = top + y * ch + 10 * scale, bw = tw * cw - 20 * scale, bh = th * ch - 20 * scale; fill(bx, by, bw, bh, F[c]); rect(bx, by, bw, bh, { c, w: 4 * scale, pass: 1 }); t(bx + 24 * scale, by + 52 * scale, label, 38 * scale, c); });
  n(pad, h - 40 * scale, 'Fill each box with your own photo.', 26 * scale, '#777');
}, w, h);
const LIFE7 = ['Health', 'Money', 'Love', 'Career', 'Home', 'Travel', 'Me'];
tpl('template-2027-phone', 1080, 1920, [6, 9], TILES.map((t7, i) => [...t7, LIFE7[i]]), 'My 2027', 'phone wallpaper', 1);
const LIFE9 = ['Health', 'Money', 'Love', 'Career', 'Home', 'Travel', 'Me', 'Friends', 'Learn'];
tpl('template-2027-printable', 2400, 3600, [3, 3], LIFE9.map((l, i) => [i % 3, Math.floor(i / 3), 1, 1, l]), 'My 2027', 'vision board', 2.2);
tpl('template-2027-desktop', 1920, 1080, [4, 3], [[0, 0, 1, 1, 'Health'], [1, 0, 2, 1, 'Career'], [3, 0, 1, 2, 'Travel'], [0, 1, 1, 2, 'Love'], [1, 1, 2, 1, 'Word of the year'], [1, 2, 1, 1, 'Money'], [2, 2, 1, 1, 'Home'], [3, 2, 1, 1, 'Me']], 'My 2027', 'desktop wallpaper', 1);

// --- digital vision board: 3 ways
save('digital-vision-board-3-ways', () => {
  head('3 free ways to make a digital vision board', 'pick the one you will actually open', 1260);
  [['Photo album', BL, ['save pictures to', 'one album "2027"'], ['+ zero setup', '- nothing to set', '  as wallpaper']], ['Template + editor', OR, ['fill a template', 'in Canva or photos'], ['+ looks designed', '- slow to change', '  on a phone']], ['Vision board app', GR, ['tap a box,', 'pick a photo'], ['+ changes in seconds', '- check what the', '  free plan saves']]].forEach(([h, c, how, pc], i) => {
    const x = 70 + i * 500; box(x, 200, 460, 590, c); t(x + 230, 270, h, 44, c, 'middle');
    how.forEach((s, k) => n(x + 230, 350 + k * 44, s, 32, K, 'middle'));
    line(x + 40, 470, x + 420, 470, { c, w: 3, pass: 1 });
    let pcol = K;
    pc.forEach((s, k) => { pcol = s.startsWith('+') ? GR : s.startsWith('-') ? OR : pcol; t(x + 50, 545 + k * 60, s.trim(), 32, pcol); if (s.startsWith('  ')) out[out.length - 1] = out[out.length - 1].replace(`x="${x + 50}"`, `x="${x + 74}"`); });
  });
  src('Diagram only.');
});

// --- digital: 5 checks before paying
save('vision-board-app-checklist', () => {
  head('Before you pay for a vision board app', '5 questions to ask any app', 1060);
  [['Can I save the board as an image for free?', 'no image = no wallpaper'], ['Do I need an account?', 'your goals are personal'], ['Does it work offline?', 'photos stay on the phone'], ['Is there a one-time price?', 'weekly plans add up'], ['Can I move it to a new phone?', 'look for backup + restore']].forEach(([q, a], i) => {
    const y = 200 + i * 128, c = C4[i % 4]; rect(80, y, 56, 56, { c, w: 5, pass: 2 }); line(92, y + 30, 106, y + 46, { c: GR, w: 6, pass: 1 }); line(106, y + 46, 132, y + 8, { c: GR, w: 6, pass: 1 });
    t(170, y + 42, q, 40, K); n(1530, y + 42, a, 30, c, 'end');
  });
  src('Checklist from common complaints on app store pages for vision board apps.');
});

// --- free affirmation app: I will -> I am
save('affirmation-rewrite-i-will-to-i-am', () => {
  head('How to write an affirmation', 'present tense, believable, one breath long', 820);
  [['I will be calm before exams', 'I am calm before exams'], ['I want to save money', 'I am getting better with money every month'], ['I hope I find love', 'I am open to a calm, kind relationship']].forEach(([a, b], i) => {
    const y = 210 + i * 200; box(70, y, 560, 140, OR); t(350, y + 82, a, 34, K, 'middle'); line(110, y + 72, 590, y + 72, { c: OR, w: 4, pass: 1 });
    arrow([[650, y + 70], [770, y + 70]], { c: K, w: 5 }); box(790, y, 740, 140, GR);
    if (b.length > 30) { const cut = b.lastIndexOf(' ', 26); t(1160, y + 62, b.slice(0, cut), 34, K, 'middle'); t(1160, y + 108, b.slice(cut + 1), 34, K, 'middle'); } else t(1160, y + 82, b, 34, K, 'middle');
  });
  t(350, 190, 'not this', 30, OR, 'middle'); t(1160, 190, 'this', 30, GR, 'middle');
  src('The Affirmella scripting journal flags "I will" and "I want" the same way.');
});

// --- affirmation routine loop
save('daily-affirmation-routine', () => {
  head('A daily affirmation routine', '5 lines, same time every day', 720);
  const P = [['Write 5 lines', 'your own words'], ['Record them', 'in your voice'], ['Play on loop', 'morning or bedtime'], ['Say them out loud', 'with the recording'], ['Edit weekly', 'drop what feels fake']];
  const cx = 800, cy = 510, R = 290;
  P.forEach(([a, b], i) => { const ang = -Math.PI / 2 + i * 2 * Math.PI / 5, x = cx + Math.cos(ang) * R * 1.55, y = cy + Math.sin(ang) * R, c = C4[i % 4]; box(x - 190, y - 70, 380, 140, c); t(x, y - 6, a, 36, K, 'middle'); n(x, y + 40, b, 28, '#333', 'middle'); });
  for (let i = 0; i < 5; i++) { const a1 = -Math.PI / 2 + i * 2 * Math.PI / 5 + 0.38, a2 = a1 + 2 * Math.PI / 5 - 0.76; arrow([[cx + Math.cos(a1) * R * 0.95, cy + Math.sin(a1) * R * 0.62], [cx + Math.cos((a1 + a2) / 2) * R, cy + Math.sin((a1 + a2) / 2) * R * 0.66], [cx + Math.cos(a2) * R * 0.95, cy + Math.sin(a2) * R * 0.62]], { c: '#999', w: 4 }); }
  src('Diagram only.');
});

// --- 369 method: the day
save('369-method-3-6-9', () => {
  head('The 369 method in one day', 'one sentence, 18 times', 700);
  [['Morning', 3, BL, 'after you wake up'], ['Afternoon', 6, OR, 'from noon'], ['Night', 9, PU, 'from 6 pm, slowly']].forEach(([h, k, c, s], i) => {
    const x = 70 + i * 500; box(x, 200, 460, 560, c); t(x + 230, 280, h, 44, c, 'middle'); t(x + 230, 420, String(k), 130, c, 'middle'); n(x + 230, 480, s, 30, '#333', 'middle');
    for (let r = 0; r < k; r++) { const lx = x + 60 + (r % 3) * 120, ly = 545 + Math.floor(r / 3) * 60; line(lx, ly, lx + 95, ly + 3, { c: K, w: 4, pass: 1 }); }
  });
  t(800, 830, '3 + 6 + 9 = 18 lines a day', 40, K, 'middle');
  src('Diagram only.');
});

// --- 369: 33 days grid
save('369-method-33-days', () => {
  head('33 days = 594 lines', 'keep the same sentence the whole round', 760);
  for (let d = 0; d < 33; d++) { const col = d % 11, row = Math.floor(d / 11), x = 90 + col * 130, y = 210 + row * 170, done = d < 12, c = done ? GR : '#999'; if (done) fill(x, y, 110, 130, F[GR]); rect(x, y, 110, 130, { c, w: 4, pass: 1 }); n(x + 55, y + 50, `day ${d + 1}`, 24, '#555', 'middle'); if (done) { line(x + 30, y + 85, x + 50, y + 105, { c: GR, w: 6, pass: 1 }); line(x + 50, y + 105, x + 85, y + 65, { c: GR, w: 6, pass: 1 }); } }
  t(90, 790, 'Missed a session? Do it when you remember and keep going.', 36, OR);
  src('18 lines × 33 days = 594. Diagram only.');
});

// ===================== SNLE Prep =====================
brand = BRANDS.np;

save('snle-blueprint-chart', () => {
  head('SNLE blueprint', '200 questions, share of each section', 520);
  const S = [['Adult Nursing', 40, 80], ['Maternal-Child', 30, 60], ['Fundamentals', 20, 40], ['Management', 10, 20]];
  S.forEach(([s, p, q], i) => { const y = 220 + i * 140, w = p / 40 * 720, c = C4[i]; t(440, y + 60, s, 36, K, 'end'); box(470, y, w, 90, c); t(495 + w, y + 62, `${p}%`, 44, c); n(600 + w, y + 60, `about ${q} Qs`, 30, '#444'); });
  src('Source: SCFHS SNLE Examination Content Guideline, Sept 2025 (each share can move up to 5%).');
});

save('snle-exam-day-timeline', () => {
  head('SNLE exam day', '2 blocks of 100 questions', 620);
  const x0 = 90, W = 1420, tot = 270, sx = (m) => x0 + (m / tot) * W;
  box(sx(0), 300, sx(120) - sx(0), 200, BL); t((sx(0) + sx(120)) / 2, 390, 'Block 1', 48, BL, 'middle'); n((sx(0) + sx(120)) / 2, 445, '100 questions · 120 min', 32, K, 'middle');
  box(sx(120) + 8, 300, sx(150) - sx(120) - 16, 200, OR); t((sx(120) + sx(150)) / 2, 395, 'Break', 34, OR, 'middle'); n((sx(120) + sx(150)) / 2, 445, '30 min', 30, K, 'middle');
  box(sx(150), 300, sx(270) - sx(150), 200, PU); t((sx(150) + sx(270)) / 2, 390, 'Block 2', 48, PU, 'middle'); n((sx(150) + sx(270)) / 2, 445, '100 questions · 120 min', 32, K, 'middle');
  line(x0, 560, x0 + W, 560, { c: K, w: 4, pass: 1 }); [0, 60, 120, 150, 210, 270].forEach((m) => { line(sx(m), 545, sx(m), 575, { c: K, w: 4, pass: 1 }); n(sx(m), 615, `${Math.floor(m / 60)}h${String(m % 60).padStart(2, '0')}`, 28, '#444', 'middle'); });
  t(90, 720, 'Over the break time? Block 2 starts by itself.', 36, OR); t(90, 780, 'Pass mark: 500 on a 200 to 800 scale.', 36, GR);
  src('Source: SCFHS SNLE Examination Content Guideline, Sept 2025.');
});

save('saudi-prometric-booking-steps', () => {
  head('From application to result', 'SCFHS exam at a Prometric center', 760);
  [['Apply', ['SCFHS', 'e-application']], ['Get permit', ['by email, with', 'your eligibility', 'period']], ['Book a date', ['up to 3 months', 'ahead']], ['Test day', ['permit +', 'matching ID']], ['Result', ['2 to 6 weeks', 'after the', 'window closes']]].forEach(([a, b], i) => {
    const x = 50 + i * 305, c = [BL, OR, PU, GR, BL][i]; box(x, 260, 270, 360, c); t(x + 30, 320, String(i + 1), 44, c); t(x + 135, 420, a, 38, K, 'middle');
    b.forEach((s, k) => n(x + 135, 480 + k * 38, s, 28, '#333', 'middle'));
    if (i < 4) arrow([[x + 272, 440], [x + 302, 440]], { c: K, w: 4 });
  });
  t(60, 740, 'Up to 4 SNLE attempts a year, one per testing window.', 36, OR);
  src('Source: SCFHS SNLE Examination Content Guideline, Sept 2025.');
});

save('saudi-prometric-test-day-checklist', () => {
  head('Test day checklist', 'what SCFHS asks for', 560);
  [['Scheduling permit', 'paper or on your phone'], ['Unexpired ID', 'passport, or national/residence ID in KSA'], ['Same name', 'ID must match the permit exactly'], ['Be on time', 'more than 30 min late = counts as an attempt'], ['Back early from break', 'sign-in can take about 10 min']].forEach(([q, a], i) => {
    const y = 200 + i * 128, c = C4[i % 4]; rect(80, y, 56, 56, { c, w: 5, pass: 2 }); line(92, y + 30, 106, y + 46, { c: GR, w: 6, pass: 1 }); line(106, y + 46, 132, y + 8, { c: GR, w: 6, pass: 1 });
    t(170, y + 42, q, 40, K); n(1530, y + 42, a, 30, c, 'end');
  });
  src('Source: SCFHS SNLE Examination Content Guideline, Sept 2025. Centers open 7:30 a.m.');
});

// ===================== Affirmella wave 2 (2026-12-02) =====================
brand = BRANDS.aff;
const stepRow = (items, y0 = 250, h = 380) => items.forEach(([a, b], i) => {
  const x = 50 + i * 300, c = [BL, OR, PU, GR, BL][i]; box(x, y0, 270, h, c); t(x + 30, y0 + 60, String(i + 1), 44, c); t(x + 135, y0 + 170, a, 34, K, 'middle');
  b.forEach((s, k) => n(x + 135, y0 + 240 + k * 42, s, 28, '#333', 'middle'));
  if (i < items.length - 1) arrow([[x + 272, y0 + 190], [x + 298, y0 + 190]], { c: K, w: 4 });
});
const twoCol = (rows, lh, rh, y0 = 230, step = 150) => {
  t(350, y0 - 30, lh, 30, OR, 'middle'); t(1160, y0 - 30, rh, 30, GR, 'middle');
  rows.forEach(([a, b], i) => {
    const y = y0 + i * step; box(70, y, 560, 110, OR); t(350, y + 66, a, 30, K, 'middle');
    arrow([[650, y + 55], [770, y + 55]], { c: K, w: 5 }); box(790, y, 740, 110, GR); t(1160, y + 66, b, 30, K, 'middle');
  });
};

save('law-of-assumption-5-steps', () => {
  head('Law of assumption in 5 steps', 'one scene, felt as done, before sleep', 760);
  stepRow([['One wish', ['one at a time']], ['A scene after', ['a call, a message,', 'a sentence']], ['Short + sensory', ['see, hear, hold', 'same every night']], ['Loop it drowsy', ['in bed, 1 to 5 min', 'until you drift off']], ['Act from it', ['one small step', 'the next day']]]);
  t(60, 740, 'Then each morning: name one obstacle, write one if-then plan.', 34, OR);
  src('Method: Neville Goddard (Wikipedia). Plan step: Gollwitzer et al. 2018.');
});

save('law-of-assumption-vs-attraction', () => {
  head('Law of assumption vs law of attraction', 'two ideas from New Thought', 1080);
  [['Law of assumption', PU, ['Neville Goddard', 'feel the wish as done', 'one scene before sleep', '"state akin to sleep"']], ['Law of attraction', BL, ['New Thought, The Secret', 'thoughts attract things', 'positive thinking', 'affirmations, vision boards']]].forEach(([h, c, ls], i) => {
    const x = 90 + i * 730; box(x, 200, 690, 470, c); t(x + 345, 275, h, 44, c, 'middle'); ls.forEach((l, k) => n(x + 345, 370 + k * 70, l, 34, K, 'middle'));
  });
  t(800, 760, 'Evidence for either as a law: none in controlled research.', 36, OR, 'middle');
  src('Sources: Wikipedia, Neville Goddard; Wikipedia, Law of attraction (New Thought).');
});

save('morning-affirmation-5-minutes', () => {
  head('A 5-minute morning affirmation routine', 'before you check your phone', 1060);
  stepRow([['Phone away', ['first words', 'are yours']], ['One breath', ['in through nose,', 'long breath out']], ['3 lines aloud', ['slowly, or in', 'your own voice']], ['One value', ['what matters', 'most today?']], ['One action', ['the first step', 'the line points to']]]);
  t(60, 740, 'Believable lines + a values question = what research supports best.', 34, OR);
  src('Research: Wood et al. 2009; Epton et al. 2015.');
});

save('morning-affirmation-believable-rewrite', () => {
  head('From too big to believable', 'if your brain argues back, rewrite the line', 940);
  twoCol([['I am unstoppable.', 'I can do the next hard thing.'], ['I love everything about my life.', 'I notice what is going right today.'], ['I am never anxious.', 'I can feel anxious and still do it.'], ['Today will be perfect.', 'Today I do one thing well.']], 'too big', 'believable', 240, 145);
  src('Why: Wood, Perunovic and Lee 2009 (Psychological Science).');
});

save('self-love-affirmation-ladder', () => {
  head('The self-love affirmation ladder', 'start where it feels almost true', 900);
  const L = [['I am enough as I am.', GR], ['I treat myself with care.', PU], ['I can be kind to myself today.', OR], ['I am learning to be on my own side.', BL]];
  line(340, 200, 340, 740, { c: K, w: 6, pass: 2 }); line(560, 200, 560, 740, { c: K, w: 6, pass: 2 });
  L.forEach(([s, c], i) => { const y = 250 + i * 140; line(340, y, 560, y, { c: K, w: 6, pass: 2 }); box(620, y - 50, 880, 100, c); t(660, y + 12, s, 36, K); n(300, y + 12, `step ${4 - i}`, 28, c, 'end'); });
  t(450, 790, 'start here', 30, BL, 'middle');
  src('Why start low: Wood et al. 2009. Climb a step every two weeks.');
});

save('self-love-values-exercise', () => {
  head('A 10-minute values exercise', 'the kind of self-affirmation research studies', 1000);
  [['Circle one value', ['family, faith, honesty,', 'kindness, learning, health']], ['Why it matters', ['5 minutes, no editing,', 'just write']], ['When you lived it', ['one recent, real moment,', 'even a tiny one']]].forEach(([a, b], i) => {
    const x = 70 + i * 500, c = [BL, OR, GR][i]; box(x, 220, 460, 420, c); t(x + 40, 290, String(i + 1), 48, c); t(x + 230, 400, a, 40, K, 'middle'); b.forEach((s, k) => n(x + 230, 480 + k * 46, s, 30, '#333', 'middle'));
    if (i < 2) arrow([[x + 462, 430], [x + 498, 430]], { c: K, w: 4 });
  });
  t(70, 740, 'Then read your bridge affirmation.', 36, PU);
  src('Research: Epton et al. 2015, meta-analysis of 144 experimental tests.');
});

save('money-affirmation-action-pairs', () => {
  head('Money affirmation + money habit', 'the line starts it, the habit moves the money', 880);
  twoCol([['I check my numbers without fear.', 'Sunday: 10-minute balance check'], ['I pay myself first.', 'Auto-transfer to savings on payday'], ['Every payment is progress.', 'Extra payment on one debt'], ['I can ask for what I am worth.', 'Look up the pay range this week']], 'affirmation', 'habit', 240, 145);
  src('Tracking progress helps: Harkin et al. 2016, 138 studies.');
});

save('money-affirmation-rewrite', () => {
  head('From money worry to a line you believe', 'present tense, believable, points to an action', 1000);
  twoCol([['I am bad with money.', 'I am getting better with money every month.'], ['I will never get out of debt.', 'Every payment is progress.'], ['I cannot afford to save.', 'Every saved amount counts.'], ['Asking for a raise is greedy.', 'I can ask for what my work is worth.']], 'the worry', 'the line', 240, 145);
  src('Diagram only.');
});

// ===================== SNLE Prep wave 2 =====================
brand = BRANDS.np;

save('snle-scenario-question-steps', () => {
  head('How to answer a scenario question', '5 steps for SNLE questions', 760);
  stepRow([['Read the ask', ['the last line', 'of the question']], ['Find the patient', ['age, diagnosis,', 'vitals, drugs']], ['Priority words', ['first · priority', 'most appropriate']], ['Cross out', ['never · always', 'delaying the urgent']], ['Safest action', ['airway, breathing,', 'circulation']]]);
  t(60, 740, 'Two options can be true: pick the one that comes first.', 34, OR);
  src('Prioritizing tools: Open RN Nursing Management 2e, ch. 2.3 (CC BY 4.0).');
});

save('mumaris-plus-steps', () => {
  head('Mumaris Plus registration', 'official SCFHS steps', 620);
  stepRow([['Log in', ['portal.scfhs.org.sa']], ['Pick service', ['Professional', 'Registration']], ['Data + docs', ['ID or iqama,', 'employment letter']], ['Pay + submit', ['fees by grade', '(see table)']], ['SCFHS review', ['status by email,', 'then the card']]]);
  t(60, 740, 'Check status any time: SCFHS file number, free, instant.', 34, OR);
  src('Source: SCFHS Professional Registration service guide (node/1985).');
});

save('mumaris-plus-nurse-fees', () => {
  head('SCFHS fees for nurses (SAR)', 'admin + classification + registration', 720);
  [['Nurse Specialist', '200 + 900 + 240', '1,340', BL], ['Senior Nurse Specialist', '200 + 900 + 320', '1,420', PU], ['Nursing Technician', '200 + 400 + 160', '760', OR], ['SNLE eligibility', 'separate service', '120', GR]].forEach(([a, b, c2, c], i) => {
    const y = 210 + i * 140; box(80, y, 1440, 110, c); t(120, y + 68, a, 38, K); n(860, y + 68, b, 32, '#333', 'middle'); t(1480, y + 72, c2, 52, c, 'end');
  });
  src('Sources: SCFHS fee schedule PDF (Jan 2024); SCFHS exam eligibility guide (node/1991).');
});

// ===================== wave 3 (2026-12-03, KP-picked) =====================
brand = BRANDS.aff;
const grid9 = (items, cols, y0, cw, ch, gap = 20) => items.forEach(([a, b], i) => {
  const r = Math.floor(i / cols), c = i % cols, x = 60 + c * (cw + gap), y = y0 + r * (ch + gap), col = [BL, OR, PU, GR][i % 4];
  box(x, y, cw, ch, col); t(x + 24, y + 48, String(i + 1), 34, col); t(x + cw / 2, y + ch / 2 + 6, a, 30, K, 'middle'); if (b) n(x + cw / 2, y + ch / 2 + 46, b, 24, '#333', 'middle');
});

save('vision-board-ideas-life-areas', () => {
  head('Vision board ideas by life area', 'one picture + the action it stands for', 900);
  grid9([['Career', 'job title → apply weekly'], ['Money', 'savings jar → auto transfer'], ['Health', 'running shoes → 3 walks'], ['Love + friends', 'two cups → invite someone'], ['Home', 'calm room → clear a shelf'], ['Travel', 'a city → price the trip'], ['Study', 'grad cap → list deadlines'], ['Self-care', 'a bath → one quiet night']], 4, 200, 355, 250);
  t(60, 790, 'Pick 5 to 8. Every tile gets an action.', 34, OR);
  src('Diagram only.');
});

save('vision-board-examples-three', () => {
  head('3 vision board examples', '7 tiles each, one tile with a date or number', 900);
  [['New job', ['job title', 'workplace', 'course', 'pay range', 'interview', 'I ask for my worth', 'apply by Jan 15']], ['Healthy year', ['shoes', 'water', 'bed 10 pm', 'good food', 'walk', 'feel good', 'race: May 3']], ['Move abroad', ['skyline', 'passport', 'language', 'savings', 'keys', 'the street', 'go: Sept']]].forEach(([h, tiles], k) => {
    const x0 = 70 + k * 500; t(x0 + 220, 215, h, 36, [BL, OR, GR][k], 'middle'); rect(x0, 235, 440, 560, { c: K, w: 4, pass: 1 });
    const pos = [[0, 0, 2, 1], [2, 0, 1, 1], [0, 1, 1, 1], [1, 1, 2, 1], [0, 2, 1, 1], [1, 2, 2, 1], [0, 3, 3, 1]];
    pos.forEach(([cx, cy, w, hh], i) => { const c = [BL, OR, PU, GR][(i + k) % 4]; const x = x0 + 14 + cx * 138, y = 250 + cy * 134; box(x, y, w * 138 - 10, hh * 134 - 10, c); n(x + (w * 138 - 10) / 2, y + 70, tiles[i], 24, i === 6 ? OR : K, 'middle'); });
  });
  src('Diagram only. Example boards written for this article.');
});

save('how-to-manifest-6-steps', () => {
  head('How to manifest something in 6 steps', 'the parts goal research supports', 940);
  [['Get specific', ['one goal,', 'a number or date']], ['Write it', ['present tense,', 'believable']], ['Picture + obstacle', ['the wish, then', 'what gets in the way']], ['If-then plan', ['if obstacle,', 'then action']], ['Act daily', ['one small step,', '10 min counts']], ['Track it', ['a tick a day,', 'on paper']]].forEach(([a, b], i) => {
    const x = 40 + i * 258, c = [BL, OR, PU, GR, BL, OR][i]; box(x, 250, 232, 380, c); t(x + 24, 310, String(i + 1), 44, c); t(x + 116, 420, a, a.length > 14 ? 23 : 27, K, 'middle'); b.forEach((s, k) => n(x + 116, 490 + k * 40, s, 24, '#333', 'middle'));
    if (i < 5) arrow([[x + 234, 440], [x + 256, 440]], { c: K, w: 4 });
  });
  t(60, 740, 'Steps 3 to 6 are the ones with research behind them.', 34, OR);
  src('Research: Gollwitzer et al. 2018; Harkin et al. 2016; Sevincer et al. 2020.');
});

save('manifest-wish-to-plan', () => {
  head('From wish to plan: a worked example', 'a new job', 700);
  stepRow([['Wish', ['a new job']], ['Specific', ['designer role', 'in my city by June']], ['Obstacle', ['I freeze in', 'interviews']], ['If-then', ['if invited, practise', '3 answers that night']], ['First action', ['apply to 2 roles', 'this week']]]);
  t(60, 740, 'Write one of these for your own goal before you visualize.', 34, OR);
  src('Diagram only. Method: wish, obstacle, plan (Gollwitzer et al. 2018).');
});

save('affirmations-for-women-situations', () => {
  head('Affirmations for women by situation', 'start with the one that fits this week', 900);
  [['Confidence', 'I can be nervous and still speak up.'], ['Work', 'I can ask for what my work is worth.'], ['Body', 'My body carries me through every day.'], ['Motherhood', 'I do not have to do it all to be enough.'], ['Hard seasons', 'This is a hard chapter, not the whole story.'], ['Boundaries', 'No is a full sentence.'], ['Peace', 'I release what I cannot control.']].forEach(([a, b], i) => {
    const y = 185 + i * 88, c = [BL, OR, PU, GR][i % 4]; box(70, y, 340, 72, c); t(240, y + 47, a, 30, K, 'middle'); n(450, y + 47, b, 32, K);
  });
  src('Lines from this article; some from the Affirmella app categories.');
});

save('affirmations-for-women-rewrite', () => {
  head('From too big to believable', 'if your brain argues back, rewrite the line', 940);
  twoCol([['I am fearless.', 'I can be nervous and still speak up.'], ['I love my body.', 'My body carries me through every day.'], ['I am the perfect mother.', 'I am a good mother on the messy days too.'], ['I am completely over it.', 'This is a hard chapter, not the whole story.']], 'too big', 'believable', 240, 145);
  src('Why: Wood, Perunovic and Lee 2009 (Psychological Science).');
});

brand = BRANDS.np;
save('dataflow-scfhs-steps', () => {
  head('DataFlow for SCFHS: 9 steps', 'from DataFlow\'s own guide', 720);
  grid9([['Register', 'email + mobile'], ['OTP', 'code by email + SMS'], ['Log in', ''], ['Saudi Arabia', 'then SCFHS'], ['Upload documents', 'passport, degree, licence'], ['Sign the LOA', 'digitally'], ['Review', 'edit before paying'], ['Pay + submit', 'check the total'], ['Receipt', 'verification starts']], 3, 190, 480, 180);
  src('Source: DataFlow Customer Reference Kit for SCFHS (PDF).');
});

save('dataflow-scfhs-fees', () => {
  head('DataFlow fees for SCFHS, nurses (SAR)', 'plus any issuing authority fee', 1000);
  [['New licence (nurse)', '1 qualification + 1 licence', '500', BL], ['Fresh graduate', '1 qualification', '600', PU], ['Renewal (nurse)', '1 document', '350', GR], ['Each extra document', 'add-on only', '300', OR], ['Express (optional)', 'about 14 working days', '+500', BL]].forEach(([a, b, c2, c], i) => {
    const y = 195 + i * 118; box(80, y, 1440, 96, c); t(120, y + 60, a, 34, K); n(860, y + 60, b, 30, '#333', 'middle'); t(1480, y + 64, c2, 46, c, 'end');
  });
  src('Source: DataFlow Customer Reference Kit for SCFHS (PDF). Standard time 15 to 25 working days.');
});

brand = BRANDS.aff;
const wrap2 = (str, max = 15) => { const w = str.split(' '); const out2 = ['']; for (const x of w) { const l = out2[out2.length - 1]; if ((l + ' ' + x).trim().length > max && l) out2.push(x); else out2[out2.length - 1] = (l + ' ' + x).trim(); } return out2; };
const stepRow2 = (items, y0 = 250, h = 380) => items.forEach(([a, b], i) => {
  const x = 50 + i * 300, c = [BL, OR, PU, GR, BL][i]; box(x, y0, 270, h, c); t(x + 30, y0 + 60, String(i + 1), 44, c);
  wrap2(a, 14).forEach((l, k) => t(x + 135, y0 + 150 + k * 40, l, 32, K, 'middle'));
  wrap2(b.join(' '), 20).forEach((l, k) => n(x + 135, y0 + 250 + k * 38, l, 26, '#333', 'middle'));
  if (i < items.length - 1) arrow([[x + 272, y0 + 190], [x + 298, y0 + 190]], { c: K, w: 4 });
});
save('affirmation-anxiety-routine', () => {
  head("A 2-minute routine for anxious moments", 'short, believable, repeatable', 1000);
  stepRow2([["Notice", ["name it: I feel anxious"]], ["Pick a line", ["one that stays true"]], ["Say it slowly", ["twice, out loud or in your head"]], ["One value", ["what matters most today?"]], ["One small step", ["the next thing only"]]]);
  src('Wording rule: Wood, Perunovic and Lee 2009. Not medical advice.');
});

save('affirmation-love-weekly-actions', () => {
  head("Love affirmations paired with a weekly action", 'short, believable, repeatable', 1000);
  stepRow2([["I am easy to love", ["tell one person thank you"]], ["I choose kind people", ["message one friend"]], ["I say what I need", ["ask for one thing this week"]], ["I can move forward", ["go outside for 20 min"]], ["My heart is open", ["say hello to someone new"]]]);
  src('Wording rule: Wood, Perunovic and Lee 2009. Not medical advice.');
});

save('affirmation-sleep-routine', () => {
  head("A 5-minute bedtime affirmation routine", 'short, believable, repeatable', 1000);
  stepRow2([["Screens off", ["lights low"]], ["Write it down", ["tomorrow's list, then close it"]], ["Pick 3 lines", ["quiet ones"]], ["Read or play slowly", ["your own recorded voice"]], ["Stop", ["then rest"]]]);
  src('Wording rule: Wood, Perunovic and Lee 2009. Not medical advice.');
});

brand = BRANDS.np;


brand = BRANDS.aff;
save('words-of-affirmation-specific', () => {
  head('Words of affirmation: vague to specific', 'name what they did and what it meant', 1000);
  twoCol([['You are great.', 'Thank you for listening earlier. It helped.'], ['Good job.', 'I saw how carefully you checked every detail.'], ['I love you.', 'I love how you make me laugh.'], ['You are smart.', 'The way you explained that made it clear.']], 'vague', 'specific', 240, 145);
  src('Examples written for this article. Love languages: Chapman 1992.');
});


brand = BRANDS.aff;
save('subliminal-studies-results', () => {
  head('What studies of subliminal tapes found', 'controlled tests, hidden messages vs placebo', 1100);
  [['1991 · memory + self-esteem tapes', 'N = 237, double-blind', 'no claimed effect; everyone improved a little', BL], ['1992 · weight-loss tapes', 'tapes vs placebo vs none', 'all three groups lost about the same', OR], ['2001 · self-esteem tapes', 'subliminal vs music-only vs waiting', 'placebo effect only', GR]].forEach(([a, b, c, col], i) => {
    const y = 200 + i * 195; box(70, y, 1460, 165, col); t(110, y + 60, a, 38, K); n(110, y + 105, b, 30, '#333'); t(110, y + 145, c, 32, col);
  });
  src('Greenwald et al. 1991; Merikle and Skanes 1992; Froufe and Schwartz 2001 (abstracts).');
});

brand = BRANDS.np;
save('scfhs-path-for-nurses', () => {
  head('The SCFHS path for nurses', 'in order, from official documents', 760);
  stepRow([['Mumaris Plus', ['account + check', 'classification']], ['DataFlow', ['verify degree', 'and licence']], ['Eligibility', ['registration or', 'exam eligibility']], ['The SNLE', ['200 questions,', 'pass mark 500']], ['Registration', ['SCFHS review,', 'then the card']]]);
  t(60, 740, 'Your application shows which route you get.', 34, OR);
  src('Sources: SCFHS service guides; DataFlow SCFHS reference kit; SNLE guideline 2025.');
});

// ===================== SNLE Prep, Arabic (RTL) =====================
// Arabic text: direction="rtl", so text-anchor "start" = right edge, "end" = left edge. System Arabic fonts (no download).
const AR_FONT = "'SF Arabic','Geeza Pro','Noto Sans Arabic',Tahoma,sans-serif";
const ar = (x, y, s, z, c = K, a = 'start', w = 700) => out.push(`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-weight="${w}" direction="rtl" text-anchor="${a}" font-family="${AR_FONT}">${s}</text>`);
const arn = (x, y, s, z = 28, c = '#555', a = 'start') => ar(x, y, s, z, c, a, 500);
const headAr = (title, sub, w) => { hl(1540 - w, 96, w); ar(1544, 88, title, 58); if (sub) arn(1542, 146, sub, 30, '#444'); };
const srcAr = (s, h = 900) => arn(60, h - 32, s, 24, '#777', 'end');
const pageAr = (w, h) => L.html(w, h).replace('</svg>', `<image href="${brand.logo}" x="60" y="${h - 112}" width="40" height="40"/><text x="110" y="${h - 82}" font-size="28" font-weight="700" fill="#1b1b1b" font-family="'Chalkboard SE','Marker Felt',sans-serif">${brand.name}</text></svg>`);
const saveAr = (name, draw, w = 1600, h = 900) => { out.length = 0; draw(w, h); fs.writeFileSync(`${OUT}${name}.html`, pageAr(w, h)); };

saveAr('snle-blueprint-chart-ar', () => {
  headAr('أقسام اختبار الهيئة للتمريض', '200 سؤال، ونسبة كل قسم', 600);
  const S = [['تمريض البالغين', 40, 80], ['الأم والطفل', 30, 60], ['أساسيات التمريض', 20, 40], ['الإدارة والقيادة', 10, 20]];
  S.forEach(([s, p, q], i) => { const y = 210 + i * 135, w = p / 40 * 700, c = C4[i]; ar(1540, y + 60, s, 36); box(1150 - w, y, w, 90, c); ar(1125 - w, y + 62, `${p}%`, 44, c); arn(1000 - w, y + 60, `نحو ${q} سؤالاً`, 30, '#444'); });
  srcAr('المصدر: دليل الهيئة لاختبار SNLE، سبتمبر 2025 (قد تتغير نسبة كل قسم حتى 5%).');
});

saveAr('snle-exam-day-timeline-ar', () => {
  headAr('يوم اختبار الهيئة للتمريض', 'جزءان، في كل جزء 100 سؤال', 620);
  const x0 = 1510, W = 1420, tot = 270, sx = (m) => x0 - (m / tot) * W;
  box(sx(120), 300, sx(0) - sx(120), 200, BL); ar((sx(0) + sx(120)) / 2, 390, 'الجزء الأول', 46, BL, 'middle'); arn((sx(0) + sx(120)) / 2, 445, '100 سؤال · 120 دقيقة', 32, K, 'middle');
  box(sx(150) + 8, 300, sx(120) - sx(150) - 16, 200, OR); ar((sx(120) + sx(150)) / 2, 395, 'استراحة', 32, OR, 'middle'); arn((sx(120) + sx(150)) / 2, 445, '30 دقيقة', 28, K, 'middle');
  box(sx(270), 300, sx(150) - sx(270), 200, PU); ar((sx(150) + sx(270)) / 2, 390, 'الجزء الثاني', 46, PU, 'middle'); arn((sx(150) + sx(270)) / 2, 445, '100 سؤال · 120 دقيقة', 32, K, 'middle');
  line(x0 - W, 560, x0, 560, { c: K, w: 4, pass: 1 }); [0, 60, 120, 150, 210, 270].forEach((m) => { line(sx(m), 545, sx(m), 575, { c: K, w: 4, pass: 1 }); n(sx(m), 615, `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, 28, '#444', 'middle'); });
  ar(1510, 720, 'تجاوزت وقت الاستراحة؟ يبدأ الجزء الثاني تلقائياً.', 36, OR); ar(1510, 780, 'درجة النجاح: 500 على مقياس من 200 إلى 800.', 36, GR);
  srcAr('المصدر: دليل الهيئة لاختبار SNLE، سبتمبر 2025.');
});

saveAr('snle-scenario-question-steps-ar', () => {
  headAr('كيف تحل سؤال سيناريو؟', '5 خطوات لأسئلة اختبار الهيئة', 520);
  [['اقرأ المطلوب', ['آخر سطر', 'في السؤال']], ['حدد المريض', ['العمر، التشخيص،', 'العلامات، الدواء']], ['كلمات الأولوية', ['first · priority', 'most appropriate']], ['استبعد الخطأ', ['never · always', 'تأجيل العاجل']], ['الأكثر أماناً', ['هواء، تنفس، دورة', 'الحاد قبل المزمن']]].forEach(([a, b], i) => {
    const x = 1550 - (i + 1) * 300, c = [BL, OR, PU, GR, BL][i]; box(x, 250, 270, 380, c); ar(x + 240, 310, String(i + 1), 44, c); ar(x + 135, 420, a, 34, K, 'middle');
    b.forEach((s, k) => arn(x + 135, 490 + k * 44, s, 28, '#333', 'middle'));
    if (i < 4) arrow([[x - 2, 440], [x - 28, 440]], { c: K, w: 4 });
  });
  ar(1540, 740, 'قد يكون خياران صحيحين: المطلوب هو الأولى بينهما.', 36, OR);
  srcAr('أدوات ترتيب الأولويات من كتاب Open RN، الفصل 2.3، برخصة CC BY 4.0');
});

saveAr('saudi-prometric-booking-steps-ar', () => {
  headAr('من التقديم إلى النتيجة', 'اختبار الهيئة في مركز برومترك', 560);
  [['التقديم', ['طلب إلكتروني', 'لدى الهيئة']], ['التصريح', ['بالبريد، مع', 'فترة الأهلية']], ['الحجز', ['حتى 3 أشهر', 'مقدماً']], ['يوم الاختبار', ['التصريح +', 'هوية مطابقة']], ['النتيجة', ['بعد 2 إلى 6', 'أسابيع من نهاية', 'النافذة']]].forEach(([a, b], i) => {
    const x = 1550 - (i + 1) * 300, c = [BL, OR, PU, GR, BL][i]; box(x, 250, 270, 380, c); ar(x + 240, 310, String(i + 1), 44, c); ar(x + 135, 420, a, 36, K, 'middle');
    b.forEach((s, k) => arn(x + 135, 490 + k * 42, s, 28, '#333', 'middle'));
    if (i < 4) arrow([[x - 2, 440], [x - 28, 440]], { c: K, w: 4 });
  });
  ar(1540, 740, 'حتى 4 محاولات في السنة، ومحاولة واحدة في كل نافذة.', 36, OR);
  srcAr('المصدر: دليل الهيئة لاختبار SNLE، سبتمبر 2025.');
});

saveAr('saudi-prometric-test-day-checklist-ar', () => {
  headAr('قائمة يوم الاختبار', 'ما تطلبه الهيئة', 440);
  [['تصريح الجدولة', 'ورقياً أو على الجوال'], ['هوية سارية', 'جواز، أو هوية وطنية أو إقامة'], ['نفس الاسم', 'الهوية تطابق التصريح تماماً'], ['الحضور في الوقت', 'تأخر أكثر من 30 دقيقة = محاولة'], ['العودة مبكراً', 'التسجيل بعد الاستراحة نحو 10 دقائق']].forEach(([q, a], i) => {
    const y = 180 + i * 118, c = C4[i % 4]; rect(1464, y, 56, 56, { c, w: 5, pass: 2 }); line(1476, y + 30, 1490, y + 46, { c: GR, w: 6, pass: 1 }); line(1490, y + 46, 1516, y + 8, { c: GR, w: 6, pass: 1 });
    ar(1430, y + 42, q, 40); arn(80, y + 42, a, 30, c, 'end');
  });
  srcAr('المصدر: دليل الهيئة لاختبار SNLE، سبتمبر 2025. المراكز تفتح 7:30 صباحاً.');
});

// ===================== Arabic wave 3 (2026-12-03) =====================
const rowsAr = (rows) => rows.forEach(([a, b, c2, c], i) => {
  const y = 195 + i * 118; box(80, y, 1440, 96, c); ar(1480, y + 60, a, 34); arn(800, y + 60, b, 30, '#333', 'middle'); t(120, y + 64, c2, 46, c);
});
const stepsAr = (items, y0 = 250) => items.forEach(([a, b], i) => {
  const x = 1550 - (i + 1) * 300, c = [BL, OR, PU, GR, BL][i]; box(x, y0, 270, 380, c); ar(x + 240, y0 + 60, String(i + 1), 44, c); ar(x + 135, y0 + 170, a, a.length > 14 ? 28 : 34, K, 'middle');
  b.forEach((s, k) => arn(x + 135, y0 + 240 + k * 42, s, 27, '#333', 'middle'));
  if (i < items.length - 1) arrow([[x - 2, y0 + 190], [x - 28, y0 + 190]], { c: K, w: 4 });
});

saveAr('dataflow-scfhs-steps-ar', () => {
  headAr('خطوات داتا فلو للهيئة', 'من دليل داتا فلو نفسه', 520);
  [['التسجيل', 'بريد وجوال'], ['رمز التحقق', 'بالبريد والرسائل'], ['الدخول', ''], ['السعودية', 'ثم الهيئة'], ['رفع المستندات', 'الجواز، المؤهل، الرخصة'], ['خطاب التفويض', 'توقيع إلكتروني'], ['المراجعة', 'عدّل قبل الدفع'], ['الدفع والإرسال', 'راجع المبلغ'], ['الإيصال', 'يبدأ التحقق']].forEach(([a, b], i) => {
    const r = Math.floor(i / 3), cc = i % 3, x = 1540 - (cc + 1) * 480 - cc * 20, y = 190 + r * 200, col = [BL, OR, PU, GR][i % 4];
    box(x, y, 480, 180, col); ar(x + 456, y + 48, String(i + 1), 34, col); ar(x + 240, y + 96, a, 32, K, 'middle'); if (b) arn(x + 240, y + 140, b, 26, '#333', 'middle');
  });
  srcAr('المصدر: دليل داتا فلو للهيئة السعودية للتخصصات الصحية (PDF).');
});

saveAr('dataflow-scfhs-fees-ar', () => {
  headAr('رسوم داتا فلو للهيئة، التمريض (ريال)', 'مع أي رسوم للجهة المصدرة', 760);
  rowsAr([['ترخيص جديد (تمريض)', 'مؤهل + رخصة', '500', BL], ['حديث التخرج', 'مؤهل واحد', '600', PU], ['تجديد (تمريض)', 'وثيقة واحدة', '350', GR], ['وثيقة إضافية', 'إضافة على باقة', '300', OR], ['الخدمة السريعة', 'نحو 14 يوم عمل', '+500', BL]]);
  srcAr('المصدر: دليل داتا فلو للهيئة (PDF). المدة العادية 15 إلى 25 يوم عمل.');
});

saveAr('mumaris-plus-steps-ar', () => {
  headAr('التسجيل المهني في ممارس بلس', 'خطوات الهيئة الرسمية', 640);
  stepsAr([['الدخول', ['portal.scfhs.org.sa']], ['اختيار الخدمة', ['التسجيل المهني']], ['البيانات والمستندات', ['الهوية أو الإقامة،', 'خطاب جهة العمل']], ['الدفع والإرسال', ['الرسوم حسب الدرجة']], ['مراجعة الهيئة', ['ثم بطاقة', 'التسجيل']]]);
  ar(1540, 740, 'تابع طلبك برقم الملف: مجاناً وفوراً.', 36, OR);
  srcAr('المصدر: دليل خدمة التسجيل المهني في الهيئة.');
});

saveAr('mumaris-plus-nurse-fees-ar', () => {
  headAr('رسوم الهيئة للتمريض (ريال)', 'إدارية + تصنيف + تسجيل', 560);
  rowsAr([['أخصائي تمريض', '200 + 900 + 240', '1,340', BL], ['أخصائي تمريض أول', '200 + 900 + 320', '1,420', PU], ['فني تمريض', '200 + 400 + 160', '760', OR], ['أهلية اختبار SNLE', 'خدمة منفصلة', '120', GR]]);
  srcAr('المصدر: جدول رسوم الهيئة (يناير 2024) ودليل خدمة أهلية الاختبارات.');
});

console.log(fs.readdirSync(OUT).join('\n'));
