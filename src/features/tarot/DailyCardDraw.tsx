import {
  DoodleSparkle,
  TarotArcanaEmblem,
  WashiTape,
} from '../../components/doodles/PaperDoodles'
import { SketchButton } from '../../components/ui/SketchButton'
import { useTarotDraw } from '../../hooks/useTarotDraw'
import { useI18n } from '../../i18n/I18nContext'

export function DailyCardDraw() {
  const { t } = useI18n()
  const { selectedCard, isShuffling, drawCard } = useTarotDraw(t.tarot.daily.cards)

  return (
    <div
      id="carta-do-dia"
      className="relative rounded-[26px_22px_28px_20px] border-[1.5px] border-dashed border-blush-300 bg-blush-50 p-6 shadow-[6px_6px_0px_0px_var(--color-blush-200)] sm:p-8"
    >
      <WashiTape
        variant="pink"
        className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-1"
      />

      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <button
            type="button"
            onClick={drawCard}
            aria-label={t.tarot.daily.cardAria}
            className={`group relative flex h-80 w-56 flex-col items-center justify-between rounded-[20px] border-[1.5px] border-blush-400 bg-paper-warm p-4 text-center shadow-[6px_6px_0px_0px_var(--color-blush-300)] transition-[transform,opacity] duration-150 ease-out cursor-pointer hover:-translate-y-1 ${
              isShuffling ? 'scale-[0.98] opacity-75' : '-rotate-1'
            }`}
          >
            <div className="flex h-full w-full flex-col items-center justify-between rounded-[14px] border border-dashed border-blush-300 bg-white px-4 py-5">
              {selectedCard ? (
                <>
                  <span className="font-serif text-xs font-semibold tracking-[0.2em] text-blush-500">
                    {selectedCard.number}
                  </span>

                  <div className="flex flex-col items-center">
                    <TarotArcanaEmblem className="h-24 w-24 text-blush-400" />
                    <h4 className="mt-3 font-serif text-2xl font-bold text-ink">
                      {selectedCard.name}
                    </h4>
                    <p className="mt-1 font-hand text-lg text-blush-500">
                      {selectedCard.keyword}
                    </p>
                  </div>

                  <DoodleSparkle className="h-4 w-4 text-blush-400" />
                </>
              ) : (
                <img src="/moon.svg" alt="" className="absolute inset-0 h-full w-full object-fill" />
              )}
            </div>
          </button>
        </div>

        <div className="md:col-span-7">
          <h3 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
            {t.tarot.daily.title}
          </h3>

          {selectedCard ? (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-blush-200 bg-paper-warm/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-blush-600">
                  {selectedCard.number} · {selectedCard.name}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink sm:text-base">
                  {selectedCard.message}
                </p>
                <p className="mt-3 border-t border-dashed border-blush-300 pt-3 font-hand text-xl text-blush-600">
                  {t.tarot.daily.advicePrefix} {selectedCard.advice}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <SketchButton type="button" variant="secondary" onClick={drawCard}>
                  {t.tarot.daily.drawAgainButton}
                </SketchButton>
                <SketchButton href="#contato" variant="primary">
                  {t.tarot.daily.bookFullButton}
                </SketchButton>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-5">
              <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
                {t.tarot.daily.prompt}
              </p>
              <SketchButton type="button" variant="primary" onClick={drawCard}>
                {isShuffling ? t.tarot.daily.shufflingButton : t.tarot.daily.drawButton}
              </SketchButton>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
