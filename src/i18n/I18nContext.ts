import { createContext, useContext } from 'react'
import type { Locale, TranslationDictionary } from './types'

interface I18nContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  t: TranslationDictionary
}

export const I18nContext = createContext<I18nContextValue | null>(null)

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return context
}
