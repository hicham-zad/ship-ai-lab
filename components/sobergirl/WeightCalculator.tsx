'use client';

import { useState } from 'react';

// Calories per serving are NIAAA's averages from the Rethinking Drinking alcohol calorie calculator
// (read 7 November 2026). The weight rule is Hall et al., Lancet 2011: a lasting change of 100 kJ
// (about 24 kcal) a day leads to an eventual weight change of about 1 kg, about half of it within a
// year and about 95% within about 3 years. Nothing entered here is stored or sent.
const DRINKS = [
  { id: 'beer', label: 'Regular beer', size: '12 fl oz can or bottle', kcal: 153 },
  { id: 'light', label: 'Light beer', size: '12 fl oz', kcal: 103 },
  { id: 'red', label: 'Red wine', size: '5 fl oz glass', kcal: 125 },
  { id: 'white', label: 'White wine', size: '5 fl oz glass', kcal: 121 },
  { id: 'fizz', label: 'Champagne or sparkling', size: '4 fl oz glass', kcal: 84 },
  { id: 'spirit', label: 'Spirits (vodka, gin, rum, whiskey, tequila)', size: '1.5 fl oz shot', kcal: 97 },
  { id: 'marg', label: 'Margarita', size: '4 fl oz', kcal: 168 },
  { id: 'cosmo', label: 'Cosmopolitan', size: '2.75 fl oz', kcal: 146 },
  { id: 'mojito', label: 'Mojito', size: '6 fl oz', kcal: 143 },
] as const;

const KCAL_PER_KG = 24; // 100 kJ a day ≈ 24 kcal a day per kg of eventual change (Hall et al. 2011)
const LB_PER_KG = 2.20462;
const REPLACED = [
  { pct: 0, label: 'None' },
  { pct: 25, label: 'A quarter' },
  { pct: 50, label: 'Half' },
];

export default function WeightCalculator() {
  const [counts, setCounts] = useState<Record<string, string>>({});
  const [replaced, setReplaced] = useState(0);
  const [unit, setUnit] = useState<'kg' | 'lb'>('lb');

  const weekly = DRINKS.reduce((sum, d) => {
    const n = parseFloat(counts[d.id] ?? '');
    return sum + (Number.isFinite(n) && n > 0 ? n * d.kcal : 0);
  }, 0);
  const netPerDay = (weekly * (1 - replaced / 100)) / 7;
  const eventualKg = netPerDay / KCAL_PER_KG;
  const fmt = (n: number, d = 0) => new Intl.NumberFormat('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }).format(n);
  const w = (kg: number) => (unit === 'kg' ? `${fmt(kg, 1)} kg` : `${fmt(kg * LB_PER_KG, 1)} lb`);

  return (
    <div className="sga-sobcalc">
      <p style={{ margin: '0 0 14px', fontWeight: 700 }}>How many of each do you drink in a typical week?</p>
      <div className="sga-sobcalc-row">
        {DRINKS.map((d) => (
          <div key={d.id}>
            <label htmlFor={`wc-${d.id}`}>
              {d.label} <span style={{ fontWeight: 400, color: 'var(--ink-soft)' }}>({d.size}, {d.kcal} kcal)</span>
            </label>
            <input
              id={`wc-${d.id}`}
              type="number"
              inputMode="decimal"
              min="0"
              placeholder="0"
              value={counts[d.id] ?? ''}
              onChange={(e) => setCounts({ ...counts, [d.id]: e.target.value })}
            />
          </div>
        ))}
      </div>

      <p style={{ margin: '20px 0 0', fontWeight: 700, fontSize: 14 }}>How much of those calories might come back as snacks or soft drinks?</p>
      <div className="sga-calc-actions" role="group" aria-label="Calories replaced by other food or drink">
        {REPLACED.map((r) => (
          <button
            key={r.pct}
            type="button"
            aria-pressed={replaced === r.pct}
            onClick={() => setReplaced(r.pct)}
            style={replaced === r.pct ? { background: 'var(--plum)', color: '#fff' } : undefined}
          >
            {r.label}
          </button>
        ))}
        <span aria-hidden="true" style={{ width: 12 }} />
        {(['lb', 'kg'] as const).map((u) => (
          <button
            key={u}
            type="button"
            aria-pressed={unit === u}
            onClick={() => setUnit(u)}
            style={unit === u ? { background: 'var(--plum)', color: '#fff' } : undefined}
          >
            {u}
          </button>
        ))}
      </div>

      {weekly > 0 ? (
        <div className="sga-calc-grid" aria-live="polite">
          <div className="sga-calc-cell">
            <b>{fmt(weekly)}</b>
            <span>calories a week from drinks</span>
          </div>
          <div className="sga-calc-cell">
            <b>{fmt(weekly * 52)}</b>
            <span>calories a year</span>
          </div>
          <div className="sga-calc-cell">
            <b>{w(eventualKg / 2)}</b>
            <span>estimated loss after about 1 year</span>
          </div>
          <div className="sga-calc-cell">
            <b>{w(eventualKg)}</b>
            <span>estimated eventual loss, mostly within about 3 years</span>
          </div>
        </div>
      ) : (
        <p className="sga-calc-note">Enter at least one drink to see your estimate.</p>
      )}
      <p className="sga-calc-note">
        Estimate only. Calories per drink are NIAAA averages. Weight uses the Hall et al. (Lancet, 2011) rule for an average adult with overweight: every lasting 24 calories a day less leads to about 1 kg (2.2 lb) less, about half within a year. Your body, activity and what you eat instead all change the result. Nothing you enter is stored or sent.
      </p>
    </div>
  );
}
