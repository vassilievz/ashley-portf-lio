import type { CurrencyCode } from '../../types'

export function CountryFlag({
  currency,
  className = 'h-4 w-6 rounded-[3px] shrink-0 border border-ink/15',
}: {
  currency: CurrencyCode
  className?: string
}) {
  if (currency === 'BRL') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className={className}>
        <rect width="24" height="16" fill="#009B3A" />
        <polygon points="12,2 21,8 12,14 3,8" fill="#FFDF00" />
        <circle cx="12" cy="8" r="3.4" fill="#002776" />
        <path
          d="M9.1 7.4C11 6.7 13.1 7.2 14.9 8.4"
          stroke="#FFFFFF"
          strokeWidth="0.7"
          fill="none"
        />
      </svg>
    )
  }

  if (currency === 'USD') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className={className}>
        <rect width="24" height="16" fill="#FFFFFF" />
        <rect y="0" width="24" height="1.8" fill="#B22234" />
        <rect y="3.5" width="24" height="1.8" fill="#B22234" />
        <rect y="7.1" width="24" height="1.8" fill="#B22234" />
        <rect y="10.6" width="24" height="1.8" fill="#B22234" />
        <rect y="14.2" width="24" height="1.8" fill="#B22234" />
        <rect width="10.5" height="8.9" fill="#3C3B6E" />
        <circle cx="2.5" cy="2.3" r="0.6" fill="#FFFFFF" />
        <circle cx="5.2" cy="2.3" r="0.6" fill="#FFFFFF" />
        <circle cx="8" cy="2.3" r="0.6" fill="#FFFFFF" />
        <circle cx="3.8" cy="4.5" r="0.6" fill="#FFFFFF" />
        <circle cx="6.6" cy="4.5" r="0.6" fill="#FFFFFF" />
        <circle cx="2.5" cy="6.7" r="0.6" fill="#FFFFFF" />
        <circle cx="5.2" cy="6.7" r="0.6" fill="#FFFFFF" />
        <circle cx="8" cy="6.7" r="0.6" fill="#FFFFFF" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 16" className={className}>
      <rect width="24" height="8" fill="#CE1126" />
      <rect y="8" width="24" height="8" fill="#111111" />
      <path
        d="M12.3 4.6A3.4 3.4 0 1 1 9.8 10.6"
        stroke="#FFCD00"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M9.6 9.9L14.5 6.8"
        stroke="#FFCD00"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="11.2" cy="6.5" r="0.8" fill="#FFCD00" />
    </svg>
  )
}
