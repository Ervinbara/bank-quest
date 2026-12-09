import { Link } from 'react-router-dom'
import LanguageSwitcher from '@/components/LanguageSwitcher'

// Cadre commun des pages de compte : le carnet fermé, une seule page.
export default function AuthFrame({ children, showLanguage = true }) {
  return (
    <div className="carnet min-h-screen bg-carnet-deep p-2 font-carnet text-carnet-ink sm:p-5">
      <div className="mx-auto max-w-[34rem] rounded-[20px] bg-carnet-cover p-2 sm:p-4">
        <div className="flex items-center justify-between px-3 pb-3 pt-1 sm:px-4">
          <Link to="/" className="inline-flex min-h-11 items-center text-2xl font-black tracking-[-0.01em]">
            FinMate
          </Link>
          {showLanguage ? <LanguageSwitcher /> : null}
        </div>
        <main className="rounded-md bg-carnet-page px-5 py-8 sm:px-10 sm:py-10">{children}</main>
      </div>
    </div>
  )
}
