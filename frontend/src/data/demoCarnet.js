// Données de la démo publique.
// Les questions reprennent celles du vrai questionnaire client (data/clientQuizQuestions.js) :
// mêmes identifiants, même barème de 1 à 5 points. Seuls les libellés sont traduits.
// La cliente « Julie M. » est fictive : elle est signalée comme telle partout où elle apparaît.

export const demoQuestions = [
  {
    id: 'budget_monthly',
    concept: { fr: 'Suivi du budget', en: 'Budget tracking' },
    prompt: { fr: 'Suivez-vous votre budget mensuel de façon régulière ?', en: 'Do you track your monthly budget regularly?' },
    options: [
      { fr: 'Jamais', en: 'Never' },
      { fr: 'Rarement', en: 'Rarely' },
      { fr: 'Parfois', en: 'Sometimes' },
      { fr: 'Souvent', en: 'Often' },
      { fr: 'Toujours', en: 'Always' }
    ]
  },
  {
    id: 'savings_buffer',
    concept: { fr: 'Épargne de précaution', en: 'Emergency savings' },
    prompt: {
      fr: 'Disposez-vous d’une épargne couvrant au moins 3 mois de dépenses ?',
      en: 'Do you have savings covering at least 3 months of expenses?'
    },
    options: [
      { fr: 'Pas du tout', en: 'Not at all' },
      { fr: 'Moins d’un mois', en: 'Less than a month' },
      { fr: 'Environ 1 à 2 mois', en: 'About 1 to 2 months' },
      { fr: 'Environ 3 mois', en: 'About 3 months' },
      { fr: 'Plus de 3 mois', en: 'More than 3 months' }
    ]
  },
  {
    id: 'debt_management',
    concept: { fr: 'Gestion des dettes', en: 'Debt management' },
    prompt: { fr: 'Votre niveau de dettes est-il maîtrisé et planifié ?', en: 'Is your debt under control and planned?' },
    options: [
      { fr: 'Pas du tout', en: 'Not at all' },
      { fr: 'Peu maîtrisé', en: 'Barely' },
      { fr: 'Partiellement', en: 'Partly' },
      { fr: 'Plutôt maîtrisé', en: 'Mostly' },
      { fr: 'Totalement maîtrisé', en: 'Fully' }
    ]
  },
  {
    id: 'investing_basics',
    concept: { fr: 'Bases de l’investissement', en: 'Investing basics' },
    prompt: {
      fr: 'Comprenez-vous les notions de risque et de diversification ?',
      en: 'Do you understand risk and diversification?'
    },
    options: [
      { fr: 'Pas du tout', en: 'Not at all' },
      { fr: 'Très peu', en: 'Very little' },
      { fr: 'Quelques notions', en: 'Some notions' },
      { fr: 'Bonne compréhension', en: 'Good understanding' },
      { fr: 'Très bonne compréhension', en: 'Very good understanding' }
    ]
  },
  {
    id: 'retirement_planning',
    concept: { fr: 'Préparation de la retraite', en: 'Retirement planning' },
    prompt: { fr: 'Avez-vous déjà commencé à préparer votre retraite ?', en: 'Have you started planning for retirement?' },
    options: [
      { fr: 'Pas encore', en: 'Not yet' },
      { fr: 'J’y pense', en: 'Thinking about it' },
      { fr: 'Premières actions', en: 'First steps taken' },
      { fr: 'Plan en cours', en: 'Plan in progress' },
      { fr: 'Plan structuré', en: 'Structured plan' }
    ]
  },
  {
    id: 'insurance_coverage',
    concept: { fr: 'Protection et assurance', en: 'Protection and insurance' },
    prompt: {
      fr: 'Votre couverture d’assurance est-elle adaptée à votre situation ?',
      en: 'Is your insurance coverage suited to your situation?'
    },
    options: [
      { fr: 'Pas du tout', en: 'Not at all' },
      { fr: 'Insuffisante', en: 'Insufficient' },
      { fr: 'Moyenne', en: 'Average' },
      { fr: 'Bonne', en: 'Good' },
      { fr: 'Très bonne', en: 'Very good' }
    ]
  },
  {
    id: 'tax_awareness',
    concept: { fr: 'Fiscalité', en: 'Taxation' },
    prompt: {
      fr: 'Connaissez-vous les principaux leviers d’optimisation fiscale ?',
      en: 'Do you know the main tax optimisation levers?'
    },
    options: [
      { fr: 'Pas du tout', en: 'Not at all' },
      { fr: 'Très peu', en: 'Very little' },
      { fr: 'Quelques notions', en: 'Some notions' },
      { fr: 'Bonne connaissance', en: 'Good knowledge' },
      { fr: 'Maîtrise avancée', en: 'Advanced' }
    ]
  },
  {
    id: 'project_planning',
    concept: { fr: 'Planification des projets', en: 'Project planning' },
    prompt: { fr: 'Vos projets financiers sont-ils clairement planifiés ?', en: 'Are your financial projects clearly planned?' },
    options: [
      { fr: 'Pas de plan', en: 'No plan' },
      { fr: 'Plan flou', en: 'Vague plan' },
      { fr: 'Plan partiel', en: 'Partial plan' },
      { fr: 'Plan clair', en: 'Clear plan' },
      { fr: 'Plan détaillé et suivi', en: 'Detailed, tracked plan' }
    ]
  }
]

