import type { CurrencyCode, DailyTarotCard, TarotSpread } from '../types'

export const TAROT_CURRENCIES: {
  code: CurrencyCode
  label: string
  country: string
}[] = [
  { code: 'BRL', label: 'BRL', country: 'Brasil' },
  { code: 'USD', label: 'USD', country: 'EUA' },
  { code: 'AOA', label: 'AOA', country: 'Angola' },
]

export const TAROT_SPREADS: TarotSpread[] = [
  {
    id: 'tiragem-rapida',
    title: 'Tiragem rápida',
    cardsCount: '3 perguntas de 3 cartas',
    prices: {
      BRL: 'R$ 15',
      USD: 'US$ 3',
      AOA: '2.700 Kz',
    },
    duration: 'Áudio e foto da mesa',
    description:
      'Leitura objetiva para tirar até 3 dúvidas específicas sobre amor, futuro parceiro ou escolhas do momento.',
    idealFor: [
      '3 perguntas (3 cartas por pergunta)',
      'Foto da mesa com áudio explicativo',
      'Carta final de oráculo como conselho',
    ],
  },
  {
    id: 'leitura-completa',
    title: 'Leitura completa',
    cardsCount: '2 perguntas de 5 cartas',
    prices: {
      BRL: 'R$ 45',
      USD: 'US$ 9',
      AOA: '8.100 Kz',
    },
    duration: 'Áudios detalhados ou chamada de vídeo',
    description:
      'Leitura aprofundada com Arcanos Maiores e Menores para explorar caminhos, vida amorosa, bloqueios e próximos passos.',
    idealFor: [
      '2 perguntas aprofundadas (5 cartas por pergunta)',
      'Atendimento por chamada de vídeo ou áudios longos',
      'Resumo escrito das cartas tiradas',
      'Espaço para dúvidas extras ao final',
    ],
    featured: true,
  },
]

export const DAILY_TAROT_CARDS: DailyTarotCard[] = [
  {
    id: 'a-estrela',
    number: 'XVII',
    name: 'A Estrela',
    keyword: 'Esperança e inspiração',
    message:
      'Mesmo depois de dias nublados, algo gentil cresce em silêncio ao seu redor. Confie no ritmo calmo das coisas.',
    advice: 'Permita-se criar ou sonhar sem cobrar perfeição hoje.',
  },
  {
    id: 'a-imperatriz',
    number: 'III',
    name: 'A Imperatriz',
    keyword: 'Criatividade e abundância',
    message:
      'Momento fértil para nutrir projetos, cuidar do seu espaço e reparar na beleza do cotidiano.',
    advice: 'Trate suas ideias com o mesmo cuidado que teria com um jardim.',
  },
  {
    id: 'a-lua',
    number: 'XVIII',
    name: 'A Lua',
    keyword: 'Intuição e sensibilidade',
    message:
      'Nem tudo precisa fazer sentido lógico agora. Sua intuição está atenta. Escute os sinais sutis.',
    advice: 'Escreva o que sente no papel antes de tomar qualquer decisão apressada.',
  },
  {
    id: 'o-sol',
    number: 'XIX',
    name: 'O Sol',
    keyword: 'Clareza e alegria',
    message:
      'Verdade e leveza iluminam o seu caminho. O que parecia nebuloso começa a ficar nítido.',
    advice: 'Celebre uma pequena conquista de hoje.',
  },
  {
    id: 'a-sacerdotisa',
    number: 'II',
    name: 'A Sacerdotisa',
    keyword: 'Sabedoria interior',
    message:
      'As respostas que você procura já estão com você. Uma pausa em silêncio revela mais do que procurar fora.',
    advice: 'Reserve 10 minutos sem telas para respirar e ouvir a si mesma.',
  },
]
