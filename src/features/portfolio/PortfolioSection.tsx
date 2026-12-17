import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { WashiTape } from '../../components/doodles/PaperDoodles'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { useI18n } from '../../i18n/I18nContext'
import type { PortfolioCategory } from '../../types'

export function PortfolioSection() {
  const { t: { portfolio } } = useI18n()
  const [category, setCategory] = useState<PortfolioCategory>('todos')
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const works = portfolio.works.filter(work => category === 'todos' || work.category === category)
  const current = index === null ? null : works[index]

  useEffect(() => {
    if (current && !dialog.current?.open) dialog.current?.showModal()
  }, [current])

  function step(delta: number) {
    setIndex(i => i === null ? null : (i + works.length + delta) % works.length)
  }

  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <SectionHeading title={portfolio.titleBefore} highlight={portfolio.titleHighlight} />
      <div className="filters">
        {portfolio.filters.map(filter => (
          <button key={filter.value} aria-pressed={category === filter.value}
            onClick={() => setCategory(filter.value)}>{filter.label}</button>
        ))}
      </div>
      <div className="gallery" key={category}>
        {works.map((work, i) => (
          <button key={work.id} className={work.rotationClass}
            aria-label={portfolio.zoomAriaPrefix + ' ' + work.title}
            onClick={() => setIndex(i)}>
            <WashiTape variant={i % 2 ? 'pink' : 'striped'} className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 -rotate-3"/>
            <img src={work.image.replace('.webp', '-sm.webp')} alt={work.title} loading="lazy"/>
            <span>{work.title} <Maximize2 size={16}/></span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="viewer" aria-label={current?.title}
        onClose={() => setIndex(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') step(-1)
          if (event.key === 'ArrowRight') step(1)
        }}>
        {current && (
          <div>
            <button className="dismiss" aria-label={portfolio.closePreviewAria} onClick={() => dialog.current?.close()}><X/></button>
            <Artwork key={current.id} image={current.image} title={current.title}/>
            <div className="viewer-caption">
              <button aria-label={portfolio.previous} onClick={() => step(-1)}><ArrowLeft/></button>
              <div aria-live="polite">
                <small>{current.categoryLabel} · {current.year} · {current.medium}</small>
                <h3>{current.title}</h3>
                <p>{current.description}</p>
              </div>
              <button aria-label={portfolio.next} onClick={() => step(1)}><ArrowRight/></button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

function Artwork({ image, title }: { image: string; title: string }) {
  const [zoom, setZoom] = useState(false)
  const { t } = useI18n()
  return (
    <div className="art-viewport">
      <button aria-label={t.portfolio.zoomAriaPrefix + ' ' + title} aria-pressed={zoom}
        onClick={event => {
          const viewport = event.currentTarget.parentElement!
          const bounds = viewport.getBoundingClientRect()
          const x = event.detail ? event.clientX - bounds.left : bounds.width / 2
          const y = event.detail ? event.clientY - bounds.top : bounds.height / 2
          setZoom(!zoom)
          if (!zoom) requestAnimationFrame(() => viewport.scrollTo(x * 2 - bounds.width / 2, y * 2 - bounds.height / 2))
        }}>
        <img src={image} alt={title} />
      </button>
    </div>
  )
}