const answers = (points) => Object.fromEntries(demoQuestions.map((question, index) => [question.id, points[index]]))

// Trois rendez-vous de la cliente fictive, du plus ancien au plus récent.
// Ordre des points : budget, épargne, dettes, investissement, retraite, assurance, fiscalité, projets.
export const demoClient = {
  name: 'Julie M.',
  age: 38,
  context: {
    fr: 'Salariée, deux enfants, souhaite acheter sa résidence principale d’ici trois ans.',
    en: 'Employee, two children, plans to buy her home within three years.'
  },
  meetings: [
    { id: 'jan', date: { fr: '18 janv.', en: 'Jan 18' }, answers: answers([3, 1, 2, 2, 1, 3, 2, 3]) },
    { id: 'apr', date: { fr: '3 avril', en: 'Apr 3' }, answers: answers([4, 2, 3, 2, 2, 3, 2, 3]) },
    { id: 'sep', date: { fr: '12 sept.', en: 'Sep 12' }, answers: answers([4, 2, 3, 3, 2, 4, 2, 4]) }
  ]
}

// Mêmes seuils et mêmes règles de recommandation que le parcours client réel (pages/ClientQuiz.jsx).
export const qualificationFor = (score) => {
  if (score >= 75) return { fr: 'Excellent niveau', en: 'Excellent level' }
  if (score >= 50) return { fr: 'Bon potentiel', en: 'Good potential' }
  return { fr: 'Priorité d’accompagnement', en: 'Support priority' }
}

export const recommendationsFor = (score, weaknessIds) => {
  const items = []
  if (score < 50) {
    items.push({ fr: 'Prévoir un rendez-vous pour construire un plan financier de base.', en: 'Book a meeting to build a basic financial plan.' })
  } else if (score < 75) {
    items.push({ fr: 'Consolider les acquis avec un plan d’action sur 3 mois.', en: 'Consolidate with a 3-month action plan.' })
  } else {
    items.push({ fr: 'Optimiser les leviers avancés avec une stratégie patrimoniale ciblée.', en: 'Optimise advanced levers with a targeted wealth strategy.' })
  }
  if (weaknessIds.includes('savings_buffer')) {
    items.push({ fr: 'Mettre en place une épargne automatique jusqu’à 3 mois de dépenses.', en: 'Set up automatic savings up to 3 months of expenses.' })
  }
  if (weaknessIds.includes('debt_management')) {
    items.push({ fr: 'Structurer un plan de réduction des dettes prioritaires.', en: 'Structure a plan to reduce priority debts.' })
  }
  if (weaknessIds.includes('tax_awareness')) {
    items.push({ fr: 'Identifier un ou deux leviers fiscaux adaptés au profil.', en: 'Identify one or two tax levers suited to the profile.' })
  }
  if (weaknessIds.includes('retirement_planning')) {
    items.push({ fr: 'Définir un objectif retraite et une projection de versements.', en: 'Set a retirement goal and a contribution projection.' })
  }
  return items.slice(0, 4)
}
