import { Check } from 'lucide-react'
import { useState } from 'react'
import { WashiTape } from '../../components/doodles/PaperDoodles'
import { CountryFlag } from '../../components/ui/CurrencyFlags'
import { PaperCard } from '../../components/ui/PaperCard'
import { PaymentMethodsStrip } from '../../components/ui/PaymentMethodsStrip'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { SketchButton } from '../../components/ui/SketchButton'
import { TAROT_CURRENCIES } from '../../data/tarot'
import { useI18n } from '../../i18n/I18nContext'
import type { CurrencyCode } from '../../types'
import { DailyCardDraw } from './DailyCardDraw'

interface TarotSectionProps {
  onSelectTarot: (spreadTitle: string) => void
}

export function TarotSection({ onSelectTarot }: TarotSectionProps) {
  const { locale, t } = useI18n()
  const [preferences, setPreferences] = useState<Record<string, CurrencyCode>>({ pt: 'BRL' })
  const currency = preferences[locale] ?? 'USD'

  return (
    <section id="taro" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.tarot.titleBefore}
        highlight={t.tarot.titleHighlight}
        description={t.tarot.description}
      />

      <div className="mt-8 flex justify-center">
        <div
          role="group"
          aria-label={t.tarot.currencySelectorAria}
          className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border-[1.5px] border-blush-300 bg-blush-50 p-1.5 shadow-[4px_4px_0px_0px_var(--color-blush-200)]"
        >
          {TAROT_CURRENCIES.map((item) => {
            const isActive = currency === item.code
            return (
              <button
                key={item.code}
                type="button"
                aria-pressed={isActive}
                onClick={() => setPreferences({ ...preferences, [locale]: item.code })}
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

      <div className="mx-auto mt-10 grid max-w-4xl gap-7 md:grid-cols-2">
        {t.tarot.spreads.map((spread) => (
          <PaperCard
            key={spread.id}
            highlighted={spread.featured}
            className="flex h-full flex-col p-6 sm:p-8"
          >
            {spread.featured && (
              <WashiTape
                variant="pink"
                className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-2"
              />
            )}

            <div>
              <h3 className="font-serif text-3xl font-semibold text-ink">
                {spread.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-ink-muted">
                {spread.cardsCount}, {spread.duration.toLowerCase()}
              </p>
            </div>

            <div className="mt-5 border-y border-dashed border-blush-200 py-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-serif text-4xl font-bold text-ink">
                  {spread.prices[currency]}
                </p>
                <div className="flex flex-wrap items-center justify-end gap-2">
                  {TAROT_CURRENCIES.filter((c) => c.code !== currency).map((other) => (
                    <span
                      key={other.code}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blush-200 bg-blush-50 px-2 py-1 text-xs font-medium text-ink-soft"
                    >
                      <CountryFlag
                        currency={other.code}
                        className="h-3 w-4.5 rounded-[2px] border border-ink/15"
                      />
                      <span>{spread.prices[other.code]}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              {spread.description}
            </p>

            <ul className="mt-5 flex-1 space-y-2.5 text-sm text-ink-soft">
              {spread.idealFor.map((item) => (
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
                variant={spread.featured ? 'primary' : 'secondary'}
                className="w-full"
                onClick={() => onSelectTarot(spread.title)}
              >
                {t.tarot.ctaButton}
              </SketchButton>
            </div>
          </PaperCard>
        ))}
      </div>

      <PaymentMethodsStrip />

      <div className="mt-14">
        <DailyCardDraw />
      </div>
    </section>
  )
}
