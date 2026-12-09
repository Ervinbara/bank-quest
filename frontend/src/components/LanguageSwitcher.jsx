import { useLanguage } from '@/contexts/LanguageContext'

export default function LanguageSwitcher({ compact = false }) {
  const { language, setLanguage, t } = useLanguage()
  const size = compact ? 'min-h-9 min-w-9 text-sm' : 'min-h-11 min-w-11 text-base'

  return (
    <div className="inline-flex items-center gap-1" role="group" aria-label={t('language.label', 'Langue')}>
      {['fr', 'en'].map((code) => (
        <button
          key={code}
          type="button"
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
          className={`${size} rounded-md px-2 font-bold uppercase transition-colors ${
            language === code ? 'bg-carnet-ink text-carnet-page' : 'text-carnet-ink hover:bg-carnet-band-soft'
          }`}
        >
          {t(`language.${code}`, code.toUpperCase())}
        </button>
      ))}
    </div>
  )
}
