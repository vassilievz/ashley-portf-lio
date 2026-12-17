import type { NavItem } from '../types'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Comissões', href: '#comissoes' },
  { label: 'Tarô', href: '#taro' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Antes e depois', href: '#antes-e-depois' },
  { label: 'Como funciona', href: '#processo' },
  { label: 'Dúvidas', href: '#faq' },
]

export const SITE_INFO = {
  brandName: 'Ashley',
  tagline: 'Ilustrações e leituras de tarô',
  whatsappNumber: '244933440516',
  whatsappDisplay: '+244 933 440 516',
  whatsappBaseUrl: 'https://wa.me/244933440516',
  location: 'Atendimento online para todo o Brasil e exterior',
} as const
