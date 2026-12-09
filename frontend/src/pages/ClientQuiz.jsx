import { useCallback, useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react'
import { clientQuizQuestions } from '@/data/clientQuizQuestions'
import { getQuizClient, getQuizClientByToken, submitClientQuizResult } from '@/services/clientService'
import { buildInsights } from '@/lib/quizInsights'

const getScoreLabel = (score) => {
  if (score >= 75) return 'Excellent niveau'
  if (score >= 50) return 'Bon potentiel'
  return 'Priorité d’accompagnement'
}

// Les thèmes sont stockés sans accents : on les affiche correctement au client.
const CONCEPT_LABELS = {
  'Epargne de precaution': 'Épargne de précaution',
  'Bases de l investissement': 'Bases de l’investissement',
  'Preparation retraite': 'Préparation de la retraite',
  Fiscalite: 'Fiscalité'
}
const conceptLabel = (concept) => CONCEPT_LABELS[concept] || concept

function QuizFrame({ children, wide = false }) {
  return (
    <div className="carnet min-h-screen bg-carnet-deep p-2 font-carnet text-carnet-ink sm:p-5">
      <div className={`mx-auto rounded-[20px] bg-carnet-cover p-2 sm:p-4 ${wide ? 'max-w-3xl' : 'max-w-2xl'}`}>
        <p className="px-3 pb-3 pt-2 text-xl font-black sm:px-4">FinMate</p>
        <main className="rounded-md bg-carnet-page px-5 py-8 sm:px-10 sm:py-10">{children}</main>
      </div>
    </div>
  )
}

const getProgressStorageKey = (clientId, token) => `finmate-quiz-progress:${clientId}:${token}`

const getAccessErrorMessage = (err) => {
  // Sans accents : les messages du service peuvent être écrits « révoqué » ou « revoque ».
  const message = String(err?.message || '').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
  if (message.includes('expire')) return 'Ce lien d’invitation a expiré. Contactez votre conseiller.'
  if (message.includes('revoque')) return 'Ce lien d’invitation n’est plus actif. Contactez votre conseiller.'
  return 'Lien invalide ou client introuvable'
}

const buildRecommendations = (score, weaknesses) => {
  const suggestions = []

  if (score < 50) {
    suggestions.push('Prioriser un rendez-vous pour construire un plan financier de base.')
  } else if (score < 75) {
    suggestions.push('Consolider les acquis avec un plan d’action sur 3 mois.')
  } else {
    suggestions.push('Optimiser les leviers avancés avec une stratégie patrimoniale ciblée.')
  }

  if (weaknesses.includes('Epargne de precaution')) {
    suggestions.push('Mettre en place une épargne automatique jusqu’à 3 mois de dépenses.')
  }
  if (weaknesses.includes('Gestion des dettes')) {
    suggestions.push('Structurer un plan de reduction des dettes prioritaires.')
  }
  if (weaknesses.includes('Fiscalite')) {
    suggestions.push('Identifier un ou deux leviers d’optimisation fiscale adaptés au profil.')
  }
  if (weaknesses.includes('Preparation retraite')) {
    suggestions.push('Définir un objectif retraite et une projection de versements.')
  }

  return suggestions.slice(0, 4)
}

export default function ClientQuiz() {
  const { clientId: routeValue } = useParams()
  const [searchParams] = useSearchParams()
  const queryToken = searchParams.get('token')

  const [client, setClient] = useState(null)
  const [quizQuestions, setQuizQuestions] = useState(clientQuizQuestions)
  const [questionnaireName, setQuestionnaireName] = useState('Questionnaire standard')
  const [resolvedClientId, setResolvedClientId] = useState('')
  const [resolvedToken, setResolvedToken] = useState('')
  const [loadingClient, setLoadingClient] = useState(true)
  const [error, setError] = useState(null)
  const [started, setStarted] = useState(false)
  const [resumeAvailable, setResumeAvailable] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [saving, setSaving] = useState(false)
  const [completedResult, setCompletedResult] = useState(null)

  const currentQuestion = quizQuestions[currentIndex]
  const totalQuestions = quizQuestions.length
  const answeredCount = Object.keys(answers).length
  const progress = Math.round((answeredCount / totalQuestions) * 100)

  const loadClient = useCallback(async () => {
    if (!routeValue) {
      setError("Lien d'invitation incomplet")
      setLoadingClient(false)
      return
    }

    try {
      setLoadingClient(true)
      setError(null)

      let resolvedClient = null
      let clientId = ''
      let token = ''

      // Compatibilite: ancien format /quiz/:clientId?token=... + nouveau /quiz/:token
      if (queryToken) {
        const data = await getQuizClient(routeValue, queryToken)
        resolvedClient = data.client || data
        clientId = routeValue
        token = queryToken
        const invitationQuestionnaire = data.invitation?.questionnaire
        if (invitationQuestionnaire?.questions?.length > 0) {
          setQuizQuestions(
            invitationQuestionnaire.questions.map((question, index) => ({
              id: question.id || `q-${index}`,
              concept: question.concept || 'General',
              theme: question.theme || 'general',
              prompt: question.prompt || question.questionText || '',
              options: question.options || []
            }))
          )
          setQuestionnaireName(invitationQuestionnaire.name || 'Questionnaire personnalise')
        } else {
          setQuizQuestions(clientQuizQuestions)
          setQuestionnaireName('Questionnaire standard')
        }
      } else {
        const data = await getQuizClientByToken(routeValue)
        resolvedClient = data.client
        clientId = data.invitation.clientId
        token = data.invitation.token
        const invitationQuestionnaire = data.invitation?.questionnaire
        if (invitationQuestionnaire?.questions?.length > 0) {
          setQuizQuestions(
            invitationQuestionnaire.questions.map((question, index) => ({
              id: question.id || `q-${index}`,
              concept: question.concept || 'General',
              theme: question.theme || 'general',
              prompt: question.prompt || question.questionText || '',
              options: question.options || []
            }))
          )
          setQuestionnaireName(invitationQuestionnaire.name || 'Questionnaire personnalise')
        } else {
          setQuizQuestions(clientQuizQuestions)
          setQuestionnaireName('Questionnaire standard')
        }
      }

      setClient(resolvedClient)
      setResolvedClientId(clientId)
      setResolvedToken(token)
    } catch (err) {
      console.error('Erreur chargement quiz client:', err)
      setError(getAccessErrorMessage(err))
    } finally {
      setLoadingClient(false)
    }
  }, [routeValue, queryToken])

  useEffect(() => {
    void loadClient()
  }, [loadClient])

  useEffect(() => {
    if (!client || !resolvedClientId || !resolvedToken) return

    const storageKey = getProgressStorageKey(resolvedClientId, resolvedToken)
    const raw = localStorage.getItem(storageKey)

    if (!raw) {
      setResumeAvailable(false)
      return
    }

    try {
      const parsed = JSON.parse(raw)
      if (parsed?.answers && typeof parsed.currentIndex === 'number') {
        setAnswers(parsed.answers)
        setCurrentIndex(Math.min(Math.max(parsed.currentIndex, 0), totalQuestions - 1))
        setStarted(Boolean(parsed.started))
        setResumeAvailable(Object.keys(parsed.answers).length > 0)
      }
    } catch {
      localStorage.removeItem(storageKey)
      setResumeAvailable(false)
    }
  }, [client, resolvedClientId, resolvedToken, totalQuestions])

  useEffect(() => {
    if (!resolvedClientId || !resolvedToken || completedResult || !started) return

    const storageKey = getProgressStorageKey(resolvedClientId, resolvedToken)
    const payload = JSON.stringify({
      started,
      currentIndex,
      answers,
      updatedAt: new Date().toISOString()
    })

    localStorage.setItem(storageKey, payload)
  }, [answers, currentIndex, started, resolvedClientId, resolvedToken, completedResult])

  const selectAnswer = (points) => {
    if (!currentQuestion) return
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: points
    }))
  }

  const goNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  const goPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
    }
  }

  const submitQuiz = async () => {
    if (answeredCount !== totalQuestions || !resolvedClientId || saving) return

    try {
      setSaving(true)
      setError(null)
      const totalPoints = Object.values(answers).reduce((sum, value) => sum + value, 0)
      const score = Math.round((totalPoints / (totalQuestions * 5)) * 100)
      const insights = buildInsights(quizQuestions, answers)
      const questionResponses = quizQuestions.map((question) => {
        const selectedPoints = Number(answers[question.id] || 0)
        const selectedOption = (question.options || []).find((option) => Number(option.points) === selectedPoints)
        return {
          questionId: question.id,
          prompt: question.prompt,
          concept: question.concept,
          theme: question.theme || null,
          answerLabel: selectedOption?.label || null,
          points: selectedPoints
        }
      })

      await submitClientQuizResult({
        clientId: resolvedClientId,
        token: resolvedToken,
        score,
        strengths: insights.strengths,
        weaknesses: insights.weaknesses,
        questionResponses
      })

      if (resolvedClientId && resolvedToken) {
        localStorage.removeItem(getProgressStorageKey(resolvedClientId, resolvedToken))
      }

      setCompletedResult({
        score,
        strengths: insights.strengths,
        weaknesses: insights.weaknesses,
        recommendations: buildRecommendations(score, insights.weaknesses)
      })
    } catch (err) {
      console.error('Erreur soumission quiz:', err)
      setError(err.message || 'Impossible d’enregistrer vos réponses, veuillez réessayer.')
    } finally {
      setSaving(false)
    }
  }

  if (loadingClient) {
    return (
      <QuizFrame>
        <div className="flex items-center gap-3 text-xl" role="status">
          <Loader2 className="h-6 w-6 animate-spin" aria-hidden />
          Vérification de votre invitation…
        </div>
      </QuizFrame>
    )
  }

  if (error && !client) {
    return (
      <QuizFrame>
        <h1 className="text-[32px] font-black leading-tight tracking-[-0.01em]">Accès impossible</h1>
        <p className="mt-3 text-xl text-carnet-ink-soft">{error}</p>
      </QuizFrame>
    )
  }

  if (completedResult) {
    return (
      <QuizFrame wide>
        <h1 className="text-[34px] font-black leading-tight tracking-[-0.01em] sm:text-[40px]">Merci {client?.name}, c’est enregistré.</h1>
        <p className="mt-3 text-xl text-carnet-ink-soft">Votre conseiller recevra ces informations pour préparer votre prochain rendez-vous.</p>

        <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-2 border-t-2 border-carnet-ink pt-6">
          <p className="text-[64px] font-black leading-none tabular-nums tracking-[-0.02em]">
            {completedResult.score}
            <span className="text-[28px] font-bold text-carnet-ink-soft">/100</span>
          </p>
          <p className="pb-2 text-2xl font-bold">{getScoreLabel(completedResult.score)}</p>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-xl font-black">Vos points forts</h2>
            <ul className="mt-2 border-t border-carnet-rule">
              {completedResult.strengths.map((item) => (
                <li key={item} className="border-b border-dashed border-carnet-rule py-2.5 text-lg">{conceptLabel(item)}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-black">À renforcer</h2>
            <ul className="mt-2 border-t border-carnet-rule">
              {completedResult.weaknesses.map((item) => (
                <li key={item} className="border-b border-dashed border-carnet-rule py-2.5 text-lg">{conceptLabel(item)}</li>
              ))}
            </ul>
          </div>
        </div>

        {completedResult.recommendations?.length > 0 ? (
          <>
            <h2 className="mt-8 text-xl font-black">Pistes pour le rendez-vous</h2>
            <ul className="mt-2 border-t border-carnet-rule">
              {completedResult.recommendations.map((item) => (
                <li key={item} className="border-b border-dashed border-carnet-rule py-2.5 text-lg leading-snug">{item}</li>
              ))}
            </ul>
          </>
        ) : null}
      </QuizFrame>
    )
  }

  if (!started) {
    const previousDate = client?.completed_at ? new Date(client.completed_at).toLocaleDateString('fr-FR') : null
    return (
      <QuizFrame>
        <h1 className="text-[34px] font-black leading-tight tracking-[-0.01em] sm:text-[40px]">Bonjour {client?.name}</h1>
        <p className="mt-3 text-xl leading-relaxed text-carnet-ink-soft">
          Ce questionnaire aide votre conseiller à préparer votre prochain rendez-vous. Il n’y a pas de bonne ou de mauvaise réponse.
        </p>

        <dl className="mt-7 border-t-2 border-carnet-ink text-lg">
          <div className="flex justify-between gap-4 border-b border-dashed border-carnet-rule py-3">
            <dt className="text-carnet-ink-soft">Questionnaire</dt>
            <dd className="text-right font-bold">{questionnaireName}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-dashed border-carnet-rule py-3">
            <dt className="text-carnet-ink-soft">Questions</dt>
            <dd className="font-bold">{totalQuestions}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-dashed border-carnet-rule py-3">
            <dt className="text-carnet-ink-soft">Durée</dt>
            <dd className="font-bold">environ 5 minutes</dd>
          </div>
          {client?.quiz_status === 'completed' && typeof client?.score === 'number' ? (
            <div className="flex justify-between gap-4 border-b border-dashed border-carnet-rule py-3">
              <dt className="text-carnet-ink-soft">Dernier résultat</dt>
              <dd className="text-right font-bold">
                {client.score}/100{previousDate ? ` · ${previousDate}` : ''}
              </dd>
            </div>
          ) : null}
        </dl>
        {client?.quiz_status === 'completed' ? (
          <p className="mt-3 text-lg text-carnet-ink-soft">Vous pouvez répondre à nouveau pour mesurer votre progression.</p>
        ) : null}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-[10px] bg-carnet-ink px-7 text-[21px] font-bold text-carnet-page transition-colors hover:bg-[#0f2440]"
          >
            {resumeAvailable ? 'Reprendre' : 'Commencer'}
            <ArrowRight className="h-5 w-5" aria-hidden />
          </button>
          {resumeAvailable ? (
            <button
              type="button"
              onClick={() => {
                if (resolvedClientId && resolvedToken) {
                  localStorage.removeItem(getProgressStorageKey(resolvedClientId, resolvedToken))
                }
                setAnswers({})
                setCurrentIndex(0)
                setStarted(true)
                setResumeAvailable(false)
              }}
              className="inline-flex min-h-11 items-center self-start text-xl font-bold underline decoration-2 underline-offset-[6px] sm:self-auto"
            >
              Recommencer depuis le début
            </button>
          ) : null}
        </div>
      </QuizFrame>
    )
  }

  const isLast = currentIndex === totalQuestions - 1

  return (
    <QuizFrame>
      <div className="flex items-center justify-between text-lg text-carnet-ink-soft">
        <span>
          Question {currentIndex + 1} sur {totalQuestions}
        </span>
        <span className="tabular-nums">{progress} %</span>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-carnet-band-soft" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Progression">
        <div className="h-full rounded-full bg-carnet-leaf transition-[width] duration-300" style={{ width: `${progress}%` }} />
      </div>

      <p className="mt-8 text-lg text-carnet-ink-soft">{conceptLabel(currentQuestion.concept)}</p>
      <h1 id="question-courante" className="mt-1 text-[28px] font-black leading-tight tracking-[-0.01em] sm:text-[32px]">
        {currentQuestion.prompt}
      </h1>

      <ul className="mt-6 space-y-2.5" aria-labelledby="question-courante">
        {currentQuestion.options.map((option) => {
          const isSelected = answers[currentQuestion.id] === option.points
          return (
            <li key={option.label}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectAnswer(option.points)}
                className={`min-h-14 w-full rounded-xl border-2 px-5 text-left text-xl transition-colors ${
                  isSelected ? 'border-carnet-ink bg-carnet-cover font-bold' : 'border-carnet-grid bg-white hover:border-carnet-ink'
                }`}
              >
                {option.label}
              </button>
            </li>
          )
        })}
      </ul>

      {error ? (
        <p className="mt-5 rounded-lg border-2 border-carnet-stamp px-4 py-3 text-lg font-bold text-carnet-stamp" role="alert">
          {error}
        </p>
      ) : null}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-carnet-rule pt-6">
        <button
          type="button"
          onClick={goPrevious}
          disabled={currentIndex === 0 || saving}
          className="inline-flex min-h-12 items-center gap-2 rounded-[10px] px-3 text-lg font-bold disabled:opacity-40"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden />
          Précédent
        </button>
        <button
          type="button"
          onClick={isLast ? submitQuiz : goNext}
          disabled={(isLast ? answeredCount !== totalQuestions : !answers[currentQuestion.id]) || saving}
          className="inline-flex min-h-12 items-center gap-2 rounded-[10px] bg-carnet-ink px-6 text-lg font-bold text-carnet-page transition-colors hover:bg-[#0f2440] disabled:opacity-40"
        >
          {saving ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : null}
          {isLast ? 'Envoyer mes réponses' : 'Suivant'}
          {!isLast && !saving ? <ArrowRight className="h-5 w-5" aria-hidden /> : null}
        </button>
      </div>
    </QuizFrame>
  )
}
