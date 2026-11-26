'use client';

import { useState } from 'react';

type Unit = 'ft' | 'in' | 'yd' | 'm' | 'cm';
const TO_FT: Record<Unit, number> = { ft: 1, in: 1 / 12, yd: 3, m: 1 / 0.3048, cm: 1 / 30.48 };
const SQFT_PER_SQM = 1 / 0.09290304; // 1 sq ft = 0.09290304 m², exact

interface Row {
  id: number;
  l: string;
  w: string;
  minus: boolean;
}

const fmt = (n: number, d = 2) => n.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 });

/** Area of one or more rectangles, added or subtracted, in square feet, square yards and square metres. Runs in the browser. */
export default function SquareFootageCalculator() {
  const [unit, setUnit] = useState<Unit>('ft');
  const [waste, setWaste] = useState(0);
  const [rows, setRows] = useState<Row[]>([{ id: 1, l: '', w: '', minus: false }]);

  const set = (id: number, patch: Partial<Row>) => setRows((r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x)));
  const add = (minus: boolean) => setRows((r) => [...r, { id: Date.now() + r.length, l: '', w: '', minus }]);
  const del = (id: number) => setRows((r) => (r.length > 1 ? r.filter((x) => x.id !== id) : r));

  const sqft = rows.reduce((sum, r) => {
    const l = parseFloat(r.l);
    const w = parseFloat(r.w);
    if (!(l > 0) || !(w > 0)) return sum;
    const a = l * TO_FT[unit] * (w * TO_FT[unit]);
    return sum + (r.minus ? -a : a);
  }, 0);
  const total = Math.max(0, sqft);
  const withWaste = total * (1 + waste / 100);

  return (
    <div className="mkt-tool">
      <div className="mkt-toggle" role="group" aria-label="Unit">
        {(['ft', 'in', 'yd', 'm', 'cm'] as const).map((u) => (
          <button key={u} type="button" aria-pressed={unit === u} className={unit === u ? 'on' : ''} onClick={() => setUnit(u)}>{u}</button>
        ))}
      </div>

      {rows.map((r, i) => (
        <div key={r.id} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', margin: '0 0 10px' }}>
          <span style={{ minWidth: 70, fontWeight: 700, color: r.minus ? '#b3261e' : 'inherit' }}>{r.minus ? 'Subtract' : i === 0 ? 'Room' : 'Add'}</span>
          <input inputMode="decimal" placeholder={`Length (${unit})`} aria-label={`Length in ${unit}`} value={r.l} onChange={(e) => set(r.id, { l: e.target.value })} style={{ width: 130, padding: '10px 12px', borderRadius: 10, border: '2px solid var(--line)', font: 'inherit' }} />
          <span aria-hidden="true">×</span>
          <input inputMode="decimal" placeholder={`Width (${unit})`} aria-label={`Width in ${unit}`} value={r.w} onChange={(e) => set(r.id, { w: e.target.value })} style={{ width: 130, padding: '10px 12px', borderRadius: 10, border: '2px solid var(--line)', font: 'inherit' }} />
          {rows.length > 1 && <button type="button" onClick={() => del(r.id)} aria-label="Remove this row" style={{ border: 0, background: 'none', cursor: 'pointer', fontSize: 20, color: 'var(--ink-faint)' }}>×</button>}
        </div>
      ))}
      <div className="mkt-toggle">
        <button type="button" onClick={() => add(false)}>+ Add a section</button>
        <button type="button" onClick={() => add(true)}>− Subtract a cut-out</button>
      </div>

      <label className="mkt-offset">
        Extra for waste: {waste}%
        <input type="range" min={0} max={20} step={1} value={waste} onChange={(e) => setWaste(Number(e.target.value))} />
      </label>

      <div className="mkt-readout" role="status" aria-live="polite" style={{ marginTop: 14 }}>
        <span className="mkt-big">{fmt(total)} sq ft</span>
        <span>
          {fmt(total / 9)} sq yd · {fmt(total / SQFT_PER_SQM)} m²
          {waste > 0 && <> · with {waste}% extra: {fmt(withWaste)} sq ft ({fmt(withWaste / SQFT_PER_SQM)} m²)</>}
        </span>
      </div>
      <p className="mkt-note">L-shaped or odd rooms: add each rectangle as its own section, and subtract any cut-outs such as an island or a stair opening. Nothing you enter is sent anywhere.</p>
    </div>
  );
}
