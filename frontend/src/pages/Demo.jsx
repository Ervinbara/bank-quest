import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import Header from '@/components/Layout/Header'
import CarnetCurve from '@/components/Carnet/CarnetCurve'
import Stamp from '@/components/Carnet/Stamp'
import useDemoMeetings, { resultForAnswers } from '@/components/Carnet/useDemoMeetings'
import { useLanguage } from '@/contexts/LanguageContext'
import { demoClient, demoQuestions, qualificationFor, recommendationsFor } from '@/data/demoCarnet'

const DOORS = ['record', 'client']

function DoorTabs({ door, onChange, tr }) {
  const labels = {
    record: tr('Ce que vous recevez', 'What you receive'),
    client: tr('Ce que vit votre client', 'What your client sees')
  }
  const onKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next = DOORS[(DOORS.indexOf(door) + 1) % DOORS.length]
    onChange(next)
    document.getElementById(`porte-${next}`)?.focus()
  }
  return (
    <div role="tablist" aria-label={tr('Deux façons de voir la démo', 'Two ways to see the demo')} className="flex gap-2 px-3 sm:px-6 lg:px-10" onKeyDown={onKeyDown}>
      {DOORS.map((id) => {
        const active = door === id
        return (
          <button
            key={id}
            id={`porte-${id}`}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={active ? `panneau-${id}` : undefined}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(id)}
            className={`min-h-12 rounded-t-lg px-5 text-lg font-bold transition-colors sm:px-7 sm:text-xl ${
              active ? 'bg-carnet-page text-carnet-ink shadow-[inset_0_3px_0_#16324f]' : 'bg-[#b5cfc3] text-carnet-ink-soft hover:bg-carnet-tab hover:text-carnet-ink'
            }`}
          >
            {labels[id]}
          </button>
        )
      })}
    </div>
  )
}

