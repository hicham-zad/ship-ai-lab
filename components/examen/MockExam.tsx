'use client';

// Free online mock exam for /fr/examen-civique/test-examen-civique-gratuit.
// 40 questions drawn like the real exam (CCIP split, same as the app's src/config/exam.ts): principes 11 (6 scenarios),
// institutions 6, droits 11 (6 scenarios), histoire 8, société 4. 45-minute timer, pass at 32. No feedback during the
// exam, like the real one; full correction at the end. Progress is kept in localStorage so a reload resumes the exam.
// The bank (public/examen-civique/mock-bank.json) is built by scripts/build-examen-mock-bank.mjs.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import StoreBadges from '@/components/StoreBadges';

type Topic = 'principes' | 'institutions' | 'droits' | 'histoire' | 'societe';
type Level = 'csp' | 'cr';
type Row = [string, string, string[], string];
type Bank = { knowledge: Record<Level, Record<Topic, Row[]>>; scenarios: Partial<Record<Topic, Row[]>> };

interface Q {
  id: string;
  topic: Topic;
  scenario: boolean;
  q: string;
  choices: string[];
  correct: number;
  why: string;
}

interface Session {
  v: 1;
  level: Level;
  questions: Q[];
  answers: (number | null)[];
  current: number;
  endsAt: number;
  finishedAt?: number;
}

const KEY = 'ec-mock-exam-v1';
const DURATION = 45 * 60 * 1000;
const PASS = 32;
const SPLIT: [Topic, number, number][] = [
  ['principes', 11, 6],
  ['institutions', 6, 0],
  ['droits', 11, 6],
  ['histoire', 8, 0],
  ['societe', 4, 0],
];
const TOPIC_LABEL: Record<Topic, string> = {
  principes: 'Principes et valeurs de la République',
  institutions: 'Système institutionnel et politique',
  droits: 'Droits et devoirs',
  histoire: 'Histoire, géographie et culture',
  societe: 'Vivre dans la société française',
};
const LEVEL_LABEL: Record<Level, string> = { csp: 'Carte de séjour pluriannuelle', cr: 'Carte de résident' };
const LETTERS = ['A', 'B', 'C', 'D'];

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function toQ(row: Row, topic: Topic, scenario: boolean): Q {
  const [id, q, choices, why] = row;
  const order = shuffle(choices.map((_, i) => i));
  return { id, topic, scenario, q, choices: order.map((i) => choices[i]), correct: order.indexOf(0), why };
}

function draw(bank: Bank, level: Level): Q[] {
  const out: Q[] = [];
  for (const [topic, total, sc] of SPLIT) {
    const scen = shuffle(bank.scenarios[topic] ?? []).slice(0, sc).map((r) => toQ(r, topic, true));
    const know = shuffle(bank.knowledge[level][topic]).slice(0, total - scen.length).map((r) => toQ(r, topic, false));
    out.push(...know, ...scen);
  }
  return shuffle(out);
}

const fmt = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

function load(): Session | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Session | null;
    return s?.v === 1 && s.questions?.length === 40 ? s : null;
  } catch {
    return null;
  }
}

