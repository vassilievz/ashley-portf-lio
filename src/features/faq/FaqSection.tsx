import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { useI18n } from '../../i18n/I18nContext'

export function FaqSection() {
  const { t } = useI18n()
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null)

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.faq.titleBefore}
        highlight={t.faq.titleHighlight}
      />

      <div className="mt-10 space-y-3.5">
        {t.faq.items.map((item) => {
          const isOpen = openId === item.id
          return (
            <div
              key={item.id}
              className="rounded-[20px_16px_22px_14px] border-[1.5px] border-blush-300/80 bg-blush-50 shadow-[4px_4px_0px_0px_var(--color-blush-200)]"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer sm:px-6"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                      item.category === 'comissoes'
                        ? 'bg-blush-100 text-blush-600'
                        : 'bg-paper-tint text-ink-soft'
                    }`}
                  >
                    {t.faq.categoryLabels[item.category]}
                  </span>
                  <span className="font-serif text-xl font-semibold text-ink sm:text-[1.3rem]">
                    {item.question}
                  </span>
                </div>

                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-blush-400 transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="whitespace-pre-line border-t border-dashed border-blush-200 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-ink-soft sm:px-6 sm:text-base">
                  {item.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
