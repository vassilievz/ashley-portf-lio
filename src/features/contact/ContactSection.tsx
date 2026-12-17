import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { WashiTape } from '../../components/doodles/PaperDoodles'
import { PaperCard } from '../../components/ui/PaperCard'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { SketchButton } from '../../components/ui/SketchButton'
import { SITE_INFO } from '../../data/navigation'
import { useI18n } from '../../i18n/I18nContext'
import type { InquiryService } from '../../types'

interface ContactSectionProps {
  selectedService: InquiryService
  selectedOption: string
  onServiceChange: (service: InquiryService) => void
  onOptionChange: (option: string) => void
}

export function ContactSection({
  selectedService,
  selectedOption,
  onServiceChange,
  onOptionChange,
}: ContactSectionProps) {
  const { t } = useI18n()
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const optionList = useMemo(
    () =>
      selectedService === 'comissao'
        ? [
            ...t.commissions.tiers.map((tier) => tier.title),
            t.contact.commissionCustomOption,
          ]
        : [
            ...t.tarot.spreads.map((spread) => spread.title),
            t.contact.tarotComboOption,
          ],
    [selectedService, t],
  )

  useEffect(() => {
    if (!optionList.includes(selectedOption)) {
      onOptionChange(optionList[0] ?? '')
    }
  }, [optionList, selectedOption, onOptionChange])

  const formattedSummary = [
    `${t.contact.summaryGreeting} ${name.trim()}.`,
    `${t.contact.summaryInterestPrefix} ${
      selectedService === 'comissao'
        ? t.contact.summaryCommissionLabel
        : t.contact.summaryTarotLabel
    }: ${selectedOption}.`,
    message.trim() ? `${t.contact.summaryDetailsLabel} ${message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const whatsappHref = `${SITE_INFO.whatsappBaseUrl}?text=${encodeURIComponent(formattedSummary)}`

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    window.open(whatsappHref, '_blank', 'noopener,noreferrer')
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(formattedSummary)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contato" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.contact.titleBefore}
        highlight={t.contact.titleHighlight}
        description={t.contact.description}
      />

      <PaperCard highlighted className="mt-10 p-6 sm:p-10">
        <WashiTape
          variant="striped"
          className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-1"
        />

        {submitted ? (
          <div className="py-6 text-center">
            <h3 className="font-serif text-3xl font-semibold text-ink">
              {t.contact.submittedTitlePrefix} {name}.
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft sm:text-base">
              {t.contact.submittedText}
            </p>

            <pre className="mx-auto mt-6 max-w-lg whitespace-pre-wrap rounded-2xl border border-dashed border-blush-300 bg-paper-warm p-4 text-left font-sans text-xs leading-relaxed text-ink-soft sm:text-sm">
              {formattedSummary}
            </pre>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <SketchButton
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                {t.contact.openWhatsappAgainButton}
              </SketchButton>
              <SketchButton type="button" variant="secondary" onClick={handleCopySummary}>
                {copied ? t.contact.copiedButton : t.contact.copyButton}
              </SketchButton>
              <SketchButton
                type="button"
                variant="ghost"
                onClick={() => {
                  setSubmitted(false)
                  setMessage('')
                }}
              >
                {t.contact.sendAnotherButton}
              </SketchButton>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <span className="block text-sm font-semibold text-ink">
                {t.contact.serviceLabel}
              </span>
              <div className="mt-2.5 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onServiceChange('comissao')}
                  className={`rounded-2xl border-[1.5px] px-4 py-3.5 text-left transition-colors duration-150 cursor-pointer ${
                    selectedService === 'comissao'
                      ? 'border-ink bg-blush-50 text-ink shadow-[4px_4px_0px_0px_var(--color-blush-300)]'
                      : 'border-blush-200 bg-white text-ink-soft hover:border-blush-300'
                  }`}
                >
                  <p className="text-sm font-bold text-ink">
                    {t.contact.commissionOptionTitle}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {t.contact.commissionOptionSubtitle}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => onServiceChange('taro')}
                  className={`rounded-2xl border-[1.5px] px-4 py-3.5 text-left transition-colors duration-150 cursor-pointer ${
                    selectedService === 'taro'
                      ? 'border-ink bg-blush-50 text-ink shadow-[4px_4px_0px_0px_var(--color-blush-300)]'
                      : 'border-blush-200 bg-white text-ink-soft hover:border-blush-300'
                  }`}
                >
                  <p className="text-sm font-bold text-ink">
                    {t.contact.tarotOptionTitle}
                  </p>
                  <p className="text-xs text-ink-muted">
                    {t.contact.tarotOptionSubtitle}
                  </p>
                </button>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-ink">
                  {t.contact.nameLabel}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-1.5 w-full rounded-xl border-[1.5px] border-blush-200 bg-paper-warm/50 px-4 py-2.5 text-sm text-ink focus:border-blush-400 focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-ink">
                  {selectedService === 'comissao'
                    ? t.contact.commissionStyleLabel
                    : t.contact.tarotTypeLabel}
                </span>
                <select
                  value={selectedOption}
                  onChange={(event) => onOptionChange(event.target.value)}
                  className="mt-1.5 w-full rounded-xl border-[1.5px] border-blush-200 bg-paper-warm/50 px-4 py-2.5 text-sm text-ink focus:border-blush-400 focus:bg-white focus:outline-none"
                >
                  {optionList.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-sm font-semibold text-ink">
                {selectedService === 'comissao'
                  ? t.contact.commissionDetailsLabel
                  : t.contact.tarotDetailsLabel}
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={
                  selectedService === 'comissao'
                    ? t.contact.commissionPlaceholder
                    : t.contact.tarotPlaceholder
                }
                className="mt-1.5 w-full resize-y rounded-xl border-[1.5px] border-blush-200 bg-paper-warm/50 px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-muted/70 focus:border-blush-400 focus:bg-white focus:outline-none"
              />
            </label>

            <div className="flex justify-end border-t border-dashed border-blush-200 pt-5">
              <SketchButton type="submit" variant="primary" className="w-full sm:w-auto">
                {t.contact.submitButton}
              </SketchButton>
            </div>
          </form>
        )}
      </PaperCard>
    </section>
  )
}
