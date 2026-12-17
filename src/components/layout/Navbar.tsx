import { Mail, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { SITE_INFO } from '../../data/navigation'
import { useI18n } from '../../i18n/I18nContext'
import { LanguageSelector } from '../ui/LanguageSelector'
import { SketchButton } from '../ui/SketchButton'
import { DoodleSparkle } from '../doodles/PaperDoodles'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { t } = useI18n()
  const close = () => setOpen(false)
  return (
    <header className="masthead" onKeyDown={event => { if (event.key === 'Escape') close() }}>
      <div>
        <a href="#inicio" className="wordmark" onClick={close}>
          {SITE_INFO.brandName}<DoodleSparkle className="w-6 text-blush-500"/>
        </a>
        <nav aria-label={t.brand.navAria} id="navigation" data-open={open}>
          {t.nav.map(item => <a key={item.href} href={item.href} onClick={close}>{item.label}</a>)}
          <a href="#contato" className="mobile-contact" onClick={close}>{t.brand.cta}</a>
        </nav>
        <div className="flex items-center gap-5">
          <LanguageSelector />
          <SketchButton href="#contato" className="desktop-contact"><Mail size={16}/>{t.brand.cta}</SketchButton>
          <button type="button" className="menu-toggle" onClick={() => setOpen(!open)}
            aria-controls="navigation" aria-label={open ? t.brand.closeMenuAria : t.brand.openMenuAria} aria-expanded={open}>
            {open ? <X/> : <Menu/>}
          </button>
        </div>
      </div>
    </header>
  )
}
