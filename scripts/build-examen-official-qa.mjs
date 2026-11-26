// Builds data/examen-civique/official-qa.json: every official knowledge question (CSP, CR and naturalisation lists) once, with our answer and
// explanation, for the per-question pages (/fr/examen-civique/question/[slug]) and the two "questions et réponses" hubs.
// Question text is verbatim from the ministry lists (via the app bank ~/Desktop/examen-civique/content); identical questions
// that appear on both lists are merged and tagged with both. Answers and explanations are ours.
// Usage: node scripts/build-examen-official-qa.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const DIR = path.join(os.homedir(), 'Desktop/examen-civique/content');
const off = JSON.parse(fs.readFileSync(path.join(DIR, 'official.json'), 'utf8')).questions;
const TOPICS = ['principes', 'institutions', 'droits', 'histoire', 'societe'];
const STOP = new Set(['le', 'la', 'les', 'l', 'un', 'une', 'des', 'de', 'du', 'd', 'a', 'au', 'aux', 'en', 'et', 'est', 'ce', 'qu', 'que', 'qui', 'quoi', 'quel', 'quelle', 'quels', 'quelles', 'on', 'il', 'elle', 'se', 's', 'sur', 'par', 'pour', 'dans', 'c', 'n', 'ne', 'pas', 'y', 'ou', 'peut', 't', 'ils', 'elles', 'faut', 'doit', 'quelqu', 'parmi', 'suivantes', 'suivants']);

const slugify = (t) =>
  t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim()
    .split(' ').filter((w) => w && !STOP.has(w)).slice(0, 8).join('-');

const byText = new Map();
for (const t of TOPICS) {
  const { official } = await import(path.join(DIR, `${t}.mjs`));
  for (const [ref, , , choices, why] of official) {
    const o = off[ref];
    if (!o) continue;
    // Merge near-identical wording (accents, hyphens) so one question gets one page.
    const key = o.fr.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
    const prev = byText.get(key);
    if (prev) {
      if (!prev.lists.includes(o.level)) prev.lists.push(o.level);
      prev.refs.push(ref);
      continue;
    }
    byText.set(key, { refs: [ref], topic: t, lists: [o.level], q: o.fr.trim(), choices: choices.map((c) => c[0]), why: why[0] });
  }
}

// Naturalisation list (N refs): the ministry publishes it as a PDF on immigration.interieur.gouv.fr; text verbatim in
// data/examen-civique/naturalisation-list.json. Questions also on the CSP/CR lists just get the 'nat' tag; the rest
// take our answers from data/examen-civique/naturalisation-answers.json ({ ref: [choices (right first), why] }).
const natList = JSON.parse(fs.readFileSync(path.resolve('data/examen-civique/naturalisation-list.json'), 'utf8')).questions;
const natAns = JSON.parse(fs.readFileSync(path.resolve('data/examen-civique/naturalisation-answers.json'), 'utf8'));
for (const { ref, topic, q } of natList) {
  const key = q.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');
  const prev = byText.get(key);
  if (prev) {
    if (!prev.lists.includes('nat')) prev.lists.push('nat');
    prev.refs.push(ref);
    continue;
  }
  const a = natAns[ref];
  if (!a) throw new Error(`no answer for ${ref}: ${q}`);
  byText.set(key, { refs: [ref], topic, lists: ['nat'], q: q.trim(), choices: a[0], why: a[1] });
}

const seen = new Map();
const items = [...byText.values()].map((it) => {
  let s = slugify(it.q) || 'question';
  const n = (seen.get(s) ?? 0) + 1;
  seen.set(s, n);
  if (n > 1) s = `${s}-${n}`;
  return { slug: s, ...it, lists: it.lists.sort() };
});

fs.writeFileSync(path.resolve('data/examen-civique/official-qa.json'), JSON.stringify(items));
const c = (l) => items.filter((i) => i.lists.includes(l)).length;
console.log(`${items.length} unique questions (csp ${c('csp')}, cr ${c('cr')}, nat ${c('nat')}, multi ${items.filter((i) => i.lists.length > 1).length}); dup slugs: ${[...seen.values()].filter((v) => v > 1).length}`);
console.log(items.slice(0, 6).map((i) => i.slug).join('\n'));
