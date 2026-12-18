import type {
  BeforeAfterWork,
  CommissionTier,
  CurrencyCode,
  DailyTarotCard,
  FaqItem,
  NavItem,
  PortfolioCategory,
  PortfolioWork,
  ProcessStep,
  TarotSpread,
} from '../types'

export type Locale = 'pt' | 'en' | 'es'

export interface TranslationDictionary {
  htmlLang: string
  metaTitle: string
  brand: {
    subtitle: string
    tagline: string
    location: string
    cta: string
    openMenuAria: string
    closeMenuAria: string
    navAria: string
  }
  nav: NavItem[]
  hero: {
    titleBeforeFirst: string
    titleFirstHighlight: string
    titleMiddle: string
    titleSecondHighlight: string
    introBeforeName: string
    introAfterName: string
    ctaCommission: string
    ctaTarot: string
    linkBeforeAfter: string
    linkDailyCard: string
    cardTitle: string
    cardSubtitle: string
    cardLink: string
    cardImageAlt: string
  }
  about: {
    titleBefore: string
    titleHighlight: string
    signature: string
    artParagraph: string
    tarotParagraph: string
  }
  commissions: {
    titleBefore: string
    titleHighlight: string
    currencySelectorAria: string
    turnaroundPrefix: string
    ctaButton: string
    extrasTitle: string
    extraCharacterLabel: string
    extraCharacterValue: string
    extraBackgroundLabel: string
    extraBackgroundPrices: Record<CurrencyCode, string>
    extraPhotoBackgroundLabel: string
    extraPhotoBackgroundPrices: Record<CurrencyCode, string>
    customNote: string
    tiers: CommissionTier[]
  }
  tarot: {
    titleBefore: string
    titleHighlight: string
    description: string
    currencySelectorAria: string
    ctaButton: string
    spreads: TarotSpread[]
    daily: {
      title: string
      prompt: string
      drawButton: string
      shufflingButton: string
      drawAgainButton: string
      bookFullButton: string
      advicePrefix: string
      cardAria: string
      cards: DailyTarotCard[]
    }
  }
  payment: {
    label: string
  }
  portfolio: {
    titleBefore: string
    titleHighlight: string
    filters: { value: PortfolioCategory; label: string }[]
    zoomAriaPrefix: string
    previous: string
    next: string
    closePreviewAria: string
    works: PortfolioWork[]
  }
  beforeAfter: {
    titleBefore: string
    titleHighlight: string
    description: string
    selectorAria: string
    twoStages: string
    threeStages: string
    leftStageLabel: string
    viewPrefix: string
    shortcutsAriaPrefix: string
    rangeAriaPrefix: string
    works: BeforeAfterWork[]
  }
  process: {
    titleBefore: string
    titleHighlight: string
    steps: ProcessStep[]
  }
  faq: {
    titleBefore: string
    titleHighlight: string
    categoryLabels: {
      comissoes: string
      taro: string
    }
    items: FaqItem[]
  }
  contact: {
    titleBefore: string
    titleHighlight: string
    description: string
    serviceLabel: string
    commissionOptionTitle: string
    commissionOptionSubtitle: string
    tarotOptionTitle: string
    tarotOptionSubtitle: string
    nameLabel: string
    commissionStyleLabel: string
    tarotTypeLabel: string
    commissionCustomOption: string
    tarotComboOption: string
    commissionDetailsLabel: string
    tarotDetailsLabel: string
    commissionPlaceholder: string
    tarotPlaceholder: string
    submitButton: string
    submittedTitlePrefix: string
    submittedText: string
    openWhatsappAgainButton: string
    copyButton: string
    copiedButton: string
    sendAnotherButton: string
    summaryGreeting: string
    summaryInterestPrefix: string
    summaryCommissionLabel: string
    summaryTarotLabel: string
    summaryDetailsLabel: string
  }
  footer: {
    navigationHeading: string
    contactHeading: string
    copyrightPrefix: string
  }
}
