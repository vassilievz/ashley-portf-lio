import { PaperCard } from '../../components/ui/PaperCard'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { useI18n } from '../../i18n/I18nContext'

export function ProcessSection() {
  const { t } = useI18n()

  return (
    <section id="processo" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        title={t.process.titleBefore}
        highlight={t.process.titleHighlight}
      />

      <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.process.steps.map((step, index) => (
          <li key={step.number}>
            <PaperCard
              className={`h-full p-6 ${index % 2 === 0 ? '-rotate-[0.6deg]' : 'rotate-[0.6deg]'} hover:rotate-0`}
            >
              <span className="font-serif text-4xl font-bold text-blush-400">
                {step.number}
              </span>

              <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                {step.description}
              </p>
            </PaperCard>
          </li>
        ))}
      </ol>
    </section>
  )
}