function ClientRecord({ client, meetings, selectedIndex, onSelect, tr, pick }) {
  const meeting = meetings[selectedIndex]
  const { result } = meeting
  const recommendations = recommendationsFor(result.score, result.weaknesses)
  const bandLabels = {
    ready: tr('Excellent niveau', 'Excellent level'),
    potential: tr('Bon potentiel', 'Good potential'),
    foundations: tr('Priorité d’accompagnement', 'Support priority')
  }

  return (
    <div className="grid lg:grid-cols-2">
      <div className="px-6 pb-10 pt-8 sm:px-10 lg:px-14 lg:pb-14">
        <fieldset>
          <legend className="text-lg text-carnet-ink-soft">{tr('Rendez-vous', 'Meeting')}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {meetings.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={index === selectedIndex}
                onClick={() => onSelect(index)}
                className={`min-h-11 rounded-lg border-2 px-4 text-lg font-bold transition-colors ${
                  index === selectedIndex ? 'border-carnet-ink bg-carnet-ink text-carnet-page' : 'border-carnet-rule hover:border-carnet-ink'
                }`}
              >
                {pick(item.date)}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-2 border-t-2 border-carnet-ink pt-6" aria-live="polite">
          <p className="text-[64px] font-black leading-none tabular-nums tracking-[-0.02em]">
            {result.score}
            <span className="text-[28px] font-bold text-carnet-ink-soft">/100</span>
          </p>
          <p className="pb-2 text-2xl font-bold">{pick(qualificationFor(result.score))}</p>
        </div>

        <h3 className="mt-8 text-xl font-black">{tr('Priorités du rendez-vous', 'Meeting priorities')}</h3>
        <ol className="mt-3 space-y-2">
          {result.weaknessLabels.map((label, index) => (
            <li key={label.fr} className="flex items-baseline gap-3 text-xl">
              <span className="font-black text-carnet-leaf">{index + 1}</span>
              <span className="font-bold">{pick(label)}</span>
            </li>
          ))}
        </ol>

        <h3 className="mt-7 text-xl font-black">{tr('Points d’appui', 'Strengths')}</h3>
        <p className="mt-2 text-xl text-carnet-ink-soft">{result.strengthLabels.map(pick).join(', ')}</p>

        {result.vigilance.length > 0 ? (
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Stamp>{tr('Vigilance', 'Watch')}</Stamp>
            <p className="text-xl">
              {tr('Réponse la plus basse sur', 'Lowest answer on')} <span className="font-bold">{result.vigilanceLabels.map(pick).join(', ')}</span>
            </p>
          </div>
        ) : null}

        <h3 className="mt-8 text-xl font-black">{tr('Recommandations', 'Recommendations')}</h3>
        <ul className="mt-2 border-t border-carnet-rule">
          {recommendations.map((item) => (
            <li key={item.fr} className="border-b border-dashed border-carnet-rule py-3 text-lg leading-snug">
              {pick(item)}
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t-2 border-carnet-cover-line px-6 pb-10 pt-8 sm:px-10 lg:border-l-2 lg:border-t-0 lg:px-12 lg:pb-14">
        <h3 className="text-xl font-black">{tr('Progression', 'Progress')}</h3>
        <CarnetCurve
          className="mt-2"
          title={tr(`Progression du score de ${client.name}`, `${client.name} score progress`)}
          points={meetings.map((item) => ({ label: pick(item.date), score: item.result.score }))}
          activeIndex={selectedIndex}
          bandLabels={bandLabels}
        />
        <h3 className="mt-6 text-xl font-black">
          {meeting.id === 'today' ? tr('Vos réponses du jour', 'Your answers today') : `${tr('Réponses du', 'Answers on')} ${pick(meeting.date)}`}
        </h3>
        <table className="mt-3 w-full border-t-2 border-carnet-ink text-left text-lg">
          <caption className="sr-only">{tr('Réponses détaillées, notées de 1 à 5', 'Detailed answers, scored 1 to 5')}</caption>
          <thead className="sr-only">
            <tr>
              <th scope="col">{tr('Thème', 'Topic')}</th>
              <th scope="col">{tr('Réponse', 'Answer')}</th>
              <th scope="col">{tr('Points', 'Points')}</th>
            </tr>
          </thead>
          <tbody>
            {demoQuestions.map((question) => {
              const points = meeting.answers[question.id]
              const weak = points <= 2
              return (
                <tr key={question.id} className="border-b border-dashed border-carnet-rule align-baseline">
                  <th scope="row" className={`py-2.5 pr-3 font-normal ${weak ? 'font-bold' : ''}`}>
                    {pick(question.concept)}
                  </th>
                  <td className="py-2.5 pr-3 text-carnet-ink-soft">{pick(question.options[points - 1])}</td>
                  <td className={`whitespace-nowrap py-2.5 text-right font-bold tabular-nums ${points === 1 ? 'text-carnet-stamp' : ''}`}>{points}/5</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function ClientQuestionnaire({ onDone, tr, pick }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const question = demoQuestions[index]
  const finished = index >= demoQuestions.length
  const clientResult = useMemo(() => (finished ? resultForAnswers(answers) : null), [finished, answers])

  const choose = (points) => {
    setAnswers((current) => ({ ...current, [question.id]: points }))
    setIndex((current) => current + 1)
  }

  return (
    <div className="grid gap-10 px-6 pb-12 pt-8 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:px-14 lg:pb-16">
      <div className="max-w-[36rem]">
        <h3 className="text-[30px] font-black leading-tight tracking-[-0.01em]">
          {tr('Votre client reçoit un lien et répond depuis son téléphone.', 'Your client gets a link and answers from their phone.')}
        </h3>
        <p className="mt-4 text-xl leading-relaxed text-carnet-ink-soft">
          {tr(
            'Ce sont les huit questions du questionnaire par défaut, notées de 1 à 5. Répondez comme le ferait un client : à la fin, FinMate calcule sa fiche avec le même calcul que dans le produit.',
            'These are the eight questions of the default questionnaire, scored 1 to 5. Answer as a client would: at the end, FinMate builds the record with the same calculation as the product.'
          )}
        </p>
        <p className="mt-4 text-lg text-carnet-ink-soft">{tr('Rien n’est enregistré : vos réponses restent dans cette page.', 'Nothing is saved: your answers stay on this page.')}</p>
        <p className="mt-4 text-lg text-carnet-ink-soft">{tr('Aperçu simplifié du parcours client : l’écran réel suit la charte de FinMate.', 'Simplified preview of the client flow: the real screen uses FinMate’s own styling.')}</p>
      </div>

      <div className="mx-auto w-full max-w-[360px] rounded-[38px] bg-carnet-ink p-3 shadow-[0_24px_40px_-24px_rgba(22,50,79,0.6)]">
        <div className="flex min-h-[600px] flex-col rounded-[28px] bg-white px-5 pb-6 pt-7">
          <p className="text-center text-base font-bold">FinMate</p>
          {finished ? (
            <div className="mt-6 flex flex-1 flex-col">
              <p className="text-xl font-black leading-snug">{tr('Merci, vos résultats ont été enregistrés.', 'Thank you, your results have been saved.')}</p>
              <p className="mt-4 text-base text-carnet-ink-soft">{tr('Score global', 'Overall score')}</p>
              <p className="text-[40px] font-black leading-none tabular-nums">
                {clientResult.score}
                <span className="text-xl font-bold text-carnet-ink-soft">/100</span>
              </p>
              <p className="mt-1 text-lg font-bold">{pick(qualificationFor(clientResult.score))}</p>
              <p className="mt-4 text-base text-carnet-ink-soft">{tr('Points forts', 'Strengths')}</p>
              <p className="text-base">{clientResult.strengthLabels.map(pick).join(', ') || '—'}</p>
              <p className="mt-3 text-base text-carnet-ink-soft">{tr('Points à renforcer', 'Areas to improve')}</p>
              <p className="text-base">{clientResult.weaknessLabels.map(pick).join(', ') || '—'}</p>
              <div className="mt-auto space-y-2 pt-5">
                <button
                  type="button"
                  onClick={() => onDone(answers)}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-carnet-ink px-4 text-lg font-bold text-carnet-page hover:bg-[#0f2440]"
                >
                  {tr('Fiche du conseiller', 'Advisor’s record')}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({})
                    setIndex(0)
                  }}
                  className="flex min-h-11 w-full items-center justify-center gap-2 text-lg font-bold"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden />
                  {tr('Recommencer', 'Start over')}
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6 flex flex-1 flex-col">
              <div className="flex items-center justify-between text-base text-carnet-ink-soft">
                <span>
                  {tr('Question', 'Question')} {index + 1} {tr('sur', 'of')} {demoQuestions.length}
                </span>
                {index > 0 ? (
                  <button type="button" onClick={() => setIndex((current) => current - 1)} className="inline-flex min-h-11 items-center gap-1 font-bold text-carnet-ink">
                    <ArrowLeft className="h-4 w-4" aria-hidden />
                    {tr('Retour', 'Back')}
                  </button>
                ) : null}
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-carnet-band-soft" aria-hidden>
                <div className="h-full rounded-full bg-carnet-leaf transition-[width] duration-300" style={{ width: `${(index / demoQuestions.length) * 100}%` }} />
              </div>
              <p className="mt-6 text-[22px] font-bold leading-snug" id="question-courante">
                {pick(question.prompt)}
              </p>
              <ul className="mt-5 space-y-2" aria-labelledby="question-courante">
                {question.options.map((option, optionIndex) => {
                  const points = optionIndex + 1
                  const selected = answers[question.id] === points
                  return (
                    <li key={option.fr}>
                      <button
                        type="button"
                        onClick={() => choose(points)}
                        className={`min-h-12 w-full rounded-xl border-2 px-4 text-left text-lg transition-colors ${
                          selected ? 'border-carnet-ink bg-carnet-cover font-bold' : 'border-carnet-grid hover:border-carnet-ink'
                        }`}
                      >
                        {pick(option)}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Demo() {
  const { language, tr } = useLanguage()
  const pick = (value) => value?.[language] || value?.fr || ''
  const [door, setDoor] = useState('record')
  const [visitorAnswers, setVisitorAnswers] = useState(null)
  const [clientId, setClientId] = useState('julie')
  const [selectedIndex, setSelectedIndex] = useState(demoClient.meetings.length - 1)
  const panelRef = useRef(null)

  const visitorClient = useMemo(
    () =>
      visitorAnswers
        ? {
            name: tr('Votre test', 'Your test'),
            meetings: [{ id: 'today', date: { fr: 'Aujourd’hui', en: 'Today' }, answers: visitorAnswers }]
          }
        : null,
    [visitorAnswers, tr]
  )
  const client = clientId === 'visitor' && visitorClient ? visitorClient : demoClient
  const meetings = useDemoMeetings(client.meetings)
  const safeIndex = Math.min(selectedIndex, meetings.length - 1)

  const showVisitorRecord = (answers) => {
    setVisitorAnswers(answers)
    setClientId('visitor')
    setSelectedIndex(0)
    setDoor('record')
    panelRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <div className="carnet min-h-screen bg-carnet-deep p-2 font-carnet text-carnet-ink sm:p-5">
      <div className="mx-auto max-w-[1400px] rounded-[20px] bg-carnet-cover pb-3 sm:pb-6">
        <Header />
        <main>
          <section className="mx-3 rounded-md bg-carnet-page px-6 py-10 sm:mx-6 sm:px-10 lg:mx-10 lg:px-14 lg:py-12" aria-labelledby="titre-demo">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-3">
              <h1 id="titre-demo" className="text-balance text-[38px] font-black leading-[1.05] tracking-[-0.02em] sm:text-[52px]">
                {clientId === 'visitor' && visitorClient
                  ? tr('La fiche générée à partir de vos réponses.', 'The record generated from your answers.')
                  : tr(`La fiche de ${demoClient.name}, ${demoClient.age} ans.`, `${demoClient.name}'s record, ${demoClient.age}.`)}
              </h1>
              {clientId === 'julie' ? <span className="rounded-full bg-carnet-tab-soft px-3 py-0.5 text-lg font-medium">{tr('Client fictif', 'Fictional client')}</span> : null}
            </div>
            <p className="mt-4 max-w-[46rem] text-xl leading-relaxed text-carnet-ink-soft">
              {clientId === 'visitor' && visitorClient
                ? tr('Même calcul que dans FinMate : score sur 100, priorités à partir des réponses les plus basses, recommandations.', 'Same calculation as in FinMate: score out of 100, priorities from the lowest answers, recommendations.')
                : pick(demoClient.context) +
                  ' ' +
                  tr('Trois rendez-vous en neuf mois : choisissez une date pour revoir la fiche de ce jour-là.', 'Three meetings in nine months: pick a date to see that day’s record.')}
            </p>
            {visitorClient ? (
              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={tr('Fiche affichée', 'Record shown')}>
                {[
                  { id: 'julie', label: `${demoClient.name} (${tr('fictive', 'fictional')})` },
                  { id: 'visitor', label: tr('Vos réponses', 'Your answers') }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={clientId === item.id}
                    onClick={() => {
                      setClientId(item.id)
                      setSelectedIndex(item.id === 'julie' ? demoClient.meetings.length - 1 : 0)
                    }}
                    className={`min-h-11 rounded-lg border-2 px-4 text-lg font-bold ${clientId === item.id ? 'border-carnet-ink bg-carnet-ink text-carnet-page' : 'border-carnet-rule hover:border-carnet-ink'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            ) : null}
          </section>

          <div ref={panelRef} className="mt-6 scroll-mt-4">
            <DoorTabs door={door} onChange={setDoor} tr={tr} />
            <section
              id={`panneau-${door}`}
              role="tabpanel"
              aria-labelledby={`porte-${door}`}
              className="mx-3 rounded-b-md rounded-tr-md bg-carnet-page sm:mx-6 lg:mx-10"
            >
              {door === 'record' ? (
                <ClientRecord client={client} meetings={meetings} selectedIndex={safeIndex} onSelect={setSelectedIndex} tr={tr} pick={pick} />
              ) : (
                <ClientQuestionnaire onDone={showVisitorRecord} tr={tr} pick={pick} />
              )}
            </section>
          </div>
        </main>
      </div>

      <footer className="carnet-on-deep mx-auto max-w-[1400px] px-6 pb-12 pt-14 text-carnet-page sm:px-12 lg:px-16">
        <h2 className="max-w-[20ch] text-balance text-[34px] font-black leading-[1.05] tracking-[-0.015em] sm:text-[44px]">
          {tr('Le même calcul, pour vos vrais clients.', 'The same calculation, for your real clients.')}
        </h2>
        <p className="mt-4 text-xl text-[#d7e7df]">{tr('Gratuit jusqu’à 5 clients, sans engagement.', 'Free for up to 5 clients, no commitment.')}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
          <Link to="/auth/register" className="inline-flex min-h-14 items-center justify-center rounded-[10px] bg-carnet-tab px-7 text-[21px] font-bold text-carnet-ink transition-colors hover:bg-[#eab34f]">
            {tr('Créer un compte gratuit', 'Create a free account')}
          </Link>
          <Link to="/#tarifs" className="inline-flex min-h-11 items-center self-start text-xl font-bold underline decoration-2 underline-offset-[6px] sm:self-auto">
            {tr('Voir les tarifs', 'See pricing')}
          </Link>
        </div>
      </footer>
    </div>
  )
}
