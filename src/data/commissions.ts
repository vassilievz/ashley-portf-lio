import type { CommissionTier } from '../types'

export const COMMISSION_TIERS: CommissionTier[] = [
  {
    id: 'chibi-digital',
    title: 'Chibi',
    subtitle: 'Estilo fofo e estilizado',
    priceRows: [
      {
        label: 'Cabeça',
        prices: { BRL: 'R$ 5', USD: 'US$ 1', AOA: '900 Kz' },
      },
      {
        label: 'Busto',
        prices: { BRL: 'R$ 10', USD: 'US$ 2', AOA: '1.800 Kz' },
      },
      {
        label: 'Corpo inteiro',
        prices: { BRL: 'R$ 15', USD: 'US$ 3', AOA: '2.700 Kz' },
      },
    ],
    turnaround: '2 a 4 dias',
    description:
      'Versão mini e fofa do seu OC ou personagem favorito, ideal para ícones, figurinhas e presentes.',
    includes: [
      'Arquivo digital em alta resolução (PNG)',
      '1 rodada de ajustes no rascunho',
      'Fundo simples ou transparente',
    ],
  },
  {
    id: 'sketch-digital',
    title: 'Sketch',
    subtitle: 'Rascunho limpo em preto e branco',
    priceRows: [
      {
        label: 'Busto / Icon',
        prices: { BRL: 'R$ 15', USD: 'US$ 3', AOA: '2.700 Kz' },
      },
      {
        label: 'Meio corpo',
        prices: { BRL: 'R$ 30', USD: 'US$ 6', AOA: '5.400 Kz' },
      },
      {
        label: 'Corpo inteiro',
        prices: { BRL: 'R$ 45', USD: 'US$ 9', AOA: '8.100 Kz' },
      },
    ],
    turnaround: '3 a 5 dias',
    description:
      'Rascunho digital limpo e expressivo, ótimo para ícones, personagens e ideias rápidas.',
    includes: [
      'Arquivo digital em alta resolução (PNG)',
      '1 rodada de ajustes no rascunho',
      'Fundo simples ou transparente',
    ],
  },
  {
    id: 'lineart-cores-planas',
    title: 'Lineart e cores planas',
    subtitle: 'Traço finalizado com pintura flat',
    priceRows: [
      {
        label: 'Busto / Icon',
        prices: { BRL: 'R$ 25', USD: 'US$ 5', AOA: '4.500 Kz' },
      },
      {
        label: 'Meio corpo',
        prices: { BRL: 'R$ 40', USD: 'US$ 8', AOA: '7.200 Kz' },
      },
      {
        label: 'Corpo inteiro',
        prices: { BRL: 'R$ 60', USD: 'US$ 12', AOA: '10.800 Kz' },
      },
    ],
    turnaround: '5 a 8 dias',
    description:
      'Lineart bem definida com cores sólidas vibrantes e acabamento limpo.',
    includes: [
      'Arquivo digital em alta resolução (300 DPI)',
      '2 rodadas de revisão no esboço e nas cores',
      'Fundo simples, colorido ou transparente',
    ],
  },
  {
    id: 'line-colorida',
    title: 'Line colorida',
    subtitle: 'Lineart colorida + sombras simples',
    priceRows: [
      {
        label: 'Busto / Icon',
        prices: { BRL: 'R$ 30', USD: 'US$ 6', AOA: '5.400 Kz' },
      },
      {
        label: 'Meio corpo',
        prices: { BRL: 'R$ 50', USD: 'US$ 10', AOA: '9.000 Kz' },
      },
      {
        label: 'Corpo inteiro',
        prices: { BRL: 'R$ 80', USD: 'US$ 16', AOA: '14.400 Kz' },
      },
    ],
    turnaround: '7 a 12 dias',
    description:
      'Lineart colorida harmonizada com a paleta, sombras simples e acabamento caprichado.',
    includes: [
      'Arquivo digital em alta resolução (300 DPI)',
      '3 rodadas de aprovação durante o processo',
      'Lineart colorida com sombreamento suave',
    ],
    popular: true,
  },
]
