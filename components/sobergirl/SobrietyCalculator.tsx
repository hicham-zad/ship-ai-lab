'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import StoreButtons from './StoreButtons';

const DAY = 86_400_000;
const PAGE_URL = 'https://shipailab.com/sobergirl/sobriety-calculator';

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
function parseLocalDate(v: string) {
  const [y, m, d] = v.split('-').map(Number);
  return new Date(y, m - 1, d);
}
function addMonths(d: Date, n: number) {
  const r = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate();
  r.setDate(Math.min(d.getDate(), last));
  return r;
}
function addDays(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}
function wholeMonths(from: Date, to: Date) {
  let m = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (addMonths(from, m) > to) m -= 1;
  return Math.max(0, m);
}
const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY);
const plural = (n: number, w: string) => `${n.toLocaleString()} ${w}${n === 1 ? '' : 's'}`;
const fmtDate = (d: Date) => d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

/** "1 year, 2 months and 5 days", leaving out zero parts. */
function breakdown(years: number, months: number, days: number) {
  const parts = [years && plural(years, 'year'), months && plural(months, 'month'), (days || (!years && !months)) && plural(days, 'day')].filter(Boolean) as string[];
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}` : parts[0];
}

// Milestones are our own markers, not a clinical schedule. `slug` links to the guide for that stage.
const MARKERS: { label: string; at: (s: Date) => Date; slug?: string }[] = [
  { label: '1 day', at: (s) => addDays(s, 1), slug: '24-hours-sober' },
  { label: '1 week', at: (s) => addDays(s, 7), slug: '1-week-sober' },
  { label: '2 weeks', at: (s) => addDays(s, 14), slug: '2-weeks-sober' },
  { label: '30 days', at: (s) => addDays(s, 30), slug: '30-days-sober' },
  { label: '60 days', at: (s) => addDays(s, 60), slug: '60-days-sober' },
  { label: '90 days', at: (s) => addDays(s, 90), slug: '90-days-sober' },
  { label: '100 days', at: (s) => addDays(s, 100), slug: '100-days-sober' },
  { label: '6 months', at: (s) => addMonths(s, 6), slug: '6-months-sober' },
  { label: '9 months', at: (s) => addMonths(s, 9) },
  { label: '1 year', at: (s) => addMonths(s, 12), slug: '1-year-sober' },
  { label: '18 months', at: (s) => addMonths(s, 18) },
  { label: '2 years', at: (s) => addMonths(s, 24), slug: '2-years-sober' },
  { label: '1,000 days', at: (s) => addDays(s, 1000) },
  { label: '3 years', at: (s) => addMonths(s, 36), slug: '3-years-sober' },
  { label: '5 years', at: (s) => addMonths(s, 60), slug: '5-years-sober' },
  { label: '10 years', at: (s) => addMonths(s, 120) },
];

/** Draws a square milestone card (1080 x 1080) and downloads it as a PNG. Runs in the browser only. */
async function downloadCard(days: number, line: string, since: string) {
  await document.fonts?.ready;
  const c = document.createElement('canvas');
  c.width = 1080;
  c.height = 1080;
  const g = c.getContext('2d');
  if (!g) return;
  const bg = g.createLinearGradient(0, 0, 1080, 1080);
  bg.addColorStop(0, '#5A2A4C');
  bg.addColorStop(1, '#8B3A6E');
  g.fillStyle = bg;
  g.fillRect(0, 0, 1080, 1080);
  g.fillStyle = 'rgba(255,255,255,0.08)';
  g.beginPath();
  g.arc(540, 500, 330, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  g.font = '700 46px Nunito, sans-serif';
  g.fillText('I am', 540, 300);
  const size = days >= 10_000 ? 190 : days >= 1000 ? 230 : 280;
  g.font = `700 ${size}px Fraunces, Georgia, serif`;
  g.fillText(days.toLocaleString(), 540, 560);
  g.font = '700 64px Nunito, sans-serif';
  g.fillText(days === 1 ? 'day sober' : 'days sober', 540, 660);
  g.font = '600 38px Nunito, sans-serif';
  g.fillStyle = 'rgba(255,255,255,0.85)';
  g.fillText(line, 540, 760);
  g.fillText(`since ${since}`, 540, 815);
  g.font = '700 34px Fraunces, Georgia, serif';
  g.fillStyle = '#fff';
  g.fillText('sober girl', 540, 990);
  const a = document.createElement('a');
  a.download = `${days}-days-sober.png`;
  a.href = c.toDataURL('image/png');
  a.click();
}

export default function SobrietyCalculator() {
  const [date, setDate] = useState('');
  const [weekly, setWeekly] = useState('');
  const [note, setNote] = useState('');

  // A bookmark link keeps the date after "#", which browsers never send to a server. Read it once after hydration.
  useEffect(() => {
    const id = setTimeout(() => {
      const m = /(?:^|[#&])d=(\d{4}-\d{2}-\d{2})/.exec(window.location.hash);
      if (m) setDate(m[1]);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const today = startOfDay(new Date());
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const start = date ? parseLocalDate(date) : null;
  const future = start ? start > today : false;
  const ok = start && !Number.isNaN(start.getTime()) && !future;

  const flash = (msg: string) => {
    setNote(msg);
    setTimeout(() => setNote(''), 2500);
  };

  let body = null;
  if (ok && start) {
    const days = daysBetween(start, today);
    const weeks = Math.floor(days / 7);
    const months = wholeMonths(start, today);
    const years = Math.floor(months / 12);
    const restDays = daysBetween(addMonths(start, months), today);
    const line = breakdown(years, months % 12, restDays);
    const spend = parseFloat(weekly);
    const saved = Number.isFinite(spend) && spend > 0 ? (spend / 7) * days : null;
    const upcoming = MARKERS.filter((m) => m.at(start) > today).slice(0, 3);
    const reached = MARKERS.filter((m) => m.at(start) <= today);
    const shareText = `Today I am ${plural(days, 'day')} sober (${line}).`;

    const share = async () => {
      try {
        if (navigator.share) await navigator.share({ text: shareText, url: PAGE_URL });
        else {
          await navigator.clipboard.writeText(`${shareText} ${PAGE_URL}`);
          flash('Copied. Paste it wherever you like.');
        }
      } catch {
        /* the person closed the share sheet */
      }
    };
    const bookmark = async () => {
      const url = `${PAGE_URL}#d=${date}`;
      window.history.replaceState(null, '', `#d=${date}`);
      try {
        await navigator.clipboard.writeText(url);
        flash('Link copied. Bookmark this page to see your count any day.');
      } catch {
        flash('Bookmark this page now to see your count any day.');
      }
    };

    body = (
      <div aria-live="polite">
        <div className="sga-big">
          <b>{days.toLocaleString()}</b>
          <span>{days === 1 ? 'day' : 'days'} sober · since {fmtDate(start)}</span>
          <em className="sga-big-line">{line}</em>
        </div>
        <div className="sga-calc-grid">
          <div className="sga-calc-cell"><b>{plural(weeks, 'week')}</b><span>and {plural(days % 7, 'day')}</span></div>
          <div className="sga-calc-cell"><b>{plural(months, 'month')}</b><span>whole calendar months</span></div>
          <div className="sga-calc-cell"><b>{(days * 24).toLocaleString()}</b><span>hours, counted from midnight</span></div>
          {saved !== null && (
            <div className="sga-calc-cell"><b>{new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(saved)}</b><span>saved at your weekly spend</span></div>
          )}
        </div>
        {upcoming.length > 0 ? (
          <div className="sga-next">
            <strong>Your next milestones</strong>
            <ul className="sga-upcoming">
              {upcoming.map((m) => {
                const at = m.at(start);
                const label = m.slug ? <Link href={`/sobergirl/${m.slug}`}>{m.label}</Link> : m.label;
                return <li key={m.label}>{label}: {fmtDate(at)}, in {plural(daysBetween(today, at), 'day')}</li>;
              })}
            </ul>
          </div>
        ) : (
          <p className="sga-next"><strong>You have passed every milestone on our list.</strong> That is a long time. Well done.</p>
        )}
        <div className="sga-chips" aria-label="Milestones reached">
          {MARKERS.map((m) => (
            <span key={m.label} className={`sga-chip${reached.includes(m) ? '' : ' todo'}`}>{reached.includes(m) ? '✓ ' : ''}{m.label}</span>
          ))}
        </div>
        <div className="sga-calc-actions">
          <button type="button" onClick={share}>Share my count</button>
          <button type="button" onClick={() => downloadCard(days, line, fmtDate(start))}>Download a milestone card</button>
          <button type="button" onClick={bookmark}>Copy bookmark link</button>
        </div>
        {note && <p className="sga-calc-note" role="status">{note}</p>}
        <div className="sga-calc-app">
          <p><strong>Want this count on your phone every morning?</strong> Sober Girl keeps your days and money saved, gives you a daily check-in and a Craving SOS, and awards a badge at each milestone. Free to start.</p>
          <StoreButtons campaign="sobriety-calculator-result" />
        </div>
      </div>
    );
  }

  return (
    <div className="sga-sobcalc">
      <div className="sga-sobcalc-row">
        <div>
          <label htmlFor="sg-date">Your sobriety date (the date of your last drink)</label>
          <input id="sg-date" type="date" max={todayStr} value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label htmlFor="sg-spend">Optional: weekly spend on alcohol</label>
          <input id="sg-spend" type="number" inputMode="decimal" min="0" placeholder="e.g. 60" value={weekly} onChange={(e) => setWeekly(e.target.value)} />
        </div>
      </div>
      {future && <p className="sga-err">That date is in the future. Enter the date of your last drink.</p>}
      {!date && <p className="sga-calc-note">Pick a date to see your days, your years, months and days, and your next milestones. Nothing you enter is stored or sent anywhere.</p>}
      {body}
    </div>
  );
}
