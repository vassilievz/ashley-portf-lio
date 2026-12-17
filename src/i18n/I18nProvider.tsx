import { I18nContext } from './I18nContext'
import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { en } from './locales/en'
import { es } from './locales/es'
import { pt } from './locales/pt'
import type { Locale, TranslationDictionary } from './types'

const STORAGE_KEY = 'ashley-locale'

const DICTIONARIES: Record<Locale, TranslationDictionary> = {
  pt,
  en,
  es,
}

function isSupportedLocale(value: string | null): value is Locale {
  return value === 'pt' || value === 'en' || value === 'es'
}

function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'pt'

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (isSupportedLocale(saved)) {
      return saved
    }
  } catch {
    // Ignore storage access errors
  }

  const browserLanguages =
    navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language]

  for (const rawLang of browserLanguages) {
    const normalized = rawLang.toLowerCase()
    if (normalized.startsWith('pt')) return 'pt'
    if (normalized.startsWith('es')) return 'es'
    if (normalized.startsWith('en')) return 'en'
  }

  return 'pt'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectInitialLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage access errors
    }
  }, [])

  const t = DICTIONARIES[locale]

  useEffect(() => {
    document.documentElement.lang = t.htmlLang
    document.title = t.metaTitle
  }, [t.htmlLang, t.metaTitle])

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  )
}

