'use client';

import { useEffect, useState } from 'react';

const CARD_MM = 85.6; // ISO/IEC 7810 ID-1 bank card width
const DEFAULT_PX_PER_MM = 96 / 25.4; // the CSS reference pixel; real screens differ, which is why we calibrate
const KEY = 'mk-ruler-card-px';

/** An on-screen ruler calibrated against a bank card. Nothing leaves the browser; the calibration is kept in localStorage. */
export default function OnlineRuler() {
  const [cardPx, setCardPx] = useState(CARD_MM * DEFAULT_PX_PER_MM);
  const [unit, setUnit] = useState<'cm' | 'in'>('cm');

  useEffect(() => {
    try {
      const v = Number(localStorage.getItem(KEY));
      if (v >= 150 && v <= 700) setCardPx(v);
    } catch {}
  }, []);

  const pxPerMm = cardPx / CARD_MM;
  const save = (v: number) => {
    setCardPx(v);
    try {
      localStorage.setItem(KEY, String(v));
    } catch {}
  };

  const lengthMm = unit === 'cm' ? 300 : 12 * 25.4;
  const width = Math.ceil(lengthMm * pxPerMm) + 20;
  const ticks: React.ReactNode[] = [];
  if (unit === 'cm') {
    for (let mm = 0; mm <= 300; mm++) {
      const x = 10 + mm * pxPerMm;
      const long = mm % 10 === 0;
      const h = long ? 34 : mm % 5 === 0 ? 24 : 15;
      ticks.push(<line key={mm} x1={x} x2={x} y1={0} y2={h} stroke="#1d4a5e" strokeWidth={long ? 1.6 : 1} />);
      if (long && mm > 0) ticks.push(<text key={`t${mm}`} x={x} y={52} textAnchor="middle" fontSize="14" fontWeight="700" fill="#1d4a5e">{mm / 10}</text>);
    }
  } else {
    for (let s = 0; s <= 12 * 16; s++) {
      const x = 10 + s * (25.4 / 16) * pxPerMm;
      const h = s % 16 === 0 ? 34 : s % 8 === 0 ? 28 : s % 4 === 0 ? 21 : s % 2 === 0 ? 15 : 9;
      ticks.push(<line key={s} x1={x} x2={x} y1={0} y2={h} stroke="#1d4a5e" strokeWidth={s % 16 === 0 ? 1.6 : 1} />);
      if (s % 16 === 0 && s > 0) ticks.push(<text key={`t${s}`} x={x} y={52} textAnchor="middle" fontSize="14" fontWeight="700" fill="#1d4a5e">{s / 16}</text>);
    }
  }

  return (
    <div className="mkt-tool">
      <div className="mkt-step">
        <strong>1. Calibrate once with a bank card</strong>
        <p>Lay a credit or debit card flat on the screen and drag the slider until the grey shape is exactly as wide as the card. A standard card is 85.6 mm wide.</p>
        <div style={{ position: 'relative', height: cardPx * (53.98 / CARD_MM) + 8, margin: '10px 0 6px' }}>
          <div
            aria-hidden="true"
            style={{ width: cardPx, height: cardPx * (53.98 / CARD_MM), background: '#d9e3e8', border: '2px solid #1d4a5e', borderRadius: cardPx * 0.045, maxWidth: 'none' }}
          />
        </div>
        <input
          type="range"
          min={150}
          max={700}
          step={0.5}
          value={cardPx}
          onChange={(e) => save(Number(e.target.value))}
          aria-label="Card width on screen"
          style={{ width: '100%', maxWidth: 520 }}
        />
        <p className="mkt-note">On this screen 1 cm = {(pxPerMm * 10).toFixed(1)} pixels. Your setting is remembered in this browser only.</p>
      </div>

      <div className="mkt-step">
        <strong>2. Measure</strong>
        <div className="mkt-toggle" role="group" aria-label="Unit">
          {(['cm', 'in'] as const).map((u) => (
            <button key={u} type="button" aria-pressed={unit === u} className={unit === u ? 'on' : ''} onClick={() => setUnit(u)}>
              {u === 'cm' ? 'Centimetres and millimetres' : 'Inches (1/16)'}
            </button>
          ))}
        </div>
        <div className="mkt-ruler" tabIndex={0} aria-label={`Ruler in ${unit === 'cm' ? 'centimetres' : 'inches'}, scrolls sideways`}>
          <svg width={width} height={64} role="img" aria-label="Ruler">
            <rect x={0} y={0} width={width} height={64} fill="#fff7ea" />
            {ticks}
          </svg>
        </div>
        <p className="mkt-note">Scroll the ruler sideways to measure longer objects. Check it once against a real ruler.</p>
      </div>
    </div>
  );
}
