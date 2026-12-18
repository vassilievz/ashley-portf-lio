export interface NavItem {
  label: string
  href: string
}

export type CurrencyCode = 'BRL' | 'USD' | 'AOA'

export interface CommissionPriceRow {
  label: string
  prices: Record<CurrencyCode, string>
}

export interface CommissionTier {
  id: string
  title: string
  subtitle: string
  priceRows: CommissionPriceRow[]
  turnaround: string
  description: string
  includes: string[]
  popular?: boolean
}

export interface TarotSpread {
  id: string
  title: string
  cardsCount: string
  prices: Record<CurrencyCode, string>
  duration: string
  description: string
  idealFor: string[]
  featured?: boolean
}

export interface DailyTarotCard {
  id: string
  number: string
  name: string
  keyword: string
  message: string
  advice: string
}

export type PortfolioCategory = 'todos' | 'personagens' | 'fichas' | 'cenas'

export interface PortfolioWork {
  id: string
  title: string
  category: Exclude<PortfolioCategory, 'todos'>
  categoryLabel: string
  medium: string
  year: string
  description: string
  image: string
  rotationClass: string
  tapePosition: 'top-center' | 'top-left' | 'top-right'
}

export interface BeforeAfterWork {
  id: string
  title: string
  medium: string
  description: string
  beforeImage: string
  midImage?: string
  afterImage: string
  beforeLabel?: string
  midLabel?: string
  afterLabel?: string
  aspectClass?: string
}

export interface ProcessStep {
  number: string
  title: string
  description: string
}

export interface FaqItem {
  id: string
  category: 'comissoes' | 'taro'
  question: string
  answer: string
}

export type InquiryService = 'comissao' | 'taro'
