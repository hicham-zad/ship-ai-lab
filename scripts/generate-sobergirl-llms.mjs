// Rebuilds the Sober Girl guide list in public/llms.txt and public/llms-full.txt from the page data,
// so AI crawlers see every guide with its current title, summary and (in llms-full) its quoted answer.
// Only the part from "Sourced guides and free tools (" up to the next "## " heading is replaced.
// Usage: node scripts/generate-sobergirl-llms.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const ROOT = path.resolve('.');
const require = createRequire(path.join(ROOT, 'package.json'));
const jiti = require('jiti')(ROOT + '/', { alias: { '@': ROOT } });
const { ARTICLES } = jiti('./data/sobergirl/articles.ts');
const { DE_ARTICLES } = jiti('./data/sobergirl/de.ts');
const { articleUrl } = jiti('./data/sobergirl/config.ts');
const { MOVED_TO_SOBRIETYCALC, sobrietyCalcUrl } = jiti('./data/sobergirl/moved.ts');

const TOOL_BLOCKS = new Set(['calc', 'sobcalc', 'sobcal', 'counter', 'chipmaker', 'quiz', 'weightcalc']);
const isTool = (a) => a.sections.some((s) => s.blocks.some((b) => TOOL_BLOCKS.has(b.t)));
// Plain text for an LLM: no citation markers, links reduced to their text, no markdown emphasis.
const plain = (t) => t.replace(/\s*\[\[\w+\]\]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*?([^*]+)\*\*?/g, '$1').replace(/\s+/g, ' ').trim();
const latest = [...ARTICLES, ...DE_ARTICLES].map((a) => a.updated ?? '').sort().pop();

function section(full) {
  const line = (a) => {
    const head = `- [${a.metaTitle}](${!a.lang && MOVED_TO_SOBRIETYCALC.has(a.slug) ? sobrietyCalcUrl(a.slug) : articleUrl(a)}): ${plain(a.metaDescription)}`;
    return full ? `${head}\n  Answer: ${plain(a.quickAnswer)}` : head;
  };
  const tools = ARTICLES.filter(isTool);
  const guides = ARTICLES.filter((a) => !isTool(a));
  return [
    `Sourced guides and free tools (${ARTICLES.length} in English, ${DE_ARTICLES.length} in German; every figure links to its source on the page; updated ${latest}):`,
    '',
    '### Free tools (run in the browser, nothing stored)',
    '',
    ...tools.map(line),
    '',
    '### Guides',
    '',
    ...guides.map(line),
    '',
    '### German guides (Ratgeber auf Deutsch)',
    '',
    ...DE_ARTICLES.map(line),
    '',
    '',
  ].join('\n');
}

for (const [file, full] of [['public/llms.txt', false], ['public/llms-full.txt', true]]) {
  const p = path.join(ROOT, file);
  const text = fs.readFileSync(p, 'utf8');
  const start = text.indexOf('Sourced guides and free tools (');
  if (start < 0) throw new Error(`${file}: no "Sourced guides and free tools (" line`);
  const end = text.indexOf('\n## ', start);
  if (end < 0) throw new Error(`${file}: no heading after the Sober Girl guide list`);
  fs.writeFileSync(p, text.slice(0, start) + section(full) + text.slice(end + 1));
  console.log(`${file}: ${ARTICLES.length} English and ${DE_ARTICLES.length} German guides`);
}
