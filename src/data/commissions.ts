import type { CommissionTier } from '../types'

export const COMMISSION_TIERS: CommissionTier[] = [
  {
    id: 'lineart-digital',
    title: 'Lineart ou busto digital',
    subtitle: 'Ícone, busto ou rascunho limpo',
    price: 'R$ 65',
    turnaround: '3 a 5 dias',
    description:
      'Ilustração digital de busto com traço limpo, cores base ou sombras leves.',
    includes: [
      'Arquivo digital em alta resolução (PNG e JPEG)',
      '1 rodada de ajustes no rascunho',
      'Fundo simples, colorido ou transparente',
      'Formato indicado para avatar e presente',
    ],
  },
  {
    id: 'ilustracao-completa',
    title: 'Personagem ou ficha de OC',
    subtitle: 'Meio corpo, corpo inteiro ou character sheet',
    price: 'R$ 130',
    turnaround: '7 a 10 dias',
    description:
      'Ilustração digital com pintura completa, iluminação, sombras e elementos decorativos ou layout de ficha.',
    includes: [
      'Arquivo digital em alta resolução (300 DPI)',
      '2 rodadas de revisão no esboço e nas cores',
      'Detalhes extras, texturas e fundo estilizado',
      'Versão wallpaper para celular inclusa',
    ],
    popular: true,
  },
  {
    id: 'cena-completa',
    title: 'Cena ilustrada ou casal',
    subtitle: 'Até 2 personagens com cenário',
    price: 'R$ 220',
    turnaround: '12 a 15 dias',
    description:
      'Composição digital completa com cenário, iluminação trabalhada e acabamento detalhado.',
    includes: [
      'Até 2 personagens com cenário personalizado',
      '3 rodadas de aprovação durante o processo',
      'Arquivos digitais em alta resolução prontos para tela ou impressão',
      'Acompanhamento de etapas por mensagem',
    ],
  },
]
