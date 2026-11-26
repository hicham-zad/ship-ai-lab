'use client';

// "Dois-je passer l'examen civique ?" Two or three taps, then a verdict with the next steps.
// Every verdict restates what the guides already say from official sources (Justice.fr, Service-Public.fr):
// first CSP / first CR / naturalisation = yes; renewal, nationality by declaration = no; 65+ = exempt for CSP and CR only;
// health or disability = dispense or adjustment with a medical certificate. Shown inside the examen-2026, carte-resident
// and dispense guides.

import Link from 'next/link';
import { useState } from 'react';

type Step = 'demarche' | 'age' | 'sante' | 'done';
type Demarche = 'csp' | 'cr' | 'nat' | 'renew' | 'decl' | 'temp';
type Verdict = { tone: 'yes' | 'no' | 'maybe'; title: string; text: string; links: [string, string][] };

const B = '/fr/examen-civique';
const DEMARCHES: [Demarche, string, string][] = [
  ['csp', 'Première carte de séjour pluriannuelle', 'CSP, par exemple après une carte d’un an'],
  ['cr', 'Première carte de résident', 'carte de 10 ans'],
  ['nat', 'Naturalisation ou réintégration', 'nationalité française par décret'],
  ['renew', 'Renouvellement d’une carte', 'CSP ou carte de résident que vous avez déjà'],
  ['decl', 'Nationalité par déclaration', 'mariage, ascendant, frère ou sœur de Français'],
  ['temp', 'Carte d’un an, étudiant, visiteur…', 'titre temporaire'],
];

function verdict(d: Demarche, over65: boolean, health: boolean): Verdict {
  const prep: [string, string][] = [
    [`${B}/test-examen-civique-gratuit`, 'Faire le test gratuit de 40 questions'],
    [`${B}/inscription-examen-civique`, 'S’inscrire à l’examen'],
  ];
  if (d === 'renew')
    return { tone: 'no', title: 'Non, pas pour un renouvellement', text: 'L’attestation n’est demandée que pour une première carte de séjour pluriannuelle ou une première carte de résident. Attention : passer d’une carte d’un an à une première CSP, ce n’est pas un renouvellement, l’examen est alors exigé.', links: [[`${B}/renouvellement-carte-de-resident`, 'Renouveler une carte de résident'], [`${B}/timbre-fiscal-titre-de-sejour`, 'Le timbre fiscal du renouvellement (250 €)'], [`${B}/examen-civique-carte-de-resident`, 'CSP et carte de résident : les règles']] };
  if (d === 'decl')
    return { tone: 'no', title: 'Non, pas pour une déclaration', text: 'L’examen civique n’est pas exigé pour une demande de nationalité par déclaration (mariage avec un Français, ascendant, frère ou sœur de Français). Il l’est pour une naturalisation par décret.', links: [[`${B}/examen-civique-naturalisation`, 'Naturalisation : ce qui change en 2026']] };
  if (d === 'temp')
    return { tone: 'no', title: 'Pas pour une carte d’un an', text: 'L’examen concerne la première carte pluriannuelle ou de résident des signataires du contrat d’intégration républicaine. Si vous visez une CSP plus tard, il faudra le réussir avant de la demander : autant s’y préparer tôt.', links: [[`${B}/contrat-integration-republicaine`, 'Le contrat d’intégration républicaine'], [`${B}/quiz-valeurs-de-la-republique`, 'Commencer par un quiz de 20 questions']] };
  if (over65 && d !== 'nat')
    return { tone: 'no', title: 'Non, vous êtes dispensé', text: 'Selon Justice.fr, les étrangers de plus de 65 ans ne sont pas soumis à l’examen civique pour la carte de séjour pluriannuelle et la carte de résident.', links: [[`${B}/dispense-examen-civique`, 'Tous les cas de dispense']] };
  if (health)
    return { tone: 'maybe', title: 'Dispense ou aménagement possible', text: 'Si un handicap ou votre état de santé rend l’évaluation impossible, vous pouvez être dispensé de l’attestation, ou passer l’épreuve avec un aménagement. Un certificat médical est exigé dans tous les cas : renseignez-vous auprès de votre préfecture ou du centre d’examen.', links: [[`${B}/dispense-examen-civique`, 'Dispense : les règles et le certificat'], [`${B}/centre-examen-civique`, 'Trouver un centre d’examen']] };
  if (d === 'nat')
    return { tone: 'yes', title: 'Oui : mention naturalisation', text: `Depuis le 1er janvier 2026, l’attestation de réussite est exigée pour toute demande de naturalisation ou de réintégration, à passer avant de déposer le dossier. Les fiches officielles ne citent pas de dispense liée à l’âge pour la naturalisation${over65 ? ', même après 65 ans' : ''}. Il faut 32 bonnes réponses sur 40.`, links: [[`${B}/questions-reponses-examen-civique-naturalisation`, 'Les 258 questions officielles naturalisation avec réponses'], [`${B}/examen-civique-naturalisation`, 'Naturalisation : les étapes'], ...prep] };
  if (d === 'cr')
    return { tone: 'yes', title: 'Oui : mention carte de résident', text: 'Pour une première carte de résident, il faut réussir l’examen civique (32 sur 40) et justifier d’un niveau de français B1. Bon à savoir : l’attestation mention CR vaut aussi pour une demande de CSP.', links: [[`${B}/questions-reponses-examen-civique-carte-de-resident`, 'Les 177 questions officielles CR avec réponses'], ...prep] };
  return { tone: 'yes', title: 'Oui : mention CSP', text: 'Pour une première carte de séjour pluriannuelle, il faut réussir l’examen civique (32 sur 40) et justifier d’un niveau de français A2. L’attestation n’a pas de durée de validité : vous pouvez le passer dès maintenant.', links: [[`${B}/questions-reponses-examen-civique-csp`, 'Les 190 questions officielles CSP avec réponses'], ...prep] };
}

