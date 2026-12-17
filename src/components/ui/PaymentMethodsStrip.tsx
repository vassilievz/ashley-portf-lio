import { useI18n } from '../../i18n/I18nContext'

function PixIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4.5 w-4.5 shrink-0"
    >
      <path
        d="M15.42 17.57a2.84 2.84 0 0 1-2.01-.83l-2.9-2.9a.56.56 0 0 0-.78 0l-2.91 2.91a2.84 2.84 0 0 1-2.01.83h-.57l3.67 3.67a2.96 2.96 0 0 0 4.18 0l3.68-3.68h-.35Z"
        fill="#32BCAD"
      />
      <path
        d="M4.81 6.43a2.84 2.84 0 0 1 2.01.83l2.91 2.91a.56.56 0 0 0 .78 0l2.9-2.9a2.84 2.84 0 0 1 2.01-.83h.35L12.09 2.75a2.96 2.96 0 0 0-4.18 0L4.24 6.43h.57Z"
        fill="#32BCAD"
      />
      <path
        d="M21.25 9.91 19 7.66a.45.45 0 0 1-.16.03h-1.42a1.7 1.7 0 0 0-1.2.5l-2.9 2.9a1.7 1.7 0 0 1-2.4 0l-2.91-2.9a1.7 1.7 0 0 0-1.2-.5H5.06a.45.45 0 0 1-.15-.03L2.75 9.91a2.96 2.96 0 0 0 0 4.18l2.16 2.16c.05-.02.1-.03.15-.03h1.75c.45 0 .88-.18 1.2-.5l2.91-2.91a1.7 1.7 0 0 1 2.4 0l2.9 2.91c.32.32.75.5 1.2.5h1.42c.06 0 .11.01.16.03l2.25-2.25a2.96 2.96 0 0 0 0-4.09Z"
        fill="#32BCAD"
      />
    </svg>
  )
}

function WiseIcon() {
  return (
    <span
      aria-hidden="true"
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#9FE870]"
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
        <path
          d="M7.2 5.5H19.4L13.5 19.5H10.5L15.1 8.5H9.8L11.4 11.4L8.4 14.2H12.2L11.1 16.7H4.6L8.2 11.4L5.8 7.5L7.2 5.5Z"
          fill="#163300"
        />
      </svg>
    </span>
  )
}

interface PaymentMethodsStripProps {
  note?: string
}

export function PaymentMethodsStrip({ note }: PaymentMethodsStripProps) {
  const { t } = useI18n()

  return (
    <div className="mt-9 flex flex-col items-center gap-3">
      <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border-[1.5px] border-dashed border-blush-300 bg-blush-50 px-5 py-3 shadow-[4px_4px_0px_0px_var(--color-blush-200)]">
        <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
          {t.payment.label}
        </span>

        <span aria-hidden="true" className="hidden h-4 w-px bg-blush-200 sm:block" />

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-xl border border-[#32BCAD]/35 bg-[#32BCAD]/10 px-3 py-1.5 text-sm font-bold text-ink">
            <PixIcon />
            <span>Pix</span>
          </span>

          <span className="inline-flex items-center gap-2 rounded-xl border border-[#163300]/20 bg-[#9FE870]/25 px-3 py-1.5 text-sm font-bold text-ink">
            <WiseIcon />
            <span>Wise</span>
          </span>
        </div>
      </div>

      {note && (
        <p className="text-center text-sm text-ink-soft">
          {note}
        </p>
      )}
    </div>
  )
}
