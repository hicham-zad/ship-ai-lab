// Builds public/examen-civique/mock-bank.json for the free online mock exam (/fr/examen-civique/test-examen-civique-gratuit).
// Source: the Examen Civique Prépa app's question bank (~/Desktop/examen-civique/content). Knowledge questions are verbatim
// from the ministry's official CSP and CR lists; answers, explanations and the 24 scenarios ("mises en situation") are ours.
// French only. Row: [id, question, choices with the right one first, explanation].
// Usage: node scripts/build-examen-mock-bank.mjs
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const DIR = path.join(os.homedir(), 'Desktop/examen-civique/content');
const off = JSON.parse(fs.readFileSync(path.join(DIR, 'official.json'), 'utf8')).questions;
const TOPICS = ['principes', 'institutions', 'droits', 'histoire', 'societe'];
const bank = { knowledge: { csp: {}, cr: {} }, scenarios: {} };

for (const t of TOPICS) {
  const { official } = await import(path.join(DIR, `${t}.mjs`));
  for (const level of ['csp', 'cr']) {
    bank.knowledge[level][t] = official
      .filter(([ref]) => off[ref]?.level === level)
      .map(([ref, , , choices, why]) => [ref, off[ref].fr, choices.map((c) => c[0]), why[0]]);
  }
}
const { scenarios } = await import(path.join(DIR, 'scenarios.mjs'));
scenarios.forEach(([topic, q, choices, why], i) => {
  (bank.scenarios[topic] ??= []).push([`M${String(i).padStart(2, '0')}`, q[0], choices.map((c) => c[0]), why[0]]);
});

const out = path.resolve('public/examen-civique/mock-bank.json');
fs.writeFileSync(out, JSON.stringify(bank));
const count = (o) => Object.values(o).reduce((n, a) => n + a.length, 0);
console.log(`csp ${count(bank.knowledge.csp)}, cr ${count(bank.knowledge.cr)}, scenarios ${count(bank.scenarios)}, ${(fs.statSync(out).size / 1024).toFixed(0)} KB`);
