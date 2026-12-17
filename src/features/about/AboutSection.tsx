import { WashiTape } from '../../components/doodles/PaperDoodles'
import { PaperCard } from '../../components/ui/PaperCard'
import { useI18n } from '../../i18n/I18nContext'

export function AboutSection() {
  const { t } = useI18n()

  return (
    <section id="sobre" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <PaperCard className="bg-[linear-gradient(to_bottom,transparent_31px,var(--color-blush-100)_32px)] [background-size:100%_32px] p-6 sm:p-10 lg:p-12">
        <WashiTape
          variant="pink"
          className="absolute -top-3 left-8 -rotate-3"
        />
        <WashiTape
          variant="striped"
          className="absolute -top-3 right-8 rotate-3"
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl font-semibold leading-tight text-ink sm:text-[2.6rem]">
              {t.about.titleBefore}{' '}
              <span className="italic text-blush-500">{t.about.titleHighlight}</span>
            </h2>
            <p className="mt-4 font-hand text-2xl text-ink-soft">
              {t.about.signature}
            </p>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-ink-soft sm:text-base lg:col-span-7">
            <p>{t.about.artParagraph}</p>
            <p>{t.about.tarotParagraph}</p>
          </div>
        </div>
      </PaperCard>
    </section>
  )
}
