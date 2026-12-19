import { createContext, useContext } from 'react'
import { en, type Strings } from './en'

export type Lang = 'en' | 'sw'
export type I18n = { lang: Lang; t: Strings; setLang: (lang: Lang) => void }

export const I18nContext = createContext<I18n>({ lang: 'en', t: en, setLang: () => {} })

export const useI18n = () => useContext(I18nContext)