export default function MockExam({ playUrl }: { playUrl: string }) {
  const [session, setSession] = useState<Session | null>(null);
  const [saved, setSaved] = useState<Session | null>(null);
  const [level, setLevel] = useState<Level>('csp');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [reviewAll, setReviewAll] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = load();
    if (s && !s.finishedAt && s.endsAt > Date.now()) setSaved(s);
    else if (s?.finishedAt) setSession(s);
  }, []);

  useEffect(() => {
    if (session) localStorage.setItem(KEY, JSON.stringify(session));
  }, [session]);

  const running = Boolean(session && !session.finishedAt);

  const finish = useCallback(() => {
    setConfirmEnd(false);
    setShowGrid(false);
    setSession((s) => (s && !s.finishedAt ? { ...s, finishedAt: Math.min(Date.now(), s.endsAt) } : s));
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, []);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (running && session && now >= session.endsAt) finish();
  }, [now, running, session, finish]);

  async function start(lv: Level) {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/examen-civique/mock-bank.json');
      const bank = (await res.json()) as Bank;
      const s: Session = { v: 1, level: lv, questions: draw(bank, lv), answers: Array(40).fill(null), current: 0, endsAt: Date.now() + DURATION };
      setSaved(null);
      setReviewAll(false);
      setNow(Date.now());
      setSession(s);
      requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  const answer = useCallback((i: number) => {
    setSession((s) => {
      if (!s || s.finishedAt) return s;
      const answers = [...s.answers];
      answers[s.current] = i;
      return { ...s, answers };
    });
  }, []);

  const go = useCallback((i: number) => {
    setSession((s) => (s && !s.finishedAt ? { ...s, current: Math.max(0, Math.min(39, i)) } : s));
    setShowGrid(false);
  }, []);

  // Keyboard: 1-4 or A-D to answer, arrows / Enter to move.
  useEffect(() => {
    if (!running || !session) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const idx = ['1', '2', '3', '4'].indexOf(k) >= 0 ? Number(k) - 1 : ['a', 'b', 'c', 'd'].indexOf(k);
      if (idx >= 0 && idx < session.questions[session.current].choices.length) {
        e.preventDefault();
        answer(idx);
      } else if (k === 'arrowright' || (k === 'enter' && session.answers[session.current] !== null)) {
        e.preventDefault();
        if (session.current === 39) setConfirmEnd(true);
        else go(session.current + 1);
      } else if (k === 'arrowleft') {
        e.preventDefault();
        go(session.current - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running, session, answer, go]);

  const result = useMemo(() => {
    if (!session?.finishedAt) return null;
    const ok = session.questions.map((q, i) => session.answers[i] === q.correct);
    const score = ok.filter(Boolean).length;
    const byTopic = SPLIT.map(([t]) => {
      const idx = session.questions.map((q, i) => (q.topic === t ? i : -1)).filter((i) => i >= 0);
      return { topic: t, total: idx.length, right: idx.filter((i) => ok[i]).length };
    });
    const used = session.finishedAt - (session.endsAt - DURATION);
    return { ok, score, byTopic, used, passed: score >= PASS };
  }, [session]);

  // ---------- Intro ----------
  if (!session) {
    return (
      <div ref={topRef} className="mx-card mx-intro">
        {saved && (
          <div className="mx-resume">
            <div>
              <strong>Test en cours</strong>
              <span>
                {saved.answers.filter((a) => a !== null).length}/40 réponses · {fmt(saved.endsAt - now)} restantes
              </span>
            </div>
            <button type="button" className="mx-btn mx-btn-primary" onClick={() => setSession(saved)}>
              Reprendre
            </button>
          </div>
        )}
        <div className="mx-facts">
          <span><b>40</b> questions</span>
          <span><b>45</b> minutes</span>
          <span><b>32/40</b> pour réussir</span>
        </div>
        <fieldset className="mx-level">
          <legend>Votre démarche</legend>
          {(['csp', 'cr'] as Level[]).map((lv) => (
            <label key={lv} className={level === lv ? 'on' : ''}>
              <input type="radio" name="level" value={lv} checked={level === lv} onChange={() => setLevel(lv)} />
              <span className="mx-level-t">{lv === 'csp' ? 'Carte de séjour pluriannuelle' : 'Carte de résident'}</span>
              <span className="mx-level-s">Liste officielle {lv === 'csp' ? 'CSP' : 'CR'}</span>
            </label>
          ))}
        </fieldset>
        <button type="button" className="mx-btn mx-btn-primary mx-btn-big" onClick={() => start(level)} disabled={loading}>
          {loading ? 'Préparation…' : saved ? 'Commencer un nouveau test' : 'Commencer le test'}
        </button>
        {error && <p className="mx-error">Le chargement a échoué. Vérifiez votre connexion et réessayez.</p>}
        <p className="mx-fine">Gratuit, sans inscription. Questions de la liste officielle du ministère et mises en situation rédigées par nous. Correction complète à la fin.</p>
      </div>
    );
  }

  // ---------- Result ----------
  if (result) {
    const wrong = session.questions.map((q, i) => ({ q, i })).filter(({ i }) => !result.ok[i]);
    const list = reviewAll ? session.questions.map((q, i) => ({ q, i })) : wrong;
    const pct = result.score / 40;
    const R = 54, CIRC = 2 * Math.PI * R;
    return (
      <div ref={topRef} className="mx-result">
        <div className="mx-card mx-score">
          <svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">
            <circle cx="70" cy="70" r={R} fill="none" stroke="var(--line)" strokeWidth="12" />
            <circle cx="70" cy="70" r={R} fill="none" stroke={result.passed ? '#1F7A4D' : '#B4373F'} strokeWidth="12" strokeLinecap="round" strokeDasharray={`${CIRC * pct} ${CIRC}`} transform="rotate(-90 70 70)" />
          </svg>
          <div className="mx-score-text">
            <span className={`mx-pill ${result.passed ? 'ok' : 'ko'}`}>{result.passed ? 'Réussi' : 'Pas encore'}</span>
            <div className="mx-score-big">
              {result.score}
              <small> / 40</small>
            </div>
            <p>
              {result.passed
                ? `Au-dessus du seuil de 32. Temps utilisé : ${fmt(result.used)}.`
                : `Il manque ${PASS - result.score} bonne${PASS - result.score > 1 ? 's' : ''} réponse${PASS - result.score > 1 ? 's' : ''} pour atteindre 32. Temps utilisé : ${fmt(result.used)}.`}
            </p>
            <p className="mx-fine">{LEVEL_LABEL[session.level]} · liste officielle {session.level.toUpperCase()}</p>
          </div>
        </div>

        <div className="mx-card">
          <h3 className="mx-h3">Score par thème</h3>
          {result.byTopic.map((t) => {
            const r = t.total ? t.right / t.total : 0;
            return (
              <div key={t.topic} className="mx-topic">
                <div className="mx-topic-row">
                  <span>{TOPIC_LABEL[t.topic]}</span>
                  <b>
                    {t.right}/{t.total}
                  </b>
                </div>
                <div className="mx-bar">
                  <i style={{ width: `${r * 100}%`, background: r >= 0.8 ? '#1F7A4D' : r >= 0.5 ? 'var(--accent)' : '#B4373F' }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mx-card mx-cta">
          <img src="/examen-civique-icon.png" alt="" width={56} height={56} className="mx-cta-icon" />
          <div>
            <h3 className="mx-h3">{wrong.length ? `Retravaillez vos ${wrong.length} erreur${wrong.length > 1 ? 's' : ''} dans l’application` : 'Gardez ce niveau jusqu’au jour J'}</h3>
            <p>Examen Civique Prépa garde vos erreurs et vous les repropose jusqu’à ce que vous les sachiez. Examens blancs illimités, score par thème, hors ligne, en français, anglais et arabe.</p>
            <StoreBadges playUrl={playUrl} lang="fr" />
            <p className="mx-fine">Disponible sur Android. iPhone bientôt.</p>
          </div>
        </div>

        <div className="mx-actions">
          <button type="button" className="mx-btn mx-btn-primary" onClick={() => start(session.level)} disabled={loading}>
            {loading ? 'Préparation…' : 'Refaire un test'}
          </button>
          <button type="button" className="mx-btn mx-btn-ghost" onClick={() => setReviewAll((v) => !v)}>
            {reviewAll ? 'Voir seulement mes erreurs' : 'Revoir les 40 questions'}
          </button>
        </div>

        <h3 className="mx-h3 mx-review-title">{reviewAll ? 'Les 40 questions' : wrong.length ? `Vos ${wrong.length} erreur${wrong.length > 1 ? 's' : ''}` : 'Aucune erreur, bravo.'}</h3>
        <ol className="mx-review">
          {list.map(({ q, i }) => {
            const mine = session.answers[i];
            return (
              <li key={q.id} className="mx-card">
                <div className="mx-qmeta">
                  <span>Question {i + 1}</span>
                  <span>{TOPIC_LABEL[q.topic]}</span>
                  {q.scenario && <span className="mx-tag">Mise en situation</span>}
                </div>
                <p className="mx-rq">{q.q}</p>
                <ul>
                  {q.choices.map((c, k) => (
                    <li key={c} className={k === q.correct ? 'right' : k === mine ? 'wrong' : ''}>
                      <span className="mx-letter">{LETTERS[k]}</span>
                      <span>{c}</span>
                      {k === q.correct && <em>Bonne réponse</em>}
                      {k === mine && k !== q.correct && <em>Votre réponse</em>}
                    </li>
                  ))}
                </ul>
                {mine === null && <p className="mx-fine">Pas de réponse.</p>}
                <p className="mx-why">{q.why}</p>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  // ---------- Exam ----------
  const q = session.questions[session.current];
  const left = session.endsAt - now;
  const answered = session.answers.filter((a) => a !== null).length;
  const mine = session.answers[session.current];
  const last = session.current === 39;
  return (
    <div ref={topRef} className="mx-exam">
      <div className="mx-bar-top">
        <div className="mx-count">
          Question <b>{session.current + 1}</b> / 40
        </div>
        <button type="button" className="mx-gridbtn" onClick={() => setShowGrid((v) => !v)} aria-expanded={showGrid}>
          {answered}/40 répondues
        </button>
        <div className={`mx-timer${left < 60000 ? ' red' : left < 300000 ? ' amber' : ''}`} role="timer" aria-label="Temps restant">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M12 9v4l2.5 2M9 2h6" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" /></svg>
          {fmt(left)}
        </div>
        <div className="mx-progress" aria-hidden="true">
          <i style={{ width: `${(answered / 40) * 100}%` }} />
        </div>
      </div>

      {showGrid && (
        <div className="mx-card mx-grid">
          {session.questions.map((qq, i) => (
            <button
              key={qq.id}
              type="button"
              className={`${session.answers[i] !== null ? 'done' : ''}${i === session.current ? ' cur' : ''}`}
              onClick={() => go(i)}
              aria-label={`Question ${i + 1}${session.answers[i] !== null ? ', répondue' : ''}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      <div className="mx-card mx-question">
        <div className="mx-qmeta">
          <span>{TOPIC_LABEL[q.topic]}</span>
          {q.scenario && <span className="mx-tag">Mise en situation</span>}
        </div>
        <h2 className="mx-q" id="mx-q">{q.q}</h2>
        <div role="radiogroup" aria-labelledby="mx-q" className="mx-options">
          {q.choices.map((c, k) => (
            <button key={c} type="button" role="radio" aria-checked={mine === k} className={`mx-opt${mine === k ? ' on' : ''}`} onClick={() => answer(k)}>
              <span className="mx-letter">{LETTERS[k]}</span>
              <span>{c}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-nav">
        <button type="button" className="mx-btn mx-btn-ghost" onClick={() => go(session.current - 1)} disabled={session.current === 0}>
          Précédent
        </button>
        {last ? (
          <button type="button" className="mx-btn mx-btn-primary" onClick={() => setConfirmEnd(true)}>
            Terminer le test
          </button>
        ) : (
          <button type="button" className="mx-btn mx-btn-primary" onClick={() => go(session.current + 1)}>
            {mine === null ? 'Passer' : 'Suivant'}
          </button>
        )}
      </div>
      <div className="mx-foot">
        <span className="mx-keys">Clavier : 1-4 pour répondre, ← → pour naviguer</span>
        {!last && (
          <button type="button" className="mx-link" onClick={() => setConfirmEnd(true)}>
            Terminer maintenant
          </button>
        )}
      </div>

      {confirmEnd && (
        <div className="mx-modal" role="dialog" aria-modal="true" aria-labelledby="mx-end-t" onClick={() => setConfirmEnd(false)}>
          <div className="mx-card" onClick={(e) => e.stopPropagation()}>
            <h3 className="mx-h3" id="mx-end-t">Terminer le test ?</h3>
            <p>{answered === 40 ? 'Vous avez répondu aux 40 questions.' : `${40 - answered} question${40 - answered > 1 ? 's' : ''} sans réponse : elle${40 - answered > 1 ? 's' : ''} compteront comme fausse${40 - answered > 1 ? 's' : ''}.`}</p>
            <div className="mx-actions">
              <button type="button" className="mx-btn mx-btn-ghost" onClick={() => setConfirmEnd(false)}>
                Continuer
              </button>
              <button type="button" className="mx-btn mx-btn-primary" onClick={finish}>
                Voir mon score
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export const mockExamCss = `
.mx-card { background: var(--card); border: 1px solid var(--line); border-radius: 20px; padding: 24px; box-shadow: 0 2px 14px rgba(30,58,138,.05); }
.mx-btn { display: inline-flex; align-items: center; justify-content: center; font: 700 16px 'DM Sans', sans-serif; padding: 14px 26px; border-radius: 999px; border: 1.5px solid transparent; cursor: pointer; transition: background .15s, transform .1s, box-shadow .15s; min-height: 50px; }
.mx-btn:active { transform: scale(.98); }
.mx-btn:disabled { opacity: .5; cursor: default; }
.mx-btn-primary { background: var(--brand); color: #fff; box-shadow: 0 6px 18px rgba(30,58,138,.22); }
.mx-btn-primary:hover:not(:disabled) { background: #24449e; }
.mx-btn-ghost { background: var(--card); color: var(--navy); border-color: var(--line); }
.mx-btn-ghost:hover:not(:disabled) { border-color: var(--accent); }
.mx-btn-big { width: 100%; font-size: 18px; min-height: 58px; }
.mx-fine { font-size: 13.5px; color: var(--ink-faint); line-height: 1.55; margin: 12px 0 0; }
.mx-error { color: #B4373F; font-weight: 600; font-size: 14px; margin: 12px 0 0; }
.mx-h3 { font-weight: 800; font-size: 19px; color: var(--navy); margin: 0 0 14px; }

.mx-intro { max-width: 560px; margin: 0 auto; text-align: left; }
.mx-facts { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
.mx-facts span { background: var(--tint); color: var(--ink-soft); border-radius: 999px; padding: 7px 14px; font-size: 14px; }
.mx-facts b { color: var(--navy); }
.mx-level { border: 0; padding: 0; margin: 0 0 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.mx-level legend { font-size: 13px; font-weight: 800; letter-spacing: .8px; text-transform: uppercase; color: var(--ink-faint); margin-bottom: 10px; padding: 0; }
.mx-level label { border: 1.5px solid var(--line); border-radius: 16px; padding: 14px 16px; cursor: pointer; display: flex; flex-direction: column; gap: 3px; transition: border-color .15s, background .15s; }
.mx-level label.on { border-color: var(--brand); background: var(--tint); }
.mx-level input { position: absolute; opacity: 0; pointer-events: none; }
.mx-level label:has(input:focus-visible) { outline: 3px solid var(--accent); outline-offset: 2px; }
.mx-level-t { font-weight: 700; color: var(--navy); font-size: 15.5px; line-height: 1.3; }
.mx-level-s { font-size: 13px; color: var(--ink-faint); }
.mx-resume { display: flex; align-items: center; justify-content: space-between; gap: 12px; background: #FBEED8; border-radius: 14px; padding: 12px 12px 12px 16px; margin-bottom: 18px; }
.mx-resume div { display: flex; flex-direction: column; font-size: 14px; color: #6B4A12; }
.mx-resume .mx-btn { min-height: 42px; padding: 10px 20px; font-size: 15px; }

.mx-exam { max-width: 720px; margin: 0 auto; text-align: left; scroll-margin-top: 70px; }
.mx-result, .mx-intro { scroll-margin-top: 96px; }
.mx-bar-top { position: sticky; top: 74px; z-index: 20; display: grid; grid-template-columns: 1fr auto auto; align-items: center; gap: 10px; background: rgba(244,247,253,.94); backdrop-filter: blur(10px); padding: 12px 0 14px; margin-bottom: 8px; }
.mx-count { font-size: 15px; color: var(--ink-soft); white-space: nowrap; }
.mx-count b { color: var(--navy); font-size: 18px; }
.mx-gridbtn { font: 600 13.5px 'DM Sans', sans-serif; color: var(--brand); background: var(--card); border: 1px solid var(--line); border-radius: 999px; padding: 7px 12px; cursor: pointer; }
.mx-timer { display: inline-flex; align-items: center; gap: 6px; font: 700 16px 'DM Sans', sans-serif; font-variant-numeric: tabular-nums; color: var(--navy); background: var(--card); border: 1px solid var(--line); border-radius: 999px; padding: 7px 13px; }
.mx-timer.amber { color: #A86A12; background: #FBEED8; border-color: #F0D9A8; }
.mx-timer.red { color: #B4373F; background: #F8DFE1; border-color: #EDB9BD; }
.mx-progress { grid-column: 1 / -1; height: 6px; background: var(--line); border-radius: 99px; overflow: hidden; }
.mx-progress i { display: block; height: 100%; background: var(--brand); border-radius: 99px; transition: width .25s; }
.mx-grid { display: grid; grid-template-columns: repeat(10, 1fr); gap: 6px; padding: 14px; margin-bottom: 12px; }
.mx-grid button { aspect-ratio: 1; border-radius: 10px; border: 1px solid var(--line); background: var(--bg); font: 600 13px 'DM Sans', sans-serif; color: var(--ink-soft); cursor: pointer; }
.mx-grid button.done { background: var(--tint); color: var(--brand); border-color: #CFDCF8; }
.mx-grid button.cur { outline: 2px solid var(--brand); outline-offset: 1px; }
.mx-question { padding: 28px; }
.mx-qmeta { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 12.5px; font-weight: 800; letter-spacing: .6px; text-transform: uppercase; color: var(--ink-faint); margin-bottom: 12px; }
.mx-tag { background: #FBEED8; color: #A86A12; border-radius: 999px; padding: 3px 10px; letter-spacing: .3px; }
.mx-q { font-weight: 800; font-size: 22px; line-height: 1.4; color: var(--navy); margin: 0 0 22px; letter-spacing: -.2px; }
.mx-options { display: flex; flex-direction: column; gap: 10px; }
.mx-opt { display: flex; align-items: center; gap: 14px; width: 100%; text-align: left; background: var(--bg); border: 1.5px solid var(--line); border-radius: 16px; padding: 14px 16px; font: 500 16.5px/1.45 'DM Sans', sans-serif; color: var(--ink); cursor: pointer; transition: border-color .12s, background .12s; min-height: 58px; }
.mx-opt:hover { border-color: var(--accent); background: var(--card); }
.mx-opt.on { border-color: var(--brand); background: var(--tint); font-weight: 700; color: var(--navy); }
.mx-opt:focus-visible, .mx-btn:focus-visible, .mx-grid button:focus-visible, .mx-gridbtn:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.mx-letter { flex: 0 0 32px; height: 32px; border-radius: 10px; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px; color: var(--ink-faint); background: var(--card); border: 1px solid var(--line); }
.mx-opt.on .mx-letter { background: var(--brand); color: #fff; border-color: var(--brand); }
.mx-nav { display: grid; grid-template-columns: 1fr 2fr; gap: 10px; margin-top: 16px; }
.mx-foot { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 14px; }
.mx-keys { font-size: 13px; color: var(--ink-faint); }
.mx-link { background: none; border: 0; padding: 4px 0; font: 600 14px 'DM Sans', sans-serif; color: var(--ink-soft); text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.mx-modal { position: fixed; inset: 0; background: rgba(15,31,77,.45); display: flex; align-items: center; justify-content: center; padding: 20px; z-index: 100; }
.mx-modal .mx-card { max-width: 420px; width: 100%; }
.mx-modal p { font-size: 16px; color: var(--ink-soft); line-height: 1.6; margin: 0 0 18px; }
.mx-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.mx-actions .mx-btn { flex: 1 1 180px; }

.mx-result { max-width: 720px; margin: 0 auto; display: flex; flex-direction: column; gap: 14px; text-align: left; }
.mx-score { display: flex; align-items: center; gap: 24px; }
.mx-score-text p { margin: 6px 0 0; font-size: 15.5px; color: var(--ink-soft); line-height: 1.55; }
.mx-score-big { font-weight: 900; font-size: 52px; color: var(--navy); line-height: 1; margin-top: 8px; letter-spacing: -1px; }
.mx-score-big small { font-size: 22px; color: var(--ink-faint); font-weight: 700; }
.mx-pill { display: inline-block; border-radius: 999px; padding: 5px 12px; font-size: 13px; font-weight: 800; }
.mx-pill.ok { background: #DCF1E4; color: #1F7A4D; }
.mx-pill.ko { background: #F8DFE1; color: #B4373F; }
.mx-topic { margin-bottom: 14px; }
.mx-topic:last-child { margin-bottom: 0; }
.mx-topic-row { display: flex; justify-content: space-between; gap: 12px; font-size: 15px; color: var(--ink); margin-bottom: 6px; }
.mx-topic-row b { color: var(--navy); font-variant-numeric: tabular-nums; }
.mx-bar { height: 8px; background: var(--line); border-radius: 99px; overflow: hidden; }
.mx-bar i { display: block; height: 100%; border-radius: 99px; }
.mx-cta { display: flex; gap: 18px; align-items: flex-start; background: linear-gradient(180deg, #fff 0%, var(--tint) 100%); border-color: #CFDCF8; }
.mx-cta p { font-size: 15px; color: var(--ink-soft); line-height: 1.6; margin: 0 0 14px; }
.mx-cta-icon { border-radius: 14px; flex: 0 0 56px; }
.mx-review-title { margin: 14px 0 0; }
.mx-review { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 12px; }
.mx-rq { font-weight: 700; font-size: 17.5px; color: var(--navy); line-height: 1.45; margin: 0 0 12px; }
.mx-review ul { list-style: none; padding: 0; margin: 0 0 10px; display: flex; flex-direction: column; gap: 6px; }
.mx-review ul li { display: flex; align-items: center; gap: 12px; padding: 9px 12px; border-radius: 12px; font-size: 15px; color: var(--ink-soft); }
.mx-review ul li em { margin-left: auto; font-style: normal; font-size: 12.5px; font-weight: 800; white-space: nowrap; }
.mx-review ul li.right { background: #DCF1E4; color: #14512F; font-weight: 600; }
.mx-review ul li.right em { color: #1F7A4D; }
.mx-review ul li.wrong { background: #F8DFE1; color: #7A2228; }
.mx-review ul li.wrong em { color: #B4373F; }
.mx-review .mx-letter { flex-basis: 28px; height: 28px; font-size: 13px; }
.mx-why { font-size: 15px; color: var(--ink-soft); line-height: 1.6; margin: 0; padding-top: 10px; border-top: 1px dashed var(--line); }

@media (max-width: 640px) {
  .mx-card { padding: 18px; border-radius: 18px; }
  .mx-question { padding: 20px 18px; }
  .mx-q { font-size: 19px; }
  .mx-opt { font-size: 16px; padding: 12px 14px; }
  .mx-level { grid-template-columns: 1fr; }
  .mx-bar-top { top: 64px; gap: 6px; }
  .mx-gridbtn { font-size: 12.5px; padding: 6px 10px; }
  .mx-timer { font-size: 15px; padding: 6px 10px; }
  .mx-keys { display: none; }
  .mx-score { flex-direction: column; text-align: center; gap: 12px; }
  .mx-cta { flex-direction: column; }
  .mx-grid { grid-template-columns: repeat(8, 1fr); }
}
`;
