import { ArrowUpRight, Brush, Check, ChevronDown, Clock3, Palette, Pencil, Smile } from 'lucide-react'
import { useState } from 'react'
import { WashiTape } from '../../components/doodles/PaperDoodles'
import { CountryFlag } from '../../components/ui/CurrencyFlags'
import { PaymentMethodsStrip } from '../../components/ui/PaymentMethodsStrip'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { TAROT_CURRENCIES } from '../../data/tarot'
import { useI18n } from '../../i18n/I18nContext'
import type { CurrencyCode } from '../../types'
import './commissions.css'

interface CommissionsSectionProps {
  onSelectCommission: (tierTitle: string) => void
}

const icons: Record<string, typeof Pencil> = {
  'chibi-digital': Smile,
  'sketch-digital': Pencil,
  'lineart-cores-planas': Brush,
  'line-colorida': Palette,
}

export function CommissionsSection({ onSelectCommission }: CommissionsSectionProps) {
  const { locale, t: { commissions: copy } } = useI18n()
  const [currencies, setCurrencies] = useState<Record<string, CurrencyCode>>({ pt: 'BRL' })
  const currency = currencies[locale] ?? 'USD'
  const [expanded, setExpanded] = useState<string | null>(null)
  const extras = [
    [copy.extraCharacterLabel, copy.extraCharacterValue],
    [copy.extraBackgroundLabel, copy.extraBackgroundPrices[currency]],
    [copy.extraPhotoBackgroundLabel, copy.extraPhotoBackgroundPrices[currency]],
  ]

  return (
    <section id="comissoes" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col items-center justify-between gap-5 md:flex-row">
        <SectionHeading title={copy.titleBefore} highlight={copy.titleHighlight} align="left" />
        <div role="group" aria-label={copy.currencySelectorAria} className="price-currencies">
          {TAROT_CURRENCIES.map(({ code, label }) => (
            <button key={code} aria-pressed={currency === code}
              onClick={() => setCurrencies({ ...currencies, [locale]: code })}>
              <CountryFlag currency={code} />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="price-sheet">
        <WashiTape variant="striped" className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
        {copy.tiers.map(tier => {
          const Icon = icons[tier.id] ?? Brush
          const open = expanded === tier.id
          const detailsId = 'details-' + tier.id
          return (
            <article key={tier.id}>
              <div className="price-line">
                <div className="price-style">
                  <Icon aria-hidden="true" size={22} />
                  <div>
                    <h3>
                      <button aria-expanded={open} aria-controls={detailsId}
                        onClick={() => setExpanded(open ? null : tier.id)}>
                        {tier.title} <ChevronDown size={16} />
                      </button>
                    </h3>
                    <p><Clock3 size={13} /><span className="sr-only">{copy.turnaroundPrefix}</span>{tier.turnaround}</p>
                  </div>
                </div>
                <dl>
                  {tier.priceRows.map(row => (
                    <div key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.prices[currency]}</dd>
                    </div>
                  ))}
                </dl>
                <a className="price-order" href="#contato" data-featured={tier.popular}
                  aria-label={copy.ctaButton + ' · ' + tier.title}
                  onClick={() => onSelectCommission(tier.title)}>
                  <span>{copy.ctaButton}</span><ArrowUpRight size={18} />
                </a>
              </div>
              <div id={detailsId} hidden={!open} className="price-details">
                <p><strong>{tier.subtitle}</strong> · {tier.description}</p>
                <ul>
                  {tier.includes.map(item => <li key={item}><Check size={15} />{item}</li>)}
                </ul>
              </div>
            </article>
          )
        })}
        <div className="price-extras">
          <h3>{copy.extrasTitle}</h3>
          <dl>
            {extras.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
      <PaymentMethodsStrip note={copy.customNote} />
    </section>
  )
}
