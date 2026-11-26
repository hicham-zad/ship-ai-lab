import { EXAMEN_BASE } from './features';
import type { Topic } from './sample-questions';

// French guides to the official examen civique (since 1 January 2026). Facts come only from the Ministry of the
// Interior sources listed in SOURCES, read on 22 October 2026. Where the sources are silent (price, exemptions in
// detail, the content of the livret) the pages say so instead of guessing. English volume for these topics is
// tiny, so these pages are French only. The feature pages (QCM, examen blanc...) keep their own keywords.

export const GUIDES_UPDATED = '2026-10-22';
export const GUIDES_UPDATED_LABEL = '22 octobre 2026';

export interface GuideSource {
  label: string;
  url: string;
}

export const SOURCES: Record<string, GuideSource> = {
  fc: {
    label: 'Ministère de l’Intérieur, Formation civique : « Informations générales sur l’examen civique »',
    url: 'https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/',
  },
  flyer: {
    label: 'Ministère de l’Intérieur, direction générale des étrangers en France : « L’examen civique, ce qu’il faut savoir » (naturalisation et réintégration), décembre 2025',
    url: 'https://www.immigration.interieur.gouv.fr/sites/dgef/files/medias/documents/2026-06/Flyer_A5_Examen_civique_Nats_dec2025_Accessible.pdf',
  },
  arrete: {
    label: 'Légifrance : arrêté du 10 octobre 2025 relatif au programme, aux épreuves et aux modalités d’organisation de l’examen civique (cité par la page officielle ci-dessus)',
    url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052381620',
  },
  jcsp: {
    label: 'Justice.fr (ministère de la Justice) : « Carte de séjour pluriannuelle, carte de résident : passer l’examen civique », mis à jour le 10 février 2026',
    url: 'https://www.justice.fr/fiche/carte-sejour-pluriannuelle-carte-resident-passer-lexamen-civique',
  },
  jnat: {
    label: 'Justice.fr : « Naturalisation française : passer l’examen civique », mis à jour le 15 avril 2026',
    url: 'https://www.justice.fr/fiche/naturalisation-francaise-passer-lexamen-civique',
  },
  sp: {
    label: 'Service-Public.fr : « Naturalisation française : comment passer l’examen civique ? », vérifié le 16 juillet 2026',
    url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F39426',
  },
  lfa: {
    label: 'CCI Paris Île-de-France, Le français des affaires (organisme agréé) : pages candidat de l’examen civique (inscription, passation, résultats, attestation, recours)',
    url: 'https://www.lefrancaisdesaffaires.fr/en/candidate/examen-civique/presentation/',
  },
  liste: {
    label: 'Ministère de l’Intérieur, Formation civique : liste officielle des questions de connaissance (CSP)',
    url: 'https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/',
  },
  spVpf: {
    label: 'Service-Public.fr : « Carte de séjour vie privée et familiale », vérifié le 6 novembre 2026 (taxes et timbre, achat, remise)',
    url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2209',
  },
  spRes: {
    label: 'Service-Public.fr : « Carte de résident de 10 ans », vérifié le 1er juillet 2026',
    url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2208',
  },
  spEtu: {
    label: 'Service-Public.fr : « Carte de séjour étudiant », vérifié le 1er août 2026',
    url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2231',
  },
  spRemb: {
    label: 'Service-Public.fr : « Remboursement d’un timbre fiscal électronique », vérifié le 3 novembre 2026',
    url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/R57169',
  },
  spCir: {
    label: 'Service-Public.fr : « Qu’est-ce que le contrat d’intégration républicaine (CIR) ? », vérifié le 26 juin 2026',
    url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F17048',
  },
  spPerm: {
    label: 'Service-Public.fr : « Carte de résident permanent d’un étranger en France », vérifié le 1er mai 2026',
    url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F11201',
  },
  spTimbre26: {
    label: 'Service-Public.fr, actualité : « Titre de séjour : hausse du montant du timbre fiscal », mise à jour le 12 mai 2026',
    url: 'https://www.service-public.gouv.fr/particuliers/actualites/A18881',
  },
  lfaAtt: {
    label: 'CCI Paris Île-de-France, Le français des affaires : « Examen civique, obtenir son attestation » et modèle d’attestation de résultats (décembre 2025)',
    url: 'https://www.lefrancaisdesaffaires.fr/candidat/examen-civique/attestation/',
  },
  immigration: {
    label: 'Ministère de l’Intérieur, site de l’immigration : programme de l’examen, questions de connaissance, livret du citoyen, charte des droits et devoirs',
    url: 'https://www.immigration.interieur.gouv.fr',
  },
};

export interface GuideSection {
  h2: string;
  paras: string[];
  list?: string[];
  /** Render the list as numbered steps. */
  ordered?: boolean;
  /** Render official sample questions from this theme as answer-reveal cards. */
  quiz?: Topic;
}

export interface Guide {
  id: string;
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: [string, string];
  lede: string;
  answer: string;
  facts: [string, string][];
  sections: GuideSection[];
  faq: [string, string][];
  /** Guide ids, then feature ids (qcm, mock-exam...) are resolved by the page. */
  related: string[];
  sources: (keyof typeof SOURCES)[];
  /** Show the « Dois-je passer l’examen civique ? » checker under the answer box. */
  checker?: boolean;
  /** Overrides GUIDES_UPDATED for guides written later: [ISO date, French label]. */
  updated?: [string, string];
}

const PREP: GuideSection = {
  h2: 'S’entraîner avec une application',
  paras: [
    'Nous éditons Examen Civique Prépa, une application d’entraînement indépendante, qui n’est pas affiliée au ministère de l’Intérieur. Elle propose 392 questions, des examens blancs de 40 questions en 45 minutes avec le seuil de 80 %, et fonctionne en français, anglais et arabe. Elle ne remplace pas les documents officiels, qu’il faut lire en premier.',
  ],
};

