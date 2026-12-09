import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'
import AuthFrame from '@/components/Auth/AuthFrame'
import { isValidEmail, validatePassword } from '@/services/authService'

export default function Register() {
  const navigate = useNavigate()
  const { register, loginWithGoogle } = useAuth()
  const { t, tr, language } = useLanguage()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false,
    privacyAccepted: false,
    marketingOptIn: false
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [alert, setAlert] = useState(null)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = language === 'fr' ? 'Le nom est requis' : 'Name is required'
    if (!formData.email) {
      newErrors.email = language === 'fr' ? "L'email est requis" : 'Email is required'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = language === 'fr' ? 'Email invalide' : 'Invalid email'
    }
    if (!formData.company.trim()) {
      newErrors.company = language === 'fr' ? 'La societe est requise' : 'Company is required'
    }
    if (!formData.password) {
      newErrors.password = language === 'fr' ? 'Le mot de passe est requis' : 'Password is required'
    } else {
      const passwordError = validatePassword(formData.password)
      if (passwordError) newErrors.password = passwordError
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        language === 'fr' ? 'Veuillez confirmer le mot de passe' : 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword =
        language === 'fr' ? 'Les mots de passe ne correspondent pas' : 'Passwords do not match'
    }
    if (!formData.termsAccepted) {
      newErrors.termsAccepted =
        language === 'fr'
          ? "Vous devez accepter les conditions d'utilisation"
          : 'You must accept the terms of service'
    }
    if (!formData.privacyAccepted) {
      newErrors.privacyAccepted =
        language === 'fr'
          ? 'Vous devez accepter la politique de confidentialite'
          : 'You must accept the privacy policy'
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
      const result = await register({
        name: formData.name,
        email: formData.email,
        company: formData.company,
        phone: formData.phone,
        password: formData.password,
        consents: {
          termsAccepted: formData.termsAccepted,
          privacyAccepted: formData.privacyAccepted,
          marketingOptIn: formData.marketingOptIn
        }
      })

      if (result?.requiresEmailConfirmation) {
        setAlert({
          type: 'success',
          message: tr(
            'Compte cree. Verifiez votre email pour confirmer votre inscription puis connectez-vous.',
            'Account created. Check your email to confirm your registration, then sign in.'
          )
        })
        setTimeout(() => navigate(`/auth/login?checkEmail=${encodeURIComponent(formData.email)}`), 1400)
      } else {
        setAlert({
          type: 'success',
          message: language === 'fr' ? 'Compte cree avec succes !' : 'Account created successfully!'
        })
        setTimeout(() => navigate('/dashboard'), 1000)
      }
    } catch (error) {
      setAlert({ type: 'error', message: error.message })
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignup = async () => {
    if (!formData.termsAccepted || !formData.privacyAccepted) {
      setAlert({
        type: 'error',
        message: tr(
          'Veuillez accepter les conditions et la politique de confidentialite avant de continuer avec Google.',
          'Please accept terms and privacy policy before continuing with Google.'
        )
      })
      setErrors((prev) => ({
        ...prev,
        termsAccepted: !formData.termsAccepted
          ? tr("Vous devez accepter les conditions d'utilisation", 'You must accept the terms of service')
          : '',
        privacyAccepted: !formData.privacyAccepted
          ? tr('Vous devez accepter la politique de confidentialite', 'You must accept the privacy policy')
          : ''
      }))
      return
    }

    setGoogleLoading(true)
    setAlert(null)
    try {
      localStorage.setItem('finmate-google-signup-intent', '1')
      await loginWithGoogle()
    } catch (error) {
      setAlert({ type: 'error', message: error.message })
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <AuthFrame>
        <div className="mb-8">
          <h1 className="text-[34px] font-black leading-tight tracking-[-0.01em] sm:text-[40px]">{t('auth.registerTitle')}</h1>
          <p className="mt-2 text-xl text-carnet-ink-soft">{t('auth.registerSubtitle')}</p>
        </div>

        {alert && (
          <div
            role={alert.type === 'error' ? 'alert' : 'status'}
            className={`mb-6 rounded-lg border-2 px-4 py-3 text-lg ${alert.type === 'success' ? 'border-carnet-leaf bg-carnet-band-soft' : 'border-carnet-stamp font-bold text-carnet-stamp'}`}
          >
            {alert.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <button
            type="button"
            onClick={handleGoogleSignup}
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
            <label htmlFor="name" className="mb-1.5 block text-lg font-bold">
              {t('auth.fullName')}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`min-h-12 w-full rounded-[10px] border-2 px-4 text-lg transition-colors focus:outline-none ${errors.name ? 'border-carnet-stamp' : 'border-carnet-rule bg-white focus:border-carnet-ink'}`}
              placeholder="Camille Martin"
            />
            {errors.name && <p className="mt-1.5 text-base font-bold text-carnet-stamp" role="alert">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-lg font-bold">
              {t('auth.businessEmail')}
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
            <label htmlFor="company" className="mb-1.5 block text-lg font-bold">
              {t('auth.company')}
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className={`min-h-12 w-full rounded-[10px] border-2 px-4 text-lg transition-colors focus:outline-none ${errors.company ? 'border-carnet-stamp' : 'border-carnet-rule bg-white focus:border-carnet-ink'}`}
              placeholder="FinMate Advisory"
            />
            {errors.company && <p className="mt-1.5 text-base font-bold text-carnet-stamp" role="alert">{errors.company}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1.5 block text-lg font-bold">
              {t('auth.phone')}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="min-h-12 w-full rounded-[10px] border-2 px-4 text-lg transition-colors focus:outline-none border-carnet-rule bg-white focus:border-carnet-ink"
              placeholder="+33 6 12 34 56 78"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-lg font-bold">
              {t('auth.password')}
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
            <p className="mt-1.5 text-base text-carnet-ink-soft">{t('auth.min6')}</p>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-1.5 block text-lg font-bold">
              {t('auth.confirmPassword')}
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`min-h-12 w-full rounded-[10px] border-2 px-4 text-lg transition-colors focus:outline-none ${errors.confirmPassword ? 'border-carnet-stamp' : 'border-carnet-rule bg-white focus:border-carnet-ink'}`}
              placeholder="********"
            />
            {errors.confirmPassword && <p className="mt-1.5 text-base font-bold text-carnet-stamp" role="alert">{errors.confirmPassword}</p>}
          </div>

          <div className="space-y-3 border-y border-dashed border-carnet-rule py-4">
            <label className="flex items-start gap-3 text-base">
              <input
                type="checkbox"
                name="termsAccepted"
                checked={formData.termsAccepted}
                onChange={handleChange}
                className="mt-1 h-5 w-5 shrink-0 rounded accent-carnet-ink"
              />
              <span>
                {tr("J'accepte les", 'I accept the')}{' '}
                <Link to="/terms" className="font-bold underline underline-offset-4">
                  {t('auth.cgu')}
                </Link>
              </span>
            </label>
            {errors.termsAccepted && <p className="text-base font-bold text-carnet-stamp" role="alert">{errors.termsAccepted}</p>}

            <label className="flex items-start gap-3 text-base">
              <input
                type="checkbox"
                name="privacyAccepted"
                checked={formData.privacyAccepted}
                onChange={handleChange}
                className="mt-1 h-5 w-5 shrink-0 rounded accent-carnet-ink"
              />
              <span>
                {tr("J'accepte la", 'I accept the')}{' '}
                <Link to="/privacy" className="font-bold underline underline-offset-4">
                  {t('auth.privacy')}
                </Link>
              </span>
            </label>
            {errors.privacyAccepted && <p className="text-base font-bold text-carnet-stamp" role="alert">{errors.privacyAccepted}</p>}

            <label className="flex items-start gap-3 text-base">
              <input
                type="checkbox"
                name="marketingOptIn"
                checked={formData.marketingOptIn}
                onChange={handleChange}
                className="mt-1 h-5 w-5 shrink-0 rounded accent-carnet-ink"
              />
              <span>
                {tr(
                  "Je souhaite recevoir des communications produit (optionnel)",
                  'I want to receive product communications (optional)'
                )}
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-[10px] bg-carnet-ink px-6 text-lg font-bold text-carnet-page transition-colors hover:bg-[#0f2440] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? t('auth.creating') : t('auth.createMyAccount')}
          </button>

          <p className="mt-4 text-base text-carnet-ink-soft">
            {tr(
              'Vos consentements sont enregistrés et modifiables via le support RGPD.',
              'Your consents are recorded and can be updated via GDPR support.'
            )}
          </p>
        </form>

        <div className="mt-8 border-t border-carnet-rule pt-6">
          <p className="text-lg text-carnet-ink-soft">
            {t('auth.hasAccount')}{' '}
            <Link to="/auth/login" className="inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4">
              {t('auth.goLogin')}
            </Link>
          </p>
        </div>
      </AuthFrame>
  )
}


