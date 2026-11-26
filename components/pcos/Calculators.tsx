'use client';

import { useMemo, useState } from 'react';

/** Few decimals for small numbers, none for big ones. Same rule as the app's lib/labs.ts. */
function fmt(v: number): string {
  const a = Math.abs(v);
  const d = a >= 100 ? 0 : a >= 10 ? 1 : 2;
  return String(Math.round(v * 10 ** d) / 10 ** d);
}

const num = (s: string) => {
  const v = parseFloat(s.replace(',', '.'));
  return Number.isFinite(v) && v > 0 ? v : null;
};

function Unit({ value, options, onChange, label }: { value: string; options: string[]; onChange: (v: string) => void; label: string }) {
  return (
    <div className="pcx-seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" className={o === value ? 'on' : ''} aria-pressed={o === value} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

/** HOMA-IR = fasting glucose (mg/dL) x fasting insulin (µIU/mL) / 405. Same formula as the app's Labs tab. */
export function HomaCalc() {
  const [g, setG] = useState('');
  const [i, setI] = useState('');
  const [gu, setGu] = useState('mg/dL');
  const [iu, setIu] = useState('µIU/mL');

  const out = useMemo(() => {
    const gv = num(g);
    const iv = num(i);
    if (gv === null || iv === null) return null;
    const mg = gu === 'mg/dL' ? gv : gv * 18.0182;
    const micro = iu === 'µIU/mL' ? iv : iv / 6;
    return (mg * micro) / 405;
  }, [g, i, gu, iu]);

  const band =
    out === null ? null : out < 1 ? 'Under 1.0. Many sources describe this range as insulin-sensitive.' : out < 2.5 ? 'Between 1.0 and 2.5. Below the 2.5 cut-off that many studies use for insulin resistance, though some use lower cut-offs.' : 'At or above 2.5, the cut-off many studies use as a sign of insulin resistance. Cut-offs vary, so ask what your doctor uses.';

  return (
    <div className="pcx-calc">
      <div className="pcx-calc-row">
        <label htmlFor="homa-g">Fasting glucose</label>
        <div className="pcx-calc-in">
          <input id="homa-g" inputMode="decimal" placeholder={gu === 'mg/dL' ? 'e.g. 92' : 'e.g. 5.1'} value={g} onChange={(e) => setG(e.target.value)} />
          <Unit label="Glucose unit" value={gu} options={['mg/dL', 'mmol/L']} onChange={setGu} />
        </div>
      </div>
      <div className="pcx-calc-row">
        <label htmlFor="homa-i">Fasting insulin</label>
        <div className="pcx-calc-in">
          <input id="homa-i" inputMode="decimal" placeholder={iu === 'µIU/mL' ? 'e.g. 12' : 'e.g. 72'} value={i} onChange={(e) => setI(e.target.value)} />
          <Unit label="Insulin unit" value={iu} options={['µIU/mL', 'pmol/L']} onChange={setIu} />
        </div>
      </div>
      <div className="pcx-calc-out" aria-live="polite">
        {out === null ? (
          <p>Enter both numbers from the same fasting blood test.</p>
        ) : (
          <>
            <div className="pcx-calc-big">HOMA-IR <b>{fmt(out)}</b></div>
            <div className="pcx-meter" aria-hidden>
              <i style={{ left: `${Math.min(out / 5, 1) * 100}%` }} />
              <span style={{ left: '20%' }}>1.0</span>
              <span style={{ left: '50%' }}>2.5</span>
            </div>
            <p>{band}</p>
          </>
        )}
      </div>
      <p className="pcx-sample">Works in your browser. Nothing you type is sent anywhere. Not a diagnosis.</p>
    </div>
  );
}

/** LH divided by FSH from the same blood test. Same formula as the app's Labs tab. */
export function LhFshCalc() {
  const [lh, setLh] = useState('');
  const [fsh, setFsh] = useState('');
  const out = useMemo(() => {
    const a = num(lh);
    const b = num(fsh);
    return a === null || b === null ? null : a / b;
  }, [lh, fsh]);

  const band =
    out === null
      ? null
      : out < 1
        ? 'LH is lower than FSH. This is the usual pattern in the early part of a cycle.'
        : out < 2
          ? 'LH is higher than FSH, but below the 2:1 ratio often discussed with PCOS.'
          : 'LH is at least twice FSH. A ratio of 2:1 or 3:1 is often discussed with PCOS, but it is not a diagnostic criterion and many people with PCOS have a normal ratio.';

  return (
    <div className="pcx-calc">
      <div className="pcx-calc-row">
        <label htmlFor="lh">LH</label>
        <div className="pcx-calc-in">
          <input id="lh" inputMode="decimal" placeholder="e.g. 10" value={lh} onChange={(e) => setLh(e.target.value)} />
          <span className="pcx-calc-unit">IU/L or mIU/mL</span>
        </div>
      </div>
      <div className="pcx-calc-row">
        <label htmlFor="fsh">FSH</label>
        <div className="pcx-calc-in">
          <input id="fsh" inputMode="decimal" placeholder="e.g. 5" value={fsh} onChange={(e) => setFsh(e.target.value)} />
          <span className="pcx-calc-unit">same unit as LH</span>
        </div>
      </div>
      <div className="pcx-calc-out" aria-live="polite">
        {out === null ? (
          <p>Enter LH and FSH from the same test, ideally taken on day 2 to 5 of your cycle.</p>
        ) : (
          <>
            <div className="pcx-calc-big">LH:FSH <b>{fmt(out)} : 1</b></div>
            <p>{band}</p>
          </>
        )}
      </div>
      <p className="pcx-sample">Works in your browser. Nothing you type is sent anywhere. Not a diagnosis.</p>
    </div>
  );
}

const DAY = 86400000;

/** Cycle day and days late, with the same stages the app's late-period card uses. */
export function LateCalc() {
  const [start, setStart] = useState('');
  const [usual, setUsual] = useState('');

  const out = useMemo(() => {
    if (!start) return null;
    const s = new Date(start + 'T00:00:00');
    if (Number.isNaN(s.getTime())) return null;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const day = Math.floor((today.getTime() - s.getTime()) / DAY) + 1;
    if (day < 1) return { error: 'That date is in the future.' };
    const u = num(usual);
    const late = u ? day - Math.round(u) : null;
    return { day, late };
  }, [start, usual]);

  let msg: string | null = null;
  if (out && 'day' in out && out.day) {
    const d = out.day;
    if (d <= 35) msg = 'Still inside the usual 21 to 35 day range. Nothing to do but keep logging.';
    else if (d <= 45) msg = 'Cycles longer than 35 days are common with PCOS, and a late period is not always a problem. Keep logging how you feel. If you could be pregnant, take a pregnancy test.';
    else if (d < 90) msg = 'Long gaps are common with PCOS, but a cycle over 45 days is worth mentioning to your doctor. If you could be pregnant, take a pregnancy test.';
    else msg = 'Three months or more without a period is worth a visit to your doctor, even if you feel fine. If you could be pregnant, take a pregnancy test.';
  }

  return (
    <div className="pcx-calc">
      <div className="pcx-calc-row">
        <label htmlFor="late-start">First day of your last period</label>
        <div className="pcx-calc-in">
          <input id="late-start" type="date" value={start} onChange={(e) => setStart(e.target.value)} />
        </div>
      </div>
      <div className="pcx-calc-row">
        <label htmlFor="late-usual">Your usual cycle length (optional)</label>
        <div className="pcx-calc-in">
          <input id="late-usual" inputMode="numeric" placeholder="e.g. 38" value={usual} onChange={(e) => setUsual(e.target.value)} />
          <span className="pcx-calc-unit">days</span>
        </div>
      </div>
      <div className="pcx-calc-out" aria-live="polite">
        {!out ? (
          <p>Pick the date your last period started.</p>
        ) : 'error' in out ? (
          <p>{out.error}</p>
        ) : (
          <>
            <div className="pcx-calc-big">Cycle day <b>{out.day}</b></div>
            {out.late !== null && out.late !== undefined && (
              <p><strong>{out.late > 0 ? `${out.late} day${out.late === 1 ? '' : 's'} past your usual length.` : out.late === 0 ? 'Right at your usual length.' : `${-out.late} day${out.late === -1 ? '' : 's'} before your usual length.`}</strong></p>
            )}
            <p>{msg}</p>
          </>
        )}
      </div>
      <p className="pcx-sample">Works in your browser. Nothing you type is sent anywhere. Not a diagnosis or a pregnancy check.</p>
    </div>
  );
}

/* ---------- Ferriman-Gallwey ---------- */

const FG_AREAS = ['Upper lip', 'Chin', 'Chest', 'Upper back', 'Lower back', 'Upper abdomen', 'Lower abdomen', 'Upper arms', 'Thighs'];
const FG_LEVELS = ['None', 'A few', 'Some', 'A lot', 'Full'];

/** Modified Ferriman-Gallwey: 9 areas, 0 to 4 each, total 0 to 36. */
export function FgCalc() {
  const [scores, setScores] = useState<(number | null)[]>(FG_AREAS.map(() => null));
  const done = scores.filter((s) => s !== null).length;
  const total = scores.reduce<number>((a, s) => a + (s ?? 0), 0);
  const set = (i: number, v: number) => setScores((p) => p.map((x, j) => (j === i ? v : x)));

  let band = '';
  if (total < 4) band = 'Below all of the cut-offs in common use (4 to 8).';
  else if (total < 8) band = 'Within or above the 4 to 6 range the 2023 international PCOS guideline uses, depending on ethnicity, but below the classic cut-off of 8.';
  else band = 'At or above 8, the classic cut-off used in most studies, and above the guideline’s 4 to 6 range.';

  return (
    <div className="pcx-calc">
      <p className="pcx-calc-hint">
        For each area, pick how much coarse, dark hair grows there when you have <b>not</b> removed it. 0 means none,
        4 means full coverage like a typical adult man. Fine, light “peach fuzz” does not count.
      </p>
      {FG_AREAS.map((a, i) => (
        <div key={a} className="pcx-calc-row pcx-fg-row">
          <span className="pcx-fg-label" id={`fg-${i}`}>{a}</span>
          <div className="pcx-seg pcx-seg-5" role="group" aria-labelledby={`fg-${i}`}>
            {FG_LEVELS.map((l, v) => (
              <button key={l} type="button" className={scores[i] === v ? 'on' : ''} aria-pressed={scores[i] === v} onClick={() => set(i, v)} title={l}>
                <b>{v}</b>
                <small>{l}</small>
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="pcx-calc-out" aria-live="polite">
        {done === 0 ? (
          <p>Score each of the 9 areas. Unscored areas count as 0.</p>
        ) : (
          <>
            <div className="pcx-calc-big">mFG score <b>{total}</b> <span className="pcx-calc-of">/ 36</span></div>
            <div className="pcx-meter" aria-hidden>
              <i style={{ left: `${Math.min(total / 16, 1) * 100}%` }} />
              <span style={{ left: '25%' }}>4</span>
              <span style={{ left: '37.5%' }}>6</span>
              <span style={{ left: '50%' }}>8</span>
            </div>
            <p>{band}</p>
            {done < 9 && <p><small>{9 - done} area{9 - done === 1 ? '' : 's'} not scored yet.</small></p>}
          </>
        )}
      </div>
      <p className="pcx-sample">A self-score, not a diagnosis. Self-scores tend to run high (see below). Nothing you pick is sent anywhere.</p>
    </div>
  );
}

/* ---------- Free androgen index ---------- */

/** FAI = total testosterone (nmol/L) / SHBG (nmol/L) x 100. */
export function FaiCalc() {
  const [t, setT] = useState('');
  const [shbg, setShbg] = useState('');
  const [tu, setTu] = useState('nmol/L');
  const out = useMemo(() => {
    const tv = num(t);
    const sv = num(shbg);
    if (tv === null || sv === null) return null;
    const nmol = tu === 'nmol/L' ? tv : tv * 0.0347;
    return (nmol / sv) * 100;
  }, [t, shbg, tu]);

  return (
    <div className="pcx-calc">
      <div className="pcx-calc-row">
        <label htmlFor="fai-t">Total testosterone</label>
        <div className="pcx-calc-in">
          <input id="fai-t" inputMode="decimal" placeholder={tu === 'nmol/L' ? 'e.g. 1.8' : 'e.g. 52'} value={t} onChange={(e) => setT(e.target.value)} />
          <Unit label="Testosterone unit" value={tu} options={['nmol/L', 'ng/dL']} onChange={setTu} />
        </div>
      </div>
      <div className="pcx-calc-row">
        <label htmlFor="fai-s">SHBG</label>
        <div className="pcx-calc-in">
          <input id="fai-s" inputMode="decimal" placeholder="e.g. 40" value={shbg} onChange={(e) => setShbg(e.target.value)} />
          <span className="pcx-calc-unit">nmol/L</span>
        </div>
      </div>
      <div className="pcx-calc-out" aria-live="polite">
        {out === null ? (
          <p>Enter both results from the same blood test.</p>
        ) : (
          <>
            <div className="pcx-calc-big">FAI <b>{fmt(out)}</b> <span className="pcx-calc-of">%</span></div>
            <p>
              Compare this with the reference range printed on your report. Ranges differ a lot between labs: for adult women, one NHS lab uses
              0.3 to 5.6 and another 0.7 to 10.9.
            </p>
          </>
        )}
      </div>
      <p className="pcx-sample">Works in your browser. Nothing you type is sent anywhere. Not a diagnosis.</p>
    </div>
  );
}

/* ---------- Pregnancy test timing ---------- */

const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' });
const addDays = (iso: string, n: number) => {
  const d = new Date(iso + 'T00:00:00');
  d.setDate(d.getDate() + n);
  return d;
};

/** NHS: if you do not know when your period is due, test at least 21 days after unprotected sex. */
export function PregTestCalc() {
  const [sex, setSex] = useState('');
  const [trig, setTrig] = useState(false);
  const [shot, setShot] = useState('');

  const sexDate = sex ? addDays(sex, 21) : null;
  const shotDate = trig && shot ? addDays(shot, 14) : null;
  const best = sexDate && shotDate ? (sexDate > shotDate ? sexDate : shotDate) : sexDate ?? shotDate;

  return (
    <div className="pcx-calc">
      <div className="pcx-calc-row">
        <label htmlFor="pt-sex">Last time you had unprotected sex</label>
        <div className="pcx-calc-in">
          <input id="pt-sex" type="date" value={sex} onChange={(e) => setSex(e.target.value)} />
        </div>
      </div>
      <div className="pcx-calc-row">
        <label className="pcx-check">
          <input type="checkbox" checked={trig} onChange={(e) => setTrig(e.target.checked)} /> I had an hCG trigger shot (Ovidrel, Pregnyl, Novarel)
        </label>
        {trig && (
          <div className="pcx-calc-in" style={{ marginTop: 8 }}>
            <input aria-label="Date of the trigger shot" type="date" value={shot} onChange={(e) => setShot(e.target.value)} />
          </div>
        )}
      </div>
      <div className="pcx-calc-out" aria-live="polite">
        {!best ? (
          <p>Pick a date to see when a home test becomes reliable.</p>
        ) : (
          <>
            <div className="pcx-calc-big">Test on or after <b className="pcx-calc-date">{fmtDate(best)}</b></div>
            {sexDate && <p>That is 21 days after unprotected sex, the wait the NHS gives when you do not know when your period is due.</p>}
            {shotDate && <p>The trigger shot is itself hCG, so a test in the first 2 weeks after it can be positive even if you are not pregnant.</p>}
            <p>Negative but no period? Wait a few days and test again. If a second test is negative and your period still has not come, see a doctor.</p>
          </>
        )}
      </div>
      <p className="pcx-sample">Works in your browser. Nothing you type is sent anywhere.</p>
    </div>
  );
}

/* ---------- Quizzes ---------- */

type Opt = { v: string; label: string };

function Choice({ q, opts, value, onChange, hint }: { q: string; opts: Opt[]; value: string; onChange: (v: string) => void; hint?: string }) {
  return (
    <fieldset className="pcx-q">
      <legend>{q}</legend>
      {hint && <p className="pcx-q-hint">{hint}</p>}
      <div className="pcx-opts">
        {opts.map((o) => (
          <button key={o.v} type="button" className={value === o.v ? 'on' : ''} aria-pressed={value === o.v} onClick={() => onChange(o.v)}>
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

const YN: Opt[] = [
  { v: 'y', label: 'Yes' },
  { v: 'n', label: 'No' },
  { v: '?', label: 'Not sure' },
];

/**
 * Maps answers onto the 2023 international PCOS guideline (Algorithm 1):
 * irregular cycles (1.1.1), hyperandrogenism (1.2 / 1.3), PCOM by ultrasound or AMH in adults (1.4 / 1.5).
 */
export function PcosCheck() {
  const [yrs, setYrs] = useState('');
  const [cyc, setCyc] = useState('');
  const [hair, setHair] = useState('');
  const [acne, setAcne] = useState('');
  const [loss, setLoss] = useState('');
  const [blood, setBlood] = useState('');
  const [scan, setScan] = useState('');

  const teen = yrs === 'lt3' || yrs === 'teen';
  const early = yrs === 'lt3'; // 1 to 3 years after the first period: the 45-day rule applies
  const cycleOpts: Opt[] = [
    { v: 'reg', label: early ? 'Usually 21 to 45 days apart' : 'Usually 21 to 35 days apart' },
    { v: 'long', label: early ? 'Often more than 45 days apart' : 'Often more than 35 days apart' },
    { v: 'short', label: 'Often less than 21 days apart' },
    { v: 'few', label: 'Fewer than 8 periods a year, or gaps over 90 days' },
    { v: 'hc', label: 'I’m on the pill or other hormonal birth control' },
    { v: '?', label: 'I don’t know' },
  ];

  const answered = yrs && cyc && hair && acne && loss && blood && (teen || scan);
  const hc = cyc === 'hc';
  const firstYear = yrs === 'lt1';
  const A = !firstYear && ['long', 'short', 'few'].includes(cyc);
  const strongAndrogen = hair === 'y' || blood === 'y';
  const weakAndrogen = !strongAndrogen && (acne === 'y' || loss === 'y');
  const B = strongAndrogen || weakAndrogen;
  const C = !teen && !firstYear && scan === 'y';
  const count = [A, B, C].filter(Boolean).length;

  let head = '';
  let body = '';
  if (firstYear) {
    head = 'Too early to judge cycles';
    body = 'Irregular cycles are normal in the first year after your first period. The guideline does not count them as a sign of PCOS until later. If you have a lot of coarse body or facial hair or severe acne, mention it to a doctor.';
  } else if (A && B) {
    head = 'Your answers match both key features';
    body =
      'Irregular cycles plus signs of high androgens is the combination the guideline says is enough for a PCOS diagnosis, once a doctor has ruled out other causes with blood tests (thyroid, prolactin, 17-OH progesterone and FSH). In this case an ultrasound or AMH test is not needed for the diagnosis.';
  } else if (count >= 2) {
    head = `Your answers match ${count} of the 3 features`;
    body = 'Two of the three features, with other causes ruled out, is how PCOS is diagnosed in adults. Book an appointment and take your cycle dates and test results with you.';
  } else if (count === 1) {
    head = 'Your answers match 1 of the 3 features';
    body = teen
      ? 'For teens, the guideline needs both irregular cycles and high androgens, and does not use ultrasound or AMH. With one feature, the advice is to be considered “at risk” and checked again later.'
      : 'One feature is not enough for a diagnosis. The guideline’s next step for adults with only irregular cycles or only high androgens is an ultrasound or an AMH blood test.';
  } else if (hc) {
    head = 'Hard to judge while on hormonal birth control';
    body = 'Your answers don’t show any of the features, but birth control can hide two of them. If you had irregular periods, acne or excess hair before you started it, tell your doctor; those earlier signs still count.';
  } else {
    head = 'Your answers don’t match the PCOS features';
    body = 'That does not explain every symptom, and it does not rule anything out. If something is bothering you, a doctor can look for other causes.';
  }

  return (
    <div className="pcx-calc">
      <Choice
        q="1. How long since your first period?"
        value={yrs}
        onChange={setYrs}
        opts={[
          { v: 'lt1', label: 'Less than 1 year' },
          { v: 'lt3', label: '1 to 3 years' },
          { v: 'teen', label: 'More than 3 years, and I’m a teenager' },
          { v: 'gt3', label: 'More than 3 years, and I’m 20 or older' },
        ]}
      />
      <Choice q="2. How far apart are your periods, from the start of one to the start of the next?" value={cyc} onChange={setCyc} opts={cycleOpts} />
      <Choice
        q="3. Do you have coarse, dark hair on your face, chest, belly or back that bothers you?"
        hint="Count it even if you remove it. The Ferriman-Gallwey score on this site can help you check."
        value={hair}
        onChange={setHair}
        opts={YN}
      />
      <Choice q="4. Do you have persistent acne as an adult, or severe acne as a teen?" value={acne} onChange={setAcne} opts={YN} />
      <Choice q="5. Is the hair on the top of your head getting thinner?" value={loss} onChange={setLoss} opts={YN} />
      <Choice
        q="6. Has a blood test shown high testosterone or a high free androgen index?"
        value={blood}
        onChange={setBlood}
        opts={[
          { v: 'y', label: 'Yes' },
          { v: 'n', label: 'No, it was normal' },
          { v: '-', label: 'Never tested' },
        ]}
      />
      {!teen && (
        <Choice
          q="7. Has an ultrasound shown polycystic ovaries, or a blood test shown high AMH?"
          value={scan}
          onChange={setScan}
          opts={[
            { v: 'y', label: 'Yes' },
            { v: 'n', label: 'No' },
            { v: '-', label: 'Never tested' },
          ]}
        />
      )}

      <div className="pcx-calc-out" aria-live="polite">
        {!answered ? (
          <p>Answer every question to see how your answers line up with the criteria.</p>
        ) : (
          <>
            <div className="pcx-calc-big pcx-calc-head">{head}</div>
            <ul className="pcx-crit">
              <li className={A ? 'yes' : ''}>Irregular cycles: {firstYear ? 'not counted in year one' : hc ? 'can’t tell on hormonal birth control' : A ? 'yes' : cyc === '?' ? 'unknown' : 'no'}</li>
              <li className={B ? 'yes' : ''}>High androgens: {strongAndrogen ? 'yes' : weakAndrogen ? 'possible (acne or hair thinning alone are weaker signs)' : 'no'}</li>
              {!teen && <li className={C ? 'yes' : ''}>Polycystic ovaries or high AMH: {C ? 'yes' : scan === '-' ? 'not tested' : 'no'}</li>}
            </ul>
            <p>{body}</p>
            {hc && <p>Hormonal birth control makes periods regular and lowers androgen levels, so neither can be judged while you take it. The guideline says androgen blood tests are unreliable on the combined pill.</p>}
          </>
        )}
      </div>
      <p className="pcx-sample">This compares your answers with published criteria. It cannot diagnose PCOS. Nothing you pick is sent anywhere.</p>
    </div>
  );
}

const ENDO_Q: { k: string; q: string }[] = [
  { k: 'pelvic', q: 'Pelvic or lower belly pain that keeps coming back, or never fully goes away' },
  { k: 'period', q: 'Period pain that stops you from working, studying, sleeping or doing normal things' },
  { k: 'sex', q: 'Deep pain during or after sex' },
  { k: 'bowel', q: 'Pain when you poo, worse around your period' },
  { k: 'urine', q: 'Pain when you pee, or blood in your pee, around your period' },
  { k: 'fert', q: 'Trying to get pregnant for a year or more without success' },
];

/** NICE NG73 / QS172 list of symptoms that should make a clinician suspect endometriosis. */
export function EndoCheck() {
  const [ans, setAns] = useState<Record<string, string>>({});
  const all = ENDO_Q.every((x) => ans[x.k]);
  const symptoms = ENDO_Q.filter((x) => x.k !== 'fert' && ans[x.k] === 'y').length;
  const fert = ans.fert === 'y';

  return (
    <div className="pcx-calc">
      {ENDO_Q.map((x, i) => (
        <Choice
          key={x.k}
          q={`${i + 1}. ${x.q}`}
          value={ans[x.k] ?? ''}
          onChange={(v) => setAns((p) => ({ ...p, [x.k]: v }))}
          opts={[
            { v: 'y', label: 'Yes' },
            { v: 'n', label: 'No' },
          ]}
        />
      ))}
      <div className="pcx-calc-out" aria-live="polite">
        {!all ? (
          <p>Answer all 6 to see your result.</p>
        ) : symptoms > 0 ? (
          <>
            <div className="pcx-calc-big pcx-calc-head">
              You have {symptoms} of the 5 symptoms NICE lists{fert ? ', plus fertility problems' : ''}
            </div>
            <p>
              NICE, the UK’s guideline body, says doctors should suspect endometriosis when someone has <b>one or more</b> of these. It is
              worth booking an appointment and saying so directly.
            </p>
            <p>Take a pain and symptom diary with you: which days hurt, how much, where, and how that lines up with your period.</p>
          </>
        ) : (
          <>
            <div className="pcx-calc-big pcx-calc-head">None of the symptoms NICE lists</div>
            <p>
              {fert
                ? 'Fertility problems alone are not on the list, but they are a reason to see a doctor in their own right.'
                : 'That makes endometriosis less likely to be the explanation, but it does not rule it out. If you have pain that worries you, see a doctor.'}
            </p>
          </>
        )}
      </div>
      <p className="pcx-sample">This compares your answers with the NICE list. It cannot diagnose endometriosis. Nothing you pick is sent anywhere.</p>
    </div>
  );
}

/* ---------- PBAC (heavy period score) ---------- */

const PBAC_ITEMS: { k: string; label: string; pts: number; group: string }[] = [
  { k: 'pl', label: 'Lightly stained', pts: 1, group: 'Pads' },
  { k: 'pm', label: 'Moderately soiled', pts: 5, group: 'Pads' },
  { k: 'ps', label: 'Completely soaked', pts: 20, group: 'Pads' },
  { k: 'tl', label: 'Lightly stained', pts: 1, group: 'Tampons' },
  { k: 'tm', label: 'Moderately soiled', pts: 5, group: 'Tampons' },
  { k: 'ts', label: 'Completely soaked', pts: 10, group: 'Tampons' },
  { k: 'cs', label: 'Small (grape-sized)', pts: 1, group: 'Clots' },
  { k: 'cl', label: 'Large (strawberry-sized)', pts: 5, group: 'Clots' },
];

/** Pictorial blood loss assessment chart, Higham 1990: pads 1/5/20, tampons 1/5/10, clots 1/5. 100+ suggests heavy bleeding. */
export function PbacCalc() {
  const [v, setV] = useState<Record<string, string>>({});
  const n = (k: string) => {
    const x = parseInt(v[k] ?? '', 10);
    return Number.isFinite(x) && x > 0 ? x : 0;
  };
  const total = PBAC_ITEMS.reduce((a, it) => a + n(it.k) * it.pts, 0);
  const any = PBAC_ITEMS.some((it) => n(it.k) > 0);
  const big = n('cl') > 0;

  return (
    <div className="pcx-calc">
      <p className="pcx-calc-hint">
        Count everything you used over <b>one whole period</b>, from the first day to the last. Use your best guess if you did not
        keep a chart; next period you can count as you go.
      </p>
      {['Pads', 'Tampons', 'Clots'].map((g) => (
        <div key={g} className="pcx-pbac-group">
          <div className="pcx-fg-label">{g}</div>
          {PBAC_ITEMS.filter((it) => it.group === g).map((it) => (
            <div key={it.k} className="pcx-calc-row">
              <label htmlFor={`pbac-${it.k}`}>
                {it.label} <small className="pcx-pts">{it.pts} pt{it.pts === 1 ? '' : 's'} each</small>
              </label>
              <div className="pcx-calc-in">
                <input
                  id={`pbac-${it.k}`}
                  inputMode="numeric"
                  placeholder="0"
                  value={v[it.k] ?? ''}
                  onChange={(e) => setV((p) => ({ ...p, [it.k]: e.target.value.replace(/[^0-9]/g, '') }))}
                />
                <span className="pcx-calc-unit">{g === 'Clots' ? 'clots' : 'used'}</span>
              </div>
            </div>
          ))}
        </div>
      ))}
      <div className="pcx-calc-out" aria-live="polite">
        {!any ? (
          <p>Enter at least one number to see your score.</p>
        ) : (
          <>
            <div className="pcx-calc-big">PBAC score <b>{total}</b></div>
            <div className="pcx-meter" aria-hidden>
              <i style={{ left: `${Math.min(total / 200, 1) * 100}%` }} />
              <span style={{ left: '50%' }}>100</span>
            </div>
            <p>
              {total >= 100
                ? 'At or above 100. In the study that created this chart, a score of 100 or more picked out heavy bleeding (over 80 mL a period) correctly more than 80% of the time, both for heavy and for normal periods. Worth showing a doctor, along with this chart.'
                : 'Below 100, the cut-off the chart’s authors used for heavy bleeding. If your periods still affect your life, that matters more than the number. Doctors in the UK judge heavy bleeding by its effect on you, not by a score.'}
            </p>
            {big && (
              <p>
                You logged large clots. The NHS lists clots bigger than about 2.5 cm (a 10p coin, close to a US quarter) as a sign of heavy
                periods.
              </p>
            )}
          </>
        )}
      </div>
      <p className="pcx-sample">An estimate, not a measurement. It does not work for menstrual cups, discs or period underwear. Nothing you type is sent anywhere.</p>
    </div>
  );
}

/* ---------- Cycle check (FIGO 2018 normal limits) ---------- */

/** FIGO AUB System 1 (2018): frequency 24-38 days, duration up to 8 days, regularity shortest-to-longest up to 7 days (26-41) or 9 days (18-25, 42-45). */
export function CycleCheck() {
  const [age, setAge] = useState('');
  const [short, setShort] = useState('');
  const [long, setLong] = useState('');
  const [days, setDays] = useState('');
  const [between, setBetween] = useState('');

  const s = num(short);
  const l = num(long);
  const d = num(days);
  const lo = s && l ? Math.min(s, l) : s ?? l;
  const hi = s && l ? Math.max(s, l) : s ?? l;
  const allowed = age === 'mid' ? 7 : 9;

  const rows: { label: string; ok: boolean | null; text: string }[] = [];
  if (lo && hi) {
    if (lo < 24) rows.push({ label: 'How often', ok: false, text: `Your shortest cycle (${fmt(lo)} days) is under 24 days. FIGO calls this frequent bleeding.` });
    if (hi > 38) rows.push({ label: 'How often', ok: false, text: `Your longest cycle (${fmt(hi)} days) is over 38 days. FIGO calls this infrequent bleeding.` });
    if (lo >= 24 && hi <= 38) rows.push({ label: 'How often', ok: true, text: `${fmt(lo)} to ${fmt(hi)} days is inside the normal 24 to 38 day range.` });
    if (s && l && age && age !== 'other') {
      const gap = hi - lo;
      rows.push({
        label: 'How regular',
        ok: gap <= allowed,
        text: gap <= allowed
          ? `Your cycles vary by ${fmt(gap)} days. Up to ${allowed} is normal for your age.`
          : `Your cycles vary by ${fmt(gap)} days. FIGO calls more than ${allowed} days at your age irregular.`,
      });
    }
  }
  if (d) rows.push({ label: 'How long', ok: d <= 8, text: d <= 8 ? `${fmt(d)} days of bleeding is within the normal 8 days or fewer.` : `${fmt(d)} days of bleeding is over 8 days. FIGO calls this prolonged.` });
  if (between === 'y') rows.push({ label: 'Between periods', ok: false, text: 'Bleeding between periods is worth telling a doctor about, even if the rest looks normal.' });

  const flags = rows.filter((r) => r.ok === false).length;

  return (
    <div className="pcx-calc">
      <Choice
        q="1. How old are you?"
        value={age}
        onChange={setAge}
        opts={[
          { v: 'young', label: '18 to 25' },
          { v: 'mid', label: '26 to 41' },
          { v: 'older', label: '42 to 45' },
          { v: 'other', label: 'Under 18 or over 45' },
        ]}
      />
      <div className="pcx-calc-row">
        <label htmlFor="cy-short">2. Shortest cycle in the last few months <small className="pcx-pts">first day of one period to first day of the next</small></label>
        <div className="pcx-calc-in">
          <input id="cy-short" inputMode="numeric" placeholder="e.g. 14" value={short} onChange={(e) => setShort(e.target.value)} />
          <span className="pcx-calc-unit">days</span>
        </div>
      </div>
      <div className="pcx-calc-row">
        <label htmlFor="cy-long">3. Longest cycle in the same time</label>
        <div className="pcx-calc-in">
          <input id="cy-long" inputMode="numeric" placeholder="e.g. 30" value={long} onChange={(e) => setLong(e.target.value)} />
          <span className="pcx-calc-unit">days</span>
        </div>
      </div>
      <div className="pcx-calc-row">
        <label htmlFor="cy-days">4. How many days does your period usually last?</label>
        <div className="pcx-calc-in">
          <input id="cy-days" inputMode="numeric" placeholder="e.g. 5" value={days} onChange={(e) => setDays(e.target.value)} />
          <span className="pcx-calc-unit">days</span>
        </div>
      </div>
      <Choice
        q="5. Do you bleed or spot between periods?"
        value={between}
        onChange={setBetween}
        opts={[
          { v: 'y', label: 'Yes' },
          { v: 'n', label: 'No' },
        ]}
      />
      <div className="pcx-calc-out" aria-live="polite">
        {rows.length === 0 ? (
          <p>Fill in at least one cycle length or your period length.</p>
        ) : (
          <>
            <div className="pcx-calc-big pcx-calc-head">
              {flags === 0 ? 'Inside the normal limits' : `${flags} thing${flags === 1 ? '' : 's'} outside the normal limits`}
            </div>
            <ul className="pcx-crit">
              {rows.map((r) => (
                <li key={r.label + r.text} className={r.ok ? '' : 'yes'}>
                  <b>{r.label}:</b> {r.text}
                </li>
              ))}
            </ul>
            {age === 'other' && (
              <p>FIGO’s limits are written for ages 18 to 45. In the first years after periods start, and in the run-up to menopause, cycles often vary more.</p>
            )}
            {flags > 0 && <p>Outside the limits is not a diagnosis. It is a good reason to see a doctor, and your cycle dates make that visit quicker.</p>}
          </>
        )}
      </div>
      <p className="pcx-sample">Checks your numbers against the FIGO 2018 limits. Not a diagnosis. Nothing you type is sent anywhere.</p>
    </div>
  );
}

export type ToolKind = 'late' | 'homa' | 'lhfsh' | 'fg' | 'fai' | 'preg' | 'pcosq' | 'endoq' | 'pbac' | 'cycle';

export function PcosTool({ kind }: { kind: ToolKind }) {
  switch (kind) {
    case 'homa':
      return <HomaCalc />;
    case 'lhfsh':
      return <LhFshCalc />;
    case 'fg':
      return <FgCalc />;
    case 'fai':
      return <FaiCalc />;
    case 'preg':
      return <PregTestCalc />;
    case 'pcosq':
      return <PcosCheck />;
    case 'endoq':
      return <EndoCheck />;
    case 'pbac':
      return <PbacCalc />;
    case 'cycle':
      return <CycleCheck />;
    default:
      return <LateCalc />;
  }
}
