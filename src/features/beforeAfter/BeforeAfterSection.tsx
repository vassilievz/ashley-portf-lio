import { SectionHeading } from '../../components/ui/SectionHeading'
import { useI18n } from '../../i18n/I18nContext'
import { BeforeAfterSlider } from './BeforeAfterSlider'

export function BeforeAfterSection({ activeId, onSelect }: { activeId: string; onSelect: (id: string) => void }) {
  const { t } = useI18n()
  const works = t.beforeAfter.works
  const activeWork = works.find((work) => work.id === activeId) ?? works[0]

  if (!activeWork) return null

  return (
    <section id="antes-e-depois" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.beforeAfter.titleBefore}
        highlight={t.beforeAfter.titleHighlight}
        description={t.beforeAfter.description}
      />

      {works.length > 1 && (
        <div
          role="group"
          aria-label={t.beforeAfter.selectorAria}
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {works.map((work) => {
            const isSelected = work.id === activeWork.id
            return (
              <button
                key={work.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(work.id)}
                className={`flex items-center gap-3 rounded-2xl border-[1.5px] p-2 text-left transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-ink bg-white text-ink shadow-[4px_4px_0px_0px_var(--color-blush-300)]'
                    : 'border-blush-300/80 bg-white/75 text-ink-soft hover:border-blush-400 hover:bg-white'
                }`}
              >
                <img
                  loading="lazy" src={work.afterImage.replace('.webp', '-sm.webp')}
                  alt=""
                  className="h-12 w-12 shrink-0 rounded-xl border border-blush-200 object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="truncate font-serif text-base font-semibold leading-tight text-ink">
                    {work.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    {work.midImage ? t.beforeAfter.threeStages : t.beforeAfter.twoStages}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      )}

      <div className="mt-8">
        <BeforeAfterSlider key={activeWork.id} work={activeWork} />
      </div>
    </section>
  )
}
