export const clientQuizQuestions = [
  {
    id: 'budget_monthly',
    concept: 'Budget mensuel',
    prompt: 'Suivez-vous votre budget mensuel de façon régulière ?',
    options: [
      { label: 'Jamais', points: 1 },
      { label: 'Rarement', points: 2 },
      { label: 'Parfois', points: 3 },
      { label: 'Souvent', points: 4 },
      { label: 'Toujours', points: 5 }
    ]
  },
  {
    id: 'savings_buffer',
    concept: 'Epargne de precaution',
    prompt: 'Disposez-vous d’une épargne couvrant au moins 3 mois de dépenses ?',
    options: [
      { label: 'Pas du tout', points: 1 },
      { label: 'Moins d’un mois', points: 2 },
      { label: 'Environ 1-2 mois', points: 3 },
      { label: 'Environ 3 mois', points: 4 },
      { label: 'Plus de 3 mois', points: 5 }
    ]
  },
  {
    id: 'debt_management',
    concept: 'Gestion des dettes',
    prompt: 'Votre niveau de dettes est-il maîtrisé et planifié ?',
    options: [
      { label: 'Non maîtrisé', points: 1 },
      { label: 'Très difficile', points: 2 },
      { label: 'Moyennement stable', points: 3 },
      { label: 'Plutôt stable', points: 4 },
      { label: 'Complètement maîtrisé', points: 5 }
    ]
  },
  {
    id: 'investing_basics',
    concept: 'Bases de l investissement',
    prompt: 'Comprenez-vous les notions de risque et de diversification ?',
    options: [
      { label: 'Pas du tout', points: 1 },
      { label: 'Très peu', points: 2 },
      { label: 'Notions de base', points: 3 },
      { label: 'Bonne compréhension', points: 4 },
      { label: 'Très bonne compréhension', points: 5 }
    ]
  },
  {
    id: 'retirement_planning',
    concept: 'Preparation retraite',
    prompt: 'Avez-vous déjà commencé à préparer votre retraite ?',
    options: [
      { label: 'Pas commencé', points: 1 },
      { label: 'Réflexion en cours', points: 2 },
      { label: 'Démarrage récent', points: 3 },
      { label: 'Plan établi', points: 4 },
      { label: 'Plan suivi régulièrement', points: 5 }
    ]
  },
  {
    id: 'insurance_coverage',
    concept: 'Protection et assurance',
    prompt: 'Votre couverture assurance est-elle adaptée à votre situation ?',
    options: [
      { label: 'Non adaptée', points: 1 },
      { label: 'Partiellement adaptée', points: 2 },
      { label: 'Acceptable', points: 3 },
      { label: 'Bien adaptée', points: 4 },
      { label: 'Optimisée', points: 5 }
    ]
  },
  {
    id: 'tax_awareness',
    concept: 'Fiscalite',
    prompt: 'Connaissez-vous les principaux leviers d’optimisation fiscale ?',
    options: [
      { label: 'Pas du tout', points: 1 },
      { label: 'Très peu', points: 2 },
      { label: 'Quelques notions', points: 3 },
      { label: 'Bonne connaissance', points: 4 },
      { label: 'Maîtrise avancée', points: 5 }
    ]
  },
  {
    id: 'project_planning',
    concept: 'Planification des projets',
    prompt: 'Vos projets financiers sont-ils clairement planifiés ?',
    options: [
      { label: 'Pas de plan', points: 1 },
      { label: 'Plan flou', points: 2 },
      { label: 'Plan partiel', points: 3 },
      { label: 'Plan clair', points: 4 },
      { label: 'Plan détaillé et suivi', points: 5 }
    ]
  }
]
