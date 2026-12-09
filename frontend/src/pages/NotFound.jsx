import { Link } from 'react-router-dom'
import { useLanguage } from '@/contexts/LanguageContext'
import ReadingPage from '@/components/Layout/ReadingPage'

export default function NotFound() {
  const { tr } = useLanguage()

  return (
    <ReadingPage title={tr('Cette page n’existe pas.', 'This page does not exist.')}>
      <p>{tr('Le lien est peut-être ancien ou mal recopié.', 'The link may be old or mistyped.')}</p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
        <Link
          to="/"
          className="inline-flex min-h-12 items-center justify-center rounded-[10px] bg-carnet-ink px-6 text-lg font-bold text-carnet-page transition-colors hover:bg-[#0f2440]"
        >
          {tr('Retour à l’accueil', 'Back to home')}
        </Link>
        <Link to="/demo" className="inline-flex min-h-11 items-center self-start text-lg font-bold underline decoration-2 underline-offset-4 sm:self-auto">
          {tr('Voir la fiche exemple', 'See the sample record')}
        </Link>
      </div>
    </ReadingPage>
  )
}
