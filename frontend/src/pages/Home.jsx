import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Header from '@/components/Layout/Header'
import CarnetCurve from '@/components/Carnet/CarnetCurve'
import Stamp from '@/components/Carnet/Stamp'
import useDemoMeetings from '@/components/Carnet/useDemoMeetings'
import { useLanguage } from '@/contexts/LanguageContext'
import { demoClient } from '@/data/demoCarnet'

const euros = (value, language) =>
  new Intl.NumberFormat(language === 'en' ? 'en-IE' : 'fr-FR', { style: 'currency', currency: 'EUR' }).format(value)

export default function Home() {
  const { language, tr } = useLanguage()
  const location = useLocation()
  const meetings = useDemoMeetings(demoClient.meetings)
  const latest = meetings[meetings.length - 1]
  const pick = (value) => value[language] || value.fr

  useEffect(() => {
    if (!location.hash) return
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: 'start' })
  }, [location.hash])

  const bandLabels = {
    ready: tr('Excellent niveau', 'Excellent level'),
    potential: tr('Bon potentiel', 'Good potential'),
    foundations: tr('Priorité d’accompagnement', 'Support priority')
  }

  const plans = [
    {
      name: tr('Gratuit', 'Free'),
      price: 0,
      clients: '5',
      emails: tr('Liens d’invitation uniquement', 'Invitation links only')
    },
    { name: 'Solo', price: 19.99, clients: '50', emails: tr('100 par mois', '100 per month') },
    { name: 'Pro', price: 49.99, clients: '200', emails: tr('500 par mois', '500 per month') },
    { name: 'Cabinet', price: 99.99, clients: tr('Illimité', 'Unlimited'), emails: tr('2 000 par mois', '2,000 per month') }
  ]

  return (
    <div className="carnet min-h-screen bg-carnet-deep p-2 font-carnet text-carnet-ink sm:p-5">
      <div className="mx-auto max-w-[1400px] rounded-[20px] bg-carnet-cover pb-3 sm:pb-6">
        <Header />

        <main>
          {/* Double page d'ouverture */}
          <section className="relative mx-3 grid rounded-md bg-carnet-page shadow-[0_1px_0_#9dbcae] sm:mx-6 lg:mx-10 lg:grid-cols-2" aria-labelledby="titre-accueil">
            <div className="px-6 pb-10 pt-10 sm:px-10 lg:px-14 lg:pb-16 lg:pt-14">
              <h1 id="titre-accueil" className="max-w-[13ch] text-balance text-[44px] font-black leading-[1.02] tracking-[-0.02em] sm:text-[58px] xl:text-[66px]">
                {tr('Le carnet de suivi financier de chacun de vos clients.', 'A financial follow-up record for every client.')}
              </h1>
              <p className="mt-6 max-w-[34rem] text-xl leading-relaxed text-carnet-ink-soft sm:text-[22px]">
                {tr(
                  'Votre client répond à un questionnaire avant le rendez-vous. Vous arrivez avec son score, les priorités à aborder et les points de vigilance, puis vous suivez sa progression d’un rendez-vous à l’autre.',
                  'Your client answers a questionnaire before the meeting. You arrive with their score, the priorities to cover and the points to watch, then you follow their progress from one meeting to the next.'
                )}
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
                <Link
                  to="/demo"
                  className="inline-flex min-h-14 items-center justify-center gap-3 rounded-[10px] bg-carnet-ink px-7 text-[21px] font-bold text-carnet-page transition-colors hover:bg-[#0f2440]"
                >
                  {tr('Voir la fiche exemple', 'See the sample record')}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Link>
                <Link to="/auth/register" className="inline-flex min-h-11 items-center self-start text-xl font-bold underline decoration-2 underline-offset-[6px] hover:decoration-carnet-leaf sm:self-auto">
                  {tr('Créer un compte gratuit', 'Create a free account')}
                </Link>
              </div>
              <p className="mt-7 text-lg text-carnet-ink-soft">
                {tr('Gratuit jusqu’à 5 clients · Données hébergées dans l’Union européenne', 'Free for up to 5 clients · Data hosted in the European Union')}
              </p>
            </div>

            <div className="carnet-settle relative border-t-2 border-carnet-cover-line px-6 pb-10 pt-8 sm:px-10 lg:border-l-2 lg:border-t-0 lg:px-12 lg:pb-14 lg:pt-14">
              <Link
                to="/demo"
                className="absolute right-6 top-0 inline-flex min-h-11 -translate-y-full items-center rounded-t-lg bg-carnet-tab px-4 text-base font-bold text-carnet-ink hover:bg-[#eab34f] lg:-right-[52px] lg:top-24 lg:h-40 lg:w-12 lg:translate-y-0 lg:justify-center lg:rounded-l-none lg:rounded-r-lg lg:px-0 lg:shadow-[2px_2px_6px_-3px_rgba(22,50,79,0.4)] lg:[writing-mode:vertical-rl]"
              >
                {tr('Fiche exemple', 'Sample record')}
              </Link>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-xl font-bold">
                  {demoClient.name}, {demoClient.age} {tr('ans', 'years old')}
                </h2>
                <span className="rounded-full bg-carnet-tab-soft px-3 py-0.5 text-base font-medium">{tr('Client fictif', 'Fictional client')}</span>
              </div>
              <p className="mt-1 text-lg text-carnet-ink-soft">{tr('Score global, rendez-vous après rendez-vous', 'Overall score, meeting after meeting')}</p>
              <CarnetCurve
                className="mt-3"
                title={tr('Progression du score de Julie M. sur trois rendez-vous', 'Julie M. score progress over three meetings')}
                points={meetings.map((meeting) => ({ label: pick(meeting.date), score: meeting.result.score }))}
                bandLabels={bandLabels}
              />
              <ol className="mt-4 border-t-2 border-carnet-ink" reversed>
                {[...meetings].reverse().map((meeting) => (
                  <li key={meeting.id} className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-x-4 gap-y-2 border-b border-dashed border-carnet-rule py-3 text-lg sm:grid-cols-[6rem_1fr_auto]">
                    <span className="font-bold">{pick(meeting.date)}</span>
                    <span>
                      <span className="font-bold">{meeting.result.score}/100</span>
                      <span className="hidden sm:inline">
                        {' · '}
                        {meeting.result.weaknessLabels.map(pick).join(', ')}
                      </span>
                    </span>
                    {meeting.result.vigilance.length > 0 ? <Stamp className="justify-self-end">{tr('Vigilance', 'Watch')}</Stamp> : <span />}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Fonctionnement */}
          <section id="fonctionnement" className="mx-3 mt-3 scroll-mt-4 rounded-md bg-carnet-page px-6 py-14 sm:mx-6 sm:mt-6 sm:px-10 lg:mx-10 lg:px-14 lg:py-20">
            <h2 className="max-w-[20ch] text-balance text-[36px] font-black leading-[1.05] tracking-[-0.015em] sm:text-[46px]">
              {tr('Avant, pendant et après le rendez-vous.', 'Before, during and after the meeting.')}
            </h2>
            <div className="mt-10 border-t-2 border-carnet-ink">
              <article className="grid gap-6 border-b border-dashed border-carnet-rule py-8 lg:grid-cols-[12rem_1fr_1fr] lg:gap-10">
                <h3 className="text-2xl font-black">{tr('Avant', 'Before')}</h3>
                <p className="max-w-[38rem] text-xl leading-relaxed text-carnet-ink-soft">
                  {tr(
                    'Vous envoyez un lien d’invitation. Votre client répond depuis son téléphone ou son ordinateur, sans créer de compte : huit questions dans le questionnaire par défaut, sur son budget, son épargne, ses dettes, sa retraite, sa fiscalité.',
                    'You send an invitation link. Your client answers from their phone or computer, without creating an account: eight questions in the default questionnaire, on budget, savings, debt, retirement and taxation.'
                  )}
                </p>
                <div className="self-start rounded-lg border border-carnet-rule bg-white px-5 py-4 text-lg">
                  <p className="text-carnet-ink-soft">{tr('Lien envoyé à Julie M. (fictive)', 'Link sent to Julie M. (fictional)')}</p>
                  <p className="mt-1 break-all font-bold">finmate-advisor.vercel.app/quiz/4f2c…</p>
                  <p className="mt-2 text-carnet-ink-soft">{tr('Réponses reçues le 10 sept.', 'Answers received on Sep 10')}</p>
                </div>
              </article>
              <article className="grid gap-6 border-b border-dashed border-carnet-rule py-8 lg:grid-cols-[12rem_1fr_1fr] lg:gap-10">
                <h3 className="text-2xl font-black">{tr('Pendant', 'During')}</h3>
                <p className="max-w-[38rem] text-xl leading-relaxed text-carnet-ink-soft">
                  {tr(
                    'Vous ouvrez sa fiche : le score, les sujets les plus faibles à traiter en priorité, ses points d’appui et des recommandations pour structurer l’entretien.',
                    'You open their record: the score, the weakest topics to cover first, their strengths, and recommendations to structure the conversation.'
                  )}
                </p>
                <div className="self-start">
                  <p className="text-lg text-carnet-ink-soft">{tr('Priorités du 12 sept.', 'Priorities for Sep 12')}</p>
                  <ol className="mt-2 space-y-2">
                    {latest.result.weaknessLabels.map((label, index) => (
                      <li key={label.fr} className="flex items-baseline gap-3 text-xl">
                        <span className="font-black text-carnet-leaf">{index + 1}</span>
                        <span className="font-bold">{pick(label)}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
              <article className="grid gap-6 py-8 lg:grid-cols-[12rem_1fr_1fr] lg:gap-10">
                <h3 className="text-2xl font-black">{tr('Après', 'After')}</h3>
                <p className="max-w-[38rem] text-xl leading-relaxed text-carnet-ink-soft">
                  {tr(
                    'Au rendez-vous suivant, votre client répond à nouveau. Le carnet garde chaque passage : vous voyez ce qui a progressé et ce qui reste à travailler.',
                    'At the next meeting, your client answers again. The record keeps every visit: you see what improved and what still needs work.'
                  )}
                </p>
                <p className="self-start text-[28px] font-black tracking-[-0.01em]">
                  {meetings.map((meeting) => meeting.result.score).join(' → ')}
                  <span className="ml-3 text-lg font-medium text-carnet-ink-soft">{tr('sur trois rendez-vous', 'over three meetings')}</span>
                </p>
              </article>
            </div>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[44rem] text-lg text-carnet-ink-soft">
                {tr(
                  'Aussi dans FinMate : questionnaires et banque de questions personnalisables, import de vos clients depuis un tableur, relances par e-mail, interface en français et en anglais.',
                  'Also in FinMate: customisable questionnaires and question bank, client import from a spreadsheet, email follow-ups, French and English interface.'
                )}
              </p>
              <Link to="/demo" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-xl font-bold underline decoration-2 underline-offset-[6px]">
                {tr('Ouvrir la fiche exemple', 'Open the sample record')}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </section>

          {/* Tarifs */}
          <section id="tarifs" className="mx-3 mt-3 scroll-mt-4 rounded-md bg-carnet-page px-6 py-14 sm:mx-6 sm:mt-6 sm:px-10 lg:mx-10 lg:px-14 lg:py-20" aria-labelledby="titre-tarifs">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <h2 id="titre-tarifs" className="text-[36px] font-black leading-[1.05] tracking-[-0.015em] sm:text-[46px]">
                {tr('Tarifs', 'Pricing')}
              </h2>
              <p className="max-w-[34rem] text-xl text-carnet-ink-soft">
                {tr('Commencez gratuitement, changez d’offre quand votre portefeuille grandit. Prix par mois.', 'Start for free, change plan as your client base grows. Prices per month.')}
              </p>
            </div>
            <div className="mt-10 grid border-t-2 border-carnet-ink sm:grid-cols-2 lg:grid-cols-4">
              {plans.map((plan, index) => (
                <div
                  key={plan.name}
                  className={`flex flex-col border-b border-dashed border-carnet-rule py-7 sm:px-6 ${index % 2 === 1 ? 'sm:border-l' : ''} ${index > 0 ? 'lg:border-l' : ''} lg:border-b-0 ${index === 0 ? 'sm:pl-0' : ''}`}
                >
                  <h3 className="text-2xl font-black">{plan.name}</h3>
                  <p className="mt-3 text-[34px] font-black tabular-nums tracking-[-0.01em]">{plan.price === 0 ? tr('0 €', '€0') : euros(plan.price, language)}</p>
                  <dl className="mt-5 space-y-3 text-lg">
                    <div>
                      <dt className="text-carnet-ink-soft">{tr('Clients suivis', 'Clients')}</dt>
                      <dd className="font-bold">{plan.clients}</dd>
                    </div>
                    <div>
                      <dt className="text-carnet-ink-soft">{tr('Invitations par e-mail', 'Email invitations')}</dt>
                      <dd className="font-bold">{plan.emails}</dd>
                    </div>
                  </dl>
                  <Link
                    to="/auth/register"
                    className={`mt-7 inline-flex min-h-12 items-center justify-center rounded-[10px] px-5 text-lg font-bold transition-colors ${
                      index === 0 ? 'bg-carnet-ink text-carnet-page hover:bg-[#0f2440]' : 'border-2 border-carnet-ink hover:bg-carnet-cover'
                    }`}
                  >
                    {index === 0 ? tr('Commencer gratuitement', 'Start for free') : tr('Choisir', 'Choose') + ' ' + plan.name}
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Données clients */}
          <section id="donnees" className="mx-3 mt-3 scroll-mt-4 rounded-md bg-carnet-page px-6 py-14 sm:mx-6 sm:mt-6 sm:px-10 lg:mx-10 lg:px-14 lg:py-20" aria-labelledby="titre-donnees">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
              <div>
                <h2 id="titre-donnees" className="max-w-[16ch] text-balance text-[36px] font-black leading-[1.05] tracking-[-0.015em] sm:text-[46px]">
                  {tr('Les données de vos clients restent les vôtres.', 'Your clients’ data stays yours.')}
                </h2>
                <p className="mt-5 max-w-[30rem] text-xl leading-relaxed text-carnet-ink-soft">
                  {tr(
                    'Vos clients vous confient leur situation financière. FinMate est conçu pour que vous puissiez en répondre.',
                    'Your clients trust you with their financial situation. FinMate is built so you can answer for it.'
                  )}
                </p>
              </div>
              <ul className="border-t-2 border-carnet-ink text-xl">
                {[
                  tr('Hébergement des données dans l’Union européenne.', 'Data hosted in the European Union.'),
                  tr('Consentements horodatés et journal des actions sensibles.', 'Timestamped consents and a log of sensitive actions.'),
                  tr('Export de toutes vos données au format JSON, depuis vos paramètres.', 'Export all your data as JSON from your settings.'),
                  tr('Suppression définitive du compte et des données clients, à tout moment.', 'Permanent deletion of your account and client data, at any time.')
                ].map((item) => (
                  <li key={item} className="border-b border-dashed border-carnet-rule py-4">
                    {item}
                  </li>
                ))}
                <li className="pt-4 text-lg">
                  <Link to="/privacy" className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-[6px]">
                    {tr('Lire la politique de confidentialité', 'Read the privacy policy')}
                  </Link>
                </li>
              </ul>
            </div>
          </section>
        </main>
      </div>

      {/* Quatrième de couverture */}
      <footer className="carnet-on-deep mx-auto max-w-[1400px] px-6 pb-10 pt-16 text-carnet-page sm:px-12 lg:px-16 lg:pt-20">
        <h2 className="max-w-[18ch] text-balance text-[38px] font-black leading-[1.05] tracking-[-0.015em] sm:text-[50px]">
          {tr('Ouvrez le carnet de votre premier client.', 'Open your first client’s record.')}
        </h2>
        <p className="mt-4 text-xl text-[#d7e7df]">{tr('Gratuit jusqu’à 5 clients, sans engagement.', 'Free for up to 5 clients, no commitment.')}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
          <Link to="/auth/register" className="inline-flex min-h-14 items-center justify-center rounded-[10px] bg-carnet-tab px-7 text-[21px] font-bold text-carnet-ink transition-colors hover:bg-[#eab34f]">
            {tr('Créer un compte gratuit', 'Create a free account')}
          </Link>
          <Link to="/demo" className="inline-flex min-h-11 items-center self-start text-xl font-bold underline decoration-2 underline-offset-[6px] sm:self-auto">
            {tr('Voir la fiche exemple', 'See the sample record')}
          </Link>
        </div>
        <nav className="mt-16 flex flex-wrap gap-x-6 gap-y-1 border-t border-[#5b8577] pt-6 text-lg text-[#d7e7df]" aria-label={tr('Liens légaux', 'Legal links')}>
          <span className="mr-auto inline-flex min-h-11 items-center font-black text-carnet-page">FinMate</span>
          <Link to="/privacy" className="inline-flex min-h-11 items-center hover:underline underline-offset-4">{tr('Confidentialité', 'Privacy')}</Link>
          <Link to="/terms" className="inline-flex min-h-11 items-center hover:underline underline-offset-4">{tr('Conditions d’utilisation', 'Terms of use')}</Link>
          <Link to="/support" className="inline-flex min-h-11 items-center hover:underline underline-offset-4">Support</Link>
          <Link to="/account-deletion" className="inline-flex min-h-11 items-center hover:underline underline-offset-4">{tr('Suppression de compte', 'Account deletion')}</Link>
        </nav>
      </footer>
    </div>
  )
}
