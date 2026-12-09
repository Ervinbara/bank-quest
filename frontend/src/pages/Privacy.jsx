import { Link } from 'react-router-dom'
import { useLanguage } from '@/contexts/LanguageContext'
import ReadingPage from '@/components/Layout/ReadingPage'

export default function Privacy() {
  const { tr } = useLanguage()

  return (
    <ReadingPage title={tr('Politique de confidentialité', 'Privacy Policy')} updated={tr('Dernière mise à jour : 2 mars 2026', 'Last updated: March 2, 2026')}>

          <section className="space-y-8">
            <p>
              {tr(
                'FinMate est un service SaaS de qualification client pour conseillers financiers. Cette politique détaille le traitement de vos données personnelles au sens du RGPD.',
                'FinMate is a SaaS client qualification platform for financial advisors. This policy details personal data processing under GDPR.'
              )}
            </p>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('1. Responsable du traitement', '1. Data controller')}
              </h2>
              <p>
                {tr(
                  'Le responsable du traitement est FinMate. Contact: bankquest.pro@gmail.com',
                  'The data controller is FinMate. Contact: bankquest.pro@gmail.com'
                )}
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('2. Données traitées', '2. Processed data')}
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-carnet-leaf">
                <li>{tr('Compte conseiller: nom, email, société, téléphone.', 'Advisor account: name, email, company, phone.')}</li>
                <li>{tr('Données clients saisies dans FinMate.', 'Client data entered in FinMate.')}</li>
                <li>{tr('Résultats de quiz, scoring et suivi commercial.', 'Quiz results, scoring and sales follow-up.')}</li>
                <li>{tr('Données techniques de sécurité (logs, diagnostics).', 'Technical security data (logs, diagnostics).')}</li>
                <li>{tr('Données de facturation Stripe (références, statut).', 'Stripe billing data (references, status).')}</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('3. Finalités et bases légales', '3. Purposes and legal bases')}
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-carnet-leaf">
                <li>{tr('Exécution du contrat: accès à la plateforme et gestion des comptes.', 'Contract performance: platform access and account management.')}</li>
                <li>{tr('Intérêt légitime: sécurité, prévention de fraude, amélioration du service.', 'Legitimate interest: security, fraud prevention, service improvement.')}</li>
                <li>{tr('Obligation légale: conservation des données liées à la facturation.', 'Legal obligation: retention of billing-related records.')}</li>
                <li>{tr('Consentement: communications marketing optionnelles.', 'Consent: optional marketing communications.')}</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('4. Sous-traitants', '4. Processors')}
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-carnet-leaf">
                <li>{tr('Supabase: base de données, authentification, fonctions serveur.', 'Supabase: database, authentication, server functions.')}</li>
                <li>{tr('Stripe: gestion des paiements et abonnements.', 'Stripe: payment and subscription management.')}</li>
                <li>{tr('Fournisseurs email transactionnel (Mailjet/Brevo selon configuration).', 'Transactional email providers (Mailjet/Brevo depending on configuration).')}</li>
                <li>{tr('Vercel: hébergement de l’application web.', 'Vercel: web application hosting.')}</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('5. Durees de conservation', '5. Retention periods')}
              </h2>
              <ul className="list-disc space-y-1.5 pl-5 marker:text-carnet-leaf">
                <li>{tr('Données de compte: pendant la durée du compte actif.', 'Account data: while account is active.')}</li>
                <li>{tr('Données clients et quiz: jusqu’à suppression du compte ou demande explicite.', 'Client and quiz data: until account deletion or explicit request.')}</li>
                <li>{tr('Données de facturation: selon obligations fiscales et comptables applicables.', 'Billing data: according to applicable tax/accounting obligations.')}</li>
              </ul>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('6. Vos droits RGPD', '6. Your GDPR rights')}
              </h2>
              <p>
                {tr(
                  'Depuis Paramètres > Sécurité, vous pouvez exporter vos données (JSON) et supprimer votre compte. Vous pouvez aussi demander rectification, limitation ou opposition en contactant bankquest.pro@gmail.com.',
                  'From Settings > Security, you can export your data (JSON) and delete your account. You can also request rectification, restriction or objection by contacting bankquest.pro@gmail.com.'
                )}
              </p>
              <p className="mt-2">
                <Link to="/account-deletion" className="font-bold underline decoration-2 underline-offset-4">
                  {tr('Procedure de suppression de compte', 'Account deletion procedure')}
                </Link>
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('7. Sécurité', '7. Security')}
              </h2>
              <p>
                {tr(
                  'FinMate applique des controles techniques (authentification, cloisonnement des données, journalisation) pour proteger vos informations.',
                  'FinMate applies technical safeguards (authentication, data isolation, logging) to protect your information.'
                )}
              </p>
            </div>

            <div>
              <h2 className="mb-2 text-2xl font-black">
                {tr('8. Contact support', '8. Support contact')}
              </h2>
              <p>
                {tr(
                  'Pour toute demande de confidentialité, suppression ou support technique: bankquest.pro@gmail.com',
                  'For any privacy request, deletion request, or technical support: bankquest.pro@gmail.com'
                )}
              </p>
            </div>
          </section>
    </ReadingPage>
  )
}
