// Every official knowledge question of the examen civique (CSP, carte de résident and naturalisation lists), listed with
// answers on three hub pages and used by the theme quizzes. Built by scripts/build-examen-official-qa.mjs from the
// Examen Civique Prépa app bank. Question wording is verbatim from the ministry lists (formation-civique.interieur.gouv.fr
// for CSP/CR, the immigration.interieur.gouv.fr PDF for naturalisation); the ministry publishes no answers, so answers and
// explanations are ours.
import raw from './official-qa.json';

export type QaTopic = 'principes' | 'institutions' | 'droits' | 'histoire' | 'societe';
export type QaList = 'csp' | 'cr' | 'nat';

export interface OfficialQa {
  slug: string;
  refs: string[];
  topic: QaTopic;
  lists: QaList[];
  q: string;
  /** Right answer first. */
  choices: string[];
  why: string;
}

export const OFFICIAL_QA = raw as OfficialQa[];
export const QA_UPDATED = '2026-11-26';
export const QA_UPDATED_LABEL = '26 novembre 2026';

export const QA_TOPICS: Record<QaTopic, { name: string; exam: string; about: string }> = {
  principes: {
    name: 'Principes et valeurs de la République',
    exam: '11 questions à l’examen, dont 6 mises en situation',
    about:
      'Ce thème couvre la devise « Liberté, égalité, fraternité », les symboles de la République (drapeau, Marianne, La Marseillaise, 14 juillet), la laïcité et l’égalité entre les femmes et les hommes. C’est le thème le plus lourd de l’examen avec les droits et devoirs.',
  },
  institutions: {
    name: 'Système institutionnel et politique',
    exam: '6 questions à l’examen',
    about:
      'Ce thème porte sur l’organisation de la République : la Constitution de 1958, le président, le gouvernement, le Parlement (Assemblée nationale et Sénat), la justice, le droit de vote, les collectivités et les institutions européennes.',
  },
  droits: {
    name: 'Droits et devoirs',
    exam: '11 questions à l’examen, dont 6 mises en situation',
    about:
      'Ce thème couvre les droits fondamentaux garantis par la Constitution et la Déclaration des droits de l’homme et du citoyen de 1789, et les devoirs de chaque personne qui vit en France : respecter la loi, payer ses impôts, scolariser ses enfants.',
  },
  histoire: {
    name: 'Histoire, géographie et culture',
    exam: '8 questions à l’examen',
    about:
      'Ce thème demande des repères : grandes dates (1789, 1905, 1944, 1958), personnages historiques, territoires de la France métropolitaine et d’outre-mer, et patrimoine culturel. Apprendre les dates en frise aide à les retenir.',
  },
  societe: {
    name: 'Vivre dans la société française',
    exam: '4 questions à l’examen',
    about:
      'Ce thème regroupe les questions pratiques : s’installer en France, se soigner, travailler, l’autorité parentale et l’école. Ce sont souvent les questions les plus concrètes de l’examen.',
  },
};

export const QA_LISTS: Record<QaList, { name: string; short: string; hub: string }> = {
  csp: { name: 'Carte de séjour pluriannuelle', short: 'CSP', hub: 'questions-reponses-examen-civique-csp' },
  cr: { name: 'Carte de résident', short: 'CR', hub: 'questions-reponses-examen-civique-carte-de-resident' },
  nat: { name: 'Naturalisation', short: 'naturalisation', hub: 'questions-reponses-examen-civique-naturalisation' },
};
