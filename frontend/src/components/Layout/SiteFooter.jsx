import { Link } from 'react-router-dom'
import { useLanguage } from '@/contexts/LanguageContext'

// Liens légaux, posés sur le vert de la couverture (quatrième de couverture).
export function LegalLinks({ className = '' }) {
  const { tr } = useLanguage()
  const linkClass = 'inline-flex min-h-11 items-center hover:underline underline-offset-4'
  return (
    <nav className={`flex flex-wrap gap-x-6 gap-y-1 border-t border-[#5b8577] pt-6 text-lg text-[#d7e7df] ${className}`} aria-label={tr('Liens légaux', 'Legal links')}>
      <Link to="/" className="mr-auto inline-flex min-h-11 items-center font-black text-carnet-page">
        FinMate
      </Link>
      <Link to="/privacy" className={linkClass}>{tr('Confidentialité', 'Privacy')}</Link>
      <Link to="/terms" className={linkClass}>{tr('Conditions d’utilisation', 'Terms of use')}</Link>
      <Link to="/support" className={linkClass}>Support</Link>
      <Link to="/account-deletion" className={linkClass}>{tr('Suppression de compte', 'Account deletion')}</Link>
    </nav>
  )
}

export default function SiteFooter() {
  return (
    <footer className="carnet-on-deep mx-auto max-w-[1400px] px-6 pb-8 pt-8 text-carnet-page sm:px-12 lg:px-16">
      <LegalLinks />
    </footer>
  )
}
