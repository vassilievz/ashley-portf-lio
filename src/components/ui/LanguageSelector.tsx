import { ChevronDown, Globe2 } from 'lucide-react'
import { useI18n } from '../../i18n/I18nContext'
import type { Locale } from '../../i18n/types'

export function LanguageSelector() {
  const { locale, setLocale } = useI18n()
  return (
    <label className="relative flex items-center gap-1.5 py-2 text-sm font-semibold">
      <Globe2 size={16}/>{locale.toUpperCase()}<ChevronDown size={14}/>
      <select className="absolute inset-0 w-full cursor-pointer opacity-0" aria-label="Idioma / Language"
        value={locale} onChange={event => setLocale(event.target.value as Locale)}>
        <option value="pt">Português</option>
        <option value="en">English</option>
        <option value="es">Español</option>
      </select>
    </label>
  )
}
