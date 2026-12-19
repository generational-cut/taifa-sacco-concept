import { useI18n } from '../i18n/context'

export function LanguageToggle({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const { lang, setLang, t } = useI18n()
  const base =
    tone === 'dark' ? 'border-cream/40 text-cream' : 'border-ink/20 text-ink'
  const active = tone === 'dark' ? 'bg-cream text-forest' : 'bg-forest text-cream'

  return (
    <div role="group" aria-label={t.language} className={`inline-flex rounded-full border p-0.5 text-sm font-semibold ${base}`}>
      {(['en', 'sw'] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`min-h-11 min-w-11 rounded-full px-3 transition-colors ${lang === code ? active : 'hover:bg-ink/5'}`}
        >
          {code === 'en' ? 'EN' : 'SW'}
          <span className="sr-only">{code === 'en' ? ' English' : ' Kiswahili'}</span>
        </button>
      ))}
    </div>
  )
}
