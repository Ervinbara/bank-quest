// Les thèmes du questionnaire par défaut sont stockés sans accents : ils servent de clés
// (en base et dans les calculs). Cette table ne sert qu'à les afficher correctement.
const CONCEPT_LABELS = {
  'Epargne de precaution': 'Épargne de précaution',
  'Bases de l investissement': 'Bases de l’investissement',
  'Preparation retraite': 'Préparation de la retraite',
  Fiscalite: 'Fiscalité'
}

export const conceptLabel = (concept) => CONCEPT_LABELS[concept] || concept
