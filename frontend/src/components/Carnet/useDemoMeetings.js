import { useMemo } from 'react'
import { buildInsights, computeScore } from '@/lib/quizInsights'
import { demoQuestions } from '@/data/demoCarnet'

const conceptOf = (id) => demoQuestions.find((question) => question.id === id)?.concept

// Calcule, pour chaque rendez-vous, le score, les priorités et la vigilance
// avec le même calcul que le parcours client réel.
export const resultForAnswers = (answers) => {
  const score = computeScore(demoQuestions, answers)
  const { strengths, weaknesses } = buildInsights(demoQuestions, answers, 'id')
  const vigilance = demoQuestions.filter((question) => answers[question.id] === 1).map((question) => question.id)
  return {
    score,
    strengths,
    weaknesses,
    vigilance,
    strengthLabels: strengths.map(conceptOf),
    weaknessLabels: weaknesses.map(conceptOf),
    vigilanceLabels: vigilance.map(conceptOf)
  }
}

export default function useDemoMeetings(meetings) {
  return useMemo(() => meetings.map((meeting) => ({ ...meeting, result: resultForAnswers(meeting.answers) })), [meetings])
}
