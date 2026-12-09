import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'
import ReadingPage from '@/components/Layout/ReadingPage'

export default function AccountDeletion() {
  const { tr } = useLanguage()

  return (
    <ReadingPage title={tr('Suppression de compte', 'Account deletion')}>

          <p>
            {tr(
              'Vous pouvez supprimer votre compte directement depuis FinMate.',
              'You can delete your account directly from FinMate.'
            )}
          </p>

          <ol className="list-decimal space-y-2 pl-5 marker:font-bold">
            <li>{tr('Connectez-vous à votre compte.', 'Sign in to your account.')}</li>
            <li>{tr('Ouvrez Paramètres > Sécurité.', 'Open Settings > Security.')}</li>
            <li>{tr('Cliquez sur "Supprimer mon compte".', 'Click "Delete my account".')}</li>
            <li>
              {tr(
                'Confirmez la suppression (action définitive).',
                'Confirm deletion (permanent action).'
              )}
            </li>
          </ol>

          <div className="rounded-lg border-2 border-carnet-stamp px-4 py-3 text-carnet-stamp">
            {tr(
              'La suppression efface votre compte conseiller et les données associées (clients, invitations, questionnaires, analytics).',
              'Deletion removes your advisor account and associated data (clients, invitations, questionnaires, analytics).'
            )}
          </div>

          <p className="text-carnet-ink-soft">
            {tr(
              'En cas de blocage d’accès, contactez: bankquest.pro@gmail.com',
              'If you cannot access your account, contact: bankquest.pro@gmail.com'
            )}
          </p>
    </ReadingPage>
  )
}
