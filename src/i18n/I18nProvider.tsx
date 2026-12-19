import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext, type Lang } from './context'
import { en } from './en'
import { sw } from './sw'

const STORAGE_KEY = 'taifa-lang'

function initialLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'sw' ? 'sw' : 'en'
  } catch {
    return 'en'
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Private mode: the choice just isn't remembered.
    }
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: lang === 'sw' ? sw : en }), [lang])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
