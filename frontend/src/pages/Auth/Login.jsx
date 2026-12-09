import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'
import AuthFrame from '@/components/Auth/AuthFrame'
import { isValidEmail } from '@/services/authService'

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { login, loginWithGoogle, resendSignupConfirmation } = useAuth()
  const { t, language } = useLanguage()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [alert, setAlert] = useState(null)
  const checkEmailParam = searchParams.get('checkEmail')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.email) {
      newErrors.email = language === 'fr' ? "L'email est requis" : 'Email is required'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = language === 'fr' ? 'Email invalide' : 'Invalid email'
    }

    if (!formData.password) {
      newErrors.password = language === 'fr' ? 'Le mot de passe est requis' : 'Password is required'
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    setAlert(null)

    try {
      await login(formData.email, formData.password, formData.remember)
      setAlert({
        type: 'success',
        message: language === 'fr' ? 'Connexion reussie !' : 'Login successful!'
      })
      setTimeout(() => navigate('/dashboard'), 500)
    } catch (error) {
      setAlert({ type: 'error', message: error.message })
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setGoogleLoading(true)
    setAlert(null)
    try {
      await loginWithGoogle()
    } catch (error) {
      setAlert({ type: 'error', message: error.message })
    } finally {
      setGoogleLoading(false)
    }
  }

  const handleResendConfirmation = async () => {
    const email = formData.email || checkEmailParam
    if (!isValidEmail(email)) {
      setAlert({
        type: 'error',
        message:
          language === 'fr'
            ? "Renseignez un email valide pour renvoyer la confirmation."
            : 'Provide a valid email to resend confirmation.'
      })
      return
    }

    setResendLoading(true)
    try {
      await resendSignupConfirmation(email)
      setAlert({
        type: 'success',
        message:
          language === 'fr'
            ? 'Email de confirmation renvoye. Verifiez votre boite de reception.'
            : 'Confirmation email resent. Please check your inbox.'
      })
    } catch (error) {
      setAlert({ type: 'error', message: error.message })
    } finally {
      setResendLoading(false)
    }
  }

  return (
    <AuthFrame>

        <div className="mb-8">
          <h1 className="text-[34px] font-black leading-tight tracking-[-0.01em] sm:text-[40px]">{t('auth.loginTitle')}</h1>
          <p className="mt-2 text-xl text-carnet-ink-soft">{t('auth.loginSubtitle')}</p>
        </div>

        {alert && (
          <div
            role={alert.type === 'error' ? 'alert' : 'status'}
            className={`mb-6 rounded-lg border-2 px-4 py-3 text-lg ${alert.type === 'success' ? 'border-carnet-leaf bg-carnet-band-soft' : 'border-carnet-stamp font-bold text-carnet-stamp'}`}
          >
            {alert.message}
          </div>
        )}

        {!alert && checkEmailParam ? (
          <div className="mb-6 rounded-lg border-2 border-carnet-tab bg-carnet-tab-soft px-4 py-3 text-lg" role="status">
            {language === 'fr'
              ? `Confirmez votre email (${checkEmailParam}) pour finaliser le compte, puis connectez-vous.`
              : `Confirm your email (${checkEmailParam}) to complete account setup, then sign in.`}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-6">
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={googleLoading}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-[10px] border-2 border-carnet-ink bg-white px-6 text-lg font-bold transition-colors hover:bg-carnet-cover disabled:cursor-not-allowed disabled:opacity-50"
          >
            {googleLoading ? `${t('auth.continueWithGoogle')}...` : t('auth.continueWithGoogle')}
          </button>

          <div className="flex items-center gap-3 text-base text-carnet-ink-soft">
            <div className="h-px flex-1 bg-carnet-rule" />
            <span>{t('auth.or')}</span>
            <div className="h-px flex-1 bg-carnet-rule" />
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-lg font-bold">
              {t('auth.businessEmail', 'Business email *')}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`min-h-12 w-full rounded-[10px] border-2 px-4 text-lg transition-colors focus:outline-none ${errors.email ? 'border-carnet-stamp' : 'border-carnet-rule bg-white focus:border-carnet-ink'}`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1.5 text-base font-bold text-carnet-stamp" role="alert">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-lg font-bold">
              {t('auth.password', 'Password *')}
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`min-h-12 w-full rounded-[10px] border-2 px-4 text-lg transition-colors focus:outline-none ${errors.password ? 'border-carnet-stamp' : 'border-carnet-rule bg-white focus:border-carnet-ink'}`}
              placeholder="********"
            />
            {errors.password && <p className="mt-1.5 text-base font-bold text-carnet-stamp" role="alert">{errors.password}</p>}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                className="h-5 w-5 rounded accent-carnet-ink"
              />
              <span className="text-base">{t('auth.remember')}</span>
            </label>
            <Link to="/auth/forgot-password" className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4">
              {t('auth.forgot')}
            </Link>
          </div>

          <button
            type="button"
            onClick={handleResendConfirmation}
            disabled={resendLoading}
            className="inline-flex min-h-11 items-center self-start text-base font-bold underline underline-offset-4 disabled:opacity-50"
          >
            {resendLoading
              ? language === 'fr'
                ? 'Renvoi en cours...'
                : 'Resending...'
              : language === 'fr'
                ? 'Renvoyer email de confirmation'
                : 'Resend confirmation email'}
          </button>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-[10px] bg-carnet-ink px-6 text-lg font-bold text-carnet-page transition-colors hover:bg-[#0f2440] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? t('auth.loadingLogin') : t('auth.loginSubmit')}
          </button>
        </form>

        <div className="mt-8 border-t border-carnet-rule pt-6">
          <p className="text-lg text-carnet-ink-soft">
            {t('auth.noAccount')}{' '}
            <Link to="/auth/register" className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4">
              {t('auth.createAccount')}
            </Link>
          </p>
          <p className="mt-2 text-base text-carnet-ink-soft">
            <Link to="/privacy" className="font-bold underline underline-offset-4">
              {t('auth.privacy')}
            </Link>{' '}
            ·{' '}
            <Link to="/terms" className="font-bold underline underline-offset-4">
              {t('auth.cgu')}
            </Link>
          </p>
        </div>

      </AuthFrame>
  )
}


