// Five theme quizzes, one per examen civique theme, under /fr/examen-civique/<slug>.
// Each page: a 20-question quiz drawn from the official questions of the theme (CSP + CR), a written cheat sheet,
// links to every official question of the theme, FAQ. Keyword volumes (Keyword Planner FR, 2026-11-26):
// "symboles de la république française" 2.4k, "quiz histoire de france" 720, "quiz géographie france" 390,
// "quiz histoire de france avec reponse" 210, "quiz laïcité" 70.
import type { QaTopic } from './official-qa';

export interface ThemeQuiz {
  topic: QaTopic;
  slug: string;
  short: string;
  title: string;
  description: string;
  keywords: string[];
  h1: [string, string];
  lede: string;
  answer: string;
  /** Cheat sheet: H2 sections with facts (label, text). */
  sheet: { h2: string; intro?: string; facts: [string, string][] }[];
  traps: string[];
  faq: [string, string][];
}

export const THEME_QUIZZES: ThemeQuiz[] = [
  {
    topic: 'principes',
    slug: 'quiz-valeurs-de-la-republique',
    short: 'Valeurs de la République',
    title: 'Quiz valeurs de la République : 20 questions corrigées',
    description: 'Quiz gratuit sur les valeurs et symboles de la République : devise, drapeau, Marianne, laïcité. Questions officielles de l’examen civique, corrigées.',
    keywords: ['quiz valeurs de la république', 'symboles de la république française', 'quiz laïcité', 'examen civique principes et valeurs', 'quiz devise de la france'],
    h1: ['Quiz valeurs de la République :', '20 questions corrigées'],
    lede: 'Devise, drapeau, Marseillaise, laïcité, égalité entre les femmes et les hommes : testez-vous sur les questions officielles du premier thème de l’examen civique, avec la correction après chaque réponse.',
    answer:
      'Le thème « Principes et valeurs de la République » compte 11 questions sur 40 à l’examen civique, dont 6 mises en situation. Les questions de connaissance portent surtout sur les symboles (article 2 de la Constitution) et sur la laïcité (loi de 1905). Les mises en situation demandent d’appliquer ces principes à un cas concret.',
    sheet: [
      {
        h2: 'Les symboles de la République française',
        intro: 'L’article 2 de la Constitution de 1958 fixe la langue, l’emblème, l’hymne, la devise et le principe de la République. Les autres symboles viennent de l’histoire et de l’usage.',
        facts: [
          ['Le drapeau tricolore', 'Bleu, blanc, rouge, en bandes verticales. C’est l’emblème national prévu par l’article 2 de la Constitution.'],
          ['La Marseillaise', 'L’hymne national, écrit par Rouget de Lisle en 1792. Il est joué lors des cérémonies officielles.'],
          ['La devise', '« Liberté, Égalité, Fraternité ». Elle est inscrite dans la Constitution et sur la façade des mairies et des écoles.'],
          ['Marianne', 'Une femme coiffée du bonnet phrygien qui représente la République. Son buste est présent dans les mairies, son visage sur les timbres.'],
          ['Le 14 juillet', 'La fête nationale, fixée en 1880. Elle rappelle la prise de la Bastille (1789) et la fête de la Fédération (1790).'],
          ['La langue française', '« La langue de la République est le français » (article 2). C’est la langue de l’administration, de la justice et de l’école.'],
          ['Le coq gaulois', 'Un symbole traditionnel, très utilisé dans le sport, mais pas un symbole officiel de la Constitution.'],
        ],
      },
      {
        h2: 'Les principes à connaître',
        facts: [
          ['Une République indivisible, laïque, démocratique et sociale', 'C’est l’article 1er de la Constitution. Il garantit l’égalité devant la loi de tous les citoyens, sans distinction d’origine, de race ou de religion.'],
          ['La laïcité', 'Loi du 9 décembre 1905 : séparation des Églises et de l’État. L’État est neutre, ne reconnaît et ne finance aucun culte, et garantit la liberté de croire, de ne pas croire ou de changer de religion.'],
          ['L’école publique', 'Depuis 2004, les signes religieux ostensibles sont interdits aux élèves des écoles, collèges et lycées publics.'],
          ['L’égalité entre les femmes et les hommes', 'Mêmes droits dans la famille, au travail et en politique. Refuser un emploi à cause du sexe est une discrimination punie par la loi.'],
          ['La fraternité', 'La solidarité entre citoyens : entraide, protection sociale, bénévolat dans les associations (loi de 1901).'],
        ],
      },
    ],
    traps: [
      'La devise de la République n’est pas « Travail, Famille, Patrie » : c’était celle du régime de Vichy (1940-1944).',
      'La laïcité n’interdit pas les religions : elle protège la liberté de chacun et impose la neutralité à l’État.',
      '« Unie dans la diversité » est la devise de l’Union européenne, pas celle de la France.',
    ],
    faq: [
      ['Quels sont les symboles de la République française ?', 'Le drapeau tricolore, l’hymne national La Marseillaise et la devise « Liberté, Égalité, Fraternité », tous trois cités à l’article 2 de la Constitution, ainsi que Marianne et la fête nationale du 14 juillet. Le coq gaulois est un symbole traditionnel, non officiel.'],
      ['Combien de questions sur les valeurs à l’examen civique ?', '11 questions sur 40, dont 6 mises en situation. Avec « Droits et devoirs », c’est le thème qui pèse le plus.'],
      ['Comment réussir les mises en situation ?', 'Cherchez le principe en jeu (égalité, laïcité, liberté d’expression) et choisissez la réponse qui le respecte. La bonne réponse est presque toujours celle qui protège la liberté et l’égalité de chacun, dans le respect de la loi.'],
    ],
  },
  {
    topic: 'droits',
    slug: 'quiz-droits-et-devoirs',
    short: 'Droits et devoirs',
    title: 'Quiz droits et devoirs du citoyen : 20 questions corrigées',
    description: 'Quiz gratuit sur les droits et devoirs en France : libertés, égalité, impôts, école, vote. Questions officielles de l’examen civique avec correction.',
    keywords: ['quiz droits et devoirs du citoyen', 'droits et devoirs examen civique', 'qcm citoyenneté', 'quiz citoyenneté française', 'droits et devoirs en france'],
    h1: ['Quiz droits et devoirs :', '20 questions corrigées'],
    lede: 'Libertés, égalité, impôts, scolarité, justice : entraînez-vous sur les questions officielles du thème « Droits et devoirs » de l’examen civique, avec l’explication après chaque réponse.',
    answer:
      'Le thème « Droits et devoirs » compte 11 questions sur 40 à l’examen civique, dont 6 mises en situation. Il repose sur la Déclaration des droits de l’homme et du citoyen de 1789 et sur la Constitution : ce que la loi garantit à chacun, et ce qu’elle demande en retour.',
    sheet: [
      {
        h2: 'Vos droits',
        facts: [
          ['La Déclaration de 1789', 'Adoptée le 26 août 1789, elle proclame que les hommes « naissent et demeurent libres et égaux en droits ». Elle fait partie de la Constitution.'],
          ['La liberté d’expression', 'Chacun peut donner son avis et critiquer le gouvernement. Les limites : l’injure, la diffamation et l’appel à la haine sont punis.'],
          ['La liberté de conscience', 'Croire, ne pas croire ou changer de religion est libre. Menacer quelqu’un pour sa religion est un délit.'],
          ['L’égalité et la non-discrimination', 'Refuser un logement, un emploi ou un service à cause de l’origine, du sexe, du handicap ou de la religion est interdit. Le Défenseur des droits aide les victimes.'],
          ['Le droit de grève et le droit syndical', 'Ils sont garantis par le préambule de la Constitution de 1946.'],
          ['Le mariage libre', 'Il faut le consentement libre des deux époux, majeurs. Le mariage forcé est interdit.'],
        ],
      },
      {
        h2: 'Vos devoirs',
        facts: [
          ['Respecter la loi', 'La loi s’applique à toutes les personnes présentes en France, françaises ou étrangères.'],
          ['Payer ses impôts', 'Chacun contribue selon ses moyens aux dépenses publiques (article 13 de la Déclaration de 1789).'],
          ['Scolariser ses enfants', 'L’instruction est obligatoire de 3 à 16 ans, pour les filles comme pour les garçons, quelle que soit la nationalité.'],
          ['Respecter les autres', 'Les violences, y compris au sein du couple et sur les enfants, sont punies par la loi.'],
          ['Participer à la justice', 'Un citoyen français tiré au sort doit siéger comme juré en cour d’assises.'],
        ],
      },
    ],
    traps: [
      'Voter est un droit des citoyens français, pas une obligation légale.',
      'La liberté d’expression n’autorise pas les insultes ni l’appel à la haine.',
      'Les droits fondamentaux s’appliquent à tous, pas seulement aux citoyens français.',
    ],
    faq: [
      ['Quels sont les devoirs du citoyen en France ?', 'Respecter la loi, payer ses impôts, scolariser ses enfants de 3 à 16 ans, respecter les droits des autres et, pour les citoyens français, être juré si l’on est tiré au sort. Voter est un droit et un devoir civique, mais ce n’est pas obligatoire.'],
      ['Combien de questions sur les droits et devoirs à l’examen ?', '11 questions sur 40, dont 6 mises en situation.'],
      ['Quel texte garantit les droits en France ?', 'La Déclaration des droits de l’homme et du citoyen de 1789, le préambule de la Constitution de 1946 et la Constitution de 1958, qui forment ensemble le « bloc de constitutionnalité ».'],
    ],
  },
  {
    topic: 'histoire',
    slug: 'quiz-histoire-de-france',
    short: 'Histoire et géographie',
    title: 'Quiz histoire de France avec réponses : 20 questions',
    description: 'Quiz d’histoire et géographie de France gratuit, avec réponses : dates, personnages, régions, culture. Questions officielles de l’examen civique.',
    keywords: ['quiz histoire de france', 'quiz histoire de france avec reponse', 'quiz géographie france', 'questions sur l histoire de france', 'examen civique histoire'],
    h1: ['Quiz histoire de France :', '20 questions avec réponses'],
    lede: 'Grandes dates, personnages, régions, fleuves et culture : un quiz d’histoire et de géographie de France tiré des questions officielles de l’examen civique, corrigé question par question.',
    answer:
      'Le thème « Histoire, géographie et culture » compte 8 questions sur 40 à l’examen civique, sans mise en situation. C’est le thème avec la plus longue liste de questions : il faut connaître une quinzaine de dates clés, la carte de France et quelques grands noms de la culture.',
    sheet: [
      {
        h2: 'Les dates de l’histoire de France à connaître',
        intro: 'Apprenez-les dans l’ordre, en frise : la plupart des questions de l’examen tombent sur ces dates.',
        facts: [
          ['1789', 'Début de la Révolution française, prise de la Bastille le 14 juillet, Déclaration des droits de l’homme le 26 août.'],
          ['1792', 'Proclamation de la Ire République. Louis XVI est exécuté en 1793.'],
          ['1804', 'Napoléon Bonaparte devient empereur des Français (Napoléon Ier).'],
          ['1848', 'Abolition définitive de l’esclavage et suffrage universel masculin.'],
          ['1881-1882', 'Lois Jules Ferry : école primaire gratuite, laïque et obligatoire.'],
          ['1905', 'Loi de séparation des Églises et de l’État.'],
          ['1914-1918', 'Première Guerre mondiale. L’armistice du 11 novembre 1918 est un jour férié.'],
          ['1939-1945', 'Seconde Guerre mondiale. Appel du général de Gaulle le 18 juin 1940, débarquement en Normandie le 6 juin 1944, victoire le 8 mai 1945.'],
          ['1944', 'Les femmes obtiennent le droit de vote. Elles votent pour la première fois en 1945.'],
          ['1951 et 1957', 'CECA puis Communauté économique européenne (traité de Rome) : débuts de la construction européenne.'],
          ['1958', 'Constitution de la Ve République, fondée par Charles de Gaulle, premier président élu de ce régime.'],
          ['1962', 'Le président sera élu au suffrage universel direct (première élection en 1965).'],
          ['1981', 'Abolition de la peine de mort, sous François Mitterrand.'],
          ['2002', 'L’euro remplace le franc.'],
        ],
      },
      {
        h2: 'La géographie de la France',
        facts: [
          ['Population', 'Environ 68 millions d’habitants. La majorité vit en ville, l’Île-de-France est la région la plus peuplée.'],
          ['Territoire', '13 régions en métropole, plus les territoires d’outre-mer comme la Guadeloupe, la Martinique, la Guyane, La Réunion et Mayotte.'],
          ['Mers et océans', 'La Manche au nord, l’océan Atlantique à l’ouest, la mer Méditerranée au sud. La Corse est une île de la Méditerranée.'],
          ['Montagnes', 'Les Alpes (frontière avec l’Italie), les Pyrénées (frontière avec l’Espagne), le Massif central, le Jura, les Vosges.'],
          ['Fleuves', 'La Loire (le plus long), la Seine (qui traverse Paris), le Rhône, la Garonne.'],
          ['Voisins', 'Belgique, Luxembourg, Allemagne, Suisse, Italie, Monaco, Espagne, Andorre.'],
        ],
      },
      {
        h2: 'La culture française',
        facts: [
          ['Écrivains', 'Molière (théâtre, XVIIe siècle), Jean de La Fontaine (fables), Victor Hugo, George Sand, Albert Camus (prix Nobel), Simone de Beauvoir.'],
          ['Artistes', 'Claude Monet et Auguste Renoir (impressionnisme), Paul Cézanne, Auguste Rodin (sculpteur), Édith Piaf, Claude Debussy.'],
          ['Lieux', 'Le Louvre et le musée d’Orsay à Paris, la tour Eiffel, Notre-Dame de Paris (incendie en 2019, rouverte en 2024).'],
          ['Panthéon', 'Il honore de grandes figures, comme Joséphine Baker, artiste et résistante, entrée au Panthéon en 2021.'],
        ],
      },
    ],
    traps: [
      'Le 11 novembre (1918) et le 8 mai (1945) sont deux jours fériés différents : ne les confondez pas.',
      'L’esclavage est aboli une première fois en 1794, rétabli en 1802, puis aboli définitivement en 1848.',
      'Le droit de vote des femmes date de 1944, pas de 1789 ni de 1848.',
    ],
    faq: [
      ['Quelles dates de l’histoire de France apprendre pour l’examen civique ?', '1789, 1792, 1804, 1848, 1881-1882, 1905, 1914-1918, 1939-1945, 1944, 1957, 1958, 1962, 1981 et 2002. Elles couvrent la grande majorité des questions d’histoire de la liste officielle.'],
      ['Combien de questions d’histoire et géographie à l’examen ?', '8 questions sur 40, sans mise en situation. Ce sont des questions de connaissance pure.'],
      ['Faut-il connaître la culture française ?', 'Un peu : quelques écrivains, peintres et monuments reviennent dans la liste officielle. Les fiches ci-dessus en donnent l’essentiel.'],
    ],
  },
  {
    topic: 'institutions',
    slug: 'quiz-institutions-francaises',
    short: 'Institutions',
    title: 'Quiz institutions françaises : 20 questions corrigées',
    description: 'Quiz gratuit sur les institutions françaises : président, Parlement, justice, vote, Union européenne. Questions officielles de l’examen civique.',
    keywords: ['quiz institutions françaises', 'institutions françaises examen civique', 'qcm institutions françaises', 'quiz président parlement', 'système politique français quiz'],
    h1: ['Quiz institutions françaises :', '20 questions corrigées'],
    lede: 'Président, gouvernement, Assemblée nationale, Sénat, justice, communes et Union européenne : testez-vous sur les questions officielles du thème « Système institutionnel et politique ».',
    answer:
      'Le thème « Système institutionnel et politique » compte 6 questions sur 40 à l’examen civique, sans mise en situation. Il faut savoir qui fait la loi, qui gouverne, qui juge, comment on vote et ce que fait l’Union européenne.',
    sheet: [
      {
        h2: 'Qui fait quoi dans la République',
        intro: 'La Constitution du 4 octobre 1958 sépare trois pouvoirs : exécutif, législatif et judiciaire.',
        facts: [
          ['Le président de la République', 'Élu pour 5 ans au suffrage universel direct. Il nomme le Premier ministre, est chef des armées et garant de la Constitution.'],
          ['Le gouvernement', 'Le Premier ministre et les ministres. Il applique les lois et conduit la politique du pays.'],
          ['Le Parlement', 'L’Assemblée nationale (577 députés élus pour 5 ans) et le Sénat (348 sénateurs élus pour 6 ans au suffrage indirect). Il vote les lois et contrôle le gouvernement.'],
          ['La justice', 'Exercée par des magistrats (juges et procureurs), indépendants du gouvernement.'],
          ['Le Conseil constitutionnel', 'Vérifie que les lois respectent la Constitution.'],
        ],
      },
      {
        h2: 'Le vote et les collectivités',
        facts: [
          ['Qui vote', 'Les citoyens français à partir de 18 ans, inscrits sur les listes électorales. Le vote est secret.'],
          ['Les citoyens européens', 'Ils peuvent voter en France aux élections municipales et européennes.'],
          ['La commune', 'Dirigée par le maire et le conseil municipal, élus pour 6 ans. La mairie gère l’état civil (naissances, mariages).'],
          ['Le département et la région', 'Collectivités élues. Le préfet représente l’État dans le département et la région.'],
          ['L’Union européenne', '27 pays membres. Le Parlement européen est élu par les citoyens tous les 5 ans. La monnaie est l’euro.'],
        ],
      },
    ],
    traps: [
      'Le préfet n’est pas élu : il est nommé et représente l’État. Le maire, lui, est élu.',
      'Les lois sont votées par le Parlement, pas par le président.',
      'Le Premier ministre est nommé par le président, il n’est pas élu directement par les citoyens.',
    ],
    faq: [
      ['Quelles sont les institutions de la France ?', 'Le président de la République, le gouvernement (Premier ministre et ministres), le Parlement (Assemblée nationale et Sénat), l’autorité judiciaire et le Conseil constitutionnel, organisés par la Constitution de 1958.'],
      ['Combien de questions sur les institutions à l’examen civique ?', '6 questions sur 40, sans mise en situation.'],
      ['Quelle différence entre l’Assemblée nationale et le Sénat ?', 'Les députés sont élus directement par les citoyens pour 5 ans. Les sénateurs sont élus pour 6 ans par des élus locaux. En cas de désaccord, l’Assemblée nationale a le dernier mot sur la loi.'],
    ],
  },
  {
    topic: 'societe',
    slug: 'quiz-vivre-en-france',
    short: 'Vivre en France',
    title: 'Quiz vivre en France : 20 questions corrigées (santé, travail)',
    description: 'Quiz gratuit sur la vie pratique en France : numéros d’urgence, santé, travail, famille, école. Questions officielles de l’examen civique, corrigées.',
    keywords: ['quiz vivre en france', 'vivre dans la société française examen civique', 'numéros d urgence france quiz', 'quiz vie en france', 'examen civique société française'],
    h1: ['Quiz vivre en France :', '20 questions corrigées'],
    lede: 'Numéros d’urgence, carte Vitale, médecin traitant, SMIC, France Travail, déclaration de naissance : les questions pratiques du thème « Vivre dans la société française », corrigées une à une.',
    answer:
      'Le thème « Vivre dans la société française » compte 4 questions sur 40 à l’examen civique, sans mise en situation. Ce sont les questions les plus concrètes : se soigner, travailler, fonder une famille et scolariser ses enfants.',
    sheet: [
      {
        h2: 'Les numéros d’urgence',
        intro: 'Gratuits, joignables 24 h sur 24, même sans crédit.',
        facts: [
          ['15', 'Le SAMU, pour une urgence médicale.'],
          ['17', 'La police ou la gendarmerie.'],
          ['18', 'Les pompiers (incendie, accident).'],
          ['112', 'Le numéro d’urgence européen, valable dans tous les pays de l’Union.'],
          ['114', 'Par SMS, pour les personnes sourdes ou qui ne peuvent pas parler.'],
        ],
      },
      {
        h2: 'Santé, travail et famille',
        facts: [
          ['Se soigner', 'Toute personne qui réside en France peut être soignée. La carte Vitale permet d’être remboursé par l’Assurance maladie (CPAM), la mutuelle complète le remboursement. Pour un problème non urgent, on va d’abord chez son médecin traitant.'],
          ['Travailler', 'La durée légale est de 35 heures par semaine. Le salaire ne peut pas être inférieur au SMIC. Le travail non déclaré est illégal. France Travail aide les personnes qui cherchent un emploi.'],
          ['Créer une entreprise', 'Une femme le peut comme un homme. Une personne étrangère en situation régulière le peut selon son titre de séjour.'],
          ['La famille', 'Le mariage est célébré à la mairie, avec le consentement libre des deux époux majeurs. Une naissance se déclare à la mairie dans les 5 jours.'],
          ['L’école', 'Obligatoire de 3 à 16 ans. L’école publique est gratuite et laïque.'],
        ],
      },
    ],
    traps: [
      'Le 15 est le SAMU et le 18 les pompiers : c’est la confusion la plus fréquente.',
      'Les urgences de l’hôpital sont pour les cas graves. Pour le reste, c’est le médecin traitant.',
      'Un mineur peut travailler à partir de 16 ans (14 ans pour certains travaux pendant les vacances).',
    ],
    faq: [
      ['Quels numéros d’urgence connaître en France ?', '15 pour le SAMU, 17 pour la police, 18 pour les pompiers, 112 pour les urgences dans toute l’Europe et 114 par SMS pour les personnes sourdes ou malentendantes.'],
      ['Combien de questions sur la vie en France à l’examen ?', '4 questions sur 40, sans mise en situation. C’est le thème le plus court, mais les questions sont faciles à retenir.'],
      ['Ce thème change-t-il selon la carte demandée ?', 'Les deux listes (CSP et carte de résident) couvrent les mêmes sujets. La liste carte de résident ajoute quelques questions plus précises.'],
    ],
  },
];

export const getThemeQuiz = (slug: string) => THEME_QUIZZES.find((t) => t.slug === slug);
export const themeQuizFor = (topic: QaTopic) => THEME_QUIZZES.find((t) => t.topic === topic)!;
