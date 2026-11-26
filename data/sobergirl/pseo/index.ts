import type { Article } from '../articles';
import { SOURCES } from '../sources';
import { CHALLENGE_ARTICLES } from './challenges';
import { CHIP_ARTICLES } from './chips';
import { COMPARE_ARTICLES } from './compare';
import { DAY_ARTICLES } from './days';
import { GOLDEN_ARTICLES } from './golden';
import { GOLDEN2_ARTICLES } from './golden2';
import { GOLDEN3_ARTICLES } from './golden3';
import { GOLDEN4_ARTICLES } from './golden4';
import { MILESTONE_ARTICLES } from './milestones';
import { checkPseoQuality } from './shared';
import { QUIZ_ARTICLES } from './quiz';
import { REVIEW_ARTICLES } from './reviews';
import { SOBER_MEANING_ARTICLES } from './sober-meaning';
import { SUNNYSIDE_ARTICLES } from './sunnyside';
import { USECASE_ARTICLES } from './usecases';
import { WAVE2_ARTICLES } from './wave2';
import { WAVE3_ARTICLES } from './wave3';
import { WEIGHT_ARTICLES } from './weight';
import { WAVE4_ARTICLES } from './wave4';
import { WAVE5_ARTICLES } from './wave5';
import { WAVE6_ARTICLES } from './wave6';
import { WAVE7_ARTICLES } from './wave7';
import { WAVE8_ARTICLES } from './wave8';
import { WAVE9_ARTICLES } from './wave9';
import { WAVE10_ARTICLES } from './wave10';
import { WAVE11_ARTICLES } from './wave11';
import { WAVE12_ARTICLES } from './wave12';
import { WAVE13_ARTICLES } from './wave13';
import { WAVE14_ARTICLES } from './wave14';
import { WAVE15_ARTICLES } from './wave15';
import { WAVE16_ARTICLES } from './wave16';
import { WAVE17_ARTICLES } from './wave17';
import { WAVE18_ARTICLES } from './wave18';

const CHART_SOURCE: Record<string, string> = { gallup: 'gallup', bmj: 'bmj', dryjan: 'acuk' };

/** Source ids in order of first citation. These pages never list sources by hand. */
function citationsOf(a: Article): string[] {
  const seen: string[] = [];
  const add = (t: string) => {
    for (const m of t.matchAll(/\[\[(\w+)\]\]/g)) if (!seen.includes(m[1])) seen.push(m[1]);
  };
  add(a.quickAnswer);
  for (const s of a.sections) {
    for (const b of s.blocks) {
      if (b.t === 'p') add(b.x);
      else if (b.t === 'ul' || b.t === 'ol') b.items.forEach(add);
      else if (b.t === 'callout') add(b.x);
      else if (b.t === 'table') {
        b.rows.flat().forEach(add);
        if (b.caption) add(b.caption);
      } else if (b.t === 'chart' && !seen.includes(CHART_SOURCE[b.id])) seen.push(CHART_SOURCE[b.id]);
    }
  }
  return seen;
}

const dated = (date: string, list: Article[]) => list.map((a) => ({ updated: date, ...a }));

export const PSEO_ARTICLES: Article[] = [
  ...dated('2026-10-10', [...MILESTONE_ARTICLES, ...COMPARE_ARTICLES, ...USECASE_ARTICLES, ...CHALLENGE_ARTICLES]),
  ...dated('2026-10-11', [...GOLDEN_ARTICLES, ...GOLDEN2_ARTICLES]),
  ...dated('2026-10-13', [...GOLDEN3_ARTICLES, ...GOLDEN4_ARTICLES]),
  ...dated('2026-10-20', [...DAY_ARTICLES, ...CHIP_ARTICLES, ...WAVE2_ARTICLES, ...SUNNYSIDE_ARTICLES, ...REVIEW_ARTICLES, ...QUIZ_ARTICLES, ...SOBER_MEANING_ARTICLES]),
  ...dated('2026-10-23', WAVE3_ARTICLES),
  ...dated('2026-11-07', WEIGHT_ARTICLES),
  ...dated('2026-11-07', WAVE4_ARTICLES),
  ...dated('2026-11-07', WAVE5_ARTICLES),
  ...dated('2026-11-07', WAVE6_ARTICLES),
  ...dated('2026-11-07', WAVE7_ARTICLES),
  ...dated('2026-11-07', WAVE8_ARTICLES),
  ...dated('2026-11-07', WAVE9_ARTICLES),
  ...dated('2026-11-09', WAVE10_ARTICLES),
  ...dated('2026-11-10', WAVE11_ARTICLES),
  ...dated('2026-11-10', WAVE12_ARTICLES),
  ...dated('2026-11-10', WAVE13_ARTICLES),
  ...dated('2026-11-13', WAVE14_ARTICLES),
  ...dated('2026-11-13', WAVE15_ARTICLES),
  ...dated('2026-11-23', [...WAVE16_ARTICLES, ...WAVE17_ARTICLES, ...WAVE18_ARTICLES]),
];

for (const a of PSEO_ARTICLES) {
  a.sources = citationsOf(a);
  const unknown = a.sources.filter((id) => !SOURCES[id]);
  if (unknown.length) throw new Error(`${a.slug}: unknown source ids [${unknown}]`);
}

checkPseoQuality(PSEO_ARTICLES);
