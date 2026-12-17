import type { ReactNode } from 'react'

interface PaperCardProps {
  children: ReactNode
  className?: string
  highlighted?: boolean
}

export function PaperCard({
  children,
  className = '',
  highlighted = false,
}: PaperCardProps) {
  return (
    <div
      className={`relative rounded-[22px_18px_24px_16px] border-[1.5px] bg-blush-50 transition-transform duration-150 ease-out ${
        highlighted
          ? 'border-blush-400 shadow-[6px_6px_0px_0px_var(--color-blush-300)]'
          : 'border-blush-300 shadow-[5px_5px_0px_0px_var(--color-blush-200)]'
      } ${className}`}
    >
      {children}
    </div>
  )
}
