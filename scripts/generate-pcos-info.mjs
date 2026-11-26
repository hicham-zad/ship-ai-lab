// Generates the 1200x900 info images shown at the top of PCOS tool pages (for Google Images and AI answers).
// Every number comes from the page's own content in data/pcos/guides.ts. Keep them in sync when a page changes.
// Usage: node scripts/generate-pcos-info.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT = path.resolve('public/pcos/info');
fs.mkdirSync(OUT, { recursive: true });

const W = 1200, H = 900;
const C = { bg: '#F6F5FA', card: '#FFFFFF', ink: '#2E2A45', soft: '#5F5C70', faint: '#8A879A', line: '#E2E0EA', green: '#2F8F5B', greenBg: '#DDF2E5', amber: '#B7791F', amberBg: '#FBEFD9', rose: '#C2456B', roseBg: '#F9DDE6', plum: '#6B4FA0', plumBg: '#ECE6F7' };
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Arial, sans-serif";
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (x, y, s, { size = 26, weight = 400, fill = C.ink, font = SANS, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const R = (x, y, w, h, fill, rx = 18, stroke) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="2"` : ''}/>`;

function frame({ kicker, title, body, source }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  ${R(0, 0, W, H, C.bg, 0)}
  ${T(70, 92, kicker.toUpperCase(), { size: 22, weight: 700, fill: C.green })}
  ${T(70, 156, title, { size: 54, weight: 700, font: SERIF })}
  ${body}
  <line x1="70" y1="${H - 78}" x2="${W - 70}" y2="${H - 78}" stroke="${C.line}" stroke-width="2"/>
  ${T(70, H - 38, source, { size: 20, fill: C.faint })}
  ${T(W - 70, H - 38, 'shipailab.com/pcos', { size: 20, weight: 700, fill: C.soft, anchor: 'end' })}
</svg>`;
}

/** A horizontal band bar: segments [{w, label, sub, fill, bg}] with tick labels under the joins. */
function bands(y, segs, ticks) {
  const x0 = 70, total = W - 140;
  let x = x0, out = '';
  segs.forEach((s) => {
    const w = total * s.w;
    out += R(x + 4, y, w - 8, 150, s.bg, 18);
    out += R(x + 4, y, w - 8, 14, s.fill, 7);
    out += T(x + w / 2, y + 70, s.label, { size: 34, weight: 700, fill: s.fill, anchor: 'middle', font: SERIF });
    s.sub.forEach((line, i) => (out += T(x + w / 2, y + 106 + i * 28, line, { size: 21, fill: C.soft, anchor: 'middle' })));
    x += w;
  });
  ticks?.forEach((t) => (out += T(x0 + total * t.at, y + 190, t.label, { size: 22, weight: 700, fill: C.ink, anchor: 'middle' })));
  return out;
}

function formula(y, lines) {
  let out = R(70, y, W - 140, 56 + lines.length * 56, C.card, 22, C.line);
  lines.forEach((l, i) => (out += T(W / 2, y + 66 + i * 56, l, { size: i === 0 ? 34 : 26, weight: i === 0 ? 700 : 400, fill: i === 0 ? C.ink : C.soft, anchor: 'middle' })));
  return out;
}

const IMAGES = [
  {
    file: 'homa-ir-chart-ranges',
    alt: 'HOMA-IR chart: formula glucose times insulin divided by 405, with ranges under 1.0 insulin-sensitive, 1.0 to 2.4, and 2.5 and above',
    svg: frame({
      kicker: 'HOMA-IR calculator',
      title: 'HOMA-IR formula and ranges',
      source: 'No single official cut-off. Many studies use 2.5.',
      body:
        formula(200, ['Fasting glucose (mg/dL) × fasting insulin (µIU/mL) ÷ 405', 'or glucose in mmol/L × insulin ÷ 22.5']) +
        bands(420, [
          { w: 0.3, label: 'Under 1.0', sub: ['Insulin-sensitive'], fill: C.green, bg: C.greenBg },
          { w: 0.35, label: '1.0 to 2.4', sub: ['Below the cut-off', 'most studies use'], fill: C.amber, bg: C.amberBg },
          { w: 0.35, label: '2.5 and above', sub: ['Above the cut-off many', 'studies use for insulin resistance'], fill: C.rose, bg: C.roseBg },
        ], [{ at: 0.3, label: '1.0' }, { at: 0.65, label: '2.5' }]) +
        T(W / 2, 720, 'Use fasting results from the same blood test.', { size: 26, fill: C.soft, anchor: 'middle' }),
    }),
  },
  {
    file: 'lh-fsh-ratio-chart',
    alt: 'LH to FSH ratio chart: LH divided by FSH from a cycle day 2 to 5 test; under 1, about 1 to 2, and 2 or more often discussed with PCOS',
    svg: frame({
      kicker: 'LH:FSH ratio calculator',
      title: 'LH:FSH ratio and PCOS',
      source: 'Not part of the PCOS diagnosis on its own.',
      body:
        formula(200, ['Ratio = LH ÷ FSH', 'both from the same test, usually on cycle day 2 to 5']) +
        bands(420, [
          { w: 0.3, label: 'Under 1', sub: ['FSH higher than LH,', 'common early in the cycle'], fill: C.green, bg: C.greenBg },
          { w: 0.35, label: 'About 1 to 2', sub: ['Within what is', 'commonly seen'], fill: C.amber, bg: C.amberBg },
          { w: 0.35, label: '2 or more', sub: ['Often discussed with PCOS,', 'not diagnostic on its own'], fill: C.rose, bg: C.roseBg },
        ], [{ at: 0.3, label: '1' }, { at: 0.65, label: '2' }]) +
        T(W / 2, 720, 'PCOS needs 2 of: irregular cycles, high androgens, polycystic ovaries.', { size: 26, fill: C.soft, anchor: 'middle' }),
    }),
  },
  {
    file: 'free-androgen-index-formula-ranges',
    alt: 'Free androgen index formula: total testosterone divided by SHBG times 100, with adult female reference ranges from two NHS labs',
    svg: (() => {
      const rows = [
        ['York and Scarborough NHS', '20 to 49', '0.3 to 5.6'],
        ['York and Scarborough NHS', '50 and over', '0.2 to 3.6'],
        ['North Bristol NHS Trust', '18 to 46', '0.7 to 10.9'],
        ['North Bristol NHS Trust', '47 and over', '0.2 to 6.8'],
      ];
      let t = R(70, 400, W - 140, 88 + rows.length * 66, C.card, 22, C.line);
      [['Lab', 110], ['Age', 640], ['FAI range', 900]].forEach(([h, x]) => (t += T(x, 448, h, { size: 22, weight: 700, fill: C.faint })));
      rows.forEach((r, i) => {
        const y = 516 + i * 66;
        t += `<line x1="100" y1="${y - 44}" x2="${W - 100}" y2="${y - 44}" stroke="${C.line}" stroke-width="2"/>`;
        t += T(110, y, r[0], { size: 26 }) + T(640, y, r[1], { size: 26, fill: C.soft }) + T(900, y, r[2], { size: 28, weight: 700, fill: C.plum });
      });
      return frame({
        kicker: 'Free androgen index calculator',
        title: 'Free androgen index (FAI)',
        source: 'Read your result against the range on your own report.',
        body: formula(200, ['FAI = total testosterone (nmol/L) ÷ SHBG (nmol/L) × 100', 'adult female reference ranges differ by lab']) + t,
      });
    })(),
  },
  {
    file: 'ferriman-gallwey-score-chart',
    alt: 'Modified Ferriman-Gallwey score chart: 9 body areas each scored 0 to 4, total 0 to 36, with a hirsutism cut-off of 4 to 6 in the 2023 guideline',
    svg: (() => {
      const areas = ['Upper lip', 'Chin', 'Chest', 'Upper back', 'Lower back', 'Upper abdomen', 'Lower abdomen', 'Upper arms', 'Thighs'];
      let b = '';
      areas.forEach((a, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const x = 70 + col * 360, y = 200 + row * 96;
        b += R(x, y, 340, 80, C.card, 16, C.line) + T(x + 24, y + 50, a, { size: 28, weight: 700 }) + T(x + 316, y + 50, '0–4', { size: 24, fill: C.plum, anchor: 'end', weight: 700 });
      });
      const scale = ['0 none', '1 few', '2 sparse', '3 most', '4 dense'];
      scale.forEach((s, i) => (b += R(70 + i * 214, 510, 200, 60, C.plumBg, 14) + T(170 + i * 214, 550, s, { size: 24, fill: C.plum, anchor: 'middle', weight: 700 })));
      b += R(70, 600, 520, 140, C.roseBg, 20) + T(330, 664, '4 to 6 or more', { size: 38, weight: 700, fill: C.rose, anchor: 'middle', font: SERIF }) + T(330, 708, 'hirsutism, 2023 PCOS guideline', { size: 22, fill: C.soft, anchor: 'middle' });
      b += R(610, 600, 520, 140, C.card, 20, C.line) + T(870, 664, '8', { size: 38, weight: 700, fill: C.soft, anchor: 'middle', font: SERIF }) + T(870, 708, 'classic cut-off in older studies', { size: 22, fill: C.soft, anchor: 'middle' });
      return frame({ kicker: 'Ferriman-Gallwey score', title: '9 areas, each scored 0 to 4 (max 36)', source: 'Guideline cut-off depends on ethnicity.', body: b });
    })(),
  },
  {
    file: 'period-blood-clot-size-pbac-chart',
    alt: 'Period blood clot size and PBAC chart: pads score 1, 5 or 20 and tampons 1, 5 or 10 by soaking; small grape-size clot 1, large strawberry-size clot 5; a total of 100 or more suggests heavy bleeding',
    svg: (() => {
      const rows = [['Pad', '1', '5', '20'], ['Tampon', '1', '5', '10']];
      let b = R(70, 200, W - 140, 250, C.card, 22, C.line);
      [['Item', 110], ['Light', 520], ['Moderate', 760], ['Soaked', 1000]].forEach(([h, x], i) => (b += T(x, 250, h, { size: 22, weight: 700, fill: C.faint, anchor: i ? 'middle' : 'start' })));
      rows.forEach((r, i) => {
        const y = 330 + i * 80;
        b += `<line x1="100" y1="${y - 50}" x2="${W - 100}" y2="${y - 50}" stroke="${C.line}" stroke-width="2"/>`;
        b += T(110, y, r[0], { size: 30, weight: 700 }) + [520, 760, 1000].map((x, k) => T(x, y, r[k + 1], { size: 34, weight: 700, fill: C.plum, anchor: 'middle', font: SERIF })).join('');
      });
      b += R(70, 480, 520, 150, C.plumBg, 20) + `<circle cx="140" cy="555" r="16" fill="${C.rose}"/>` + T(186, 545, 'Small clot (grape)', { size: 28, weight: 700 }) + T(186, 585, '1 point', { size: 24, fill: C.soft });
      b += R(610, 480, 520, 150, C.plumBg, 20) + `<circle cx="690" cy="555" r="34" fill="${C.rose}"/>` + T(750, 545, 'Large clot (strawberry)', { size: 28, weight: 700 }) + T(750, 585, '5 points', { size: 24, fill: C.soft });
      b += R(70, 660, W - 140, 110, C.roseBg, 20) + T(W / 2, 728, 'A total of 100 or more in one period suggests heavy bleeding', { size: 30, weight: 700, fill: C.rose, anchor: 'middle' });
      return frame({ kicker: 'Period blood clots', title: 'Blood loss chart (PBAC) scoring', source: 'NHS: clots over about 2.5 cm are a sign of heavy periods.', body: b });
    })(),
  },
  {
    file: 'pcos-late-period-timeline',
    alt: 'Late period with PCOS timeline: day 35 within the usual range, day 36 common with PCOS, day 46 mention it to your doctor, day 90 worth a visit; take a pregnancy test first if you could be pregnant',
    svg: (() => {
      const stops = [
        ['Day 35', ['Within the', 'usual range'], C.green, C.greenBg],
        ['Day 36+', ['Common with PCOS,', 'keep logging'], C.amber, C.amberBg],
        ['Day 46+', ['Mention it to', 'your doctor'], C.rose, C.roseBg],
        ['Day 90+', ['Worth a visit,', 'even if you feel fine'], C.plum, C.plumBg],
      ];
      let b = `<line x1="200" y1="300" x2="1000" y2="300" stroke="${C.line}" stroke-width="8" stroke-linecap="round"/>`;
      stops.forEach(([d, sub, fill, bg], i) => {
        const x = 200 + i * 266.67;
        b += `<circle cx="${x}" cy="300" r="22" fill="${fill}"/>`;
        b += R(x - 124, 350, 248, 190, bg, 20) + T(x, 410, d, { size: 36, weight: 700, fill, anchor: 'middle', font: SERIF });
        sub.forEach((l, k) => (b += T(x, 460 + k * 32, l, { size: 22, fill: C.soft, anchor: 'middle' })));
      });
      b += R(70, 590, W - 140, 120, C.card, 20, C.line) + T(W / 2, 642, 'Could you be pregnant? Take a test first.', { size: 32, weight: 700, anchor: 'middle' }) + T(W / 2, 684, 'Count from the first day of your last period.', { size: 24, fill: C.soft, anchor: 'middle' });
      return frame({ kicker: 'Late period check', title: 'How late is too late with PCOS?', source: 'Long cycles are common with PCOS because ovulation happens less often.', body: b });
    })(),
  },
  {
    file: 'pcos-vs-endometriosis-differences-chart',
    alt: 'PCOS vs endometriosis chart comparing what each is, main symptoms, how it is diagnosed and how common it is',
    svg: (() => {
      const rows = [
        ['What it is', ['Hormone and metabolic condition', 'affecting ovulation'], ['Tissue like the womb lining', 'growing outside the womb']],
        ['Main signs', ['Irregular periods, excess hair,', 'acne, insulin problems'], ['Pelvic pain, painful periods,', 'pain during sex']],
        ['Diagnosis', ['2 of 3: irregular cycles, high', 'androgens, polycystic ovaries'], ['Symptoms, exam and scan;', 'a normal scan does not rule it out']],
        ['How common', ['About 1 in 8 women'], ['About 10% of women of', 'reproductive age']],
      ];
      let b = R(330, 196, 390, 70, C.plumBg, 16) + T(525, 242, 'PCOS (now PMOS)', { size: 28, weight: 700, fill: C.plum, anchor: 'middle' });
      b += R(740, 196, 390, 70, C.roseBg, 16) + T(935, 242, 'Endometriosis', { size: 28, weight: 700, fill: C.rose, anchor: 'middle' });
      rows.forEach(([h, a, e], i) => {
        const y = 286 + i * 118;
        b += R(70, y, W - 140, 104, C.card, 16, C.line) + T(96, y + 60, h, { size: 25, weight: 700 });
        const cell = (lines, cx) => lines.map((l, k) => T(cx, y + (lines.length === 1 ? 60 : 44 + k * 32), l, { size: 22, fill: C.soft, anchor: 'middle' })).join('');
        b += cell(a, 525) + cell(e, 935);
      });
      return frame({ kicker: 'PCOS vs endometriosis', title: 'PCOS vs endometriosis', source: 'You can have both. Only a doctor can diagnose either.', body: b });
    })(),
  },
  {
    file: 'irregular-cycle-pcos-criteria-chart',
    alt: 'What counts as an irregular cycle for PCOS by time since first period: 1 to 3 years under 21 or over 45 days; 3 years on under 21 or over 35 days or fewer than 8 cycles a year; any cycle over 90 days',
    svg: (() => {
      const rows = [
        ['Under 1 year', 'Irregular cycles are normal', C.green, C.greenBg],
        ['1 to 3 years', 'Under 21 or over 45 days', C.amber, C.amberBg],
        ['3 years on', 'Under 21 or over 35 days, or < 8 cycles a year', C.rose, C.roseBg],
        ['From 1 year on', 'Any single cycle over 90 days', C.plum, C.plumBg],
      ];
      let b = T(70, 222, 'Time since your first period', { size: 22, weight: 700, fill: C.faint }) + T(470, 222, 'Irregular if', { size: 22, weight: 700, fill: C.faint });
      rows.forEach(([a, z, fill, bg], i) => {
        const y = 246 + i * 112;
        b += R(70, y, W - 140, 96, bg, 18) + R(70, y, 12, 96, fill, 6) + T(106, y + 60, a, { size: 30, weight: 700, fill }) + T(470, y + 60, z, { size: 27 });
      });
      b += T(W / 2, 740, 'PCOS = 2 of 3: irregular cycles, high androgens, polycystic ovaries.', { size: 25, fill: C.soft, anchor: 'middle' });
      return frame({ kicker: 'Do I have PCOS?', title: 'What counts as an irregular cycle', source: '2023 International PCOS Guideline. Count first day to first day.', body: b });
    })(),
  },
  {
    file: 'normal-menstrual-cycle-length-chart',
    alt: 'Normal menstrual cycle chart (FIGO): cycle length 24 to 38 days, period 8 days or fewer; under 24 days is frequent, over 38 days is infrequent',
    svg: (() => {
      let b = bands(220, [
        { w: 0.28, label: 'Under 24 days', sub: ['Frequent periods'], fill: C.rose, bg: C.roseBg },
        { w: 0.44, label: '24 to 38 days', sub: ['Normal cycle length'], fill: C.green, bg: C.greenBg },
        { w: 0.28, label: 'Over 38 days', sub: ['Infrequent periods'], fill: C.amber, bg: C.amberBg },
      ], [{ at: 0.28, label: '24' }, { at: 0.72, label: '38' }]);
      b += R(70, 470, 520, 150, C.card, 20, C.line) + T(330, 536, '8 days or fewer', { size: 34, weight: 700, font: SERIF, anchor: 'middle', fill: C.green }) + T(330, 580, 'normal period length', { size: 23, fill: C.soft, anchor: 'middle' });
      b += R(610, 470, 520, 150, C.card, 20, C.line) + T(870, 536, 'Up to 7 to 9 days', { size: 34, weight: 700, font: SERIF, anchor: 'middle', fill: C.plum }) + T(870, 580, 'between shortest and longest cycle', { size: 23, fill: C.soft, anchor: 'middle' });
      b += T(W / 2, 700, 'A period every 2 weeks is a cycle of about 14 days: worth seeing a doctor.', { size: 25, fill: C.soft, anchor: 'middle' });
      return frame({ kicker: 'Period every 2 weeks?', title: 'Normal cycle length, by the numbers', source: 'FIGO limits for adults. Count first day of bleeding to the next.', body: b });
    })(),
  },
  {
    file: 'pcos-pregnancy-test-timing-chart',
    alt: 'Pregnancy test with PCOS: test at least 21 days after unprotected sex; an hCG trigger shot can make a test positive for about 2 weeks; letrozole, clomiphene and metformin do not',
    svg: (() => {
      let b = R(70, 200, W - 140, 170, C.greenBg, 22) + T(W / 2, 278, 'Test at least 21 days after unprotected sex', { size: 38, weight: 700, fill: C.green, anchor: 'middle', font: SERIF }) + T(W / 2, 326, 'With irregular periods you may not know when one is due (NHS).', { size: 24, fill: C.soft, anchor: 'middle' });
      const rows = [['hCG trigger shot', 'Yes, for about 2 weeks', C.rose], ['Letrozole', 'No', C.green], ['Clomiphene (Clomid)', 'No', C.green], ['Metformin', 'No', C.green]];
      b += R(70, 400, W - 140, 88 + rows.length * 62, C.card, 22, C.line) + T(110, 448, 'Medicine', { size: 22, weight: 700, fill: C.faint }) + T(700, 448, 'Can it make a test positive?', { size: 22, weight: 700, fill: C.faint });
      rows.forEach(([m, a, c], i) => {
        const y = 512 + i * 62;
        b += `<line x1="100" y1="${y - 40}" x2="${W - 100}" y2="${y - 40}" stroke="${C.line}" stroke-width="2"/>` + T(110, y, m, { size: 27, weight: 700 }) + T(700, y, a, { size: 27, weight: 700, fill: c });
      });
      return frame({ kicker: 'PCOS and pregnancy tests', title: 'When to take a pregnancy test', source: 'PCOS itself does not cause false positives.', body: b });
    })(),
  },
  {
    file: 'endometriosis-symptoms-checklist-nice',
    alt: 'Endometriosis symptoms checklist from NICE: chronic pelvic pain, period pain that affects daily life, deep pain during or after sex, painful bowel movements or pain peeing around periods, fertility problems',
    svg: (() => {
      const items = ['Chronic pelvic pain', 'Period pain that affects daily life', 'Deep pain during or after sex', 'Painful bowel movements around periods', 'Pain peeing or blood in urine around periods', 'Fertility problems with any of the above'];
      let b = '';
      items.forEach((t, i) => {
        const y = 200 + i * 86;
        b += R(70, y, W - 140, 72, C.card, 16, C.line) + R(96, y + 18, 36, 36, C.roseBg, 9) + `<path d="M104 ${y + 36} l8 8 l14 -16" stroke="${C.rose}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + T(156, y + 46, t, { size: 28, weight: 700 });
      });
      b += T(W / 2, 760, 'One or more of these: NICE says doctors should suspect endometriosis.', { size: 24, fill: C.soft, anchor: 'middle' });
      return frame({ kicker: 'Endometriosis quiz', title: 'Signs of endometriosis (NICE)', source: 'Only a doctor can diagnose it. A normal scan does not rule it out.', body: b });
    })(),
  },
  {
    file: 'polycystic-ovaries-ultrasound-criteria',
    alt: 'Polycystic ovaries ultrasound criteria: 20 or more follicles in one ovary, or ovary volume of 10 mL or more, or 10 or more follicles in one cross-section with older scans',
    svg: (() => {
      const cards = [
        ['20+', 'follicles in one ovary', 'Preferred, modern transvaginal scan', C.plum, C.plumBg],
        ['10 mL+', 'ovary volume', 'Older equipment or tummy scan', C.amber, C.amberBg],
        ['10+', 'follicles in one cross-section', 'Older equipment or tummy scan', C.amber, C.amberBg],
      ];
      let b = '';
      cards.forEach(([big, what, when, fill, bg], i) => {
        const x = 70 + i * 360;
        b += R(x, 200, 340, 300, bg, 22) + T(x + 170, 310, big, { size: 72, weight: 700, fill, anchor: 'middle', font: SERIF }) + T(x + 170, 370, what, { size: 22, weight: 700, anchor: 'middle' });
        b += T(x + 170, 440, when, { size: 19, fill: C.soft, anchor: 'middle' });
      });
      b += R(70, 540, W - 140, 170, C.card, 22, C.line) + T(W / 2, 608, 'Polycystic ovaries alone are not PCOS.', { size: 32, weight: 700, anchor: 'middle' }) + T(W / 2, 656, 'The follicles are eggs that were not released, not harmful cysts.', { size: 24, fill: C.soft, anchor: 'middle' });
      return frame({ kicker: 'Polycystic ovaries meaning', title: 'What counts as polycystic ovaries', source: '2023 International PCOS Guideline. Any one, in at least one ovary.', body: b });
    })(),
  },
  {
    file: 'adenomyosis-vs-fibroids-differences-chart',
    alt: 'Adenomyosis vs fibroids chart: what each is, main symptoms, who gets it and how it is found; MRI tells adenomyosis apart from fibroids best',
    svg: (() => {
      const rows = [
        ['What it is', ['Womb lining grows into', 'the muscle wall'], ['Non-cancerous growths', 'in or around the womb']],
        ['Symptoms', ['Painful, heavy periods,', 'pelvic pain, pain with sex'], ['Heavy or painful periods,', 'tummy pain']],
        ['Who', ['Usually starts over 35,', 'more likely after birth'], ['Mainly before', 'menopause']],
        ['How found', ['Ultrasound first;', 'MRI confirms it best'], ['Usually an', 'ultrasound']],
      ];
      let b = R(330, 196, 390, 70, C.plumBg, 16) + T(525, 242, 'Adenomyosis', { size: 28, weight: 700, fill: C.plum, anchor: 'middle' });
      b += R(740, 196, 390, 70, C.amberBg, 16) + T(935, 242, 'Fibroids', { size: 28, weight: 700, fill: C.amber, anchor: 'middle' });
      rows.forEach(([h, a, e], i) => {
        const y = 286 + i * 118;
        b += R(70, y, W - 140, 104, C.card, 16, C.line) + T(96, y + 60, h, { size: 25, weight: 700 });
        const cell = (lines, cx) => lines.map((l, k) => T(cx, y + 44 + k * 32, l, { size: 22, fill: C.soft, anchor: 'middle' })).join('');
        b += cell(a, 525) + cell(e, 935);
      });
      return frame({ kicker: 'Adenomyosis vs fibroids', title: 'Adenomyosis vs fibroids', source: 'Both can be silent, and both can happen together.', body: b });
    })(),
  },
];

for (const im of IMAGES) {
  await sharp(Buffer.from(im.svg)).webp({ quality: 88 }).toFile(path.join(OUT, `${im.file}.webp`));
  console.log('wrote', im.file);
}
