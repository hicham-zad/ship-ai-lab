'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A microphone level meter. Browsers do not expose a calibrated sound pressure level, so this shows the signal level
 * in dBFS plus an offset the visitor can set against a real meter. Audio is analysed in the page and never recorded or sent.
 */
export default function OnlineDecibelMeter() {
  const [running, setRunning] = useState(false);
  const [err, setErr] = useState('');
  const [offset, setOffset] = useState(90);
  const [now, setNow] = useState<number | null>(null);
  const [stats, setStats] = useState({ min: Infinity, max: -Infinity, sum: 0, n: 0 });
  const ctx = useRef<AudioContext | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const timer = useRef<number | null>(null);
  const offsetRef = useRef(offset);
  offsetRef.current = offset;

  const stop = () => {
    if (timer.current) window.clearInterval(timer.current);
    timer.current = null;
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    ctx.current?.close();
    ctx.current = null;
    setRunning(false);
  };
  useEffect(() => stop, []);

  const start = async () => {
    setErr('');
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      stream.current = s;
      const ac = new AudioContext();
      ctx.current = ac;
      const an = ac.createAnalyser();
      an.fftSize = 2048;
      ac.createMediaStreamSource(s).connect(an);
      const buf = new Float32Array(an.fftSize);
      setStats({ min: Infinity, max: -Infinity, sum: 0, n: 0 });
      timer.current = window.setInterval(() => {
        an.getFloatTimeDomainData(buf);
        let sq = 0;
        for (let i = 0; i < buf.length; i++) sq += buf[i] * buf[i];
        const rms = Math.sqrt(sq / buf.length);
        const db = Math.max(0, Math.min(140, 20 * Math.log10(Math.max(rms, 1e-8)) + offsetRef.current));
        setNow(db);
        setStats((p) => ({ min: Math.min(p.min, db), max: Math.max(p.max, db), sum: p.sum + db, n: p.n + 1 }));
      }, 100);
      setRunning(true);
    } catch {
      setErr('The microphone is blocked or not available. Allow microphone access for this page in your browser settings and try again.');
    }
  };

  const avg = stats.n ? stats.sum / stats.n : null;
  const pct = now === null ? 0 : Math.min(100, (now / 130) * 100);
  const f = (v: number | null) => (v === null || !Number.isFinite(v) ? '–' : v.toFixed(0));

  return (
    <div className="mkt-tool">
      <div className="mkt-readout" role="status" aria-live="off">
        <span className="mkt-big">{f(now)} dB</span>
        <span>estimated level · min {f(stats.min)} · avg {f(avg)} · max {f(stats.max)}</span>
      </div>
      <div className="mkt-bar" aria-hidden="true"><div style={{ width: `${pct}%` }} /></div>
      <div className="mkt-toggle">
        {running ? <button type="button" onClick={stop}>Stop microphone</button> : <button type="button" className="on" onClick={start}>Start microphone</button>}
        <button type="button" onClick={() => setStats({ min: Infinity, max: -Infinity, sum: 0, n: 0 })}>Reset min / max</button>
      </div>
      {err && <p className="mkt-note" role="alert" style={{ color: '#b3261e' }}>{err}</p>}
      <label className="mkt-offset">
        Calibration offset: {offset} dB
        <input type="range" min={60} max={120} value={offset} onChange={(e) => setOffset(Number(e.target.value))} />
      </label>
      <p className="mkt-note">
        This reading is uncalibrated. Compare it with a real sound level meter once and move the offset until they agree. Audio is analysed in your browser and is never recorded or sent.
      </p>
    </div>
  );
}