export const GUIDES: Guide[] = [
  {
    checker: true,
    id: 'examen-2026',
    slug: 'examen-civique-2026',
    name: 'Examen civique 2026',
    short: 'Qui doit le passer, le format, le seuil de 32 sur 40 et l’inscription.',
    metaTitle: 'Examen civique 2026 : qui doit le passer, format, 32/40 et inscription',
    metaDescription:
      'Examen civique 2026 : qui doit le passer, 40 QCM en 45 minutes, 32 bonnes réponses sur 40, validité et inscription. D’après le ministère de l’Intérieur.',
    keywords: ['examen civique', 'examen civique 2026', 'examen civique qui doit le passer', 'examen civique format', 'examen civique 40 questions', 'examen civique seuil de réussite', 'examen civique obligatoire'],
    h1: ['Examen civique 2026 :', 'ce qu’il faut savoir'],
    lede: 'Depuis le 1er janvier 2026, l’examen civique est exigé pour plusieurs demandes. Voici qui est concerné, comment il est fait et combien de bonnes réponses il faut.',
    answer:
      'Depuis le 1er janvier 2026, l’examen civique est exigé pour une première carte de séjour pluriannuelle (CSP) ou une première carte de résident (CR), et pour une demande de naturalisation ou de réintégration dans la nationalité française. Il comporte 40 questions à choix multiples, avec une bonne réponse sur quatre, dont 28 questions de connaissance et 12 mises en situation selon la page officielle. Il dure 45 minutes au maximum, se passe sur tablette ou ordinateur, et il faut au moins 32 bonnes réponses, soit 80 %. L’attestation de réussite n’a pas de durée de validité et l’examen peut être repassé autant de fois que nécessaire.',
    facts: [
      ['Exigé depuis', '1er janvier 2026'],
      ['Format', '40 questions à choix multiples, une bonne réponse sur quatre'],
      ['Questions', '28 de connaissance et 12 mises en situation (page officielle consacrée à la CSP et à la CR)'],
      ['Durée', '45 minutes au maximum'],
      ['Seuil de réussite', '32 bonnes réponses sur 40 (80 %)'],
      ['Support', 'Tablette ou ordinateur, dans un centre agréé'],
      ['Validité de l’attestation', 'Pas de durée de validité'],
      ['Organismes agréés', 'CCIP (Paris) et France Éducation international (FEI)'],
    ],
    sections: [
      {
        h2: 'Qui doit passer l’examen civique ?',
        paras: [
          'La réussite à l’examen civique est exigée dans deux grands cas. Le premier : un étranger majeur, signataire du contrat d’intégration républicaine (CIR), qui demande une première carte de séjour pluriannuelle (CSP) ou une première carte de résident (CR). Le second : une demande de naturalisation ou de réintégration dans la nationalité française. Dans les deux cas, l’exigence s’applique à partir du 1er janvier 2026.',
          'Plus de détails par situation : voir {{carte-resident|notre page sur l’examen civique pour la carte de résident et la CSP}}, et {{naturalisation|celle sur l’examen civique pour la naturalisation}}.',
        ],
        list: [
          'Pas concerné : le renouvellement d’une CSP ou d’une CR, pour lequel l’attestation n’est pas nécessaire.',
          'Pas concerné : les bénéficiaires de la protection internationale et certains ressortissants de pays tiers relevant d’accords bilatéraux, d’après la page officielle.',
          'Pas concerné : la demande de nationalité française par déclaration, d’après la fiche officielle sur la naturalisation.',
        ],
      },
      {
        h2: 'Comment l’examen est fait',
        paras: [
          'L’examen comprend 40 questions à choix multiples en français. Chaque question propose quatre réponses, dont une seule est juste. Selon la page officielle, 28 questions portent sur des connaissances et 12 sont des mises en situation. Le candidat dispose de 45 minutes au maximum et répond sur une tablette ou un ordinateur.',
          'Les questions portent sur les cinq thématiques de la formation civique. Le niveau de difficulté varie selon le titre visé, CSP ou CR.',
        ],
        list: [
          'Principes et valeurs de la République',
          'Système institutionnel et politique',
          'Droits et devoirs',
          'Histoire, géographie et culture',
          'Vivre dans la société française',
        ],
      },
      {
        h2: 'Le seuil de réussite : 32 bonnes réponses sur 40',
        paras: [
          'Pour réussir l’examen, il faut obtenir 32 bonnes réponses au minimum sur 40, soit 80 %. La page officielle que nous avons lue n’indique pas de seuil différent selon le titre visé ni pour la naturalisation. Si vous avez un doute pour votre situation, vérifiez sur le site du ministère.',
        ],
      },
      {
        h2: 'Attestation, validité et nouvelles tentatives',
        paras: [
          'L’attestation de réussite n’a pas de durée de validité, selon le ministère. L’attestation « mention CR » vaut attestation « mention CSP » lors du dépôt de la demande. Il est possible de passer l’examen à tout moment et autant de fois que nécessaire.',
        ],
      },
      {
        h2: 'S’inscrire et passer l’examen',
        paras: [
          'L’examen se passe dans un centre d’examen agréé, auprès de l’un des deux organismes agréés par le ministère : la CCIP (Paris) et France Éducation international (FEI). Les étapes, les organismes et ce que nous savons sur le tarif sont dans {{inscription|notre guide de l’inscription à l’examen civique}}.',
        ],
      },
      {
        h2: 'Se préparer gratuitement',
        paras: [
          'Le ministère indique que la préparation peut se faire de manière totalement gratuite. Sur le site de l’immigration, il publie le programme de l’examen, la liste des questions de connaissance, le livret du citoyen et la charte des droits et devoirs du citoyen français. {{livret|Notre page sur le livret du citoyen}} explique comment les utiliser ensemble.',
        ],
      },
      PREP,
    ],
    faq: [
      ['L’examen civique est-il obligatoire en 2026 ?', 'Oui, depuis le 1er janvier 2026, pour une première CSP ou une première carte de résident, et pour une demande de naturalisation ou de réintégration. Il n’est pas exigé pour un renouvellement ni, d’après la fiche officielle, pour une déclaration de nationalité.'],
      ['Combien de questions y a-t-il à l’examen civique ?', 'Quarante questions à choix multiples, avec une bonne réponse sur quatre. Selon la page officielle, 28 portent sur des connaissances et 12 sont des mises en situation.'],
      ['Combien de bonnes réponses faut-il ?', 'Au moins 32 sur 40, soit 80 %.'],
      ['Combien de temps dure l’examen civique ?', '45 minutes au maximum, sur tablette ou ordinateur.'],
      ['L’attestation de réussite expire-t-elle ?', 'Non. Selon le ministère, elle n’a pas de durée de validité.'],
      ['Peut-on repasser l’examen civique après un échec ?', 'Oui. D’après la page officielle, on peut le passer à tout moment et autant de fois que nécessaire.'],
    ],
    related: ['carte-resident', 'naturalisation', 'questions', 'resultat', 'dispense'],
    sources: ['fc', 'flyer', 'arrete', 'immigration'],
  },
  {
    id: 'naturalisation',
    slug: 'examen-civique-naturalisation',
    name: 'Examen civique et naturalisation',
    short: 'Obligatoire depuis 2026 avant de déposer une demande de naturalisation ou de réintégration.',
    metaTitle: 'Examen civique naturalisation : obligatoire depuis 2026, 32/40',
    metaDescription:
      'Examen civique et naturalisation : exigé depuis le 1er janvier 2026 avant la demande, pas pour une déclaration. 40 QCM en français, 45 minutes, 32 bonnes réponses.',
    keywords: ['examen civique naturalisation', 'examen civique naturalisation 2026', 'examen civique réintégration', 'naturalisation examen civique obligatoire', 'examen civique nationalité française'],
    h1: ['Examen civique et naturalisation :', 'ce qui change en 2026'],
    lede: 'Pour demander la naturalisation ou la réintégration dans la nationalité française, il faut désormais avoir réussi l’examen civique. Voici quand le passer et ce qu’il contient.',
    answer:
      'À compter du 1er janvier 2026, l’attestation de réussite à l’examen civique est exigée pour toute demande de naturalisation ou de réintégration dans la nationalité française. Il n’est pas nécessaire de le passer pour une demande de nationalité par déclaration. L’examen compte 40 questions à choix multiples en français, dure 45 minutes, porte sur les cinq thématiques de la formation civique, et il faut 32 bonnes réponses au minimum. Il se passe avant de déposer la demande, dans un centre d’examen agréé.',
    facts: [
      ['Exigé pour', 'Naturalisation et réintégration, à partir du 1er janvier 2026'],
      ['Pas exigé pour', 'La demande de nationalité par déclaration'],
      ['Quand le passer', 'Avant de déposer la demande'],
      ['Format', '40 questions à choix multiples, en français, 45 minutes'],
      ['Seuil', '32 bonnes réponses au minimum'],
      ['Où', 'Dans un centre d’examen agréé'],
    ],
    sections: [
      {
        h2: 'Quand passer l’examen : avant de déposer le dossier',
        paras: [
          'Le ministère de l’Intérieur précise que l’examen doit être passé avant de déposer la demande de naturalisation ou de réintégration, dans un centre d’examen agréé. L’attestation de réussite fait partie de ce que l’administration exige à partir du 1er janvier 2026.',
        ],
      },
      {
        h2: 'Naturalisation, réintégration ou déclaration : qui est concerné',
        paras: [
          'La fiche officielle distingue les voies d’accès à la nationalité. L’examen civique est exigé pour la naturalisation et la réintégration. Il n’est pas nécessaire si vous demandez la nationalité française par déclaration.',
          'Un arrêté du 30 décembre 2025 fixe aussi les modalités de dispense de production des justificatifs de maîtrise du français et de réussite à l’examen civique pour certains candidats. Nous n’en détaillons pas les cas ici : si vous pensez être concerné, lisez le texte sur Légifrance ou demandez à votre préfecture.',
        ],
      },
      {
        h2: 'Ce que contient l’examen',
        paras: [
          'L’examen comprend 40 questions à choix multiples, en français, avec deux types de questions : des questions de connaissance et des mises en situation. Il dure 45 minutes et il faut 32 bonnes réponses au minimum pour réussir. Les questions portent sur les cinq thématiques de la formation civique.',
          'Le ministère publie une liste de questions de connaissance propre à la mention naturalisation, sur le site de l’immigration. C’est le premier document à lire pour préparer l’examen. Elle compte 258 questions, plus que les listes CSP et carte de résident : elle ajoute notamment l’Union européenne, la géographie et des figures de la culture française. Nous l’avons corrigée en entier : {{nat-qa|les 258 questions naturalisation avec réponses}}, aussi en {{pdf|PDF gratuit}}.',
        ],
        list: [
          'Principes et valeurs de la République',
          'Système institutionnel et politique',
          'Droits et devoirs',
          'Histoire, géographie et culture',
          'Vivre dans la société française',
        ],
      },
      {
        h2: 'L’examen civique n’est pas la seule condition',
        paras: [
          'L’attestation est une pièce exigée en plus des autres conditions de la naturalisation, qui sont fixées par la loi et par l’administration. Cette page ne les traite pas : elle ne couvre que l’examen civique. Pour le reste de votre dossier, consultez le site officiel du ministère de l’Intérieur ou votre préfecture.',
        ],
      },
      {
        h2: 'S’inscrire et se préparer',
        paras: [
          'Les deux organismes agréés, la CCIP (Paris) et France Éducation international, organisent l’examen. {{inscription|Notre guide de l’inscription}} explique les étapes. Pour réviser, commencez par le livret du citoyen, la charte des droits et devoirs et la liste de questions publiées par le ministère : voir {{livret|notre page sur le livret du citoyen}}.',
        ],
      },
      PREP,
    ],
    faq: [
      ['L’examen civique est-il obligatoire pour la naturalisation ?', 'Oui, depuis le 1er janvier 2026, pour toute demande de naturalisation ou de réintégration dans la nationalité française.'],
      ['Faut-il passer l’examen civique pour une déclaration de nationalité ?', 'Non. D’après la fiche officielle du ministère, ce n’est pas nécessaire si vous demandez la nationalité française par déclaration.'],
      ['Quand passer l’examen civique avant la naturalisation ?', 'Avant de déposer la demande, dans un centre d’examen agréé.'],
      ['Combien de bonnes réponses faut-il pour la naturalisation ?', '32 bonnes réponses au minimum sur 40 questions, en 45 minutes.'],
      ['L’examen civique remplace-t-il le test de français ?', 'Non, ce sont deux exigences différentes. Cette page ne traite que de l’examen civique. Un arrêté du 30 décembre 2025 prévoit des dispenses pour certains candidats, à vérifier sur Légifrance ou en préfecture.'],
      ['Peut-on repasser l’examen civique ?', 'Selon la page officielle consacrée à l’examen, oui, à tout moment et autant de fois que nécessaire.'],
    ],
    related: ['examen-2026', 'dispense', 'questions', 'cir'],
    sources: ['flyer', 'fc', 'immigration'],
    updated: ['2026-11-26', '26 novembre 2026'],
  },
  {
    checker: true,
    id: 'carte-resident',
    slug: 'examen-civique-carte-de-resident',
    name: 'Examen civique pour la carte de résident et la CSP',
    short: 'Première CSP ou carte de résident : qui doit passer l’examen et quelle mention.',
    metaTitle: 'Examen civique carte de résident et CSP : qui, quand, quelle mention',
    metaDescription:
      'Examen civique pour une première CSP ou carte de résident : qui est concerné, mention CSP ou CR, renouvellement exempté, 32 bonnes réponses sur 40.',
    keywords: ['examen civique carte de résident', 'examen civique carte de séjour pluriannuelle', 'examen civique csp', 'examen civique titre de séjour', 'examen civique cir', 'examen civique mention cr'],
    h1: ['Examen civique pour la carte de résident', 'et la CSP'],
    lede: 'Une première carte de séjour pluriannuelle ou une première carte de résident demande désormais l’examen civique. Voici qui doit le passer, quelle mention choisir et ce qui est exempté.',
    answer:
      'Depuis le 1er janvier 2026, tout étranger majeur signataire du contrat d’intégration républicaine (CIR) qui demande une première carte de séjour pluriannuelle (CSP) ou une première carte de résident (CR) doit justifier de la réussite à l’examen civique. L’attestation n’est pas nécessaire pour un renouvellement. L’attestation « mention CR » vaut attestation « mention CSP » lors du dépôt de la demande dans l’ANEF. Le niveau de difficulté des questions varie selon le titre visé, et il faut 32 bonnes réponses sur 40.',
    facts: [
      ['Concerne', 'Première CSP ou première CR, pour un étranger majeur signataire du CIR'],
      ['Depuis le', '1er janvier 2026'],
      ['Renouvellement', 'Attestation non nécessaire'],
      ['Mentions', 'CSP et CR, avec un niveau de difficulté qui varie selon le titre'],
      ['Équivalence', 'La mention CR vaut mention CSP au dépôt de la demande dans l’ANEF'],
      ['Seuil', '32 bonnes réponses sur 40 (80 %)'],
    ],
    sections: [
      {
        h2: 'Qui doit passer l’examen civique pour un titre de séjour',
        paras: [
          'Le ministère de l’Intérieur indique que, à partir du 1er janvier 2026, l’examen civique est exigé de tout étranger majeur, signataire du contrat d’intégration républicaine (CIR), qui souhaite une première carte de séjour pluriannuelle (CSP) ou une première carte de résident (CR).',
        ],
      },
      {
        h2: 'Qui n’est pas concerné',
        paras: [
          'Le ministère précise que certains étrangers ne sont pas concernés par l’examen civique.',
        ],
        list: [
          'Le renouvellement d’une CSP ou d’une CR : l’attestation de réussite n’est pas nécessaire.',
          'Les bénéficiaires de la protection internationale.',
          'Certains ressortissants de pays tiers relevant d’accords bilatéraux.',
        ],
      },
      {
        h2: 'CSP ou CR : quelle mention de l’examen',
        paras: [
          'L’examen existe avec une mention CSP et une mention CR. Le niveau de difficulté des questions varie selon le titre visé. L’attestation « mention CR » vaut attestation « mention CSP » lors du dépôt de la demande dans l’ANEF, l’Administration numérique des étrangers en France. Si vous visez la carte de résident, la mention CR couvre donc aussi la CSP.',
          'Le seuil de réussite est de 32 bonnes réponses sur 40 : la page officielle n’indique pas de seuil distinct selon la mention.',
        ],
      },
      {
        h2: 'Quand passer l’examen',
        paras: [
          'L’attestation est demandée lors du dépôt de la demande dans l’ANEF. Il faut donc avoir réussi l’examen avant de déposer la demande. Elle n’a pas de durée de validité, et l’examen peut être repassé à tout moment et autant de fois que nécessaire.',
        ],
      },
      {
        h2: 'Format de l’examen',
        paras: [
          'Quarante questions à choix multiples, une bonne réponse sur quatre, 45 minutes au maximum sur tablette ou ordinateur, avec 28 questions de connaissance et 12 mises en situation. Le détail complet est dans {{examen-2026|notre page sur l’examen civique 2026}}.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Qui doit passer l’examen civique pour une carte de résident ?', 'Tout étranger majeur, signataire du contrat d’intégration républicaine, qui demande une première carte de résident, depuis le 1er janvier 2026.'],
      ['L’examen civique est-il demandé pour le renouvellement d’une CSP ou d’une carte de résident ?', 'Non. L’attestation de réussite n’est pas nécessaire pour un renouvellement.'],
      ['Quelle différence entre la mention CSP et la mention CR ?', 'Le niveau de difficulté des questions varie selon le titre visé. L’attestation mention CR vaut attestation mention CSP lors du dépôt de la demande dans l’ANEF.'],
      ['Les réfugiés doivent-ils passer l’examen civique ?', 'Le ministère indique que les bénéficiaires de la protection internationale ne sont pas concernés par l’examen civique.'],
      ['Que signifie ANEF ?', 'Administration numérique des étrangers en France, la plateforme où l’on dépose la demande de titre de séjour.'],
      ['Combien de bonnes réponses faut-il ?', '32 sur 40, soit 80 %.'],
    ],
    related: ['renouvellement-cr', 'examen-2026', 'dispense', 'questions', 'centre'],
    sources: ['fc', 'immigration'],
  },
  {
    id: 'inscription',
    slug: 'inscription-examen-civique',
    name: 'Inscription à l’examen civique',
    short: 'Organismes agréés, test-civique.fr, centres et ce que l’on sait du tarif.',
    metaTitle: 'Inscription à l’examen civique : test-civique.fr, CCIP et centres agréés',
    metaDescription:
      'Comment s’inscrire à l’examen civique : les deux organismes agréés (CCIP et France Éducation international), test-civique.fr, les étapes et le tarif à vérifier.',
    keywords: ['inscription examen civique', 'test civique', 'test-civique.fr', 'examen civique inscription', 's’inscrire examen civique', 'examen civique numéro agdref'],
    h1: ['Inscription à l’examen civique :', 'organismes, étapes et tarif'],
    lede: 'L’examen civique se passe auprès de deux organismes agréés, dans des centres d’examen. Voici comment vous inscrire, et ce que nous ne pouvons pas vous dire sur le prix.',
    answer:
      'L’examen civique se passe dans un centre d’examen agréé, auprès de l’un des deux organismes agréés par le ministère de l’Intérieur : la CCIP (Paris) et France Éducation international (FEI). Pour France Éducation international, l’inscription se fait en ligne sur test-civique.fr. La page officielle que nous avons lue ne donne pas le tarif : vérifiez-le sur le site de l’organisme avant de réserver. Vous pouvez repasser l’examen autant de fois que nécessaire.',
    facts: [
      ['Organismes agréés', 'CCIP (Paris) et France Éducation international (FEI)'],
      ['Inscription FEI', 'En ligne, sur test-civique.fr'],
      ['Inscription CCIP', 'Sur le site de la CCIP, qui liste ses centres'],
      ['Où', 'Dans un centre d’examen agréé'],
      ['Durée', '45 minutes au maximum, sur tablette ou ordinateur'],
      ['Tarif', 'Non indiqué sur la page officielle consultée : à vérifier auprès de l’organisme'],
    ],
    sections: [
      {
        h2: 'Les deux organismes agréés',
        paras: [
          'Le ministère de l’Intérieur a agréé deux organismes pour organiser l’examen civique : la CCIP, à Paris, et France Éducation international (FEI). Chacun publie la liste de ses centres de passation. Pour FEI, l’inscription se fait en ligne via test-civique.fr. Pour la CCIP, passez par son site.',
        ],
      },
      {
        h2: 'Les étapes pour s’inscrire',
        paras: ['Les étapes, dans l’ordre :'],
        ordered: true,
        list: [
          'Vérifiez que vous êtes concerné : première CSP ou carte de résident, naturalisation ou réintégration (voir {{examen-2026|notre page sur l’examen civique 2026}}).',
          'Choisissez l’organisme et un centre d’examen agréé qui vous convient.',
          'Inscrivez-vous sur le site de l’organisme : test-civique.fr pour FEI, le site de la CCIP pour la CCIP.',
          'Passez l’examen en centre, sur tablette ou ordinateur : 40 questions, 45 minutes au maximum.',
          'Conservez l’attestation de réussite : elle n’a pas de durée de validité.',
        ],
      },
      {
        h2: 'Combien coûte l’examen civique ?',
        paras: [
          'La page officielle du ministère que nous avons lue ne précise pas le tarif de l’examen. Nous préférons donc ne pas donner de chiffre. Le prix, les dates et les justificatifs demandés sont indiqués par chaque organisme au moment de l’inscription. Le ministère indique en revanche que la préparation peut se faire gratuitement. {{prix|Notre page sur le prix}} explique qui fixe le tarif et ce qui est remboursé, et {{centre|notre page sur les centres}} donne les deux outils de recherche officiels.',
        ],
      },
      {
        h2: 'Passez uniquement par les organismes agréés',
        paras: [
          'Seuls les organismes agréés par le ministère organisent l’examen. Comme précaution, inscrivez-vous directement sur les sites que le ministère indique, et méfiez-vous des intermédiaires qui vendent des places ou des attestations.',
        ],
      },
      {
        h2: 'Après l’inscription : se préparer',
        paras: [
          'Le ministère publie sur son site le programme de l’examen, la liste des questions de connaissance, le livret du citoyen et la charte des droits et devoirs du citoyen français. {{livret|Notre page sur le livret du citoyen}} explique comment les utiliser.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Comment s’inscrire à l’examen civique ?', 'Auprès de l’un des deux organismes agréés : la CCIP (Paris) ou France Éducation international. Pour FEI, l’inscription se fait en ligne sur test-civique.fr.'],
      ['Quel est le prix de l’examen civique ?', 'La page officielle que nous avons lue ne donne pas le tarif. Vérifiez-le sur le site de l’organisme au moment de l’inscription.'],
      ['Où passer l’examen civique ?', 'Dans un centre d’examen agréé. Chaque organisme, la CCIP et FEI, publie la liste de ses centres.'],
      ['Qu’est-ce que test-civique.fr ?', 'C’est le site d’inscription en ligne de France Éducation international pour l’examen civique, d’après le ministère de l’Intérieur.'],
      ['Peut-on passer l’examen civique chez soi ?', 'Le ministère indique que l’examen se passe dans un centre d’examen agréé, sur tablette ou ordinateur.'],
      ['Peut-on repasser l’examen en cas d’échec ?', 'Oui, à tout moment et autant de fois que nécessaire, d’après la page officielle.'],
    ],
    related: ['examen-2026', 'prix', 'centre', 'livret'],
    sources: ['fc', 'flyer'],
  },
  {
    id: 'livret',
    slug: 'livret-du-citoyen',
    name: 'Livret du citoyen',
    short: 'Le document officiel pour préparer l’examen civique, et comment l’utiliser.',
    metaTitle: 'Livret du citoyen : document officiel et comment l’utiliser pour l’examen civique',
    metaDescription:
      'Le livret du citoyen est une ressource officielle pour préparer l’examen civique. Où le trouver, avec quels autres documents l’utiliser et comment réviser par thématique.',
    keywords: ['livret du citoyen', 'livret citoyen', 'livret de citoyen', 'livret du citoyen naturalisation', 'livret du citoyen pdf', 'le livret du citoyen examen civique'],
    h1: ['Livret du citoyen :', 'comment l’utiliser pour l’examen civique'],
    lede: 'Le livret du citoyen fait partie des documents officiels pour préparer l’examen civique. Voici où le trouver, à quoi il sert avec les autres documents, et comment s’organiser.',
    answer:
      'Le livret du citoyen est une ressource officielle du ministère de l’Intérieur pour préparer l’examen civique. Avec la charte des droits et devoirs du citoyen français, le programme de l’examen et la liste des questions de connaissance, il est à retrouver sur le site immigration.interieur.gouv.fr. Plusieurs versions circulent sur internet : téléchargez-le sur le site officiel et regardez sa date. Cette page explique comment l’utiliser, sans reproduire son contenu.',
    facts: [
      ['Qui le publie', 'Le ministère de l’Intérieur'],
      ['Où le trouver', 'Sur le site immigration.interieur.gouv.fr'],
      ['À utiliser avec', 'La charte des droits et devoirs, le programme et la liste des questions de connaissance'],
      ['Thématiques de l’examen', 'Cinq, de la formation civique'],
      ['Coût', 'Préparation possible gratuitement, selon le ministère'],
    ],
    sections: [
      {
        h2: 'Ce qu’est le livret du citoyen',
        paras: [
          'Le livret du citoyen est un document publié par le ministère de l’Intérieur à destination des personnes qui préparent l’examen civique. Le ministère le cite, avec trois autres documents, parmi les ressources de préparation disponibles sur son site. Nous ne reproduisons pas son contenu ici et nous ne le résumons pas : pour connaître son contenu exact, lisez la version officielle.',
        ],
      },
      {
        h2: 'Les quatre documents officiels à avoir sous la main',
        paras: ['Le ministère de l’Intérieur met à disposition quatre ressources pour se préparer :'],
        list: [
          'Le livret du citoyen.',
          'La charte des droits et devoirs du citoyen français.',
          'Le programme de l’examen.',
          'La liste des questions de connaissance, qui existe aussi dans une version propre à la naturalisation.',
        ],
      },
      {
        h2: 'Quelle version du livret télécharger',
        paras: [
          'Des anciennes versions du livret continuent de circuler en ligne. Pour être sûr de réviser le bon texte, téléchargez-le sur le site officiel du ministère et regardez la date de publication. Ne payez jamais pour obtenir le livret : c’est un document public.',
        ],
      },
      {
        h2: 'Un plan de révision par thématique',
        paras: [
          'L’examen porte sur cinq thématiques. Une méthode simple est de prendre une thématique à la fois, de lire la partie correspondante du livret, puis de vérifier avec les questions de connaissance publiées par le ministère. Ce plan est un conseil pratique, pas une règle officielle.',
        ],
        list: [
          'Principes et valeurs de la République',
          'Système institutionnel et politique',
          'Droits et devoirs',
          'Histoire, géographie et culture',
          'Vivre dans la société française',
        ],
      },
      {
        h2: 'Ce que le livret ne remplace pas',
        paras: [
          'L’examen comprend 12 mises en situation en plus des questions de connaissance, d’après la page officielle. Il faut aussi s’habituer au format : des questions à choix multiples, quatre réponses, 45 minutes pour 40 questions, et 32 bonnes réponses au minimum. Lire ne suffit donc pas : il faut s’entraîner à répondre dans le temps.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Où télécharger le livret du citoyen ?', 'Sur le site du ministère de l’Intérieur consacré à l’immigration, immigration.interieur.gouv.fr, avec la charte des droits et devoirs, le programme de l’examen et la liste des questions de connaissance.'],
      ['Le livret du citoyen est-il gratuit ?', 'Oui, c’est un document public du ministère. Le ministère indique que la préparation à l’examen peut se faire de manière totalement gratuite.'],
      ['Le livret du citoyen suffit-il pour réussir l’examen civique ?', 'C’est une ressource officielle de préparation, mais l’examen contient aussi des mises en situation et se passe en 45 minutes. Il faut aussi s’entraîner sur des questions.'],
      ['Y a-t-il un livret spécial pour la naturalisation ?', 'Le ministère publie une liste de questions de connaissance propre à la naturalisation. Consultez le site officiel pour les documents à jour.'],
      ['Quelle est la version la plus récente du livret ?', 'Regardez la date sur le document téléchargé depuis le site officiel du ministère. D’anciennes versions circulent en ligne.'],
    ],
    related: ['questions', 'examen-2026', 'naturalisation'],
    sources: ['immigration', 'fc', 'flyer'],
  },
  // ---- Wave 2, 2026-11-26. Volumes: Google Keyword Planner, France, French. SERP read the same day: the top results are
  // prep sites (prepacivique.fr, integrationfrance.fr, testciviquefrance.fr, franceaccueil.com, digischool.fr). Gaps we fill:
  // they quote prices (70 €, 90 €, 60-150 €) that no official page gives; none publishes the official questions with the right
  // answer AND a short explanation per question; few cite justice.fr / service-public.fr / the CCIP candidate pages by name.
  {
    // "examen civique questions" 1000, "test examen civique gratuit" 480 (medium), "examen civique pdf" 480. "qcm examen civique"
    // stays on the qcm feature page, which this page links to.
    id: 'questions',
    slug: 'questions-examen-civique',
    name: 'Questions de l’examen civique',
    short: '40 questions officielles avec la bonne réponse et une explication, par thème.',
    metaTitle: 'Questions examen civique 2026 : 40 questions officielles corrigées',
    metaDescription:
      'Test gratuit : 40 questions officielles de l’examen civique (liste CSP), avec la bonne réponse et une explication courte, classées par thème.',
    keywords: ['examen civique questions', 'questions examen civique', 'test examen civique gratuit', 'examen civique questions réponses', 'questions officielles examen civique', 'examen civique pdf'],
    h1: ['Questions de l’examen civique :', '40 questions officielles corrigées'],
    lede: 'Le ministère publie la liste des questions de connaissance, mais pas les réponses. Voici 40 questions de la liste officielle, avec la bonne réponse et une explication. Essayez de répondre avant d’ouvrir la correction.',
    answer:
      'Le ministère de l’Intérieur publie une liste officielle de questions de connaissance pour chaque mention : carte de séjour pluriannuelle (CSP), carte de résident (CR) et naturalisation. Il ne publie pas de corrigé. À l’examen, 40 questions à choix multiples sont tirées de ces thèmes, avec des questions de connaissance et des mises en situation, et il faut 32 bonnes réponses en 45 minutes. Cette page reprend 40 questions de la liste CSP, 8 par thème, avec notre correction.',
    facts: [
      ['Questions sur cette page', '40, tirées mot pour mot de la liste officielle CSP'],
      ['Corrigé', 'Rédigé par nous : le ministère ne publie pas les réponses'],
      ['À l’examen', '40 questions, 4 choix, une seule bonne réponse'],
      ['Seuil', '32 bonnes réponses sur 40 (80 %)'],
      ['Temps', '45 minutes au maximum'],
      ['Mises en situation', 'Pas publiées par le ministère : entraînez-vous avec des cas pratiques'],
    ],
    sections: [
      {
        h2: 'Comment utiliser ces questions',
        paras: [
          'Pour un examen blanc complet et chronométré, faites {{test|notre test gratuit de 40 questions}}. Ici, lisez la question et les quatre propositions, choisissez votre réponse, puis ouvrez « Voir la réponse ». Notez les questions ratées et revenez-y le lendemain. Pour vous mettre dans les conditions de l’examen, visez environ une minute par question : 40 questions en 45 minutes laissent peu de temps pour hésiter.',
          'Les questions ci-dessous viennent de la liste CSP. La liste CR contient d’autres questions, souvent plus détaillées, et la naturalisation a sa propre liste : voir {{carte-resident|notre page CSP et carte de résident}} et {{naturalisation|notre page sur la naturalisation}}.',
        ],
      },
      { h2: 'Principes et valeurs de la République', paras: ['Devise, symboles, laïcité, égalité entre les femmes et les hommes : ce thème revient souvent dans les mises en situation aussi.'], quiz: 'principes' },
      { h2: 'Système institutionnel et politique', paras: ['Qui fait la loi, qui la fait appliquer, qui juge : retenez le rôle de chaque pouvoir plutôt que des noms de personnes.'], quiz: 'institutions' },
      { h2: 'Droits et devoirs', paras: ['Les grands textes (Constitution, Déclaration de 1789) et les libertés fondamentales, avec leurs limites.'], quiz: 'droits' },
      { h2: 'Histoire, géographie et culture', paras: ['Des dates et des personnages clés. Apprenez-les dans l’ordre, en frise : c’est plus facile que des dates isolées.'], quiz: 'histoire' },
      { h2: 'Vivre dans la société française', paras: ['Numéros d’urgence, travail, famille, démarches : des questions très pratiques, souvent posées aussi en mise en situation.'], quiz: 'societe' },
      {
        h2: 'Où trouver toutes les questions officielles',
        paras: [
          'Les listes complètes sont publiées sur le site Formation civique du ministère de l’Intérieur, une par mention. Elles contiennent les questions, sans les réponses. Nous les avons corrigées en entier : {{csp-qa|toutes les questions CSP avec réponses}} et {{cr-qa|toutes les questions carte de résident avec réponses}} et {{nat-qa|toutes les questions naturalisation avec réponses}}. Méfiez-vous des fichiers PDF vendus en ligne : les listes sont publiques et gratuites, et certains sites mélangent questions officielles et questions inventées.',
          'Les mises en situation, elles, ne sont pas publiées. Elles décrivent une situation de la vie quotidienne et demandent la bonne attitude. Pour s’y préparer, il faut des cas pratiques : voir {{examen-2026|notre page sur le format de l’examen}}.',
        ],
      },
      {
        h2: 'S’entraîner avec une application',
        paras: [
          'Nous éditons Examen Civique Prépa, une application d’entraînement indépendante, qui n’est pas affiliée au ministère de l’Intérieur. Elle propose 392 questions : 368 questions de connaissance issues des listes officielles et 24 mises en situation rédigées par nous, avec des examens blancs de 40 questions en 45 minutes et le seuil de 80 %, en français, anglais et arabe. Les questions ratées reviennent jusqu’à ce que vous les sachiez.',
        ],
      },
    ],
    faq: [
      ['Où trouver les questions de l’examen civique ?', 'Sur le site Formation civique du ministère de l’Intérieur, qui publie une liste officielle de questions de connaissance par mention (CSP, CR, naturalisation).'],
      ['Le ministère publie-t-il les réponses ?', 'Non. Les listes officielles contiennent les questions, sans corrigé. Les réponses de cette page sont rédigées par nous.'],
      ['Combien de questions y a-t-il à l’examen ?', '40 questions à choix multiples : des questions de connaissance et des mises en situation. Il faut 32 bonnes réponses en 45 minutes.'],
      ['Les mises en situation sont-elles publiées ?', 'Non, seules les questions de connaissance sont publiées. Les mises en situation se préparent avec des cas pratiques.'],
      ['Y a-t-il des points négatifs ?', 'Non. Une mauvaise réponse ne retire pas de point, d’après l’organisme agréé CCIP. Répondez donc à toutes les questions.'],
      ['Existe-t-il un PDF officiel des questions ?', 'Les listes officielles sont publiées gratuitement par le ministère. Ne payez pas pour un PDF : vérifiez toujours que les questions viennent de la liste officielle.'],
    ],
    related: ['examen-2026', 'carte-resident', 'naturalisation', 'resultat'],
    sources: ['liste', 'fc', 'lfa'],
    updated: ['2026-11-26', '26 novembre 2026'],
  },
  {
    // "examen civique prix" 1600/mo, no page of ours targeted it before.
    id: 'prix',
    slug: 'prix-examen-civique',
    name: 'Prix de l’examen civique',
    short: 'Qui fixe le tarif, pourquoi il varie d’un centre à l’autre, et ce qui n’est pas remboursé.',
    metaTitle: 'Prix de l’examen civique 2026 : qui fixe le tarif et ce qu’il faut vérifier',
    metaDescription:
      'Prix de l’examen civique : le tarif est fixé par chaque centre agréé, selon les recommandations du ministère. Remboursement, repassage, pièges à éviter.',
    keywords: ['examen civique prix', 'prix examen civique', 'tarif examen civique', 'examen civique tarif', 'combien coûte l’examen civique', 'examen civique coût'],
    h1: ['Prix de l’examen civique :', 'ce que disent les sources officielles'],
    lede: 'Vous lirez en ligne 70 €, 90 € ou « entre 60 et 150 € ». Aucune page officielle que nous avons lue ne donne de prix unique. Voici ce qui est sûr, et comment connaître le vrai tarif avant de payer.',
    answer:
      'Il n’existe pas de prix unique publié par l’État pour l’examen civique. Selon la CCI Paris Île-de-France, l’un des deux organismes agréés, les frais d’inscription sont fixés par chaque centre d’examen, selon les recommandations du ministère de l’Intérieur, et peuvent varier d’un centre à l’autre. Le tarif exact s’affiche au moment de l’inscription. L’inscription est ferme : les frais ne sont pas remboursés, sauf absence justifiée. Chaque nouvelle tentative est une nouvelle inscription.',
    facts: [
      ['Qui fixe le prix', 'Le centre d’examen, selon les recommandations du ministère'],
      ['Prix unique officiel', 'Aucun sur les pages officielles lues le 26 novembre 2026'],
      ['Où voir le tarif', 'Sur la page du centre, au moment de l’inscription'],
      ['Remboursement', 'Non, sauf absence justifiée (maladie, avec justificatif)'],
      ['Repasser l’examen', 'Possible autant de fois que voulu, une nouvelle inscription à chaque fois'],
      ['Préparation', 'Possible gratuitement avec les documents du ministère'],
    ],
    sections: [
      {
        h2: 'Pourquoi vous trouvez plusieurs prix en ligne',
        paras: [
          'Les fiches officielles de Justice.fr et de Service-Public.fr expliquent qui doit passer l’examen, son format et le seuil de 32 sur 40, mais ne donnent pas de montant. La page candidat de la CCI Paris Île-de-France précise que les frais sont fixés par le centre de passation, selon les recommandations du ministère, et que les tarifs peuvent varier d’un centre à l’autre.',
          'Les chiffres que l’on lit sur les sites de préparation viennent donc de centres précis ou d’articles de presse. Ils peuvent être justes pour un centre et faux pour un autre. Nous ne donnons pas de chiffre : le seul tarif qui compte est celui affiché par votre centre au moment de payer.',
        ],
      },
      {
        h2: 'Comment connaître le vrai tarif',
        paras: ['Avant de payer, dans l’ordre :'],
        ordered: true,
        list: [
          'Cherchez un centre agréé avec l’outil de la CCIP ou celui de France Éducation international (voir {{centre|notre page sur les centres}}).',
          'Choisissez la bonne mention : CSP, carte de résident ou naturalisation. Une attestation CR vaut aussi pour une demande de CSP.',
          'Regardez le prix affiché par le centre pour cette mention et cette date.',
          'Lisez les conditions d’annulation avant de valider : l’inscription est ferme.',
        ],
      },
      {
        h2: 'Annulation, absence et remboursement',
        paras: [
          'Selon la CCIP, l’inscription est définitive et les frais ne sont pas remboursables. En cas d’absence justifiée, par exemple une maladie avec un justificatif, le centre peut proposer une nouvelle inscription sans frais. Une absence non justifiée ou un désistement ne donne lieu à aucun remboursement.',
          'Si un problème technique important survient pendant l’épreuve, un recours est possible dans les 30 jours suivant la date de l’attestation. S’il est reconnu, l’examen est repassé gratuitement (voir {{resultat|notre page sur les résultats}}).',
        ],
      },
      {
        h2: 'Le vrai coût, c’est l’échec',
        paras: [
          'On peut repasser l’examen autant de fois qu’on le souhaite, avec un jour d’attente entre deux tentatives, mais chaque tentative est une nouvelle inscription payante. La façon la plus sûre de limiter la dépense est donc d’arriver prêt : connaître la liste officielle des questions et s’entraîner au format, 40 questions en 45 minutes.',
          'Pour vous tester gratuitement, commencez par {{questions|nos 40 questions officielles corrigées}}.',
        ],
      },
      {
        h2: 'Méfiez-vous des intermédiaires',
        paras: [
          'Seuls les centres agréés par le ministère, via la CCIP et France Éducation international, organisent l’examen. Personne ne peut vendre une attestation ou une place garantie. Selon Justice.fr, une fraude ou une tentative de fraude interdit de passer l’examen pendant 2 ans.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Combien coûte l’examen civique ?', 'Il n’y a pas de prix unique officiel. Le tarif est fixé par chaque centre agréé, selon les recommandations du ministère, et s’affiche à l’inscription.'],
      ['Pourquoi les prix varient-ils ?', 'Parce que chaque centre de passation fixe ses frais, dans le cadre des recommandations du ministère de l’Intérieur, d’après la CCIP.'],
      ['L’examen civique est-il remboursé en cas d’absence ?', 'Non, sauf absence justifiée avec un justificatif : le centre peut alors proposer une nouvelle date sans frais.'],
      ['Faut-il payer à nouveau pour repasser l’examen ?', 'Oui, chaque tentative est une nouvelle inscription. Il faut attendre un jour entre deux tentatives.'],
      ['La préparation est-elle payante ?', 'Non, pas obligatoirement : le ministère publie gratuitement le livret du citoyen, le programme et les listes de questions.'],
    ],
    related: ['inscription', 'centre', 'timbre', 'questions'],
    sources: ['lfa', 'jcsp', 'sp'],
    updated: ['2026-11-26', '26 novembre 2026'],
  },
  {
    // "examen civique centre" 260/mo; the inscription page keeps "inscription".
    id: 'centre',
    slug: 'centre-examen-civique',
    name: 'Centres d’examen civique',
    short: 'Trouver un centre agréé CCIP ou FEI, passer l’examen depuis l’étranger, le jour J.',
    metaTitle: 'Centre examen civique : trouver un centre agréé (CCIP, FEI) près de chez vous',
    metaDescription:
      'Où passer l’examen civique : les deux outils officiels pour trouver un centre agréé CCIP ou France Éducation international, et le jour de l’examen.',
    keywords: ['examen civique centre', 'centre examen civique', 'centre agréé examen civique', 'où passer l’examen civique', 'examen civique près de chez moi', 'centre examen civique paris'],
    h1: ['Centres d’examen civique :', 'comment trouver le vôtre'],
    lede: 'L’examen civique ne se passe que dans un centre agréé. Deux outils officiels permettent de trouver le plus proche. Voici lesquels, et comment se passe le jour de l’examen.',
    answer:
      'L’examen civique se passe dans un centre agréé par le ministère de l’Intérieur, rattaché à l’un des deux organismes habilités : la CCI Paris Île-de-France (CCIP, « Le français des affaires ») ou France Éducation international (FEI). Chacun a son outil de recherche de centres. Si vous vivez à l’étranger et demandez la naturalisation, renseignez-vous auprès d’un institut français, d’une alliance française ou du consulat. Le jour J, venez avec une pièce d’identité valide.',
    facts: [
      ['Organismes', 'CCIP (Le français des affaires) et France Éducation international'],
      ['Trouver un centre CCIP', 'francais.cci-paris-idf.fr, rubrique candidat'],
      ['Trouver un centre FEI', 'france-education-international.fr, carte des centres'],
      ['Depuis l’étranger', 'Institut français, alliance française ou consulat'],
      ['À apporter', 'Pièce d’identité valide (titre de séjour accepté)'],
      ['Interdit', 'Téléphone allumé, objets connectés, documents'],
    ],
    sections: [
      {
        h2: 'Les deux outils officiels de recherche',
        paras: [
          'Justice.fr renvoie vers deux outils, un par organisme. Les centres de la CCIP se trouvent sur francais.cci-paris-idf.fr (espace candidat, produit examen civique). Ceux de France Éducation international sont sur la carte des centres d’examen de france-education-international.fr, filtrée sur l’examen civique. Faites les deux recherches : selon votre ville, le centre le plus proche ou la date la plus rapide peut venir de l’un ou de l’autre.',
          'Les centres agréés sont souvent des écoles de langue, des universités, des CCI ou des alliances françaises, déjà centres de tests de français.',
        ],
      },
      {
        h2: 'Choisir la bonne mention avant de réserver',
        paras: [
          'Au moment de l’inscription, le centre vous demande la mention : carte de séjour pluriannuelle (CSP), carte de résident (CR) ou naturalisation. Choisissez celle de votre démarche. Selon Justice.fr, une attestation obtenue avec la mention CR vaut aussi pour une demande de CSP. Pour la CSP et la CR, gardez votre numéro AGDREF (numéro d’étranger) sous la main : la CCIP le demande.',
        ],
      },
      {
        h2: 'Vous vivez à l’étranger',
        paras: [
          'Pour une demande de naturalisation déposée depuis l’étranger, Justice.fr et Service-Public.fr conseillent de contacter un institut français, une alliance française ou les autorités consulaires de votre pays de résidence pour savoir où passer l’examen.',
        ],
      },
      {
        h2: 'Le jour de l’examen',
        paras: ['D’après les consignes de la CCIP :'],
        list: [
          'Apportez une pièce d’identité valide : titre de séjour pour les étrangers, passeport ou carte d’identité pour les ressortissants de l’Union européenne.',
          'Vous confirmez vos informations personnelles et le surveillant prend une photo : elles figurent sur l’attestation.',
          'Téléphone et objets connectés éteints, aucun document ni aide autorisé.',
          'L’épreuve se fait sur ordinateur ou tablette : 40 questions, 45 minutes au maximum.',
        ],
      },
      {
        h2: 'Après l’examen',
        paras: [
          'Le résultat arrive par e-mail, sans attestation papier : voir {{resultat|notre page sur les résultats et l’attestation}}. Pour le tarif, qui change selon le centre, voir {{prix|notre page sur le prix}}.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Où passer l’examen civique ?', 'Dans un centre agréé rattaché à la CCIP ou à France Éducation international. Chaque organisme a un outil de recherche de centres.'],
      ['Peut-on passer l’examen civique en ligne, chez soi ?', 'Non. L’examen se passe en centre agréé, sur ordinateur ou tablette, sous surveillance.'],
      ['Peut-on choisir un centre dans une autre ville ?', 'Les pages officielles ne l’interdisent pas : vous choisissez le centre au moment de l’inscription.'],
      ['Que faut-il apporter le jour de l’examen ?', 'Une pièce d’identité valide. Le titre de séjour est accepté pour les étrangers.'],
      ['Je vis à l’étranger, où passer l’examen pour la naturalisation ?', 'Renseignez-vous auprès d’un institut français, d’une alliance française ou du consulat, selon Justice.fr et Service-Public.fr.'],
    ],
    related: ['inscription', 'prix', 'resultat', 'examen-2026'],
    sources: ['jcsp', 'jnat', 'sp', 'lfa'],
    updated: ['2026-11-26', '26 novembre 2026'],
  },
  {
    // "examen civique résultat" 210/mo + GSC: "examen civique durée de validité" #11, "combien de points" #11.
    id: 'resultat',
    slug: 'resultat-examen-civique',
    name: 'Résultat et attestation de l’examen civique',
    short: 'Délai des résultats, attestation numérique, validité, échec et recours.',
    metaTitle: 'Résultat examen civique : délai, attestation, validité et que faire si échec',
    metaDescription:
      'Résultat de l’examen civique : délai de 24 à 48 h ouvrées, attestation numérique sans date de fin, 32/40 pour réussir, que faire après un échec.',
    keywords: ['examen civique résultat', 'résultat examen civique', 'examen civique résultat délai', 'examen civique validité', 'examen civique échec', 'repasser examen civique', 'examen civique combien de points'],
    h1: ['Résultat de l’examen civique :', 'attestation, validité, échec'],
    lede: 'Vous venez de passer l’examen civique, ou vous allez le passer. Voici quand arrive le résultat, à quoi ressemble l’attestation, combien de temps elle vaut et ce qu’on peut faire après un échec.',
    answer:
      'Il faut 32 bonnes réponses sur 40 pour réussir l’examen civique, sans point négatif. Selon la CCIP, le résultat est envoyé par e-mail dans les 24 à 48 heures ouvrées après l’examen, avec un lien vers un coffre-fort numérique où télécharger l’attestation : il n’y a pas d’attestation papier. D’après Justice.fr, l’attestation de réussite n’a pas de durée de validité. En cas d’échec, on peut repasser l’examen autant de fois que voulu, avec un jour d’attente entre deux tentatives.',
    facts: [
      ['Pour réussir', '32 bonnes réponses sur 40 (80 %), pas de point négatif'],
      ['Délai', '24 à 48 heures ouvrées (CCIP)'],
      ['Format', 'Attestation numérique, par e-mail, pas de papier'],
      ['Validité', 'Illimitée'],
      ['Après un échec', 'Nouvelle inscription, un jour d’attente minimum'],
      ['Recours', 'Seulement pour un problème technique, sous 30 jours'],
    ],
    sections: [
      {
        h2: 'Combien de points faut-il ?',
        paras: [
          'L’examen compte 40 questions à choix multiples, une seule bonne réponse par question. Le seuil de réussite est fixé à 32 bonnes réponses, soit 80 %. Une mauvaise réponse ne retire pas de point : répondez à toutes les questions, même en cas de doute. On peut donc se tromper sur 8 questions au maximum.',
        ],
      },
      {
        h2: 'Quand et comment arrive le résultat',
        paras: [
          'Selon la CCIP, les résultats sont envoyés dans un délai de 24 à 48 heures ouvrées à compter du jour de l’examen. Vous recevez un e-mail avec un lien vers un coffre-fort numérique, où vous téléchargez votre attestation. Aucune attestation papier n’est délivrée. Si rien n’arrive, regardez dans vos courriers indésirables, puis contactez votre centre, qui reste votre interlocuteur.',
          'Les informations confirmées le jour de l’examen, et la photo prise par le surveillant, figurent sur l’attestation. Le centre la conserve 10 ans.',
        ],
      },
      {
        h2: 'Combien de temps l’attestation est-elle valable ?',
        paras: [
          'Justice.fr est clair : l’attestation de réussite à l’examen civique n’a pas de durée de validité. Une attestation obtenue en 2026 pourra donc servir pour une demande déposée plus tard. Une attestation avec la mention carte de résident vaut aussi pour une demande de carte de séjour pluriannuelle. Ce que contient l’attestation, quelle mention choisir et que faire si elle manque : voir {{attestation|notre page sur l’attestation}}.',
        ],
      },
      {
        h2: 'Vous avez échoué : que faire ?',
        paras: ['Un échec n’a pas de conséquence durable, d’après la CCIP :'],
        list: [
          'Vous pouvez repasser l’examen autant de fois que vous le souhaitez.',
          'Il faut attendre au moins un jour entre deux tentatives.',
          'Chaque tentative est une nouvelle inscription, avec ses frais (voir {{prix|notre page sur le prix}}).',
          'Avant de repasser, travaillez vos thèmes faibles : {{questions|nos 40 questions corrigées}} donnent une première idée.',
        ],
      },
      {
        h2: 'Contester un résultat',
        paras: [
          'Selon la CCIP, la correction elle-même ne peut pas être revue. Un recours n’est possible qu’en cas de problème technique important pendant l’épreuve, dans les 30 jours suivant la date de l’attestation, auprès du centre. S’il est reconnu, l’examen est repassé gratuitement, et l’ancien résultat est annulé définitivement, même si le nouveau est moins bon.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Combien de points faut-il pour réussir l’examen civique ?', '32 bonnes réponses sur 40, soit 80 %. Il n’y a pas de point négatif.'],
      ['Quand a-t-on le résultat de l’examen civique ?', 'Selon la CCIP, dans les 24 à 48 heures ouvrées après l’examen, par e-mail.'],
      ['L’attestation de l’examen civique expire-t-elle ?', 'Non. Selon Justice.fr, elle n’a pas de durée de validité.'],
      ['Reçoit-on une attestation papier ?', 'Non. L’attestation se télécharge depuis un coffre-fort numérique dont le lien arrive par e-mail.'],
      ['Combien de fois peut-on repasser l’examen civique ?', 'Autant de fois que voulu, avec au moins un jour entre deux tentatives.'],
      ['Peut-on contester sa note ?', 'Non, la correction ne peut pas être revue. Un recours est possible seulement pour un problème technique, sous 30 jours.'],
    ],
    related: ['attestation', 'examen-2026', 'prix', 'centre'],
    sources: ['lfa', 'jcsp', 'sp'],
    updated: ['2026-11-26', '26 novembre 2026'],
  },
  {
    // "examen civique dispense" 210/mo + GSC: "dispense examen civique carte de résident" #7, "qui est dispensé" #93.
    checker: true,
    id: 'dispense',
    slug: 'dispense-examen-civique',
    name: 'Dispense de l’examen civique',
    short: 'Plus de 65 ans, handicap ou santé, renouvellements, déclaration : qui n’a pas à le passer.',
    metaTitle: 'Dispense examen civique 2026 : plus de 65 ans, santé, qui n’est pas concerné',
    metaDescription:
      'Qui est dispensé de l’examen civique : plus de 65 ans (titres de séjour), handicap ou santé avec certificat médical, renouvellement, déclaration.',
    keywords: ['examen civique dispense', 'dispense examen civique', 'qui est dispensé de l’examen civique', 'examen civique plus de 65 ans', 'examen civique handicap', 'examen civique qui n’est pas concerné'],
    h1: ['Dispense de l’examen civique :', 'qui n’a pas à le passer'],
    lede: 'Âge, santé, type de titre, voie d’accès à la nationalité : plusieurs situations dispensent de l’examen civique, ou permettent de le passer avec un aménagement. Voici ce que disent les sources officielles, cas par cas.',
    answer:
      'Selon Justice.fr, les étrangers de plus de 65 ans ne sont pas soumis à l’examen civique pour la carte de séjour pluriannuelle et la carte de résident. Une personne dont le handicap ou l’état de santé rend l’évaluation impossible peut être dispensée de fournir l’attestation, et un aménagement de l’épreuve est possible si nécessaire : un certificat médical est exigé dans tous les cas. L’examen ne concerne pas non plus les renouvellements, ni la nationalité par déclaration. Pour la naturalisation, les fiches officielles ne mentionnent pas de dispense liée à l’âge.',
    facts: [
      ['Plus de 65 ans', 'Pas d’examen pour la CSP et la carte de résident (Justice.fr)'],
      ['Handicap ou santé', 'Aménagement ou dispense, avec certificat médical'],
      ['Renouvellement', 'Non concerné : seule la première CSP ou CR l’est'],
      ['Nationalité par déclaration', 'Non concernée (mariage, ascendant, frère ou sœur de Français)'],
      ['Naturalisation et âge', 'Pas de dispense d’âge citée par Justice.fr ni Service-Public.fr'],
      ['Texte de référence', 'Arrêté du 30 décembre 2025 sur les dispenses'],
    ],
    sections: [
      {
        h2: 'Plus de 65 ans',
        paras: [
          'Pour la carte de séjour pluriannuelle et la carte de résident, Justice.fr indique que vous n’êtes pas soumis à l’examen civique si vous avez plus de 65 ans. Certains sites parlent de 60 ans : ce n’est pas ce que disent les pages officielles que nous avons lues.',
          'Pour la naturalisation, ni Justice.fr ni Service-Public.fr ne citent de dispense liée à l’âge. Si vous avez plus de 65 ans et demandez la naturalisation, vérifiez auprès de votre préfecture avant de considérer que vous êtes dispensé.',
        ],
      },
      {
        h2: 'Handicap ou état de santé',
        paras: ['Les fiches officielles prévoient deux cas, pour les titres de séjour comme pour la naturalisation :'],
        list: [
          'Un aménagement de l’épreuve, si votre handicap ou votre état de santé le nécessite (temps, conditions de passation).',
          'Une dispense de fournir l’attestation, si votre état de santé ou votre handicap rend impossible l’évaluation de vos connaissances.',
          'Dans les deux cas, un certificat médical est exigé, sur un modèle publié par le ministère. Pour un aménagement, il indique les adaptations recommandées.',
          'L’administration peut demander une nouvelle expertise médicale.',
        ],
      },
      {
        h2: 'Les situations qui ne sont pas concernées',
        paras: ['L’examen ne s’applique qu’à certaines démarches. Ne sont pas concernés, d’après les sources officielles :'],
        list: [
          'Le renouvellement d’une CSP ou d’une carte de résident : seule la première demande l’est.',
          'La première carte de séjour temporaire d’un an.',
          'La nationalité française par déclaration, par exemple par mariage avec un Français, ou comme ascendant, frère ou sœur d’un Français. Seules la naturalisation par décret et la réintégration sont concernées.',
          'Pour la CSP, selon Justice.fr, certains titres délivrés hors du contrat d’intégration républicaine, et les bénéficiaires de la protection subsidiaire ou apatrides et leur famille.',
        ],
      },
      {
        h2: 'Attention : certains réfugiés passent l’examen pour la carte de résident',
        paras: [
          'Justice.fr indique que, pour la carte de résident longue durée-UE, l’examen s’applique notamment aux réfugiés et à leur famille, aux bénéficiaires de la protection subsidiaire, et aux titulaires d’un passeport talent ou d’une carte bleue européenne après plus de 5 ans. Le statut de réfugié ne dispense donc pas toujours. Votre cas exact dépend du titre demandé : lisez la fiche Justice.fr ou demandez à la préfecture.',
        ],
      },
      {
        h2: 'Dispense d’examen n’est pas dispense de français',
        paras: [
          'L’examen civique et le niveau de français sont deux exigences différentes. Être dispensé de l’une ne dispense pas forcément de l’autre. L’arrêté du 30 décembre 2025 fixe les modalités de dispense des deux justificatifs : vérifiez votre cas sur Légifrance ou en préfecture. Si vous devez passer l’examen, voir {{carte-resident|notre page CSP et carte de résident}} ou {{naturalisation|notre page naturalisation}}.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Qui est dispensé de l’examen civique ?', 'Pour la CSP et la carte de résident : les plus de 65 ans. Pour toutes les démarches : les personnes dont la santé ou le handicap rend l’évaluation impossible, avec certificat médical.'],
      ['Les plus de 65 ans doivent-ils passer l’examen civique ?', 'Non pour la CSP et la carte de résident, selon Justice.fr. Pour la naturalisation, aucune dispense d’âge n’est citée : vérifiez en préfecture.'],
      ['Faut-il repasser l’examen pour renouveler sa carte ?', 'Non. Seule la première demande de CSP ou de carte de résident est concernée.'],
      ['L’examen est-il obligatoire pour la nationalité par mariage ?', 'Non. La nationalité par déclaration, dont le mariage, n’est pas concernée. Seules la naturalisation et la réintégration le sont.'],
      ['Comment demander un aménagement pour handicap ?', 'Avec un certificat médical sur le modèle du ministère, qui indique les adaptations recommandées. Prévenez le centre dès l’inscription.'],
      ['Les réfugiés sont-ils dispensés ?', 'Pas toujours. Pour la carte de résident longue durée-UE, Justice.fr indique que l’examen s’applique aux réfugiés et à leur famille.'],
    ],
    related: ['carte-resident', 'naturalisation', 'examen-2026', 'centre'],
    sources: ['jcsp', 'jnat', 'sp', 'lfa'],
    updated: ['2026-11-26', '26 novembre 2026'],
  },
  {
    // "timbre fiscal titre de séjour" 14.8k/mo + "timbre titre de séjour" 4.4k + "timbre fiscal carte de séjour" 1.6k (FR, 2026-11-26).
    // Amounts verified on Service-Public.fr F2209 (vérifié 06/11/2026), F2208 (01/07/2026), F2231 (01/08/2026), R57169 (03/11/2026).
    // Not published clearly there (carte de résident renewal, duplicata, most exemptions): we say so and send to the official page.
    id: 'timbre',
    slug: 'timbre-fiscal-titre-de-sejour',
    name: 'Timbre fiscal du titre de séjour',
    short: 'Les montants 2026 (350 €, 250 €, tarifs étudiant), où acheter le timbre et quand le donner.',
    metaTitle: 'Timbre fiscal titre de séjour 2026 : prix (350 €, 250 €) et achat',
    metaDescription:
      'Timbre fiscal titre de séjour 2026 : 350 € pour une première carte, 250 € au renouvellement, tarifs étudiant. Où l’acheter et quand le remettre.',
    keywords: [
      'timbre fiscal titre de séjour',
      'timbre titre de séjour',
      'timbre fiscal carte de séjour',
      'prix timbre fiscal titre de séjour',
      'acheter timbre fiscal titre de séjour',
      'timbre fiscal renouvellement titre de séjour',
      'timbre fiscal titre de séjour 225 euros',
      'timbre électronique titre de séjour',
    ],
    h1: ['Timbre fiscal titre de séjour :', 'prix 2026 et achat'],
    lede: 'Les montants ont augmenté en 2026 : une première carte coûtait 225 €, elle coûte maintenant 350 €. Voici les tarifs tels que les affiche Service-Public.fr en novembre 2026, et comment acheter le bon timbre sans erreur.',
    answer:
      'Pour une première carte de séjour « vie privée et familiale » ou une première carte de résident, vous payez 350 € : 300 € de taxe et 50 € de droit de timbre. Pour renouveler une carte de séjour temporaire, vous payez 250 € (200 € + 50 €). Les étudiants paient moins : 100 € pour valider le visa long séjour ou renouveler une carte d’un an, 150 € pour une carte pluriannuelle. Le timbre s’achète en ligne sur timbres.impots.gouv.fr ou chez un buraliste équipé, et se remet quand vous récupérez votre titre.',
    facts: [
      ['Première carte (vie privée et familiale, carte de résident)', '350 € : 300 € de taxe + 50 € de droit de timbre'],
      ['Renouvellement d’une carte temporaire', '250 € : 200 € + 50 €'],
      ['Regroupement familial, première carte', '100 € : 50 € + 50 €'],
      ['Étudiant', '100 € (validation du visa long séjour ou carte d’un an), 150 € (carte pluriannuelle)'],
      ['Visa de régularisation', '300 € si entrée sans visa long séjour (dont 100 € au dépôt), 180 € pour une demande de renouvellement hors délai'],
      ['Quand payer', 'À la remise du titre, pas au dépôt du dossier'],
      ['Où acheter', 'timbres.impots.gouv.fr ou buraliste équipé'],
    ],
    sections: [
      {
        h2: 'Les tarifs 2026, et pourquoi vous voyez encore 225 €',
        paras: [
          'Le montant payé pour un titre de séjour additionne une taxe et un droit de timbre de 50 €. En 2026, la taxe a augmenté : pour une première carte, le total est passé de 225 € à 350 €, et pour un renouvellement de 225 € à 250 €. Beaucoup de forums, de guides et même certains courriers affichent encore les anciens montants. Le bon montant est celui de la fiche Service-Public.fr de votre titre, au jour de l’achat.',
          'Certains titres sont gratuits ou moins chers, par exemple pour les personnes protégées ou les victimes de certaines violences. Ces cas sont détaillés titre par titre sur Service-Public.fr et nous ne les reprenons pas ici, pour ne pas vous donner un chiffre faux. Pour le duplicata, vérifiez le montant sur la fiche officielle avant d’acheter. Le renouvellement d’une carte de résident coûte 250 € dans le cas général (200 € + 50 €) : voir {{renouvellement-cr|notre page sur le renouvellement de la carte de résident}}.',
        ],
      },
      {
        h2: 'Acheter le timbre en ligne, étape par étape',
        paras: ['L’achat en ligne prend quelques minutes et évite le déplacement :'],
        ordered: true,
        list: [
          'Allez sur timbres.impots.gouv.fr, le site officiel de la DGFiP (aucun autre site n’est nécessaire, méfiez-vous des intermédiaires qui ajoutent des frais).',
          'Choisissez le timbre « Titre pour étranger », puis le montant qui correspond à votre démarche.',
          'Payez par carte bancaire, Visa ou Mastercard. PayPal et American Express ne sont pas acceptés.',
          'Recevez le timbre électronique : un PDF avec un code 2D, ou un SMS avec un numéro de 16 chiffres.',
          'Gardez-le précieusement : vous le remettrez à la préfecture au moment de récupérer votre titre.',
        ],
      },
      {
        h2: 'Acheter le timbre chez un buraliste',
        paras: [
          'Vous pouvez aussi acheter le timbre électronique chez un buraliste, mais seulement s’il est équipé : la carte des points de vente est sur impots.gouv.fr, rubrique « paiement de proximité ». Précisez bien qu’il s’agit d’un timbre pour titre de séjour : Service-Public.fr met en garde contre l’achat par erreur d’un timbre amende.',
        ],
      },
      {
        h2: 'Quand remettre le timbre',
        paras: [
          'Le dossier se dépose en ligne sur l’ANEF (pour un renouvellement, entre 4 mois et 2 mois avant la fin de votre titre actuel). Le timbre, lui, se remet au moment de la remise du titre, pas au dépôt. Exception : si un visa de régularisation de 300 € vous est demandé, 100 € sont payés dès le dépôt et ne sont pas remboursés en cas de refus.',
          'Inutile donc d’acheter le timbre des mois à l’avance : achetez-le quand la préfecture vous convoque pour récupérer votre carte, au montant en vigueur ce jour-là.',
        ],
      },
      {
        h2: 'Mauvais timbre ou timbre inutilisé : le remboursement',
        paras: [
          'Si vous n’utilisez pas un timbre électronique ou si vous avez acheté le mauvais, vous pouvez en demander le remboursement sur timbres.impots.gouv.fr, rubrique « Accéder au remboursement ». Gardez le PDF ou le SMS reçu à l’achat : il est demandé pour la demande.',
        ],
      },
      {
        h2: 'Timbre fiscal et examen civique : deux paiements différents',
        paras: [
          'Depuis le 1er janvier 2026, une première carte de séjour pluriannuelle ou une carte de résident demande aussi de réussir l’examen civique : 40 questions, 32 bonnes réponses. L’examen se paie à part, au centre agréé, et son prix n’est pas fixé par l’État (voir {{prix|notre page sur le prix de l’examen civique}}). Rater l’examen, c’est payer une nouvelle inscription : vérifiez votre niveau avec {{test|notre test gratuit de 40 questions}} avant de vous inscrire.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Quel est le prix du timbre fiscal pour un titre de séjour en 2026 ?', '350 € pour une première carte de séjour « vie privée et familiale » ou une première carte de résident (300 € de taxe + 50 € de droit de timbre), 250 € pour renouveler une carte temporaire. Les étudiants paient 100 € ou 150 € selon le titre.'],
      ['Le timbre fiscal à 225 € est-il encore valable ?', 'Non, 225 € était l’ancien tarif. Depuis la hausse de 2026, une première carte coûte 350 € et un renouvellement 250 €. Achetez le timbre au montant affiché le jour de l’achat.'],
      ['Où acheter un timbre fiscal pour titre de séjour ?', 'Sur timbres.impots.gouv.fr (timbre « Titre pour étranger »), par carte bancaire, ou chez un buraliste équipé. Le timbre est électronique : un PDF avec un code 2D ou un SMS avec un numéro de 16 chiffres.'],
      ['Quand faut-il donner le timbre fiscal ?', 'Au moment où vous récupérez votre titre en préfecture, pas au dépôt du dossier. Seule exception : la part de 100 € du visa de régularisation, payée au dépôt.'],
      ['Peut-on se faire rembourser un timbre fiscal ?', 'Oui, un timbre électronique inutilisé ou acheté par erreur peut être remboursé sur demande, sur timbres.impots.gouv.fr.'],
      ['Le timbre fiscal couvre-t-il l’examen civique ?', 'Non. L’examen civique se paie à part, auprès du centre d’examen agréé.'],
    ],
    related: ['prix', 'examen-2026', 'carte-resident', 'cir'],
    sources: ['spVpf', 'spRes', 'spEtu', 'spRemb', 'jcsp'],
    updated: ['2026-11-26', '26 novembre 2026'],
  },
  {
    // "contrat d'intégration républicaine" 2.9k/mo, "formation civique ofii" 880, "formation civique ofii 4 jours" 720, "cir ofii" 720.
    // Facts from Service-Public.fr F17048 (vérifié le 26 juin 2026).
    id: 'cir',
    slug: 'contrat-integration-republicaine',
    name: 'Contrat d’intégration républicaine (CIR)',
    short: 'Qui signe, la formation civique de 24 heures, les 600 heures de français et le lien avec l’examen civique.',
    metaTitle: 'Contrat d’intégration républicaine (CIR) 2026 : formation civique',
    metaDescription:
      'Contrat d’intégration républicaine : qui signe, formation civique OFII de 24 heures, 600 h de français, et pourquoi l’examen civique reste obligatoire.',
    keywords: [
      'contrat d’intégration républicaine',
      'contrat d intégration républicaine',
      'formation civique ofii',
      'formation civique ofii 4 jours',
      'cir ofii',
      'contrat d intégration républicaine titre de séjour',
      'cir examen civique',
    ],
    h1: ['Contrat d’intégration républicaine :', 'formation civique et examen civique'],
    lede: 'Vous avez rendez-vous à l’OFII ou vous venez de signer votre CIR ? Voici ce qu’il contient, ce que vous devez suivre, et pourquoi, depuis 2026, la formation civique ne suffit plus pour obtenir une carte pluriannuelle.',
    answer:
      'Le contrat d’intégration républicaine (CIR) se signe lors d’un entretien à l’OFII, pour un an. Il comprend une formation civique obligatoire de 4 sessions, 24 heures au total, sur les mêmes 5 thèmes que l’examen civique, et une formation de 600 heures de français si votre niveau est inférieur à A2. Depuis le 1er janvier 2026, suivre le CIR ne suffit plus : pour une carte de séjour pluriannuelle ou une carte de résident, il faut aussi réussir l’examen civique, 32 bonnes réponses sur 40.',
    facts: [
      ['Durée du contrat', '1 an, prolongeable une fois d’un an au plus'],
      ['Signature', 'À l’OFII, après un entretien personnalisé ; le préfet signe pour l’État'],
      ['Formation civique', '4 sessions, 24 heures au total (2 sessions de 12 heures à Mayotte)'],
      ['Formation de français', '600 heures si le test montre un niveau inférieur à A2'],
      ['Entretien de suivi', 'Dans les 6 mois après le début des formations'],
      ['Examen civique', 'Obligatoire en plus depuis le 1er janvier 2026 pour une CSP ou une carte de résident'],
      ['Niveau de français exigé', 'A2 pour une carte pluriannuelle, B1 pour une carte de résident'],
    ],
    sections: [
      {
        h2: 'Qui doit signer le CIR',
        paras: [
          'Le CIR concerne les étrangers admis pour la première fois au séjour en France qui souhaitent s’y installer durablement : par exemple les titulaires d’une carte « vie privée et familiale », d’un visa long séjour salarié ou les membres de famille d’un bénéficiaire de la protection internationale. Les ressortissants européens et leur famille ne sont pas concernés.',
          'Selon Service-Public.fr, ne signent pas le CIR, notamment : les étudiants, les visiteurs, les jeunes au pair, les stagiaires, les travailleurs temporaires et saisonniers, les titulaires d’un titre « talent », d’un titre pour raisons de santé ou d’un certificat de résidence algérien. Sont aussi dispensés ceux qui ont suivi 3 années de collège ou lycée en France, ou au moins une année d’études supérieures en France.',
        ],
      },
      {
        h2: 'Les étapes du contrat',
        paras: ['Le parcours se déroule dans cet ordre :'],
        ordered: true,
        list: [
          'Entretien personnalisé avec un auditeur de l’OFII, qui vous présente le CIR (avec traduction si besoin) et vous oriente vers les services utiles.',
          'Test de français écrit et oral. En dessous du niveau A2, une formation linguistique vous est prescrite.',
          'Signature du contrat, par vous et par le préfet.',
          'Formation civique obligatoire : 4 sessions, 24 heures au total.',
          'Formation linguistique de 600 heures si elle vous a été prescrite, en présentiel ou sur une plateforme en ligne.',
          'Entretien de suivi dans les 6 mois après le début des formations : bilan, puis orientation vers France Travail ou la mission locale si besoin.',
        ],
      },
      {
        h2: 'La formation civique : les 5 thèmes de l’examen',
        paras: [
          'La formation civique couvre exactement les 5 thèmes de l’examen civique : {{qz-principes|principes et valeurs de la République}}, {{qz-institutions|système institutionnel et politique}}, {{qz-droits|droits et devoirs}}, {{qz-histoire|histoire, géographie et culture}} et {{qz-societe|vivre dans la société française}}. Dans les départements d’outre-mer, un module ajoute l’histoire et la géographie locales.',
          'C’est la meilleure occasion de préparer l’examen : prenez des notes, posez vos questions au formateur, puis vérifiez ce que vous avez retenu avec un quiz par thème. Voici des questions officielles du premier thème :',
        ],
        quiz: 'principes',
      },
      {
        h2: 'CIR et examen civique : ce qui change depuis 2026',
        paras: [
          'Avant 2026, suivre les formations du CIR avec assiduité suffisait pour demander une carte pluriannuelle. Depuis le 1er janvier 2026, il faut en plus réussir l’examen civique : 40 questions à choix multiple en 45 minutes, 32 bonnes réponses au moins. La formation civique prépare à cet examen, mais ne le remplace pas.',
          'Le niveau de français exigé a aussi changé pour une première carte : A2 pour une carte de séjour pluriannuelle, B1 pour une carte de résident. Pour savoir si vous devez passer l’examen et avec quelle mention, lisez {{carte-resident|notre page CSP et carte de résident}} et {{dispense|les cas de dispense}}.',
        ],
      },
      {
        h2: 'Absences : ce que vous risquez',
        paras: [
          'Le contrat est respecté si vous suivez les formations avec assiduité et sérieux. Si vous ne venez pas sans motif légitime, le préfet peut résilier le CIR, sur proposition de l’OFII, après vous avoir informé des raisons. Conséquence : pas de carte de séjour pluriannuelle, et votre titre ne peut être renouvelé que d’année en année. Prévenez toujours l’OFII en cas d’empêchement et gardez vos justificatifs.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Combien de jours dure la formation civique de l’OFII ?', '4 sessions, 24 heures au total, selon Service-Public.fr. À Mayotte, 2 sessions de 12 heures au total.'],
      ['La formation civique remplace-t-elle l’examen civique ?', 'Non. Depuis le 1er janvier 2026, il faut suivre la formation civique du CIR et, en plus, réussir l’examen civique pour obtenir une carte de séjour pluriannuelle ou une carte de résident.'],
      ['Qui n’a pas à signer le CIR ?', 'Notamment les étudiants, visiteurs, stagiaires, jeunes au pair, travailleurs temporaires et saisonniers, titulaires d’un titre « talent » ou d’un certificat de résidence algérien, ainsi que les ressortissants européens. Ceux qui ont fait 3 ans de collège ou lycée en France, ou un an d’études supérieures en France, sont dispensés.'],
      ['Combien d’heures de français dans le CIR ?', '600 heures, si le test de l’OFII montre un niveau inférieur à A2. La formation peut se suivre sur une plateforme en ligne.'],
      ['Que se passe-t-il si je rate des sessions ?', 'Sans motif légitime, le préfet peut résilier le CIR. Vous ne pourrez alors pas obtenir de carte pluriannuelle et votre titre sera renouvelé d’année en année.'],
      ['Combien de temps dure le CIR ?', 'Un an. Le préfet peut le prolonger une fois, d’un an au plus, si vos formations sont encore en cours pour un motif légitime.'],
    ],
    related: ['examen-2026', 'carte-resident', 'dispense', 'timbre'],
    sources: ['spCir', 'jcsp', 'fc'],
    updated: ['2026-11-26', '26 novembre 2026'],
  },  {
    // "renouvellement carte de résident" (+ "renouvellement carte de résident 10 ans", "carte de résident permanent").
    // SERP 2026-11-26: Service-Public F11217, integrationfrance.fr, testciviquefrance.fr (fees conflict: 75 € vs 250 €),
    // prefecture démarches. Our angle: the 2026 rules (250 € stamp, no civic exam for a plain renewal, but exam + B1 for the
    // permanent card proposed at renewal), all from Service-Public and the ministry.
    checker: true,
    id: 'renouvellement-cr',
    slug: 'renouvellement-carte-de-resident',
    name: 'Renouvellement de la carte de résident',
    short: 'Renouveler sa carte de 10 ans en 2026 : délai ANEF, timbre de 250 €, examen civique et carte permanente.',
    metaTitle: 'Renouvellement carte de résident 2026 : délai, 250 €, examen civique',
    metaDescription:
      'Renouveler sa carte de résident de 10 ans : demande ANEF 4 à 2 mois avant la fin, timbre de 250 €, pas d’examen civique sauf pour la carte permanente.',
    keywords: ['renouvellement carte de résident', 'renouvellement carte de résident 10 ans', 'renouvellement carte de résident 2026', 'renouvellement carte de résident examen civique', 'carte de résident permanent', 'renouvellement carte de résident timbre fiscal', 'renouvellement carte de résident anef'],
    h1: ['Renouvellement de la carte de résident :', 'les règles 2026'],
    lede: 'Votre carte de résident de 10 ans arrive à échéance. Voici quand déposer la demande, combien elle coûte, si l’examen civique est exigé et quand on vous propose la carte de résident permanent.',
    answer:
      'La carte de résident de 10 ans est renouvelable. La demande se fait en ligne sur l’ANEF, au plus tôt 4 mois et au plus tard 2 mois avant la fin de la carte. Le renouvellement coûte 250 € de timbre fiscal depuis le 1er mai 2026 (200 € de taxe + 50 € de droit de timbre), payés à la remise de la carte. Le ministère de l’Intérieur précise que l’attestation d’examen civique n’est pas nécessaire pour renouveler une carte de résident déjà obtenue. En revanche, si vous demandez la carte de résident permanent, Service-Public.fr exige l’examen civique et le niveau B1 en français, sauf après 65 ans.',
    facts: [
      ['Où', 'En ligne, sur l’ANEF (administration-etrangers-en-france.interieur.gouv.fr)'],
      ['Quand', 'Entre 4 mois et 2 mois avant la fin de la carte'],
      ['Prix', '250 € (200 € + 50 €) depuis le 1er mai 2026, 180 € de plus si hors délai'],
      ['Examen civique', 'Pas exigé pour renouveler la carte de 10 ans'],
      ['Carte permanente', 'Examen civique + français B1, sauf plus de 65 ans ; 350 €'],
      ['Refus possible', 'Menace grave à l’ordre public, pas de résidence habituelle en France'],
    ],
    sections: [
      {
        h2: 'Quand et où déposer la demande',
        paras: [
          'La demande se dépose sur internet, sur le site de l’ANEF, au plus tôt 4 mois et au plus tard 2 mois avant la date de fin de votre carte. Au dépôt, vous recevez tout de suite une attestation de dépôt numérique. Attention : Service-Public.fr précise que cette attestation de dépôt n’est pas un document de séjour.',
          'Si vous déposez la demande trop tard, sans cas de force majeure, un droit de visa de régularisation de 180 € s’ajoute au prix de la carte. Notez la date de fin de votre carte et déposez dès le 4e mois avant : c’est aussi ce qui vous laisse le plus de marge si la préfecture demande une pièce.',
        ],
      },
      {
        h2: 'Faut-il repasser l’examen civique ?',
        paras: [
          'Non, pas pour renouveler votre carte de résident de 10 ans. La page officielle du ministère de l’Intérieur sur l’examen civique le dit clairement : l’attestation de réussite n’est pas nécessaire pour le renouvellement d’une carte de séjour pluriannuelle ou d’une carte de résident précédemment obtenue. L’examen ne concerne que la première carte.',
          'Il y a une exception importante : la carte de résident permanent. Si vous la demandez au moment du renouvellement, la fiche Service-Public.fr exige de répondre aux conditions d’intégration républicaine, et en particulier de justifier de la réussite à l’examen civique et d’un niveau de français au moins égal à B1. Ces deux conditions ne s’appliquent pas si vous avez plus de 65 ans, ou si un certificat médical atteste que vous ne pouvez pas passer les épreuves.',
          'La fiche ne précise pas la mention d’examen à présenter pour la carte permanente. Avant de vous inscrire, vérifiez-le sur l’ANEF ou auprès de votre préfecture. Pour réviser, la liste de la carte de résident est la plus proche : {{cr-qa|les 177 questions carte de résident avec réponses}}.',
        ],
      },
      {
        h2: 'Carte de 10 ans, carte permanente ou longue durée-UE ?',
        paras: ['Au moment du renouvellement, Service-Public.fr indique que vous pouvez demander l’une de ces cartes :'],
        list: [
          'Une nouvelle carte de résident de 10 ans, sans examen civique.',
          'La carte de résident permanent : elle vous est proposée systématiquement si vous avez déjà eu 2 cartes de résident de suite, et elle vous est délivrée si vous avez plus de 60 ans, sauf si vous préférez la carte de résident de longue durée-UE.',
          'La carte de résident de longue durée-UE.',
          'Si vous êtes Algérien, vous n’êtes pas concerné par la carte permanente, mais par le certificat de résidence.',
        ],
      },
      {
        h2: 'Combien coûte le renouvellement ?',
        paras: [
          'Depuis le 1er mai 2026, le timbre fiscal pour renouveler un titre de séjour est de 250 €, contre 225 € avant, selon Service-Public.fr. Pour la carte de résident, la fiche officielle détaille ce montant : 200 € de taxe et 50 € de droit de timbre. Si vous voyez encore 225 € ou 75 € sur un forum ou un vieux guide, ce sont d’anciens chiffres.',
          'La carte de résident permanent coûte 350 € (300 € de taxe + 50 € de droit de timbre). Pour les réfugiés, les bénéficiaires de la protection subsidiaire et les apatrides, la carte de résident est gratuite, y compris au renouvellement ; leur famille paie 250 € pour un renouvellement.',
          'Le timbre se paie au moment de la remise de la carte, pas au dépôt : quand la carte est prête, la préfecture vous prévient par SMS avec le montant à régler. Il s’achète en ligne ou chez un buraliste. Tous les détails dans {{timbre|notre page sur le timbre fiscal}}.',
        ],
      },
      {
        h2: 'Ce qui peut bloquer le renouvellement',
        paras: ['La fiche Service-Public.fr cite trois situations :'],
        list: [
          'Une menace grave pour l’ordre public : le préfet peut alors refuser le renouvellement.',
          'Ne pas pouvoir prouver votre résidence habituelle en France : il faut y avoir transféré le centre de vos intérêts privés et familiaux et y séjourner au moins 6 mois par année civile.',
          'Une absence de plus de 3 ans de suite hors de France : la carte de résident n’est alors plus valable.',
        ],
      },
      {
        h2: 'Les étapes, dans l’ordre',
        paras: ['Pour un renouvellement sans surprise :'],
        ordered: true,
        list: [
          'Notez la date de fin de votre carte et ouvrez votre compte ANEF au moins 4 mois avant.',
          'Choisissez le titre demandé : carte de 10 ans, carte permanente ou longue durée-UE.',
          'Si vous visez la carte permanente : passez l’examen civique et réunissez un justificatif de français B1 avant de déposer.',
          'Déposez la demande en ligne avec les pièces demandées par l’ANEF (passeport, justificatif de domicile de moins de 6 mois, code e-photo, et pour la carte permanente l’attestation d’examen civique, le justificatif B1 et l’engagement à respecter les principes de la République).',
          'Gardez l’attestation de dépôt, puis attendez le SMS de la préfecture.',
          'Achetez le timbre fiscal (250 €, ou 350 € pour la carte permanente) et récupérez la carte à la préfecture ou à la sous-préfecture.',
        ],
      },
      {
        h2: 'Vous visez la carte permanente : préparez l’examen',
        paras: [
          'L’examen compte 40 questions, il faut 32 bonnes réponses en 45 minutes. Il se passe dans un centre agréé, avant de déposer votre demande, et l’attestation n’a pas de date de fin : vous pouvez donc le passer plusieurs mois avant l’échéance de votre carte. Mesurez votre niveau avec {{test|notre test gratuit de 40 questions}}, puis lisez {{attestation|notre page sur l’attestation de réussite}} pour savoir comment la récupérer et la joindre au dossier.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Quand renouveler sa carte de résident ?', 'Sur l’ANEF, au plus tôt 4 mois et au plus tard 2 mois avant la fin de la carte. Hors délai, 180 € de visa de régularisation s’ajoutent, sauf force majeure.'],
      ['Combien coûte le renouvellement de la carte de résident en 2026 ?', '250 € de timbre fiscal depuis le 1er mai 2026 (200 € de taxe + 50 € de droit de timbre). La carte de résident permanent coûte 350 €.'],
      ['Faut-il l’examen civique pour renouveler une carte de résident ?', 'Non. Le ministère de l’Intérieur précise que l’attestation n’est pas nécessaire pour renouveler une carte de résident déjà obtenue. Elle est exigée pour la carte de résident permanent, sauf après 65 ans.'],
      ['Qui obtient la carte de résident permanent ?', 'Elle est proposée systématiquement après 2 cartes de résident de suite, et délivrée après 60 ans au renouvellement, sauf si vous préférez la carte de longue durée-UE. Il faut l’examen civique et le niveau B1, sauf après 65 ans.'],
      ['L’attestation de dépôt ANEF permet-elle de rester en France ?', 'Service-Public.fr précise que l’attestation de dépôt n’est pas un document provisoire de séjour et ne prouve pas la régularité du séjour.'],
      ['Peut-on perdre sa carte de résident ?', 'Elle n’est plus valable après plus de 3 ans d’absence de suite hors de France. Le renouvellement peut aussi être refusé pour menace grave à l’ordre public ou faute de résidence habituelle en France.'],
    ],
    related: ['carte-resident', 'timbre', 'attestation', 'dispense'],
    sources: ['spRes', 'spPerm', 'spTimbre26', 'fc'],
    updated: ['2026-11-26', '26 novembre 2026'],
  },
  {
    // "attestation examen civique" (+ "attestation de réussite examen civique", "télécharger attestation examen civique").
    // Split from 'resultat' (which now targets the result and failing): this page is the document itself, which mention
    // fits which démarche, when to attach it, and what to do if it is missing. Facts: ministry page, Justice.fr, CCIP pages
    // and the CCIP sample attestation (Dec 2025).
    id: 'attestation',
    slug: 'attestation-examen-civique',
    name: 'Attestation de réussite à l’examen civique',
    short: 'Télécharger l’attestation, ce qu’elle contient, quelle mention pour quelle démarche, et si elle manque.',
    metaTitle: 'Attestation examen civique : télécharger, mention, validité, ANEF',
    metaDescription:
      'Attestation de réussite à l’examen civique : où la télécharger, ce qu’elle contient, quelle mention pour quelle démarche, validité, et si elle manque.',
    keywords: ['attestation examen civique', 'attestation de réussite examen civique', 'télécharger attestation examen civique', 'attestation examen civique perdue', 'attestation examen civique anef', 'attestation examen civique mention carte de résident', 'attestation examen civique naturalisation'],
    h1: ['Attestation d’examen civique :', 'la récupérer et l’utiliser'],
    lede: 'Vous avez réussi l’examen civique. L’attestation est la pièce que la préfecture attend : voici où la télécharger, comment la lire, pour quelle démarche elle vaut et quoi faire si vous ne la trouvez pas.',
    answer:
      'L’attestation de réussite est délivrée par le centre agréé où vous avez passé l’examen civique, si vous avez au moins 32 bonnes réponses sur 40. À la CCIP, elle arrive sous 24 à 48 heures ouvrées : un e-mail donne un lien vers un coffre-fort numérique où la télécharger, sans version papier. Elle n’a pas de durée de validité. Elle porte une mention (carte de séjour pluriannuelle, carte de résident ou naturalisation) : celle de carte de résident vaut aussi pour une CSP. Elle se joint au dossier de première carte ou de naturalisation, mais elle n’est pas demandée pour un renouvellement.',
    facts: [
      ['Qui la délivre', 'Le centre agréé où vous avez passé l’examen (CCIP ou France Éducation international)'],
      ['Quand', '24 à 48 heures ouvrées après l’examen (CCIP), par e-mail'],
      ['Format', 'PDF à télécharger dans un coffre-fort numérique, pas de papier'],
      ['Validité', 'Illimitée'],
      ['Mentions', 'CSP, carte de résident (vaut aussi pour la CSP), naturalisation'],
      ['Conservation', '10 ans par la CCIP : gardez votre propre copie'],
    ],
    sections: [
      {
        h2: 'Ce que contient l’attestation',
        paras: [
          'Le modèle publié par la CCIP, l’un des deux organismes agréés, s’intitule « Attestation de résultats ». On y trouve la mention de l’examen, votre numéro AGDREF (le numéro de votre dossier d’étranger), votre nom, votre date et votre lieu de naissance, votre numéro d’inscription, la date de la session et le centre, votre score sur 40, le résultat (« Réussite »), le numéro de l’attestation et sa date d’édition.',
          'Elle rappelle aussi la consigne du ministère de l’Intérieur : l’attestation de réussite doit être jointe au dossier de demande de titre de séjour ou de naturalisation. Vérifiez à la réception que votre nom, votre date de naissance et la mention sont exacts, et signalez toute erreur à votre centre avant de déposer le dossier.',
        ],
      },
      {
        h2: 'Où et quand la télécharger',
        paras: [
          'À la CCIP, les résultats arrivent dans un délai de 24 à 48 heures ouvrées après l’examen. Vous recevez un e-mail avec un lien vers un coffre-fort numérique, où vous téléchargez l’attestation. Il n’y a pas d’attestation papier. France Éducation international, l’autre organisme agréé, donne ses propres consignes : suivez celles de votre centre.',
          'Enregistrez le PDF à plusieurs endroits (téléphone, ordinateur, e-mail à vous-même). La CCIP conserve l’attestation 10 ans, mais vous en aurez peut-être besoin plus tard, par exemple pour une naturalisation.',
        ],
      },
      {
        h2: 'Quelle mention pour quelle démarche ?',
        paras: [
          'L’examen se passe dans une mention, choisie à l’inscription, et la mention figure sur l’attestation. Le ministère de l’Intérieur et Justice.fr précisent qu’une attestation mention carte de résident vaut aussi pour une demande de carte de séjour pluriannuelle. Nous n’avons trouvé aucune règle officielle dans l’autre sens : une attestation CSP ne suffit pas pour une carte de résident, et la naturalisation a sa propre mention.',
        ],
        list: [
          'Première carte de séjour pluriannuelle : mention CSP, ou mention carte de résident.',
          'Première carte de résident : mention carte de résident.',
          'Naturalisation ou réintégration : mention naturalisation, à passer avant de déposer la demande.',
          'Vous hésitez entre deux démarches ? Passez la mention la plus exigeante de celles qui vous concernent.',
        ],
      },
      {
        h2: 'Quand faut-il la fournir, et quand non ?',
        paras: [
          'L’attestation se joint au dossier déposé en ligne pour une première CSP, une première carte de résident ou une demande de naturalisation. Le ministère de l’Intérieur précise qu’elle n’est pas nécessaire pour renouveler une CSP ou une carte de résident déjà obtenue. Elle est en revanche exigée pour la carte de résident permanent, souvent proposée au renouvellement : voir {{renouvellement-cr|notre page sur le renouvellement de la carte de résident}}.',
          'Certaines personnes n’ont pas à la fournir : les étrangers de plus de 65 ans pour la CSP et la carte de résident, et les personnes dont l’état de santé ou le handicap rend l’évaluation impossible, avec un certificat médical. Les cas sont détaillés dans {{dispense|notre page sur la dispense}}.',
        ],
      },
      {
        h2: 'Combien de temps est-elle valable ?',
        paras: [
          'Sans limite. La page officielle du ministère, Justice.fr et la CCIP le disent tous les trois : l’attestation de réussite n’a pas de durée de validité. Vous pouvez donc passer l’examen bien avant de déposer votre dossier, et réutiliser l’attestation plus tard si la mention correspond.',
        ],
      },
      {
        h2: 'Vous ne la trouvez pas ou ne l’avez pas reçue',
        paras: ['Dans l’ordre, d’après les consignes de la CCIP :'],
        ordered: true,
        list: [
          'Attendez 48 heures ouvrées après l’examen.',
          'Cherchez l’e-mail dans vos courriers indésirables : c’est là qu’il arrive souvent.',
          'Contactez le centre où vous avez passé l’examen : c’est votre interlocuteur pour les résultats, et il est informé le premier.',
          'Si vous avez perdu le fichier, redemandez l’accès au centre : la CCIP conserve les attestations 10 ans.',
        ],
      },
      {
        h2: 'Attention aux offres payantes d’« attestation »',
        paras: [
          'Seule la réussite à l’examen, dans un centre agréé par le ministère, donne une attestation. Aucun site ne peut la vendre ni la « faciliter ». Le prix de l’examen est fixé par chaque centre (voir {{prix|notre page sur le prix}}), et la seule façon de gagner du temps est de bien se préparer : {{test|notre test gratuit de 40 questions}} vous dit si vous êtes prêt. Le résultat lui-même, l’échec et les recours sont expliqués dans {{resultat|notre page sur le résultat}}.',
        ],
      },
      PREP,
    ],
    faq: [
      ['Comment télécharger son attestation d’examen civique ?', 'À la CCIP, par le lien reçu par e-mail 24 à 48 heures ouvrées après l’examen, qui ouvre un coffre-fort numérique. Il n’y a pas de version papier. Pour France Éducation international, suivez les consignes de votre centre.'],
      ['L’attestation d’examen civique a-t-elle une date d’expiration ?', 'Non. Elle n’a pas de durée de validité, d’après le ministère de l’Intérieur, Justice.fr et la CCIP.'],
      ['Une attestation carte de résident vaut-elle pour une CSP ?', 'Oui. Le ministère précise qu’une attestation mention carte de résident vaut attestation mention CSP.'],
      ['Faut-il l’attestation pour renouveler son titre ?', 'Non pour le renouvellement d’une CSP ou d’une carte de résident déjà obtenue. Oui pour la carte de résident permanent, sauf après 65 ans.'],
      ['J’ai perdu mon attestation, que faire ?', 'Contactez le centre où vous avez passé l’examen. La CCIP conserve les attestations pendant 10 ans.'],
      ['Que contient l’attestation ?', 'D’après le modèle de la CCIP : la mention, votre numéro AGDREF, votre identité, la date et le centre de la session, votre score sur 40, le résultat et le numéro de l’attestation.'],
    ],
    related: ['resultat', 'renouvellement-cr', 'naturalisation', 'dispense'],
    sources: ['fc', 'jcsp', 'lfa', 'lfaAtt'],
    updated: ['2026-11-26', '26 novembre 2026'],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const getGuideById = (id: string) => GUIDES.find((g) => g.id === id);
export const guideUrl = (g: Guide) => `${EXAMEN_BASE}/fr/examen-civique/${g.slug}`;
