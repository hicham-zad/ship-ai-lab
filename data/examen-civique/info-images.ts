// Info images for the French guides, drawn by scripts/generate-examen-info.mjs (no stock or AI art). Keyed by guide id.
// The first image sits under the H1; any second one goes after the quick answer. Alt text repeats the image's facts in full
// so Google Images and screen readers get the same information as the picture.

export interface InfoImage {
  file: string;
  alt: string;
  caption: string;
}

export const infoUrl = (file: string) => `https://shipailab.com/examen-civique/info/${file}.webp`;

export const EC_INFO_IMAGES: Record<string, InfoImage[]> = {
  'examen-2026': [{
    file: 'examen-civique-2026-format-40-questions-45-minutes',
    alt: 'Format de l’examen civique 2026 : 40 questions à choix multiples, 45 minutes au maximum, 32 bonnes réponses sur 40 pour réussir (80 %), 4 choix et une seule bonne réponse par question',
    caption: 'Le format de l’examen civique, exigé depuis le 1er janvier 2026 pour une première CSP, une carte de résident ou la naturalisation.',
  }],
  naturalisation: [{
    file: 'examen-civique-naturalisation-etapes-avant-demande',
    alt: 'Examen civique et naturalisation en 4 étapes : passer l’examen dans un centre agréé, obtenir 32 bonnes réponses sur 40, télécharger l’attestation de réussite, puis déposer la demande de naturalisation',
    caption: 'Pour la naturalisation, l’examen civique se passe avant de déposer la demande. Pas d’examen pour la nationalité par déclaration.',
  }],
  'carte-resident': [{
    file: 'examen-civique-carte-de-resident-csp-qui-est-concerne',
    alt: 'Examen civique carte de résident et CSP : concernés, la première carte de séjour pluriannuelle et la première carte de résident ; pas concernés, les renouvellements, les plus de 65 ans et la carte temporaire d’un an',
    caption: 'Qui passe l’examen civique pour une carte de séjour pluriannuelle ou une carte de résident, d’après Justice.fr.',
  }],
  inscription: [{
    file: 'inscription-examen-civique-etapes',
    alt: 'Inscription à l’examen civique en 5 étapes : vérifier que l’on est concerné, choisir un centre agréé CCIP ou France Éducation international, choisir la bonne mention, passer l’examen, garder l’attestation',
    caption: 'Les étapes de l’inscription à l’examen civique, auprès d’un des deux organismes agréés.',
  }],
  livret: [{
    file: 'documents-officiels-examen-civique-livret-du-citoyen',
    alt: 'Les 4 documents officiels pour réviser l’examen civique : le livret du citoyen, la charte des droits et devoirs du citoyen français, le programme de l’examen et la liste des questions de connaissance',
    caption: 'Le livret du citoyen et les trois autres documents gratuits publiés par le ministère de l’Intérieur.',
  }],
  questions: [
    {
      file: 'examen-civique-questions-repartition-par-theme',
      alt: 'Répartition des 40 questions de l’examen civique par thème : principes et valeurs de la République 11 dont 6 mises en situation, droits et devoirs 11 dont 6 mises en situation, histoire, géographie et culture 8, système institutionnel et politique 6, vivre dans la société française 4',
      caption: 'Combien de questions par thème à l’examen civique (CSP et carte de résident), d’après la CCI Paris Île-de-France.',
    },
    {
      file: 'exemple-question-examen-civique-14-juillet',
      alt: 'Exemple de question officielle de l’examen civique : À quoi correspond la date du 14 juillet ? Bonne réponse : la fête nationale française',
      caption: 'Une question de la liste officielle CSP, avec la bonne réponse et l’explication.',
    },
  ],
  prix: [{
    file: 'prix-examen-civique-remboursement-repassage',
    alt: 'Prix de l’examen civique : fixé par chaque centre agréé selon les recommandations du ministère ; absence justifiée, nouvelle date sans frais ; absence non justifiée, pas de remboursement ; repasser, nouvelle inscription payante',
    caption: 'Ce qu’il faut savoir sur le prix de l’examen civique avant de payer. Il n’existe pas de prix unique officiel.',
  }],
  centre: [{
    file: 'centre-examen-civique-trouver-jour-j',
    alt: 'Trouver un centre d’examen civique : outil de la CCI Paris Île-de-France (francais.cci-paris-idf.fr) et carte de France Éducation international ; le jour J, pièce d’identité valide, téléphone éteint, aucun document',
    caption: 'Les deux outils officiels pour trouver un centre agréé, et les règles du jour de l’examen.',
  }],
  resultat: [{
    file: 'resultat-examen-civique-seuil-32-sur-40',
    alt: 'Résultat de l’examen civique : 32 bonnes réponses sur 40 pour réussir, 8 erreurs au maximum ; résultat en 24 à 48 heures ouvrées, attestation numérique, durée de validité illimitée',
    caption: 'Seuil de réussite, délai du résultat et validité de l’attestation de l’examen civique.',
  }],
  'renouvellement-cr': [{
    file: 'renouvellement-carte-de-resident-2026',
    alt: 'Renouvellement de la carte de résident en 2026 : dépôt sur l’ANEF entre 4 et 2 mois avant la fin, pas d’examen civique pour la carte de 10 ans, examen civique et français B1 pour la carte permanente sauf après 65 ans, timbre de 250 € ou 350 €, 180 € de plus hors délai',
    caption: 'Les étapes du renouvellement de la carte de résident, d’après Service-Public.fr et le ministère de l’Intérieur.',
  }],
  attestation: [{
    file: 'attestation-examen-civique-mention-demarche',
    alt: 'Attestation d’examen civique : exigée pour une première CSP, une première carte de résident, la naturalisation et la carte de résident permanent ; pas exigée pour un renouvellement ni après 65 ans pour la CSP et la carte de résident ; pas de date d’expiration',
    caption: 'Quand l’attestation de réussite à l’examen civique est demandée, d’après les sources officielles.',
  }],
  timbre: [{
    file: 'timbre-fiscal-titre-de-sejour-2026-tarifs',
    alt: 'Timbre fiscal titre de séjour 2026 : première carte 350 € (300 € de taxe + 50 € de droit de timbre), renouvellement 250 €, regroupement familial 100 €, étudiant 100 € ou 150 € ; l’ancien tarif de 225 € n’est plus valable',
    caption: 'Les montants du timbre fiscal pour un titre de séjour en 2026, d’après Service-Public.fr.',
  }],
  cir: [{
    file: 'contrat-integration-republicaine-etapes',
    alt: 'Contrat d’intégration républicaine étape par étape : entretien OFII et test de français, signature pour 1 an, formation civique de 4 sessions et 24 heures, 600 heures de français si niveau inférieur à A2, examen civique 32 sur 40',
    caption: 'Les étapes du CIR et le lien avec l’examen civique depuis 2026.',
  }],
  dispense: [{
    file: 'dispense-examen-civique-qui-est-dispense',
    alt: 'Dispense de l’examen civique : dispensés, les plus de 65 ans pour la CSP et la carte de résident, les cas de santé ou handicap, les renouvellements ; pas dispensés d’office, la naturalisation et certains réfugiés',
    caption: 'Qui est dispensé de l’examen civique, et les cas où il faut quand même le passer.',
  }],
};
