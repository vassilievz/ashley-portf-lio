import { MoveHorizontal } from 'lucide-react'
import { useCallback, useRef, useState, type PointerEvent } from 'react'
import { WashiTape } from '../../components/doodles/PaperDoodles'
import { useI18n } from '../../i18n/I18nContext'
import type { BeforeAfterWork } from '../../types'

interface BeforeAfterSliderProps {
  work: BeforeAfterWork
}

export function BeforeAfterSlider({ work }: BeforeAfterSliderProps) {
  const { t } = useI18n()
  const [position, setPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const [leftStage, setLeftStage] = useState<'before' | 'mid'>('before')
  const containerRef = useRef<HTMLDivElement>(null)

  const beforeLabel = work.beforeLabel ?? 'Lineart'
  const midLabel = work.midLabel ?? 'Flat'
  const afterLabel = work.afterLabel ?? 'Final'

  const activeLeftImage =
    leftStage === 'mid' && work.midImage ? work.midImage : work.beforeImage
  const activeLeftLabel =
    leftStage === 'mid' && work.midImage ? midLabel : beforeLabel

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return

    const percent = ((clientX - rect.left) / rect.width) * 100
    const clamped = Math.min(100, Math.max(0, Math.round(percent)))
    setPosition(clamped)
  }, [])

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
    updateFromClientX(event.clientX)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return
    updateFromClientX(event.clientX)
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setIsDragging(false)
  }

  const isTall = work.aspectClass === 'aspect-[9/16]'

  return (
    <article className="relative rounded-[24px_20px_26px_18px] border-[1.5px] border-blush-400/80 bg-blush-50 p-4 shadow-[7px_7px_0px_0px_var(--color-blush-300)] sm:p-6">
      <WashiTape
        variant="striped"
        className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 -rotate-2"
      />

      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            data-dragging={isDragging}
            className={`comparison relative mx-auto select-none overflow-hidden rounded-[16px] border border-blush-200 bg-paper-warm touch-pan-y cursor-ew-resize ${
              isTall ? 'max-w-xs sm:max-w-sm' : 'max-w-lg'
            } ${work.aspectClass ?? 'aspect-square'}`}
          >
            <img
              src={work.afterImage}
              alt={`${work.title}, ${afterLabel}`}
              loading="lazy" draggable={false}
              className="pointer-events-none h-full w-full object-cover"
            />

            <img
              src={activeLeftImage}
              alt={`${work.title}, ${activeLeftLabel}`}
              loading="lazy" draggable={false}
              key={activeLeftImage}
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />

            <span hidden={position < 20} className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-ink/20 bg-white/95 px-3 py-1 text-xs font-semibold text-ink shadow-xs">
              {activeLeftLabel}
            </span>

            <span hidden={position > 80} className="pointer-events-none absolute right-3 top-3 z-10 rounded-full border border-ink/20 bg-blush-500 px-3 py-1 text-xs font-semibold text-white shadow-xs">
              {afterLabel}
            </span>

            <div
              aria-hidden="true"
              style={{ left: `${position}%` }}
              className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_var(--color-ink)]"
            >
              <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-white text-ink shadow-[3px_3px_0px_0px_var(--color-blush-400)]">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <div>
            <h3 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
              {work.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-blush-600">
              {work.medium}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
              {work.description}
            </p>
          </div>

          {work.midImage && (
            <div className="space-y-2 border-t border-dashed border-blush-200 pt-4">
              <p className="text-xs font-semibold text-ink">
                {t.beforeAfter.leftStageLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setLeftStage('before')}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                    leftStage === 'before'
                      ? 'border-ink bg-blush-400 text-white shadow-[2px_2px_0px_0px_var(--color-ink)]'
                      : 'border-blush-300 bg-paper-warm/60 text-ink-soft hover:bg-blush-50 hover:text-ink'
                  }`}
                >
                  {beforeLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setLeftStage('mid')}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                    leftStage === 'mid'
                      ? 'border-ink bg-blush-400 text-white shadow-[2px_2px_0px_0px_var(--color-ink)]'
                      : 'border-blush-300 bg-paper-warm/60 text-ink-soft hover:bg-blush-50 hover:text-ink'
                  }`}
                >
                  {midLabel}
                </button>
              </div>
            </div>
          )}

          <div className="space-y-3 border-t border-dashed border-blush-200 pt-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label={`${t.beforeAfter.shortcutsAriaPrefix} ${work.title}`}
            >
              <button
                type="button"
                onClick={() => setPosition(100)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                  position >= 90
                    ? 'border-ink bg-blush-400 text-white'
                    : 'border-blush-300 bg-paper-warm/60 text-ink-soft hover:bg-blush-50 hover:text-ink'
                }`}
              >
                {t.beforeAfter.viewPrefix} {activeLeftLabel.toLowerCase()}
              </button>
              <button
                type="button"
                onClick={() => setPosition(50)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                  position > 10 && position < 90
                    ? 'border-ink bg-blush-400 text-white'
                    : 'border-blush-300 bg-paper-warm/60 text-ink-soft hover:bg-blush-50 hover:text-ink'
                }`}
              >
                50%
              </button>
              <button
                type="button"
                onClick={() => setPosition(0)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                  position <= 10
                    ? 'border-ink bg-blush-400 text-white'
                    : 'border-blush-300 bg-paper-warm/60 text-ink-soft hover:bg-blush-50 hover:text-ink'
                }`}
              >
                {t.beforeAfter.viewPrefix} {afterLabel.toLowerCase()}
              </button>
            </div>

            <label className="block">
              <span className="sr-only">
                {t.beforeAfter.rangeAriaPrefix} {work.title}
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={position}
                onChange={(event) => setPosition(Number(event.target.value))}
                className="h-2 w-full cursor-pointer accent-blush-500"
              />
            </label>
          </div>
        </div>
      </div>
    </article>
  )
}
