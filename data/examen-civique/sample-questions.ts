// 40 official knowledge questions (CSP list, 8 per theme), copied from the Examen Civique Prépa app's question bank
// (~/Desktop/examen-civique/content). Question text is verbatim from the ministry list (formation-civique.interieur.gouv.fr,
// liste officielle des questions de connaissance CSP). The ministry publishes no answers: the answers and explanations are ours.
// Regenerate with the scratch extract script (8 first CSP refs per topic); do not hand-edit question wording.

export interface SampleQuestion {
  ref: string;
  q: string;
  choices: string[];
  /** Index of the right answer in choices. */
  answer: number;
  why: string;
}

export type Topic = 'principes' | 'institutions' | 'droits' | 'histoire' | 'societe';

export const SAMPLE_QUESTIONS: Record<Topic, SampleQuestion[]> = {
  "principes": [
    {
      "ref": "S000",
      "q": "À quoi correspond la date du 14 juillet ?",
      "choices": [
        "La fête nationale française",
        "La fête du Travail",
        "L'armistice de 1918",
        "Le jour de Noël"
      ],
      "answer": 0,
      "why": "Le 14 juillet est la fête nationale. Il rappelle la prise de la Bastille (1789) et la fête de la Fédération (1790)."
    },
    {
      "ref": "S001",
      "q": "Quel est l’un des symboles de la République française ?",
      "choices": [
        "La tour Eiffel",
        "La baguette",
        "Marianne",
        "Le béret"
      ],
      "answer": 2,
      "why": "Les symboles de la République sont le drapeau tricolore, La Marseillaise, la devise, Marianne et le 14 juillet."
    },
    {
      "ref": "S002",
      "q": "Le principe d’égalité signifie que :",
      "choices": [
        "Tout le monde a les mêmes droits et devoirs devant la loi",
        "Tout le monde gagne le même salaire",
        "Les citoyens français ont plus de droits que les étrangers en toutes choses",
        "Les hommes ont plus de droits que les femmes"
      ],
      "answer": 0,
      "why": "L'égalité signifie que la loi est la même pour tous, sans distinction d'origine, de sexe ou de religion."
    },
    {
      "ref": "S003",
      "q": "\"Liberté, égalité, fraternité\", c’est :",
      "choices": [
        "L'hymne national",
        "Le titre d'une loi de 1905",
        "La devise de la République française",
        "La devise de l'Union européenne"
      ],
      "answer": 2,
      "why": "« Liberté, égalité, fraternité » est la devise de la République, inscrite à l'article 2 de la Constitution."
    },
    {
      "ref": "S004",
      "q": "A-t-on le droit d'insulter publiquement quelqu’un parce qu’il est différent (handicap, apparence physique, sexe…) ?",
      "choices": [
        "Non, c'est une infraction punie par la loi",
        "Oui, c'est la liberté d'expression",
        "Oui, si on le pense vraiment",
        "Oui, sur les réseaux sociaux"
      ],
      "answer": 0,
      "why": "Les injures fondées sur le handicap, le sexe, l’origine ou l’apparence sont punies, y compris en ligne."
    },
    {
      "ref": "S005",
      "q": "Certains métiers peuvent-ils être réservés aux hommes ?",
      "choices": [
        "Oui, les métiers du bâtiment",
        "Oui, les métiers de l'armée",
        "Non, tous les métiers sont ouverts aux femmes et aux hommes",
        "Oui, si l'employeur le décide"
      ],
      "answer": 2,
      "why": "L'égalité entre les femmes et les hommes s'applique au travail : refuser un emploi en raison du sexe est une discrimination."
    },
    {
      "ref": "S006",
      "q": "De quand date la Constitution de la Ve République ?",
      "choices": [
        "1958",
        "1789",
        "1945",
        "1981"
      ],
      "answer": 0,
      "why": "La Constitution de la Ve République a été adoptée par référendum et promulguée le 4 octobre 1958."
    },
    {
      "ref": "S007",
      "q": "Le régime de la France est :",
      "choices": [
        "Une monarchie",
        "Une dictature",
        "Une république démocratique",
        "Un empire"
      ],
      "answer": 2,
      "why": "La France est une République démocratique : les dirigeants sont élus par le peuple."
    }
  ],
  "institutions": [
    {
      "ref": "S037",
      "q": "Qui nomme le Premier ministre ?",
      "choices": [
        "Les députés",
        "Le Sénat",
        "Les citoyens par référendum",
        "Le président de la République"
      ],
      "answer": 3,
      "why": "Le président de la République nomme le Premier ministre (article 8 de la Constitution)."
    },
    {
      "ref": "S038",
      "q": "Le Parlement est composé :",
      "choices": [
        "Le Gouvernement et les préfets",
        "L'Assemblée nationale et le Sénat",
        "Les maires et les conseillers municipaux",
        "Le président et les ministres"
      ],
      "answer": 1,
      "why": "Le Parlement compte deux chambres : l’Assemblée nationale (577 députés) et le Sénat (348 sénateurs)."
    },
    {
      "ref": "S039",
      "q": "Qu'est-ce que le pouvoir exécutif ? Le pouvoir :",
      "choices": [
        "De voter les lois",
        "De juger les infractions",
        "De contrôler la Constitution",
        "De diriger le pays et d'appliquer les lois"
      ],
      "answer": 3,
      "why": "Le pouvoir exécutif (président de la République et Gouvernement) conduit la politique du pays et fait appliquer les lois."
    },
    {
      "ref": "S040",
      "q": "Les dirigeants sont élus par les citoyens dans :",
      "choices": [
        "Une dictature",
        "Une monarchie absolue",
        "Une théocratie",
        "Une démocratie"
      ],
      "answer": 3,
      "why": "En démocratie, le pouvoir vient du peuple, qui choisit ses représentants par des élections libres."
    },
    {
      "ref": "S041",
      "q": "A-t-on le droit de ne pas respecter une loi ?",
      "choices": [
        "Oui, si on n’est pas d’accord",
        "Non, tout le monde doit respecter la loi",
        "Oui, si on est étranger",
        "Oui, pour des raisons religieuses"
      ],
      "answer": 1,
      "why": "La loi s’impose à tous. On peut la contester par des moyens légaux (vote, pétition, manifestation), mais pas refuser de l’appliquer."
    },
    {
      "ref": "S042",
      "q": "Qui doit respecter la loi ?",
      "choices": [
        "Seulement les citoyens français",
        "Seulement les adultes",
        "Seulement les fonctionnaires",
        "Toutes les personnes présentes en France"
      ],
      "answer": 3,
      "why": "La loi s’applique à tous, Français et étrangers, y compris aux dirigeants."
    },
    {
      "ref": "S043",
      "q": "Quel est le rôle de l'autorité judiciaire ?",
      "choices": [
        "Voter les lois",
        "Juger les litiges et sanctionner les infractions",
        "Diriger le Gouvernement",
        "Collecter les impôts"
      ],
      "answer": 1,
      "why": "Les juges appliquent la loi pour trancher les conflits et sanctionner ceux qui l’enfreignent. Ils sont indépendants."
    },
    {
      "ref": "S044",
      "q": "Quel pouvoir détient un juge ? Le pouvoir :",
      "choices": [
        "Législatif",
        "Exécutif",
        "Militaire",
        "Judiciaire"
      ],
      "answer": 3,
      "why": "Les juges exercent le pouvoir judiciaire, séparé des pouvoirs exécutif et législatif."
    }
  ],
  "droits": [
    {
      "ref": "S083",
      "q": "Comment s’appelle la Constitution actuelle de la France ?",
      "choices": [
        "Le Code civil",
        "La Charte de Napoléon",
        "La Constitution de 1789",
        "La Constitution de la Ve République (1958)"
      ],
      "answer": 3,
      "why": "La Constitution actuelle est celle du 4 octobre 1958, qui fonde la Ve République."
    },
    {
      "ref": "S084",
      "q": "Comment s'appelle le texte qui énonce les droits et devoirs des personnes résidant en France ?",
      "choices": [
        "Le règlement intérieur",
        "La Déclaration des droits de l'homme et du citoyen",
        "Le Code de la route",
        "Le contrat de travail"
      ],
      "answer": 1,
      "why": "La Déclaration de 1789, qui fait partie de la Constitution, énonce les droits fondamentaux et les devoirs de chacun."
    },
    {
      "ref": "S085",
      "q": "Concernant les droits individuels, quelle proposition est correcte ?",
      "choices": [
        "Ils sont réservés aux Français",
        "Ils sont réservés aux hommes",
        "Ils peuvent être retirés par la famille",
        "Ils sont garantis à toute personne, quelle que soit son origine"
      ],
      "answer": 3,
      "why": "Les droits fondamentaux (liberté, sûreté, dignité, vie privée…) protègent toute personne présente en France."
    },
    {
      "ref": "S086",
      "q": "De quelle année date la Déclaration des droits de l’homme et du citoyen ?",
      "choices": [
        "1905",
        "1789",
        "1948",
        "1958"
      ],
      "answer": 1,
      "why": "La Déclaration des droits de l’homme et du citoyen a été adoptée le 26 août 1789."
    },
    {
      "ref": "S087",
      "q": "Lequel de ces droits est un droit fondamental ?",
      "choices": [
        "Le droit d'avoir une voiture",
        "Le droit de ne pas payer ses dettes",
        "Le droit de se faire justice soi-même",
        "La liberté d'expression"
      ],
      "answer": 3,
      "why": "La liberté d’expression, la liberté de conscience, l’égalité ou le droit à un procès équitable sont des droits fondamentaux."
    },
    {
      "ref": "S088",
      "q": "Parmi ces textes, lequel garantit les droits et libertés en France ?",
      "choices": [
        "Le Code de la route",
        "La Constitution",
        "Le règlement d’un immeuble",
        "Un contrat de location"
      ],
      "answer": 1,
      "why": "La Constitution, avec la Déclaration de 1789 et le préambule de 1946, garantit les droits et libertés."
    },
    {
      "ref": "S089",
      "q": "Qu’est-ce que la liberté d’expression ?",
      "choices": [
        "Le droit d’insulter les autres",
        "Le droit de mentir sur quelqu’un",
        "Le droit de ne jamais être contredit",
        "Le droit de dire et publier ses opinions, dans les limites de la loi"
      ],
      "answer": 3,
      "why": "Chacun peut exprimer ses idées, mais l’injure, la diffamation et l’incitation à la haine sont punies."
    },
    {
      "ref": "S090",
      "q": "Quel droit permet à une personne de se défendre devant la justice ?",
      "choices": [
        "Le droit de vote",
        "Le droit de grève",
        "Le droit d'association",
        "Le droit à un avocat (droits de la défense)"
      ],
      "answer": 3,
      "why": "Toute personne a droit à un procès équitable et à l’assistance d’un avocat, gratuit sous conditions (aide juridictionnelle)."
    }
  ],
  "histoire": [
    {
      "ref": "S113",
      "q": "En quelle année a débuté la Révolution française ?",
      "choices": [
        "1492",
        "1815",
        "1914",
        "1789"
      ],
      "answer": 3,
      "why": "La Révolution française commence en 1789, avec la prise de la Bastille le 14 juillet."
    },
    {
      "ref": "S114",
      "q": "Qui était Napoléon Ier ?",
      "choices": [
        "Un roi d’Espagne",
        "Un empereur des Français",
        "Un président de la Ve République",
        "Un peintre"
      ],
      "answer": 1,
      "why": "Napoléon Bonaparte devient empereur en 1804. Il crée notamment le Code civil, le baccalauréat et les préfets."
    },
    {
      "ref": "S115",
      "q": "Lequel de ces personnages historiques est français ?",
      "choices": [
        "Christophe Colomb",
        "Abraham Lincoln",
        "Gandhi",
        "Jeanne d’Arc"
      ],
      "answer": 3,
      "why": "Jeanne d’Arc (XVe siècle) est une héroïne de l’histoire de France pendant la guerre de Cent Ans."
    },
    {
      "ref": "S116",
      "q": "Dans quelle République est-on aujourd'hui ?",
      "choices": [
        "La IIIe République",
        "La Ve République",
        "La IVe République",
        "La Ire République"
      ],
      "answer": 1,
      "why": "La Ve République existe depuis 1958."
    },
    {
      "ref": "S117",
      "q": "Qu'est-ce que la Shoah ?",
      "choices": [
        "Une fête religieuse",
        "Une bataille de 1914",
        "Un traité de paix",
        "Le génocide des Juifs par les nazis pendant la Seconde Guerre mondiale"
      ],
      "answer": 3,
      "why": "Près de 6 millions de Juifs ont été exterminés. En France, plus de 75 000 Juifs ont été déportés, avec la complicité du régime de Vichy."
    },
    {
      "ref": "S118",
      "q": "Quel pays ou région du monde a été colonisé par la France ?",
      "choices": [
        "Le Brésil",
        "L'Algérie",
        "L'Inde entière",
        "L'Australie"
      ],
      "answer": 1,
      "why": "La France a colonisé notamment l’Algérie (1830-1962), une grande partie de l’Afrique de l’Ouest et l’Indochine."
    },
    {
      "ref": "S119",
      "q": "Qui a rendu l’école gratuite, laïque et obligatoire ?",
      "choices": [
        "Napoléon Ier",
        "Louis XIV",
        "Victor Hugo",
        "Jules Ferry"
      ],
      "answer": 3,
      "why": "Les lois Jules Ferry (1881-1882) ont rendu l’école primaire publique gratuite, laïque et obligatoire."
    },
    {
      "ref": "S120",
      "q": "Quand a eu lieu la Seconde Guerre mondiale ?",
      "choices": [
        "De 1914 à 1918",
        "De 1870 à 1871",
        "De 1954 à 1962",
        "De 1939 à 1945"
      ],
      "answer": 3,
      "why": "La Seconde Guerre mondiale dure de 1939 à 1945 ; la France est occupée de 1940 à 1944."
    }
  ],
  "societe": [
    {
      "ref": "S160",
      "q": "Quel numéro d'urgence permet d'appeler le SAMU ?",
      "choices": [
        "15",
        "17",
        "18",
        "3919"
      ],
      "answer": 0,
      "why": "15 : SAMU ; 17 : police ; 18 : pompiers ; 112 : numéro d’urgence européen ; 114 : par SMS pour les personnes sourdes ou malentendantes."
    },
    {
      "ref": "S161",
      "q": "Quel numéro d'urgence permet d'appeler les pompiers ?",
      "choices": [
        "15",
        "17",
        "18",
        "115"
      ],
      "answer": 2,
      "why": "Le 18 joint les sapeurs-pompiers (incendie, accident, danger). Le 115 est le Samu social (hébergement d’urgence)."
    },
    {
      "ref": "S162",
      "q": "Après avoir obtenu le permis de conduire, que faut-il faire pour pouvoir conduire sa voiture ?",
      "choices": [
        "Assurer la voiture et avoir le certificat d’immatriculation (carte grise)",
        "Rien de plus",
        "Demander l’autorisation au maire",
        "Repasser le permis chaque année"
      ],
      "answer": 0,
      "why": "Tout véhicule doit être assuré et immatriculé à son nom. Conduire sans assurance est un délit."
    },
    {
      "ref": "S163",
      "q": "À quelles conditions un mariage est-il reconnu juridiquement ?",
      "choices": [
        "S’il est célébré dans un lieu de culte",
        "Si les familles sont d’accord",
        "S’il est célébré à la mairie, avec le consentement libre des deux époux majeurs",
        "S’il y a une grande fête"
      ],
      "answer": 2,
      "why": "Seul le mariage civil, célébré par l’officier d’état civil à la mairie, a une valeur légale. Il doit précéder toute cérémonie religieuse."
    },
    {
      "ref": "S164",
      "q": "Quand faut-il déclarer son enfant au service d'état civil de la mairie ?",
      "choices": [
        "Dans les 5 jours qui suivent la naissance",
        "Dans l’année",
        "Avant les 3 ans de l’enfant",
        "Ce n’est pas obligatoire"
      ],
      "answer": 0,
      "why": "La déclaration de naissance est obligatoire dans les 5 jours, à la mairie du lieu de naissance."
    },
    {
      "ref": "S165",
      "q": "Le travail non déclaré est :",
      "choices": [
        "Autorisé",
        "Recommandé",
        "Illégal",
        "Autorisé pour les étrangers"
      ],
      "answer": 2,
      "why": "Le travail « au noir » est interdit : le salarié n’a ni protection sociale ni droits à la retraite, et l’employeur risque des sanctions pénales."
    },
    {
      "ref": "S166",
      "q": "Que doit faire un employeur pour fixer un salaire ?",
      "choices": [
        "Respecter au minimum le SMIC et la convention collective",
        "Payer ce qu’il veut",
        "Payer moins les femmes",
        "Payer en liquide sans fiche de paie"
      ],
      "answer": 0,
      "why": "Le salaire ne peut pas être inférieur au SMIC ni au minimum de la convention collective. À travail égal, salaire égal entre femmes et hommes."
    },
    {
      "ref": "S167",
      "q": "Qu'est-ce que le SMIC ?",
      "choices": [
        "Une aide au logement",
        "Un impôt",
        "Le salaire minimum légal",
        "Une assurance santé"
      ],
      "answer": 2,
      "why": "Le SMIC (salaire minimum interprofessionnel de croissance) est revalorisé au moins une fois par an."
    }
  ]
};
