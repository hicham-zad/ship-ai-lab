'use client';

import { useMemo, useState } from 'react';
import { playUrlFor } from '@/data/sobergirl/config';

// Typical chip colours from the Sobriety coin article (Wikipedia). Colours and intervals vary by group.
const CHIPS: { id: string; label: string; days: number; fill: string; edge: string; ink: string }[] = [
  { id: '24h', label: '24 hours', days: 1, fill: '#D9DCE1', edge: '#9AA0AB', ink: '#4A4F5A' },
  { id: '1m', label: '1 month', days: 30, fill: '#E5757A', edge: '#B5484E', ink: '#fff' },
  { id: '2m', label: '2 months', days: 60, fill: '#E9C98F', edge: '#C79A4A', ink: '#6B4A12' },
  { id: '3m', label: '3 months', days: 90, fill: '#7FAF86', edge: '#4F8059', ink: '#fff' },
  { id: '6m', label: '6 months', days: 180, fill: '#3F5F9A', edge: '#2A4272', ink: '#fff' },
  { id: '9m', label: '9 months', days: 270, fill: '#8A5FA0', edge: '#64407A', ink: '#fff' },
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `${i + 1}y`, label: i === 0 ? '1 year' : `${i + 1} years`, days: Math.round((i + 1) * 365.25),
    fill: '#B98557', edge: '#8A5E38', ink: '#fff',
  })),
];

const MS_DAY = 86_400_000;

/** A free digital chip. Draws an SVG in the browser and downloads it as a PNG. Nothing is sent anywhere. */
export default function ChipMaker() {
  const [date, setDate] = useState('');
  const [pick, setPick] = useState('');
  const [name, setName] = useState('');

  const days = useMemo(() => {
    if (!date) return null;
    const t = new Date(`${date}T00:00:00`).getTime();
    return Number.isNaN(t) ? null : Math.floor((Date.now() - t) / MS_DAY);
  }, [date]);

  const auto = days === null ? undefined : [...CHIPS].reverse().find((c) => c.days <= days);
  const chip = CHIPS.find((c) => c.id === pick) ?? auto ?? CHIPS[1];
  const label = chip.label;
  const [num, unit] = label.split(' ');
  const who = name.trim().slice(0, 24);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080" width="1080" height="1080">
<rect width="1080" height="1080" fill="#FCF6EF"/>
<circle cx="540" cy="520" r="400" fill="${chip.edge}"/><circle cx="540" cy="520" r="372" fill="${chip.fill}"/>
<circle cx="540" cy="520" r="330" fill="none" stroke="${chip.ink}" stroke-opacity="0.45" stroke-width="5" stroke-dasharray="4 16" stroke-linecap="round"/>
<text x="540" y="${unit ? 560 : 600}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="240" fill="${chip.ink}">${num}</text>
<text x="540" y="650" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="700" font-size="64" letter-spacing="6" fill="${chip.ink}">${(unit ?? '').toUpperCase()}</text>
<text x="540" y="740" text-anchor="middle" font-family="Helvetica,Arial,sans-serif" font-weight="600" font-size="38" letter-spacing="4" fill="${chip.ink}" fill-opacity="0.85">WITHOUT ALCOHOL</text>
<text x="540" y="1000" text-anchor="middle" font-family="Georgia,serif" font-size="56" fill="#5A2A4C">${who ? who.replace(/[<>&]/g, '') : 'sober girl'}</text>
</svg>`;
  const src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  const download = () => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 1080;
      c.height = 1080;
      c.getContext('2d')?.drawImage(img, 0, 0);
      c.toBlob((b) => {
        if (!b) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(b);
        a.download = `sober-chip-${chip.id}.png`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      }, 'image/png');
    };
    img.src = src;
  };

  return (
    <div className="sga-calc">
      <div className="sga-counter-inputs">
        <label>
          Sober date
          <input type="date" value={date} max={new Date().toLocaleDateString('en-CA')} onChange={(e) => { setDate(e.target.value); setPick(''); }} />
        </label>
        <label>
          Chip
          <select value={pick || auto?.id || ''} onChange={(e) => setPick(e.target.value)} style={{ font: 'inherit', fontSize: 18, padding: '11px 14px', borderRadius: 12, border: '2px solid var(--plum-tint)', background: 'var(--petal)', color: 'var(--ink)' }}>
            {!auto && <option value="">Pick a chip</option>}
            {CHIPS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        </label>
        <label>
          Name on the chip (optional)
          <input type="text" maxLength={24} placeholder="e.g. Sam" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', marginTop: 18 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`Digital sobriety chip for ${label} without alcohol`} width={240} height={240} style={{ borderRadius: 16, border: '1px solid var(--line)' }} />
        <div>
          <p className="sga-calc-note" style={{ marginTop: 0 }}>
            {days !== null && days >= 0 ? `${days} days so far. ` : ''}
            {auto && pick && pick !== auto.id ? '' : auto ? `Your latest chip: ${auto.label}. ` : 'Enter your sober date to pick your latest chip. '}
          </p>
          <div className="sga-calc-actions">
            <button type="button" className="sga-btn" onClick={download}>Download PNG</button>
            <a className="sga-btn" href={playUrlFor('sobriety-chips-tool')} target="_blank" rel="noopener noreferrer">Earn every chip in the app</a>
          </div>
        </div>
      </div>
      <p className="sga-calc-note">Runs in your browser; nothing you enter is sent anywhere. This is a digital keepsake, not an AA product, and we are not affiliated with Alcoholics Anonymous.</p>
    </div>
  );
}
