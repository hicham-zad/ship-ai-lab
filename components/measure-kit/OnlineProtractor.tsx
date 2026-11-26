'use client';

import { useRef, useState } from 'react';

type Pt = { x: number; y: number };
const SIZE = 400;
const START: { c: Pt; a: Pt; b: Pt } = { c: { x: 120, y: 280 }, a: { x: 340, y: 280 }, b: { x: 260, y: 90 } };

const deg = (c: Pt, p: Pt) => (Math.atan2(c.y - p.y, p.x - c.x) * 180) / Math.PI;

/** Two lines meeting at a point, with the angle between them. An optional photo is shown under the lines and never leaves the browser. */
export default function OnlineProtractor() {
  const [pts, setPts] = useState(START);
  const [img, setImg] = useState<string | null>(null);
  const drag = useRef<'c' | 'a' | 'b' | null>(null);
  const svg = useRef<SVGSVGElement>(null);

  const toLocal = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return { x: Math.min(SIZE, Math.max(0, ((e.clientX - r.left) / r.width) * SIZE)), y: Math.min(SIZE, Math.max(0, ((e.clientY - r.top) / r.height) * SIZE)) };
  };
  const down = (k: 'c' | 'a' | 'b') => (e: React.PointerEvent) => {
    drag.current = k;
    (e.target as Element).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const k = drag.current;
    if (!k) return;
    const p = toLocal(e);
    setPts((s) => ({ ...s, [k]: p }));
  };

  const a1 = deg(pts.c, pts.a);
  const a2 = deg(pts.c, pts.b);
  let diff = Math.abs(a1 - a2) % 360;
  if (diff > 180) diff = 360 - diff;
  const reflex = 360 - diff;

  // Arc between the two lines, drawn the short way round.
  const r = 46;
  const at = (a: number): Pt => ({ x: pts.c.x + r * Math.cos((a * Math.PI) / 180), y: pts.c.y - r * Math.sin((a * Math.PI) / 180) });
  let cross = (((a2 - a1) % 360) + 540) % 360 - 180; // signed short way from line A to line B
  const s0 = at(a1);
  const s1 = at(a1 + cross);
  const arc = `M ${s0.x} ${s0.y} A ${r} ${r} 0 0 ${cross > 0 ? 0 : 1} ${s1.x} ${s1.y}`;

  const onFile = (f: File | undefined) => {
    if (!f) return;
    setImg((old) => {
      if (old) URL.revokeObjectURL(old);
      return URL.createObjectURL(f);
    });
  };

  return (
    <div className="mkt-tool">
      <div className="mkt-readout" role="status" aria-live="polite">
        <span className="mkt-big">{diff.toFixed(1)}°</span>
        <span>angle between the lines · {reflex.toFixed(1)}° the long way round · {((diff * Math.PI) / 180).toFixed(3)} rad</span>
      </div>
      <svg
        ref={svg}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="mkt-proto"
        onPointerMove={move}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        role="img"
        aria-label="Protractor: drag the three handles to measure an angle"
        style={{ touchAction: 'none' }}
      >
        <rect width={SIZE} height={SIZE} fill="#fff7ea" />
        {img && <image href={img} width={SIZE} height={SIZE} preserveAspectRatio="xMidYMid meet" />}
        <path d={arc} fill="none" stroke="#e8743b" strokeWidth={4} />
        <line x1={pts.c.x} y1={pts.c.y} x2={pts.a.x} y2={pts.a.y} stroke="#1d4a5e" strokeWidth={3} />
        <line x1={pts.c.x} y1={pts.c.y} x2={pts.b.x} y2={pts.b.y} stroke="#1d4a5e" strokeWidth={3} />
        {(['a', 'b', 'c'] as const).map((k) => (
          <circle key={k} cx={pts[k].x} cy={pts[k].y} r={16} fill={k === 'c' ? '#e8743b' : '#1d4a5e'} fillOpacity={0.9} stroke="#fff" strokeWidth={3} onPointerDown={down(k)} style={{ cursor: 'grab' }} />
        ))}
      </svg>
      <div className="mkt-toggle">
        <label className="mkt-file">
          Measure on a photo
          <input type="file" accept="image/*" onChange={(e) => onFile(e.target.files?.[0])} />
        </label>
        <button type="button" onClick={() => setPts(START)}>Reset lines</button>
        {img && <button type="button" onClick={() => setImg(null)}>Remove photo</button>}
      </div>
      <p className="mkt-note">Drag the orange handle to the corner you are measuring, then drag each blue handle along an edge. Photos stay on your device.</p>
    </div>
  );
}
