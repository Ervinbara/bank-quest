import { Link } from 'react-router-dom'
import { useLanguage } from '@/contexts/LanguageContext'
import ReadingPage from '@/components/Layout/ReadingPage'

const SUPPORT_EMAIL = 'bankquest.pro@gmail.com'

export default function Support() {
  const { tr } = useLanguage()
  const linkClass = 'inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4'

  return (
    <ReadingPage title={tr('Support FinMate', 'FinMate support')}>
      <p>
        {tr(
          'Une question sur votre compte, la facturation, la sécurité ou vos données personnelles ? Écrivez-nous, nous répondons par e-mail.',
          'A question about your account, billing, security or personal data? Write to us, we reply by email.'
        )}
      </p>

      <dl className="mt-8 border-t border-carnet-rule">
        <div className="flex flex-col gap-1 border-b border-dashed border-carnet-rule py-4 sm:flex-row sm:justify-between">
          <dt className="text-carnet-ink-soft">{tr('Contact', 'Contact')}</dt>
          <dd>
            <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
              {SUPPORT_EMAIL}
            </a>
          </dd>
        </div>
      </dl>

      <h2 className="mt-10 text-2xl font-black">{tr('Pages utiles', 'Useful pages')}</h2>
      <ul className="mt-2">
        <li>
          <Link to="/privacy" className={linkClass}>
            {tr('Politique de confidentialité', 'Privacy policy')}
          </Link>
        </li>
        <li>
          <Link to="/terms" className={linkClass}>
            {tr('Conditions d’utilisation', 'Terms of use')}
          </Link>
        </li>
        <li>
          <Link to="/account-deletion" className={linkClass}>
            {tr('Suppression de compte', 'Account deletion')}
          </Link>
        </li>
      </ul>
    </ReadingPage>
  )
}
