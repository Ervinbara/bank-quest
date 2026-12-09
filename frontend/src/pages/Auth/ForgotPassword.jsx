import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '@/contexts/LanguageContext'
import AuthFrame from '@/components/Auth/AuthFrame'
import { isValidEmail, requestPasswordReset } from '@/services/authService'

export default function ForgotPassword() {
  const { t, language } = useLanguage()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) {
      setError(language === 'fr' ? "L'email est requis" : 'Email is required')
      return
    }
    if (!isValidEmail(email)) {
      setError(language === 'fr' ? 'Email invalide' : 'Invalid email')
      return
    }

    setLoading(true)
    setError('')

    try {
      await requestPasswordReset(email)
      setSuccess(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <AuthFrame>
        <h1 className="text-[34px] font-black leading-tight tracking-[-0.01em] sm:text-[40px]">{t('auth.resetSent')}</h1>
        <p className="mt-3 text-xl text-carnet-ink-soft">
          {t('auth.resetMessage')} <strong className="text-carnet-ink">{email}</strong>.
        </p>
        <p className="mt-3 text-lg text-carnet-ink-soft">
          {language === 'fr'
            ? 'Le lien vous connecte et ouvre vos paramètres de sécurité pour choisir un nouveau mot de passe.'
            : 'The link signs you in and opens your security settings to choose a new password.'}
        </p>
        <Link
          to="/auth/login"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-[10px] bg-carnet-ink px-6 text-lg font-bold text-carnet-page transition-colors hover:bg-[#0f2440]"
        >
          {t('auth.backToLogin')}
        </Link>
      </AuthFrame>
    )
  }

  return (
    <AuthFrame>
        <div className="mb-8">
          <h1 className="text-[34px] font-black leading-tight tracking-[-0.01em] sm:text-[40px]">{t('auth.forgotTitle')}</h1>
          <p className="mt-2 text-xl text-carnet-ink-soft">{t('auth.forgotSubtitle')}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-lg font-bold">
              {t('auth.businessEmail')}
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError('')
              }}
              className={`min-h-12 w-full rounded-[10px] border-2 px-4 text-lg transition-colors focus:outline-none ${error ? 'border-carnet-stamp' : 'border-carnet-rule bg-white focus:border-carnet-ink'}`}
              placeholder="you@example.com"
            />
            {error && <p className="mt-1.5 text-base font-bold text-carnet-stamp" role="alert">{error}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-[10px] bg-carnet-ink px-6 text-lg font-bold text-carnet-page transition-colors hover:bg-[#0f2440] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? t('auth.sending') : t('auth.sendReset')}
          </button>
        </form>

        <div className="mt-6">
          <Link to="/auth/login" className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4">
            {t('auth.backToLogin')}
          </Link>
        </div>
    </AuthFrame>
  )
}


