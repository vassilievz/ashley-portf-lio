import { Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { WashiTape } from '../../components/doodles/PaperDoodles'
import { CountryFlag } from '../../components/ui/CurrencyFlags'
import { PaperCard } from '../../components/ui/PaperCard'
import { PaymentMethodsStrip } from '../../components/ui/PaymentMethodsStrip'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { SketchButton } from '../../components/ui/SketchButton'
import { TAROT_CURRENCIES } from '../../data/tarot'
import { useI18n } from '../../i18n/I18nContext'
import type { CommissionTier, CurrencyCode } from '../../types'

interface CommissionsSectionProps {
  onSelectCommission: (tierTitle: string) => void
}

function CommissionCard({
  tier,
  currency,
  turnaroundPrefix,
  ctaButton,
  onSelect,
}: {
  tier: CommissionTier
  currency: CurrencyCode
  turnaroundPrefix: string
  ctaButton: string
  onSelect: (tierTitle: string) => void
}) {
  return (
    <PaperCard
      highlighted={tier.popular}
      className={`flex h-full flex-col p-6 sm:p-7 ${tier.popular ? 'lg:-translate-y-2' : ''}`}
    >
      {tier.popular && (
        <WashiTape
          variant="striped"
          className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2"
        />
      )}

      <div>
        <h3 className="font-serif text-3xl font-semibold text-ink">
          {tier.title}
        </h3>
        <p className="mt-0.5 text-xs font-medium text-ink-muted">{tier.subtitle}</p>
      </div>

      <div className="mt-5 space-y-2 border-y border-dashed border-blush-200 py-4">
        {tier.priceRows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-2 rounded-xl bg-blush-50/75 px-3 py-2"
          >
            <span className="text-sm font-medium text-ink-soft">{row.label}</span>
            <span className="font-serif text-2xl font-bold text-ink">
              {row.prices[currency]}
            </span>
          </div>
        ))}
        <p className="pt-1 text-right text-xs font-medium text-ink-muted">
          {turnaroundPrefix} {tier.turnaround}
        </p>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        {tier.description}
      </p>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm text-ink-soft">
        {tier.includes.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush-100 text-blush-600">
              <Check className="h-3 w-3" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7">
        <SketchButton
          href="#contato"
          variant={tier.popular ? 'primary' : 'secondary'}
          className="w-full"
          onClick={() => onSelect(tier.title)}
        >
          {ctaButton}
        </SketchButton>
      </div>
    </PaperCard>
  )
}

export function CommissionsSection({ onSelectCommission }: CommissionsSectionProps) {
  const { locale, t } = useI18n()
  const [currency, setCurrency] = useState<CurrencyCode>(() =>
    locale === 'pt' ? 'BRL' : 'USD',
  )

  useEffect(() => {
    setCurrency(locale === 'pt' ? 'BRL' : 'USD')
  }, [locale])

  return (
    <section id="comissoes" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.commissions.titleBefore}
        highlight={t.commissions.titleHighlight}
      />

      <div className="mt-8 flex justify-center">
        <div
          role="group"
          aria-label={t.commissions.currencySelectorAria}
          className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border-[1.5px] border-blush-300 bg-white p-1.5 shadow-[4px_4px_0px_0px_var(--color-blush-200)]"
        >
          {TAROT_CURRENCIES.map((item) => {
            const isActive = currency === item.code
            return (
              <button
                key={item.code}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCurrency(item.code)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer sm:text-sm ${
                  isActive
                    ? 'border-ink bg-blush-400 text-white shadow-[2px_2px_0px_0px_var(--color-ink)]'
                    : 'border-transparent bg-transparent text-ink-soft hover:bg-blush-50 hover:text-ink'
                }`}
              >
                <CountryFlag currency={item.code} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {t.commissions.tiers.map((tier) => (
          <CommissionCard
            key={tier.id}
            tier={tier}
            currency={currency}
            turnaroundPrefix={t.commissions.turnaroundPrefix}
            ctaButton={t.commissions.ctaButton}
            onSelect={onSelectCommission}
          />
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-4xl rounded-2xl border-[1.5px] border-dashed border-blush-300 bg-white px-5 py-4 shadow-[4px_4px_0px_0px_var(--color-blush-200)]">
        <div className="flex flex-col items-center justify-between gap-3 text-sm lg:flex-row">
          <span className="font-serif text-xl font-semibold text-ink">
            {t.commissions.extrasTitle}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-ink-soft">
            <span className="rounded-xl bg-blush-50 px-3 py-1.5">
              <strong className="font-semibold text-ink">
                {t.commissions.extraCharacterLabel}:
              </strong>{' '}
              {t.commissions.extraCharacterValue}
            </span>
            <span className="rounded-xl bg-blush-50 px-3 py-1.5">
              <strong className="font-semibold text-ink">
                {t.commissions.extraBackgroundLabel}:
              </strong>{' '}
              {t.commissions.extraBackgroundPrices[currency]}
            </span>
            <span className="rounded-xl bg-blush-50 px-3 py-1.5">
              <strong className="font-semibold text-ink">
                {t.commissions.extraPhotoBackgroundLabel}:
              </strong>{' '}
              {t.commissions.extraPhotoBackgroundPrices[currency]}
            </span>
          </div>
        </div>
      </div>

      <PaymentMethodsStrip note={t.commissions.customNote} />
    </section>
  )
}
