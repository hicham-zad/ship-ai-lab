'use client';

import { useEffect, useRef, useState } from 'react';

type OrientationEventIOS = DeviceOrientationEvent & { webkitCompassHeading?: number };
type RequestablePermission = { requestPermission?: () => Promise<'granted' | 'denied'> };

const POINTS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
const norm = (d: number) => ((d % 360) + 360) % 360;

/** A compass that reads the phone's magnetometer through the browser. It shows magnetic north and sends nothing anywhere. */
export default function OnlineCompass() {
  const [heading, setHeading] = useState<number | null>(null);
  const [state, setState] = useState<'idle' | 'asking' | 'live' | 'denied' | 'none'>('idle');
  const smooth = useRef<number | null>(null);
  const handler = useRef<((e: Event) => void) | null>(null);

  const stop = () => {
    if (handler.current) {
      window.removeEventListener('deviceorientationabsolute', handler.current);
      window.removeEventListener('deviceorientation', handler.current);
      handler.current = null;
    }
  };
  useEffect(() => stop, []);

  const start = async () => {
    setState('asking');
    const DOE = (window as unknown as { DeviceOrientationEvent?: RequestablePermission }).DeviceOrientationEvent;
    if (!DOE) return setState('none');
    try {
      if (typeof DOE.requestPermission === 'function') {
        const r = await DOE.requestPermission();
        if (r !== 'granted') return setState('denied');
      }
    } catch {
      return setState('denied');
    }
    let got = false;
    const on = (e: Event) => {
      const ev = e as OrientationEventIOS;
      let h: number | null = null;
      if (typeof ev.webkitCompassHeading === 'number') h = ev.webkitCompassHeading; // iOS: degrees clockwise from magnetic north
      else if (ev.absolute && typeof ev.alpha === 'number') h = norm(360 - ev.alpha); // Android: alpha counts anticlockwise
      if (h === null) return;
      got = true;
      // Smooth across the 0/360 wrap so the needle does not jitter.
      const prev = smooth.current ?? h;
      const delta = ((h - prev + 540) % 360) - 180;
      smooth.current = norm(prev + delta * 0.25);
      setHeading(smooth.current);
      setState('live');
    };
    handler.current = on;
    window.addEventListener('deviceorientationabsolute', on);
    window.addEventListener('deviceorientation', on);
    window.setTimeout(() => {
      if (!got) setState('none');
    }, 2500);
  };

  const h = heading ?? 0;
  const label = heading === null ? '–' : `${Math.round(h) % 360}°`;
  const point = heading === null ? '' : POINTS[Math.round(h / 45) % 8];

  return (
    <div className="mkt-tool">
      <div className="mkt-readout" role="status" aria-live="off">
        <span className="mkt-big">{label} {point}</span>
        <span>{state === 'live' ? 'magnetic heading, the direction the top of your phone points' : 'press Start to read your phone’s compass'}</span>
      </div>
      <svg viewBox="-110 -110 220 220" width="100%" style={{ maxWidth: 320, display: 'block' }} role="img" aria-label="Compass dial">
        <g transform={`rotate(${-h})`} style={{ transition: 'transform .12s linear' }}>
          <circle r="104" fill="#fff7ea" stroke="#1d4a5e" strokeWidth="3" />
          {Array.from({ length: 36 }, (_, i) => (
            <line key={i} x1="0" y1="-104" x2="0" y2={i % 9 === 0 ? -86 : -94} stroke="#1d4a5e" strokeWidth={i % 9 === 0 ? 3 : 1.5} transform={`rotate(${i * 10})`} />
          ))}
          {[['N', 0], ['E', 90], ['S', 180], ['W', 270]].map(([l, a]) => (
            <text key={l} x="0" y="-68" textAnchor="middle" fontSize="20" fontWeight="800" fill={l === 'N' ? '#e8743b' : '#1d4a5e'} transform={`rotate(${a})`}>{l}</text>
          ))}
        </g>
        <polygon points="0,-96 8,0 -8,0" fill="#e8743b" />
        <circle r="5" fill="#1d4a5e" />
      </svg>
      <div className="mkt-toggle">
        <button type="button" className="on" onClick={start} disabled={state === 'asking'}>{state === 'live' ? 'Restart' : 'Start compass'}</button>
      </div>
      {state === 'denied' && <p className="mkt-note" role="alert" style={{ color: '#b3261e' }}>Motion access was refused. Allow motion and orientation access for this site in your browser settings, then press Start again.</p>}
      {state === 'none' && <p className="mkt-note" role="alert" style={{ color: '#b3261e' }}>No compass sensor was found. Most laptops and desktops do not have one, so open this page on a phone or tablet.</p>}
      <p className="mkt-note">Shows magnetic north, not true north. Keep the phone flat and away from metal, magnets and speakers. Nothing is recorded or sent.</p>
    </div>
  );
}
