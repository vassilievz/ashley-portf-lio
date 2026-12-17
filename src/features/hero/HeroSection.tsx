import { Raccoon } from './Raccoon'
import { ArrowDown, PenLine, Stars } from 'lucide-react'
import { DoodleSparkle, SketchUnderline } from '../../components/doodles/PaperDoodles'
import { SketchButton } from '../../components/ui/SketchButton'
import { SITE_INFO } from '../../data/navigation'
import { useI18n } from '../../i18n/I18nContext'
import type { InquiryService } from '../../types'

export function HeroSection({ onSelectService, onCompare }: { onCompare: () => void; onSelectService: (service: InquiryService) => void }) {
  const { t: { hero } } = useI18n()

  return (
    <section id="inicio" className="studio">
      <div className="studio-layout">
        <div className="studio-copy">
          <p className="greeting">{hero.introBeforeName} {SITE_INFO.brandName}!
            <svg viewBox="0 0 36 34" aria-hidden="true">
              <path d="M15 29Q-6 8 5 5Q12 3 15 14C21 -6 44 1 15 29Z" />
            </svg>
          </p>
          <h1>{hero.titleBeforeFirst} <em>{hero.titleFirstHighlight}</em><br />
            {hero.titleMiddle} <em className="relative inline-block">{hero.titleSecondHighlight}
              <SketchUnderline className="absolute -bottom-2 left-0 h-3 text-blush-300" />
            </em>
          </h1>
          <p className="studio-intro">{hero.introAfterName}</p>
          <div className="studio-actions">
            <SketchButton href="#contato" onClick={() => onSelectService('comissao')}>
              <PenLine size={17}/>{hero.ctaCommission}
            </SketchButton>
            <SketchButton href="#contato" variant="secondary" onClick={() => onSelectService('taro')}>
              <Stars size={18}/>{hero.ctaTarot}
            </SketchButton>
          </div>
          <a className="gallery-link" href="#portfolio">{hero.cardLink} <ArrowDown size={17}/></a>
        </div>
        <div className="collage">
          <a href="#antes-e-depois" aria-label={hero.linkBeforeAfter} className="print" onClick={onCompare}>
            <img src="/images/before-after/casal-rosa-depois.webp" fetchPriority="high" alt={hero.cardImageAlt} />
            <span>{hero.linkBeforeAfter} ↗</span>
          </a>
          <a className="moon-card" href="#carta-do-dia" aria-label={hero.linkDailyCard} title={hero.linkDailyCard}>
            <img src="/moon.svg" alt="" />
          </a>
          <DoodleSparkle className="glint glint-a"/>
          <DoodleSparkle className="glint glint-b"/>
          <DoodleSparkle className="glint glint-c"/>
          <svg className="scribble" viewBox="0 0 84 76" aria-hidden="true">
            <path d="M8 36Q13 18 14 8M24 42Q39 18 52 10M37 58Q58 49 75 48" />
          </svg>
        </div>
      </div>
      <Raccoon />
    </section>
  )
}
