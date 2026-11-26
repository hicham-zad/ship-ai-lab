'use client';

import { useState } from 'react';

// Standard drink sizes in grams of pure alcohol: US 14 g (NIAAA), Canada 13.45 g (CCSA), Australia 10 g
// (Queensland Health). UK units are 10 mL of pure alcohol (NHS), so they use volume x ABV / 1000.
// Ethanol weighs 0.789 g per mL. Nothing entered here is stored or sent.
const ETHANOL = 0.789;
const ML_PER_OZ = 29.5735;
const PRESETS = [
  { label: '12 oz beer, 5%', amount: '12', unit: 'oz', abv: '5' },
  { label: '5 oz wine, 12%', amount: '5', unit: 'oz', abv: '12' },
  { label: '1.5 oz shot, 40%', amount: '1.5', unit: 'oz', abv: '40' },
  { label: 'Bottle of wine, 750 mL, 12%', amount: '750', unit: 'ml', abv: '12' },
  { label: '16 oz IPA, 7%', amount: '16', unit: 'oz', abv: '7' },
] as const;

export default function DrinkCalculator() {
  const [amount, setAmount] = useState('12');
  const [unit, setUnit] = useState<'oz' | 'ml'>('oz');
  const [abv, setAbv] = useState('5');
  const [count, setCount] = useState('1');

  const ml = (parseFloat(amount) || 0) * (unit === 'oz' ? ML_PER_OZ : 1);
  const pct = parseFloat(abv) || 0;
  const n = parseFloat(count) || 0;
  const grams = ml * (pct / 100) * ETHANOL * n;
  const ok = ml > 0 && pct > 0 && pct <= 100 && n > 0;
  const fmt = (x: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 1, minimumFractionDigits: 1 }).format(x);
  const btn = (on: boolean) => (on ? { background: 'var(--plum)', color: '#fff' } : undefined);

  return (
    <div className="sga-sobcalc">
      <p style={{ margin: '0 0 10px', fontWeight: 700 }}>Pick a drink, or type your own</p>
      <div className="sga-calc-actions" role="group" aria-label="Common drinks">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setAmount(p.amount); setUnit(p.unit); setAbv(p.abv); }}
            style={btn(amount === p.amount && unit === p.unit && abv === p.abv)}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="sga-sobcalc-row" style={{ marginTop: 14 }}>
        <div>
          <label htmlFor="dc-amount">Size of one drink</label>
          <input id="dc-amount" type="number" inputMode="decimal" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div>
          <label htmlFor="dc-unit">Unit</label>
          <select id="dc-unit" value={unit} onChange={(e) => setUnit(e.target.value as 'oz' | 'ml')}>
            <option value="oz">fl oz</option>
            <option value="ml">mL</option>
          </select>
        </div>
        <div>
          <label htmlFor="dc-abv">Alcohol (% ABV on the label)</label>
          <input id="dc-abv" type="number" inputMode="decimal" min="0" max="100" value={abv} onChange={(e) => setAbv(e.target.value)} />
        </div>
        <div>
          <label htmlFor="dc-count">How many</label>
          <input id="dc-count" type="number" inputMode="decimal" min="0" value={count} onChange={(e) => setCount(e.target.value)} />
        </div>
      </div>

      {ok ? (
        <div className="sga-calc-grid" aria-live="polite">
          <div className="sga-calc-cell">
            <b>{fmt(grams / 14)}</b>
            <span>US standard drinks (14 g each)</span>
          </div>
          <div className="sga-calc-cell">
            <b>{fmt((ml * pct * n) / 1000)}</b>
            <span>UK units (10 mL each)</span>
          </div>
          <div className="sga-calc-cell">
            <b>{fmt(grams / 10)}</b>
            <span>Australian standard drinks (10 g)</span>
          </div>
          <div className="sga-calc-cell">
            <b>{fmt(grams / 13.45)}</b>
            <span>Canadian standard drinks (13.45 g)</span>
          </div>
        </div>
      ) : (
        <p className="sga-calc-note">Enter a size, an ABV between 0 and 100, and how many.</p>
      )}
      {ok && (
        <p className="sga-calc-note">
          That is {fmt(grams)} g of pure alcohol. For women, NIAAA counts 4 or more US standard drinks in about 2 hours as binge drinking.
        </p>
      )}
      <p className="sga-calc-note">
        Formula: size in mL × ABV × 0.789 (the weight of alcohol per mL) ÷ the grams in one standard drink. A pour at home is often bigger than a standard one. Nothing you enter is stored or sent.
      </p>
    </div>
  );
}