export default function EligibilityChecker() {
  const [step, setStep] = useState<Step>('demarche');
  const [d, setD] = useState<Demarche | null>(null);
  const [over65, setOver65] = useState(false);
  const [health, setHealth] = useState(false);

  const pickDemarche = (x: Demarche) => {
    setD(x);
    setStep(x === 'csp' || x === 'cr' ? 'age' : x === 'nat' ? 'sante' : 'done');
  };
  const reset = () => {
    setStep('demarche');
    setD(null);
    setOver65(false);
    setHealth(false);
  };
  const v = step === 'done' && d ? verdict(d, over65, health) : null;
  const n = step === 'demarche' ? 1 : step === 'age' ? 2 : 3;

  return (
    <section className="ck" aria-labelledby="ck-title">
      <div className="ck-head">
        <span className="ck-kicker">Outil gratuit</span>
        <h2 id="ck-title">Dois-je passer l’examen civique ?</h2>
        {step !== 'done' && <span className="ck-n">Question {n}</span>}
      </div>

      {step === 'demarche' && (
        <>
          <p className="ck-q">Quelle est votre démarche ?</p>
          <div className="ck-opts">
            {DEMARCHES.map(([id, label, sub]) => (
              <button key={id} type="button" className="ck-opt" onClick={() => pickDemarche(id)}>
                <strong>{label}</strong>
                <span>{sub}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {step === 'age' && (
        <>
          <p className="ck-q">Avez-vous plus de 65 ans ?</p>
          <div className="ck-opts two">
            <button type="button" className="ck-opt" onClick={() => { setOver65(true); setStep('done'); }}><strong>Oui</strong></button>
            <button type="button" className="ck-opt" onClick={() => { setOver65(false); setStep('sante'); }}><strong>Non</strong></button>
          </div>
        </>
      )}

      {step === 'sante' && (
        <>
          <p className="ck-q">Un handicap ou un problème de santé vous empêche-t-il de passer une épreuve sur écran ?</p>
          <div className="ck-opts two">
            <button type="button" className="ck-opt" onClick={() => { setHealth(true); setStep('done'); }}><strong>Oui</strong></button>
            <button type="button" className="ck-opt" onClick={() => { setHealth(false); setStep('done'); }}><strong>Non</strong></button>
          </div>
        </>
      )}

      {v && (
        <div className={`ck-res ${v.tone}`} role="status">
          <strong className="ck-title">{v.title}</strong>
          <p>{v.text}</p>
          <ul>
            {v.links.map(([href, label]) => (
              <li key={href}>
                <Link href={href}>{label} →</Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {step !== 'demarche' && (
        <button type="button" className="ck-reset" onClick={reset}>
          Recommencer
        </button>
      )}
      <p className="ck-note">Résultat indicatif, d’après Justice.fr et Service-Public.fr. Votre préfecture reste seule compétente pour votre dossier.</p>
    </section>
  );
}

export const checkerCss = `
.ck { background: var(--card); border: 1px solid var(--line); border-radius: 22px; padding: 22px 24px; margin: 22px 0 26px; box-shadow: 0 10px 30px rgba(30,58,138,.06); }
.ck-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 12px; margin-bottom: 6px; }
.ck-kicker { width: 100%; font-size: 12px; font-weight: 800; letter-spacing: .6px; text-transform: uppercase; color: var(--brand); }
.ecf-body .ck h2 { margin: 0 !important; font-size: 22px !important; }
.ck-n { font-size: 13px; color: var(--ink-faint); font-weight: 700; }
.ecf-body p.ck-q { font-size: 17px; font-weight: 700; color: var(--navy); margin: 10px 0 12px; }
.ck-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
.ck-opt { text-align: left; font: inherit; background: var(--bg); border: 1.5px solid var(--line); border-radius: 14px; padding: 12px 14px; cursor: pointer; transition: border-color .15s, background .15s; }
.ck-opt:hover { border-color: var(--brand); background: #fff; }
.ck-opt strong { display: block; color: var(--navy); font-size: 15.5px; }
.ck-opt span { display: block; color: var(--ink-faint); font-size: 13.5px; margin-top: 2px; }
.ck-opts.two .ck-opt { text-align: center; }
.ck-res { border-radius: 16px; padding: 16px 18px; margin-top: 12px; }
.ck-res.yes { background: #E8EEFB; border: 1px solid #CFDCF8; }
.ck-res.no { background: #EEF8F2; border: 1px solid #BFE3CC; }
.ck-res.maybe { background: #FFF7EA; border: 1px solid #F3DDB5; }
.ck-title { display: block; font-size: 19px; color: var(--navy); margin-bottom: 6px; }
.ck-res.no .ck-title { color: #1F7A4D; }
.ck-res.maybe .ck-title { color: #A86A12; }
.ecf-body .ck-res p { margin: 0 0 10px; font-size: 15.5px; line-height: 1.6; }
.ck-res ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; }
.ck-res a { color: var(--brand); font-weight: 700; text-decoration: none; font-size: 15px; }
.ck-res a:hover { text-decoration: underline; }
.ck-reset { margin-top: 12px; font: inherit; font-size: 14px; font-weight: 700; color: var(--brand); background: none; border: 0; padding: 0; cursor: pointer; }
.ecf-body p.ck-note { font-size: 12.5px; color: var(--ink-faint); margin: 12px 0 0; }
@media (max-width: 640px) { .ck { padding: 18px 16px; } .ck-opts { grid-template-columns: 1fr; } .ck-opts.two { grid-template-columns: 1fr 1fr; } }
`;
