'use client';

// Theme quiz for /fr/examen-civique/quiz-*: 20 questions drawn from one theme's official questions, instant correction
// after each answer (unlike the mock exam), score and mistakes at the end. Best score kept in localStorage.

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface QuizItem {
  slug: string;
  q: string;
  /** Right answer first. */
  choices: string[];
  why: string;
}

interface Drawn {
  slug: string;
  q: string;
  choices: string[];
  right: number;
  why: string;
}

const N = 20;
const L = ['A', 'B', 'C', 'D'];

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function draw(items: QuizItem[]): Drawn[] {
  return shuffle(items)
    .slice(0, N)
    .map((x) => {
      const order = shuffle(x.choices.map((c, i) => ({ c, i })));
      return { slug: x.slug, q: x.q, why: x.why, choices: order.map((o) => o.c), right: order.findIndex((o) => o.i === 0) };
    });
}

export default function ThemeQuiz({ items, theme, storageKey }: { items: QuizItem[]; theme: string; storageKey: string }) {
  const [qs, setQs] = useState<Drawn[] | null>(null);
  const [i, setI] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>([]);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState<number | null>(null);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const b = Number(localStorage.getItem(storageKey));
    if (b) setBest(b);
  }, [storageKey]);

  const scrollTop = () => requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));

  const start = () => {
    const d = draw(items);
    setQs(d);
    setPicks(Array(d.length).fill(null));
    setI(0);
    setDone(false);
    scrollTop();
  };

  const q = qs?.[i];
  const pick = picks[i] ?? null;
  const score = qs ? picks.filter((p, k) => p === qs[k].right).length : 0;

  const choose = useCallback(
    (k: number) => {
      if (!qs || picks[i] != null) return;
      setPicks((p) => p.map((v, j) => (j === i ? k : v)));
    },
    [qs, picks, i],
  );

  const next = useCallback(() => {
    if (!qs || picks[i] == null) return;
    if (i + 1 < qs.length) {
      setI(i + 1);
      return;
    }
    const s = picks.filter((p, k) => p === qs[k].right).length;
    if (!best || s > best) {
      localStorage.setItem(storageKey, String(s));
      setBest(s);
    }
    setDone(true);
    scrollTop();
  }, [qs, picks, i, best, storageKey]);

  useEffect(() => {
    if (!qs || done) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      const k = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
      if (k >= 0 && k < (qs[i]?.choices.length ?? 0)) {
        e.preventDefault();
        choose(k);
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [qs, i, done, choose, next]);

  return (
    <div className="tq" ref={top}>
      {!qs && (
        <div className="tq-card tq-intro">
          <div className="tq-kicker">Quiz · {theme}</div>
          <p className="tq-big">{N} questions tirées au hasard parmi les {items.length} questions officielles du thème.</p>
          <ul className="tq-facts">
            <li>Correction après chaque réponse</li>
            <li>Environ 5 minutes</li>
            <li>Gratuit, sans inscription</li>
          </ul>
          <button type="button" className="tq-btn" onClick={start}>
            Commencer le quiz
          </button>
          {best != null && <p className="tq-best">Votre meilleur score : {best}/{N}</p>}
        </div>
      )}

      {qs && q && !done && (
        <div className="tq-card">
          <div className="tq-top">
            <span>
              Question <b>{i + 1}</b> / {qs.length}
            </span>
            <span className="tq-ok">{score} bonne{score > 1 ? 's' : ''} réponse{score > 1 ? 's' : ''}</span>
          </div>
          <div className="tq-bar" aria-hidden="true">
            <span style={{ width: `${((i + (pick != null ? 1 : 0)) / qs.length) * 100}%` }} />
          </div>
          <h3 className="tq-q" id="tq-q">
            {q.q}
          </h3>
          <div className="tq-opts" role="radiogroup" aria-labelledby="tq-q">
            {q.choices.map((c, k) => {
              const state = pick == null ? '' : k === q.right ? ' right' : k === pick ? ' wrong' : ' dim';
              return (
                <button key={c} type="button" role="radio" aria-checked={pick === k} disabled={pick != null} className={`tq-opt${state}`} onClick={() => choose(k)}>
                  <span className="tq-l">{L[k]}</span>
                  <span>{c}</span>
                </button>
              );
            })}
          </div>
          {pick != null && (
            <div className={`tq-fb ${pick === q.right ? 'ok' : 'ko'}`} role="status">
              <strong>{pick === q.right ? 'Bonne réponse.' : `Mauvaise réponse. La bonne : ${q.choices[q.right]}.`}</strong> {q.why}
            </div>
          )}
          <div className="tq-nav">
            <span className="tq-hint">Touches 1 à 4, puis Entrée</span>
            <button type="button" className="tq-btn" onClick={next} disabled={pick == null}>
              {i + 1 < qs.length ? 'Question suivante' : 'Voir mon score'}
            </button>
          </div>
        </div>
      )}

      {qs && done && (
        <div className="tq-card">
          <div className="tq-kicker">Résultat · {theme}</div>
          <p className="tq-score">
            {score}
            <span>/{qs.length}</span>
          </p>
          <p className="tq-msg">
            {score >= 18
              ? 'Excellent : ce thème est acquis. Passez un examen blanc complet pour vérifier les autres.'
              : score >= 16
                ? 'Bon niveau : c’est le seuil de l’examen (80 %). Revoyez vos erreurs pour garder une marge.'
                : 'Pas encore au niveau de l’examen (80 %). Relisez la fiche ci-dessous et refaites une série.'}
          </p>
          <div className="tq-actions">
            <button type="button" className="tq-btn" onClick={start}>
              Nouvelle série de 20
            </button>
            <Link href="/fr/examen-civique/test-examen-civique-gratuit" className="tq-btn ghost">
              Examen blanc de 40 questions
            </Link>
          </div>
          {score < qs.length && (
            <>
              <h3 className="tq-h">Vos erreurs</h3>
              <ul className="tq-miss">
                {qs.map((x, k) =>
                  picks[k] === x.right ? null : (
                    <li key={x.slug}>
                      <Link href={`/fr/examen-civique/question/${x.slug}`}>{x.q}</Link>
                      <p>
                        <b>{x.choices[x.right]}.</b> {x.why}
                      </p>
                    </li>
                  ),
                )}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export const themeQuizCss = `
.tq { scroll-margin-top: 90px; margin: 8px 0 28px; }
.tq-card { background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 26px; box-shadow: 0 10px 30px rgba(30,58,138,.07); }
.tq-kicker { font-size: 12px; font-weight: 800; letter-spacing: .6px; text-transform: uppercase; color: var(--brand); margin-bottom: 10px; }
.ecf-body p.tq-big { font-size: 19px; font-weight: 700; color: var(--navy); margin: 0 0 14px; line-height: 1.45; }
.tq-facts { list-style: none; padding: 0; margin: 0 0 20px; display: flex; flex-wrap: wrap; gap: 8px; }
.tq-facts li { font-size: 13.5px; font-weight: 700; color: var(--brand); background: var(--tint); border-radius: 999px; padding: 6px 12px; }
.tq-btn { display: inline-flex; align-items: center; justify-content: center; border: 0; cursor: pointer; background: var(--brand); color: #fff; font: inherit; font-weight: 700; font-size: 16px; padding: 14px 24px; border-radius: 999px; text-decoration: none; box-shadow: 0 6px 18px rgba(30,58,138,.2); }
.tq-btn:hover:not(:disabled) { background: #24449e; }
.tq-btn:disabled { opacity: .4; cursor: not-allowed; box-shadow: none; }
.tq-btn.ghost { background: var(--card); color: var(--brand); border: 1.5px solid #CFDCF8; box-shadow: none; }
.tq-btn.ghost:hover { background: var(--tint); }
.ecf-body p.tq-best { font-size: 14px; color: var(--ink-faint); margin: 14px 0 0; }
.tq-top { display: flex; justify-content: space-between; font-size: 14px; color: var(--ink-faint); margin-bottom: 10px; }
.tq-top b { color: var(--navy); }
.tq-ok { color: #1F7A4D; font-weight: 700; }
.tq-bar { height: 6px; background: var(--tint); border-radius: 99px; overflow: hidden; margin-bottom: 22px; }
.tq-bar span { display: block; height: 100%; background: var(--brand); border-radius: 99px; transition: width .3s ease; }
.ecf-body h3.tq-q { font-size: 21px; line-height: 1.4; color: var(--navy); margin: 0 0 18px; }
.tq-opts { display: flex; flex-direction: column; gap: 9px; }
.tq-opt { display: flex; align-items: center; gap: 12px; width: 100%; text-align: left; font: inherit; font-size: 16.5px; line-height: 1.4; color: var(--ink); background: var(--bg); border: 1.5px solid var(--line); border-radius: 14px; padding: 13px 14px; cursor: pointer; transition: border-color .15s, background .15s; }
.tq-opt:hover:not(:disabled) { border-color: var(--brand); background: #fff; }
.tq-opt:disabled { cursor: default; }
.tq-l { flex: 0 0 30px; height: 30px; border-radius: 9px; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; font-size: 13.5px; color: var(--ink-faint); background: var(--card); border: 1px solid var(--line); }
.tq-opt.right { background: #DCF1E4; border-color: #8FCBA6; color: #14512F; font-weight: 700; }
.tq-opt.right .tq-l { background: #1F7A4D; border-color: #1F7A4D; color: #fff; }
.tq-opt.wrong { background: #FBE3E1; border-color: #EBA9A3; color: #7A1F17; }
.tq-opt.wrong .tq-l { background: #C2392D; border-color: #C2392D; color: #fff; }
.tq-opt.dim { opacity: .55; }
.tq-fb { margin-top: 14px; border-radius: 14px; padding: 13px 15px; font-size: 15.5px; line-height: 1.55; color: var(--ink); }
.tq-fb.ok { background: #EEF8F2; border: 1px solid #BFE3CC; }
.tq-fb.ok strong { color: #1F7A4D; }
.tq-fb.ko { background: #FDF1EF; border: 1px solid #F2C6C1; }
.tq-fb.ko strong { color: #A3291E; }
.tq-nav { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-top: 20px; }
.tq-hint { font-size: 13px; color: var(--ink-faint); }
.ecf-body p.tq-score { font-size: 64px; font-weight: 800; color: var(--navy); line-height: 1; margin: 4px 0 10px; letter-spacing: -2px; }
.tq-score span { font-size: 26px; color: var(--ink-faint); letter-spacing: 0; }
.ecf-body p.tq-msg { font-size: 16.5px; margin: 0 0 18px; }
.tq-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.ecf-body h3.tq-h { font-size: 17px; margin: 26px 0 10px; color: var(--navy); }
.tq-miss { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
.tq-miss li { border: 1px solid var(--line); border-radius: 14px; padding: 12px 14px; background: var(--bg); }
.tq-miss a { color: var(--navy); font-weight: 700; text-decoration: none; }
.tq-miss a:hover { color: var(--brand); }
.ecf-body .tq-miss p { margin: 5px 0 0; font-size: 15px; line-height: 1.55; }
.tq-miss b { color: #14512F; }
@media (max-width: 640px) {
  .tq-card { padding: 20px 16px; border-radius: 18px; }
  .ecf-body h3.tq-q { font-size: 19px; }
  .tq-opt { font-size: 15.5px; padding: 12px; }
  .tq-hint { display: none; }
  .tq-nav .tq-btn { width: 100%; }
  .tq-actions .tq-btn { width: 100%; }
}
`;
