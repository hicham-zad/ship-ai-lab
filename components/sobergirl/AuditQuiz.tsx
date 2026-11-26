'use client';

import { useState } from 'react';
import { playUrlFor } from '@/data/sobergirl/config';

// The three AUDIT-C questions as worded in the US Veterans Affairs version (Delaney et al. 2014, Table 2).
const QUESTIONS: { q: string; options: string[] }[] = [
  {
    q: 'How often have you had a drink containing alcohol in the past 12 months?',
    options: ['Never', 'Monthly or less', '2 to 4 times a month', '2 to 3 times a week', '4 or more times a week'],
  },
  {
    q: 'How many drinks containing alcohol did you have on a typical day when you were drinking in the past 12 months?',
    options: ['1 or 2', '3 or 4', '5 or 6', '7 to 9', '10 or more'],
  },
  {
    q: 'How often did you have 6 or more drinks on one occasion in the past 12 months?',
    options: ['Never', 'Less than monthly', 'Monthly', 'Weekly', 'Daily or almost daily'],
  },
];

const LINE = { women: 3, men: 4 } as const;

/** The AUDIT-C screening quiz. Scores in the browser; nothing is stored or sent. */
export default function AuditQuiz() {
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);
  const [who, setWho] = useState<'women' | 'men' | ''>('');

  // A first answer of "never" scores 0 and the other two questions do not apply.
  const never = answers[0] === 0;
  const done = answers[0] !== null && (never || (answers[1] !== null && answers[2] !== null));
  const score = never ? 0 : answers.reduce<number>((n, a) => n + (a ?? 0), 0);
  const line = who ? LINE[who] : null;
  const positive = line !== null && score >= line;

  const set = (i: number, v: number) => setAnswers((a) => a.map((x, j) => (j === i ? v : x)));
  const reset = () => {
    setAnswers([null, null, null]);
    setWho('');
  };

  return (
    <div className="sga-calc">
      <fieldset style={{ border: 0, padding: 0, margin: '0 0 14px' }}>
        <legend style={{ fontWeight: 700, marginBottom: 6 }}>The screening line is different for women and men. Which applies to you?</legend>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {([['women', 'Women (line is 3)'], ['men', 'Men (line is 4)']] as const).map(([v, label]) => (
            <label key={v} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input type="radio" name="aq-who" checked={who === v} onChange={() => setWho(v)} />
              {label}
            </label>
          ))}
        </div>
        <p className="sga-calc-note" style={{ marginTop: 6 }}>If neither fits, use the lower line, 3, which flags more people.</p>
      </fieldset>

      {QUESTIONS.map((item, i) => {
        const off = i > 0 && never;
        return (
          <fieldset key={i} disabled={off} style={{ border: 0, padding: 0, margin: '0 0 16px', opacity: off ? 0.45 : 1 }}>
            <legend style={{ fontWeight: 700, marginBottom: 6 }}>{i + 1}. {item.q}</legend>
            <div style={{ display: 'grid', gap: 6 }}>
              {item.options.map((o, v) => (
                <label key={o} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <input type="radio" name={`aq-${i}`} checked={answers[i] === v} onChange={() => set(i, v)} />
                  {o}
                </label>
              ))}
            </div>
          </fieldset>
        );
      })}

      {done && (
        <div role="status" aria-live="polite" style={{ background: 'var(--plum-tint)', borderRadius: 14, padding: '14px 16px' }}>
          <p style={{ margin: 0, fontWeight: 700 }}>Your score: {score} out of 12</p>
          {line === null ? (
            <p style={{ margin: '6px 0 0' }}>Pick women or men above to see how your score compares with the screening line.</p>
          ) : positive ? (
            <>
              <p style={{ margin: '6px 0 0' }}>
                That is at or above the usual screening line of {line} for {who}. A positive screen is not a diagnosis. It is a reason to talk to a doctor or
                another health professional about your drinking.
              </p>
              <p style={{ margin: '6px 0 0' }}>
                The SAMHSA National Helpline, 1-800-662-4357, is free, confidential and open 24/7. If you drink heavily or every day, do not stop suddenly on your
                own, because alcohol withdrawal can be dangerous.
              </p>
            </>
          ) : (
            <p style={{ margin: '6px 0 0' }}>
              That is below the usual screening line of {line} for {who}. This is three questions about the past year, so it cannot rule out a problem. If your drinking
              worries you, that is reason enough to talk to a doctor.
            </p>
          )}
          <div className="sga-calc-actions" style={{ marginTop: 12 }}>
            <a className="sga-btn" href={playUrlFor('drinking-problem-quiz')} target="_blank" rel="noopener noreferrer">Track 30 alcohol-free days</a>
            <button type="button" className="sga-btn sga-btn-light" onClick={reset}>Start again</button>
          </div>
        </div>
      )}
      <p className="sga-calc-note">Runs in your browser; nothing you enter is stored or sent anywhere. This is a screening tool, not a diagnosis or medical advice.</p>
    </div>
  );
}
