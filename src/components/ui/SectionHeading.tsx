import { SketchUnderline } from '../doodles/PaperDoodles'

interface SectionHeadingProps {
  title: string
  highlight?: string
  description?: string
  align?: 'center' | 'left'
}

export function SectionHeading({
  title,
  highlight,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const isCentered = align === 'center'

  return (
    <div className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}>
      <h2 className="font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
        {title}{' '}
        {highlight && (
          <span className="relative inline-block italic text-blush-500">
            {highlight}
            <SketchUnderline className="absolute -bottom-1.5 left-0 h-3 text-blush-300" />
          </span>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
          {description}
        </p>
      )}
    </div>
  )
}
