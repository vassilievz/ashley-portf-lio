import type { BeforeAfterWork } from '../types'

export const BEFORE_AFTER_WORKS: BeforeAfterWork[] = [
  {
    id: 'dotty-multiversos',
    title: 'Dotty 2348 e Dotty 7401',
    medium: 'Lineart sobre cena e pintura digital',
    description:
      'Do traço inicial em preto e branco até a iluminação, cores, sombras e diálogos finalizados.',
    beforeImage: '/images/before-after/dotty-antes.webp',
    afterImage: '/images/before-after/dotty-depois.webp',
    beforeLabel: 'Rascunho',
    afterLabel: 'Finalizado',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'noite-no-pc',
    title: 'Noite no PC',
    medium: 'Lineart, cores base e iluminação final',
    description:
      'Ilustração de casal com chibis, adesivos e cenário completo em três etapas de produção.',
    beforeImage: '/images/before-after/casal-pc-antes.webp',
    midImage: '/images/before-after/casal-pc-cores.webp',
    afterImage: '/images/before-after/casal-pc-depois.webp',
    beforeLabel: 'Lineart',
    midLabel: 'Cores base',
    afterLabel: 'Finalizado',
    aspectClass: 'aspect-square',
  },
  {
    id: 'colagem-casal',
    title: 'Colagem de casal',
    medium: 'Lineart limpa e pintura com textura',
    description:
      'Composição com múltiplas poses, expressões e ambientação quente em tons aconchegantes.',
    beforeImage: '/images/before-after/casal-rosa-antes.webp',
    afterImage: '/images/before-after/casal-rosa-depois.webp',
    beforeLabel: 'Lineart',
    afterLabel: 'Finalizado',
    aspectClass: 'aspect-square',
  },
  {
    id: 'carinho-no-gatinho',
    title: 'Carinho no gatinho',
    medium: 'Lineart e pintura flat colorida',
    description:
      'Do esboço inicial da personagem até a finalização em cores com o gatinho adicionado à cena.',
    beforeImage: '/images/before-after/garota-gato-antes.webp',
    afterImage: '/images/before-after/garota-gato-depois.webp',
    beforeLabel: 'Lineart',
    afterLabel: 'Colorido',
    aspectClass: 'aspect-square',
  },
  {
    id: 'vestido-de-gala',
    title: 'Vestido de gala',
    medium: 'Lineart, cores base e acabamento final',
    description:
      'Corpo inteiro com tiara, renda e brilho suave acompanhado desde o traço limpo até o render final.',
    beforeImage: '/images/before-after/princesa-antes.webp',
    midImage: '/images/before-after/princesa-cores.webp',
    afterImage: '/images/before-after/princesa-depois.webp',
    beforeLabel: 'Lineart',
    midLabel: 'Cores base',
    afterLabel: 'Finalizado',
    aspectClass: 'aspect-[9/16]',
  },
]
