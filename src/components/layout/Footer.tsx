import { SITE_INFO } from '../../data/navigation'
import { useI18n } from '../../i18n/I18nContext'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useI18n()

  return (
    <footer className="relative mt-20 border-t-[1.5px] border-dashed border-blush-300 bg-paper-warm">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <span className="font-serif text-3xl font-bold text-ink">
              {SITE_INFO.brandName}
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
              {t.brand.tagline}. {t.brand.location}.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-ink">
              {t.footer.navigationHeading}
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-ink-soft">
              {t.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors duration-150 hover:text-blush-600"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl font-semibold text-ink">
              {t.footer.contactHeading}
            </h3>
            <div className="mt-3 space-y-2 text-sm text-ink-soft">
              <a
                href={SITE_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-semibold text-ink underline decoration-blush-400 underline-offset-4 transition-colors duration-150 hover:text-blush-600"
              >
                WhatsApp: {SITE_INFO.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-dashed border-blush-300 pt-6 text-center text-xs text-ink-muted sm:flex-row">
          <p>
            © {year} {t.footer.copyrightPrefix} {SITE_INFO.brandName}.
          </p>
          <p lang="pt-BR" className="font-hand text-xl font-semibold text-ink sm:text-2xl">
            Feito com <span role="img" aria-label="amor" className="text-blush-500">♥</span> para Ashley por{' '}
            <a
              href="https://www.instagram.com/vassilievz/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gabriel no Instagram, @vassilievz"
              className="text-blush-600 underline decoration-blush-400 decoration-wavy underline-offset-4 hover:text-ink"
            >
              Gabriel
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
