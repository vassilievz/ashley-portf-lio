import { useState } from 'react'
import { PaperDivider } from './components/doodles/PaperDoodles'
import { PaperShell } from './components/layout/PaperShell'
import { COMMISSION_TIERS } from './data/commissions'
import { AboutSection } from './features/about/AboutSection'
import { BeforeAfterSection } from './features/beforeAfter/BeforeAfterSection'
import { CommissionsSection } from './features/commissions/CommissionsSection'
import { ContactSection } from './features/contact/ContactSection'
import { FaqSection } from './features/faq/FaqSection'
import { HeroSection } from './features/hero/HeroSection'
import { PortfolioSection } from './features/portfolio/PortfolioSection'
import { ProcessSection } from './features/process/ProcessSection'
import { TarotSection } from './features/tarot/TarotSection'
import type { InquiryService } from './types'

export function App() {
  const [comparison, setComparison] = useState('colagem-casal')
  const [selectedService, setSelectedService] = useState<InquiryService>('comissao')
  const [selectedOption, setSelectedOption] = useState<string>(
    COMMISSION_TIERS[1]?.title ?? COMMISSION_TIERS[0]?.title ?? '',
  )

  function handleSelectService(service: InquiryService, detail?: string) {
    setSelectedService(service)
    if (detail) {
      setSelectedOption(detail)
    }
  }

  return (
    <PaperShell>
      <HeroSection onSelectService={handleSelectService} onCompare={() => setComparison('colagem-casal')} />

      <PortfolioSection />
      <BeforeAfterSection activeId={comparison} onSelect={setComparison} />
      <PaperDivider />
      <AboutSection />

      <PaperDivider />

      <CommissionsSection
        onSelectCommission={(tierTitle) => handleSelectService('comissao', tierTitle)}
      />

      <PaperDivider />

      <TarotSection
        onSelectTarot={(spreadTitle) => handleSelectService('taro', spreadTitle)}
      />

      <PaperDivider />

      <ProcessSection />

      <PaperDivider />

      <FaqSection />

      <PaperDivider />

      <ContactSection
        selectedService={selectedService}
        selectedOption={selectedOption}
        onServiceChange={setSelectedService}
        onOptionChange={setSelectedOption}
      />
    </PaperShell>
  )
}

export default App
