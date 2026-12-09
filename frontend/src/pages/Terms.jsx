import { Link } from 'react-router-dom'
import { useLanguage } from '@/contexts/LanguageContext'
import ReadingPage from '@/components/Layout/ReadingPage'

export default function Terms() {
  const { tr } = useLanguage()

  return (
    <ReadingPage title={tr("Conditions d'utilisation", 'Terms of Service')} updated={tr('Dernière mise à jour : 2 mars 2026', 'Last updated: March 2, 2026')}>

          <section className="space-y-8">
            <p>
              {tr(
                "Ces conditions regissent l'utilisation de FinMate. En utilisant le service, vous acceptez ces conditions.",
                'These terms govern use of FinMate. By using the service, you agree to these terms.'
              )}
            </p>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('1. Service', '1. Service')}
              </h2>
              <p>
                {tr(
                  "FinMate fournit des fonctionnalites de gestion client, questionnaires et analyses pour les conseillers financiers.",
                  'FinMate provides client management, questionnaire, and analytics features for financial advisors.'
                )}
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('2. Compte utilisateur', '2. User account')}
              </h2>
              <p>
                {tr(
                  "Vous êtes responsable de la confidentialité de vos identifiants et des activités effectuées sur votre compte.",
                  'You are responsible for keeping your credentials confidential and for activity performed on your account.'
                )}
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('3. Usage autorisé', '3. Allowed use')}
              </h2>
              <p>
                {tr(
                  "Vous vous engagez a utiliser FinMate de maniere légale, sans tentative d'accès non autorisé ni usage malveillant.",
                  'You agree to use FinMate lawfully, without unauthorized access attempts or malicious usage.'
                )}
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('4. Facturation', '4. Billing')}
              </h2>
              <p>
                {tr(
                  "Les abonnements, renouvellements, changements de plan et resiliations sont geres selon les modalites affichées dans l'interface et le portail de facturation.",
                  'Subscriptions, renewals, plan changes, and cancellations are managed according to the terms shown in the app and billing portal.'
                )}
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('5. Disponibilite', '5. Availability')}
              </h2>
              <p>
                {tr(
                  "Nous mettons en oeuvre des efforts raisonnables pour assurer la disponibilite du service, sans garantie d'absence totale d'interruption.",
                  'We use reasonable efforts to keep the service available, without guaranteeing zero interruption.'
                )}
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('6. Responsabilite', '6. Liability')}
              </h2>
              <p>
                {tr(
                  "FinMate est un outil d'aide a l'organisation et ne constitue pas un conseil financier, juridique ou fiscal.",
                  'FinMate is an organization tool and does not constitute financial, legal, or tax advice.'
                )}
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('7. Contact', '7. Contact')}
              </h2>
              <p>
                {tr(
                  "Pour toute question sur ces conditions : bankquest.pro@gmail.com",
                  'For any question about these terms: bankquest.pro@gmail.com'
                )}
              </p>
              <p className="mt-2">
                <Link to="/support" className="font-bold underline decoration-2 underline-offset-4">
                  {tr('Centre de support', 'Support center')}
                </Link>
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('8. Données personnelles', '8. Personal data')}
              </h2>
              <p>
                {tr(
                  "Le traitement des données personnelles est détaillé dans la Politique de confidentialité. L'utilisateur reste responsable des données clients qu’il importe dans FinMate.",
                  'Personal data processing is detailed in the Privacy Policy. The user remains responsible for client data imported into FinMate.'
                )}
              </p>
              <p className="mt-2">
                <Link to="/account-deletion" className="font-bold underline decoration-2 underline-offset-4">
                  {tr('Supprimer mon compte', 'Delete my account')}
                </Link>
              </p>
            </div>
          </section>
    </ReadingPage>
  )
}
