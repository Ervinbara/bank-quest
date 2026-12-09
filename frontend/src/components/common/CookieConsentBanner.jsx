import { useMemo, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'
import { logAdvisorEvent } from '@/services/auditService'

const STORAGE_KEY = 'finmate-cookie-consent-v1'

const readStoredConsent = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null
    return {
      version: parsed.version || 'v1',
      analytics: Boolean(parsed.analytics),
      updatedAt: parsed.updatedAt || new Date().toISOString()
    }
  } catch {
    return null
  }
}

const persistConsent = (consent) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(consent))
  window.dispatchEvent(new CustomEvent('finmate-cookie-consent-changed', { detail: consent }))
}

export default function CookieConsentBanner() {
  const { advisor, updateProfile } = useAuth()
  const { tr } = useLanguage()
  const [open, setOpen] = useState(() => readStoredConsent() === null)
  const [showCustomize, setShowCustomize] = useState(false)
  const [analyticsChecked, setAnalyticsChecked] = useState(
    () => Boolean(readStoredConsent()?.analytics)
  )

  const saveConsent = async (analyticsEnabled, source) => {
    const next = {
      version: 'v1',
      analytics: Boolean(analyticsEnabled),
      updatedAt: new Date().toISOString()
    }

    persistConsent(next)
    setAnalyticsChecked(next.analytics)
    setOpen(false)
    setShowCustomize(false)

    if (advisor?.id) {
      try {
        await updateProfile({
          analytics_cookies_enabled: next.analytics,
          analytics_cookies_updated_at: next.updatedAt
        })
      } catch (error) {
        console.warn('Failed to sync cookie consent to profile:', error?.message || error)
      }
      await logAdvisorEvent('cookie_consent_updated', {
        category: 'consent',
        metadata: { analyticsEnabled: next.analytics, source }
      })
    }
  }

  const consentSummary = useMemo(
    () =>
      analyticsChecked
        ? tr('Cookies analytiques actifs', 'Analytics cookies enabled')
        : tr('Cookies analytiques désactivés', 'Analytics cookies disabled'),
    [analyticsChecked, tr]
  )

  if (!open) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-[70] p-3 font-carnet selection:bg-carnet-tab sm:p-4">
      <div className="mx-auto max-w-3xl rounded-xl border border-carnet-rule bg-carnet-page p-4 text-carnet-ink shadow-[0_18px_40px_-20px_rgba(22,50,79,0.5)] sm:p-5">
        <div className="flex flex-col gap-3">
          <div>
            <h3 className="text-base font-bold sm:text-lg">
              {tr('Gestion des cookies', 'Cookie settings')}
            </h3>
            <p className="mt-1 text-sm text-carnet-ink-soft sm:text-base">
              {tr(
                'Nous utilisons des cookies strictement nécessaires et, avec votre accord, des cookies analytiques pour améliorer FinMate.',
                'We use strictly necessary cookies and, with your consent, analytics cookies to improve FinMate.'
              )}
            </p>
            <p className="mt-2 text-sm text-carnet-ink-soft">{consentSummary}</p>
          </div>

          {showCustomize ? (
            <label className="flex items-start gap-3 rounded-lg border border-carnet-rule bg-white px-3 py-2">
              <input
                type="checkbox"
                checked={analyticsChecked}
                onChange={(event) => setAnalyticsChecked(event.target.checked)}
                className="mt-1 h-4 w-4 rounded border-carnet-rule accent-carnet-ink"
              />
              <span className="text-sm text-carnet-ink">
                {tr(
                  "Autoriser les cookies analytiques (mesure d'utilisation)",
                  'Allow analytics cookies (usage measurement)'
                )}
              </span>
            </label>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => saveConsent(false, 'essential_only')}
              className="min-h-11 rounded-lg border-2 border-carnet-ink px-4 text-sm font-bold hover:bg-carnet-cover"
            >
              {tr('Uniquement nécessaires', 'Necessary only')}
            </button>
            <button
              type="button"
              onClick={() => saveConsent(true, 'accept_all')}
              className="min-h-11 rounded-lg border-2 border-carnet-ink bg-carnet-ink px-4 text-sm font-bold text-carnet-page hover:bg-[#0f2440]"
            >
              {tr('Tout accepter', 'Accept all')}
            </button>
            <button
              type="button"
              onClick={() => {
                if (!showCustomize) {
                  setShowCustomize(true)
                  return
                }
                void saveConsent(analyticsChecked, 'customize')
              }}
              className="min-h-11 rounded-lg px-4 text-sm font-bold underline underline-offset-4 hover:bg-carnet-cover"
            >
              {showCustomize ? tr('Enregistrer mes choix', 'Save my choices') : tr('Personnaliser', 'Customize')}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
