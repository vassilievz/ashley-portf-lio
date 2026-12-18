import type { CommissionTier } from '../types'

export const COMMISSION_TIERS: CommissionTier[] = [
  {
    id: 'lineart-digital',
    title: 'Lineart',
    subtitle: 'Traço limpo em tons de cinza',
    priceRows: [
      {
        label: 'Busto',
        prices: { BRL: 'R$ 10', USD: 'US$ 2', AOA: '1.800 Kz' },
      },
      {
        label: 'Meio corpo',
        prices: { BRL: 'R$ 20', USD: 'US$ 4', AOA: '3.600 Kz' },
      },
      {
        label: 'Corpo inteiro',
        prices: { BRL: 'R$ 30', USD: 'US$ 6', AOA: '5.400 Kz' },
      },
    ],
    turnaround: '3 a 5 dias',
    description:
      'Ilustração digital com lineart finalizada em preto e branco ou tons neutros de cinza.',
    includes: [
      'Arquivo digital em alta resolução (PNG)',
      '1 rodada de ajustes no rascunho',
      'Fundo simples ou transparente',
    ],
  },
  {
    id: 'cores-base',
    title: 'Cores base',
    subtitle: 'Lineart com pintura flat colorida',
    priceRows: [
      {
        label: 'Busto',
        prices: { BRL: 'R$ 25', USD: 'US$ 5', AOA: '4.500 Kz' },
      },
      {
        label: 'Meio corpo',
        prices: { BRL: 'R$ 45', USD: 'US$ 9', AOA: '8.100 Kz' },
      },
      {
        label: 'Corpo inteiro',
        prices: { BRL: 'R$ 65', USD: 'US$ 13', AOA: '11.700 Kz' },
      },
    ],
    turnaround: '5 a 8 dias',
    description:
      'Lineart limpa com cores sólidas bem definidas e acabamento vibrante.',
    includes: [
      'Arquivo digital em alta resolução (300 DPI)',
      '2 rodadas de revisão no esboço e nas cores',
      'Fundo simples, colorido ou transparente',
    ],
  },
  {
    id: 'pintura-completa',
    title: 'Pintura completa',
    subtitle: 'Renderização com luz, sombra e detalhes',
    priceRows: [
      {
        label: 'Busto',
        prices: { BRL: 'R$ 45', USD: 'US$ 9', AOA: '8.100 Kz' },
      },
      {
        label: 'Meio corpo',
        prices: { BRL: 'R$ 70', USD: 'US$ 14', AOA: '12.600 Kz' },
      },
      {
        label: 'Corpo inteiro',
        prices: { BRL: 'R$ 100', USD: 'US$ 20', AOA: '18.000 Kz' },
      },
    ],
    turnaround: '7 a 15 dias',
    description:
      'Ilustração digital completa com sombreamento detalhado, iluminação trabalhada e texturas.',
    includes: [
      'Arquivo digital em alta resolução (300 DPI)',
      '3 rodadas de aprovação durante o processo',
      'Acabamento completo com luz e texturas',
    ],
    popular: true,
  },
]
