import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Loader2, AlertCircle, CheckCircle2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import AuthFrame from '@/components/Auth/AuthFrame'

const parseAuthErrorFromUrl = (searchParams) => {
  const err = searchParams.get('error') || ''
  const desc = searchParams.get('error_description') || ''
  if (!err && !desc) return ''
  return decodeURIComponent(desc || err).replace(/\+/g, ' ')
}

export default function AuthCallback() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [status, setStatus] = useState('loading')
  const [message, setMessage] = useState('Validation de votre connexion…')

  const nextPath = useMemo(() => {
    const raw = searchParams.get('next') || '/dashboard'
    return raw.startsWith('/') ? raw : '/dashboard'
  }, [searchParams])

  useEffect(() => {
    let cancelled = false

    const completeAuth = async () => {
      const urlError = parseAuthErrorFromUrl(searchParams)
      if (urlError) {
        if (cancelled) return
        setStatus('error')
        setMessage(urlError)
        return
      }

      try {
        const href = window.location.href
        const hasCode = href.includes('code=')
        if (hasCode) {
          const { error } = await supabase.auth.exchangeCodeForSession(href)
          if (error) {
            const message = String(error?.message || '').toLowerCase()
            const pkceMissing =
              message.includes('pkce') ||
              message.includes('code verifier') ||
              message.includes('verifier not found')
            if (!pkceMissing) throw error
          }
        }

        const {
          data: { session },
          error: sessionError
        } = await supabase.auth.getSession()
        if (sessionError) throw sessionError
        if (!session?.user) {
          throw new Error('Session absente après confirmation ou authentification.')
        }

        if (cancelled) return
        setStatus('success')
        setMessage('Connexion confirmée, redirection en cours…')
        setTimeout(() => {
          navigate(nextPath, { replace: true })
        }, 450)
      } catch (error) {
        if (cancelled) return
        setStatus('error')
        const raw = String(error?.message || '')
        const lower = raw.toLowerCase()
        if (lower.includes('pkce') || lower.includes('code verifier') || lower.includes('verifier not found')) {
          setMessage('Connexion interrompue sur mobile. Réessayez Google depuis le même navigateur ou la même application, sans changer de fenêtre.')
          return
        }
        setMessage(raw || 'Impossible de finaliser la connexion.')
      }
    }

    void completeAuth()

    return () => {
      cancelled = true
    }
  }, [navigate, nextPath, searchParams])

  return (
    <AuthFrame showLanguage={false}>
      <div role={status === 'error' ? 'alert' : 'status'} className="flex items-start gap-3">
        {status === 'loading' ? <Loader2 className="mt-1 h-6 w-6 shrink-0 animate-spin" aria-hidden /> : null}
        {status === 'success' ? <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-carnet-leaf" aria-hidden /> : null}
        {status === 'error' ? <AlertCircle className="mt-1 h-6 w-6 shrink-0 text-carnet-stamp" aria-hidden /> : null}
        <p className={`text-xl font-bold ${status === 'error' ? 'text-carnet-stamp' : ''}`}>{message}</p>
      </div>
      {status === 'error' ? (
        <button
          type="button"
          onClick={() => navigate('/auth/login', { replace: true })}
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-[10px] bg-carnet-ink px-6 text-lg font-bold text-carnet-page transition-colors hover:bg-[#0f2440]"
        >
          Retour à la connexion
        </button>
      ) : null}
    </AuthFrame>
  )
}
