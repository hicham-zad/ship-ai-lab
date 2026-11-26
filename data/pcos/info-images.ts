/**
 * Info images shown under the hero of PCOS pages, for Google Images and AI answers (2026-11-13).
 * Files are made by scripts/generate-pcos-info.mjs into public/pcos/info/. Keep `alt` in sync with the script.
 */
export interface PcosInfoImage {
  file: string;
  alt: string;
  caption: string;
}

export const PCOS_INFO_IMAGES: Record<string, PcosInfoImage> = {
  'homa-ir-calculator': {
    file: 'homa-ir-chart-ranges.webp',
    alt: 'HOMA-IR chart: formula glucose times insulin divided by 405, with ranges under 1.0 insulin-sensitive, 1.0 to 2.4, and 2.5 and above',
    caption: 'HOMA-IR formula and the ranges most studies use. There is no single official cut-off.',
  },
  'lh-fsh-ratio-calculator': {
    file: 'lh-fsh-ratio-chart.webp',
    alt: 'LH to FSH ratio chart: LH divided by FSH from a cycle day 2 to 5 test; under 1, about 1 to 2, and 2 or more often discussed with PCOS',
    caption: 'LH:FSH ratio ranges. A ratio of 2 or more is not a PCOS diagnosis on its own.',
  },
  'free-androgen-index-calculator': {
    file: 'free-androgen-index-formula-ranges.webp',
    alt: 'Free androgen index formula: total testosterone divided by SHBG times 100, with adult female reference ranges from two NHS labs',
    caption: 'FAI formula and adult female ranges from two NHS labs. Use the range on your own report.',
  },
  'ferriman-gallwey-score': {
    file: 'ferriman-gallwey-score-chart.webp',
    alt: 'Modified Ferriman-Gallwey score chart: 9 body areas each scored 0 to 4, total 0 to 36, with a hirsutism cut-off of 4 to 6 in the 2023 guideline',
    caption: 'The 9 areas of the modified Ferriman-Gallwey score and the cut-offs used for hirsutism.',
  },
  'period-blood-clots': {
    file: 'period-blood-clot-size-pbac-chart.webp',
    alt: 'Period blood clot size and PBAC chart: pads score 1, 5 or 20 and tampons 1, 5 or 10 by soaking; small grape-size clot 1, large strawberry-size clot 5; a total of 100 or more suggests heavy bleeding',
    caption: 'Pictorial blood loss chart (PBAC) points for pads, tampons and clots.',
  },
  'late-period-check': {
    file: 'pcos-late-period-timeline.webp',
    alt: 'Late period with PCOS timeline: day 35 within the usual range, day 36 common with PCOS, day 46 mention it to your doctor, day 90 worth a visit; take a pregnancy test first if you could be pregnant',
    caption: 'When a late period with PCOS is worth a doctor’s visit. Take a pregnancy test first if you could be pregnant.',
  },
  'pcos-vs-endometriosis': {
    file: 'pcos-vs-endometriosis-differences-chart.webp',
    alt: 'PCOS vs endometriosis chart comparing what each is, main symptoms, how it is diagnosed and how common it is',
    caption: 'PCOS and endometriosis side by side. You can have both.',
  },
  'do-i-have-pcos-quiz': {
    file: 'irregular-cycle-pcos-criteria-chart.webp',
    alt: 'What counts as an irregular cycle for PCOS by time since first period: 1 to 3 years under 21 or over 45 days; 3 years on under 21 or over 35 days or fewer than 8 cycles a year; any cycle over 90 days',
    caption: 'The 2023 guideline’s definition of an irregular cycle, by time since your first period.',
  },
  'period-every-2-weeks': {
    file: 'normal-menstrual-cycle-length-chart.webp',
    alt: 'Normal menstrual cycle chart (FIGO): cycle length 24 to 38 days, period 8 days or fewer; under 24 days is frequent, over 38 days is infrequent',
    caption: 'FIGO normal limits for cycle and period length in adults.',
  },
  'pcos-pregnancy-test': {
    file: 'pcos-pregnancy-test-timing-chart.webp',
    alt: 'Pregnancy test with PCOS: test at least 21 days after unprotected sex; an hCG trigger shot can make a test positive for about 2 weeks; letrozole, clomiphene and metformin do not',
    caption: 'When to test with irregular periods, and which fertility medicines can affect the result.',
  },
  'endometriosis-quiz': {
    file: 'endometriosis-symptoms-checklist-nice.webp',
    alt: 'Endometriosis symptoms checklist from NICE: chronic pelvic pain, period pain that affects daily life, deep pain during or after sex, painful bowel movements or pain peeing around periods, fertility problems',
    caption: 'The symptoms NICE says should make a doctor suspect endometriosis.',
  },
  'polycystic-ovaries-meaning': {
    file: 'polycystic-ovaries-ultrasound-criteria.webp',
    alt: 'Polycystic ovaries ultrasound criteria: 20 or more follicles in one ovary, or ovary volume of 10 mL or more, or 10 or more follicles in one cross-section with older scans',
    caption: 'The ultrasound thresholds for polycystic ovaries in the 2023 guideline.',
  },
  'adenomyosis-vs-fibroids': {
    file: 'adenomyosis-vs-fibroids-differences-chart.webp',
    alt: 'Adenomyosis vs fibroids chart: what each is, main symptoms, who gets it and how it is found; MRI tells adenomyosis apart from fibroids best',
    caption: 'Adenomyosis and fibroids side by side. They often occur together.',
  },
};

export const pcosInfoUrl = (file: string) => `https://shipailab.com/pcos/info/${file}`;
