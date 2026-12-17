interface WashiTapeProps {
  className?: string
  variant?: 'pink' | 'striped' | 'cream'
}

export function WashiTape({ className = '', variant = 'pink' }: WashiTapeProps) {
  const variantClasses = {
    pink: 'bg-blush-200/75 border-blush-300/60',
    striped:
      'bg-[repeating-linear-gradient(45deg,var(--color-blush-100),var(--color-blush-100)_6px,var(--color-blush-200)_6px,var(--color-blush-200)_12px)] border-blush-300/60',
    cream: 'bg-paper-tint/90 border-blush-200/80',
  }

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-6 w-24 border-x border-dashed shadow-xs backdrop-blur-[1px] ${variantClasses[variant]} ${className}`}
    />
  )
}

export function SketchUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 14"
      fill="none"
      className={`w-full overflow-visible ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M3 9.5C44 4.2 118 2.8 217 8.2"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M18 12.2C72 9.4 148 8.8 202 11.4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

export function DoodleSparkle({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      fill="none"
      className={className}
    >
      <path
        d="M14 2.5C14.7 9.4 18.6 13.3 25.5 14C18.6 14.7 14.7 18.6 14 25.5C13.3 18.6 9.4 14.7 2.5 14C9.4 13.3 13.3 9.4 14 2.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DoodleMoon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 36"
      fill="none"
      className={className}
    >
      <path
        d="M23.5 6.5C16.8 6.8 11.5 12.2 11.5 18.9C11.5 25.7 17 31.2 23.8 31.2C26.4 31.2 28.8 30.4 30.8 29C27.2 29.4 23.4 28.1 20.8 25.2C17.4 21.4 17.5 15.5 21 11.7C22.4 10.1 24.2 9 26.2 8.4C25.3 7.2 24.4 6.5 23.5 6.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="10" r="1.4" fill="currentColor" />
      <path
        d="M28 13V17M26 15H30"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function PaperDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex max-w-4xl items-center justify-center gap-4 px-6 py-2 text-blush-300 ${className}`}
    >
      <svg viewBox="0 0 180 12" fill="none" className="h-3 flex-1">
        <path
          d="M2 6C28 2 52 10 82 6C112 2 142 9 178 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="4 5"
        />
      </svg>
      <DoodleSparkle className="h-4 w-4 text-blush-400" />
      <DoodleMoon className="h-5 w-5 text-blush-400" />
      <DoodleSparkle className="h-4 w-4 text-blush-400" />
      <svg viewBox="0 0 180 12" fill="none" className="h-3 flex-1">
        <path
          d="M2 5C34 9 64 2 96 6C128 10 152 3 178 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="4 5"
        />
      </svg>
    </div>
  )
}

export function TarotArcanaEmblem({ className = 'h-20 w-20' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" fill="none" className={className}>
      <circle
        cx="50"
        cy="50"
        r="40"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="3 4"
      />
      <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M50 15L54.8 43.2L83 50L54.8 56.8L50 85L45.2 56.8L17 50L45.2 43.2L50 15Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="50" cy="50" r="6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="24" cy="24" r="1.8" fill="currentColor" />
      <circle cx="76" cy="24" r="1.8" fill="currentColor" />
      <circle cx="24" cy="76" r="1.8" fill="currentColor" />
      <circle cx="76" cy="76" r="1.8" fill="currentColor" />
    </svg>
  )
}
