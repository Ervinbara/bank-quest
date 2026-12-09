// Calcul partagé du résultat d'un questionnaire client.
// Utilisé par le vrai parcours client (ClientQuiz) et par la démo publique,
// pour que la démo montre exactement ce que le produit calcule.

export const SCORE_THRESHOLDS = { ready: 75, potential: 50 }

export const computeScore = (questions, answersByQuestionId) => {
  if (!questions.length) return 0
  const total = questions.reduce((sum, question) => sum + (answersByQuestionId[question.id] || 0), 0)
  return Math.round((total / (questions.length * 5)) * 100)
}

// Points forts : réponses à 4 ou 5. Points à travailler : réponses à 1 ou 2, les plus faibles d'abord.
// `key` choisit l'identifiant renvoyé (le libellé `concept` côté produit, l'`id` côté démo).
export const buildInsights = (questions, answersByQuestionId, key = 'concept') => {
  const conceptAverages = questions.map((question) => ({
    concept: question[key],
    points: answersByQuestionId[question.id] || 0
  }))

  const strengths = conceptAverages
    .filter((item) => item.points >= 4)
    .sort((a, b) => b.points - a.points)
    .map((item) => item.concept)

  const weaknesses = conceptAverages
    .filter((item) => item.points <= 2)
    .sort((a, b) => a.points - b.points)
    .map((item) => item.concept)

  const fallbackSorted = [...conceptAverages].sort((a, b) => b.points - a.points)
  const finalStrengths = strengths.length > 0 ? strengths.slice(0, 3) : fallbackSorted.slice(0, 2).map((item) => item.concept)
  const finalWeaknesses =
    weaknesses.length > 0
      ? weaknesses.slice(0, 3)
      : [...fallbackSorted].reverse().slice(0, 2).map((item) => item.concept)

  return {
    strengths: Array.from(new Set(finalStrengths)),
    weaknesses: Array.from(new Set(finalWeaknesses))
  }
}
