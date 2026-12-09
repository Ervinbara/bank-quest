import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LogOut, Loader2, Menu, X } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'

// En-tête des pages publiques, posé sur la couverture du carnet.
export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const { advisor, logout, isAuthenticated } = useAuth()
  const { language, setLanguage, tr } = useLanguage()
  const [loggingOut, setLoggingOut] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  const handleLogout = async () => {
    if (loggingOut) return
    try {
      setLoggingOut(true)
      await logout()
      navigate('/', { replace: true })
      window.location.href = '/'
    } catch {
      window.location.href = '/'
    } finally {
      setLoggingOut(false)
    }
  }

  const links = [
    { to: '/#fonctionnement', label: tr('Comment ça marche', 'How it works') },
    { to: '/demo', label: tr('Fiche exemple', 'Sample record') },
    { to: '/#tarifs', label: tr('Tarifs', 'Pricing') },
    { to: '/#donnees', label: tr('Données clients', 'Client data') }
  ]

  const languageToggle = (
    <div className="flex items-center" role="group" aria-label={tr('Langue', 'Language')}>
      {['fr', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
          className={`min-h-11 min-w-11 px-2 text-base font-bold uppercase transition-colors ${
            language === code ? 'text-carnet-ink underline decoration-2 underline-offset-[6px]' : 'text-carnet-ink-soft hover:text-carnet-ink'
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  )

  const accountActions = isAuthenticated ? (
    <>
      <Link to="/dashboard" className="inline-flex min-h-11 items-center px-2 text-lg font-bold text-carnet-ink hover:underline underline-offset-4">
        {advisor?.name || tr('Tableau de bord', 'Dashboard')}
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
        className="inline-flex min-h-11 items-center gap-2 px-2 text-lg text-carnet-ink-soft hover:text-carnet-ink disabled:opacity-50"
      >
        {loggingOut ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <LogOut className="h-5 w-5" aria-hidden />}
        {tr('Déconnexion', 'Log out')}
      </button>
    </>
  ) : (
    <>
      <Link to="/auth/login" className="inline-flex min-h-11 items-center px-2 text-lg text-carnet-ink hover:underline underline-offset-4">
        {tr('Connexion', 'Log in')}
      </Link>
      <Link
        to="/auth/register"
        className="inline-flex min-h-11 items-center rounded-lg bg-carnet-ink px-4 text-lg font-bold text-carnet-page transition-colors hover:bg-[#0f2440]"
      >
        {tr('Créer un compte', 'Sign up')}
      </Link>
    </>
  )

  return (
    <header className="font-carnet text-carnet-ink">
      <nav className="mx-auto flex max-w-[1320px] items-center gap-6 px-5 py-4 sm:px-8 lg:px-10" aria-label={tr('Navigation principale', 'Main navigation')}>
        <Link to="/" className="mr-auto inline-flex min-h-11 items-center text-[28px] font-black tracking-[-0.02em]">
          FinMate
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.to}>
              <Link to={link.to} className="inline-flex min-h-11 items-center px-3 text-lg text-carnet-ink hover:underline underline-offset-4">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          {languageToggle}
          <span className="h-6 w-px bg-carnet-rule" aria-hidden />
          {accountActions}
        </div>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="menu-public"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          <span className="sr-only">{menuOpen ? tr('Fermer le menu', 'Close menu') : tr('Ouvrir le menu', 'Open menu')}</span>
        </button>
      </nav>

      {menuOpen ? (
        <div id="menu-public" className="mx-5 mb-4 rounded-xl bg-carnet-page px-5 py-4 shadow-[0_12px_30px_-18px_rgba(22,50,79,0.45)] sm:mx-8 lg:hidden">
          <ul className="divide-y divide-dashed divide-carnet-rule">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="flex min-h-12 items-center text-xl">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t-2 border-carnet-ink pt-3">
            {languageToggle}
            <span className="flex-1" />
            {accountActions}
          </div>
        </div>
      ) : null}
    </header>
  )
}
