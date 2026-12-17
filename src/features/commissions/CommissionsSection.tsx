import { Check } from 'lucide-react'
import { WashiTape } from '../../components/doodles/PaperDoodles'
import { PaperCard } from '../../components/ui/PaperCard'
import { PaymentMethodsStrip } from '../../components/ui/PaymentMethodsStrip'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { SketchButton } from '../../components/ui/SketchButton'
import { useI18n } from '../../i18n/I18nContext'
import type { CommissionTier } from '../../types'

interface CommissionsSectionProps {
  onSelectCommission: (tierTitle: string) => void
}

function CommissionCard({
  tier,
  fromLabel,
  turnaroundPrefix,
  ctaButton,
  onSelect,
}: {
  tier: CommissionTier
  fromLabel: string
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
        <h3 className="font-serif text-2xl font-semibold text-ink">
          {tier.title}
        </h3>
        <p className="mt-0.5 text-xs font-medium text-ink-muted">{tier.subtitle}</p>
      </div>

      <div className="mt-5 flex items-baseline justify-between border-y border-dashed border-blush-200 py-4">
        <div>
          <span className="text-xs text-ink-muted">{fromLabel}</span>
          <p className="font-serif text-4xl font-bold text-ink">{tier.price}</p>
        </div>
        <span className="text-xs font-medium text-ink-soft">
          {turnaroundPrefix} {tier.turnaround}
        </span>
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
  const { t } = useI18n()

  return (
    <section id="comissoes" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.commissions.titleBefore}
        highlight={t.commissions.titleHighlight}
      />

      <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {t.commissions.tiers.map((tier) => (
          <CommissionCard
            key={tier.id}
            tier={tier}
            fromLabel={t.commissions.fromLabel}
            turnaroundPrefix={t.commissions.turnaroundPrefix}
            ctaButton={t.commissions.ctaButton}
            onSelect={onSelectCommission}
          />
        ))}
      </div>

      <PaymentMethodsStrip note={t.commissions.customNote} />
    </section>
  )
}
