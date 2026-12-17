import type { FaqItem, PortfolioWork, ProcessStep } from '../types'

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'aku',
    title: 'Aku',
    category: 'personagens',
    categoryLabel: 'Personagem',
    medium: 'Corpo inteiro e close-up',
    year: '2026',
    description: 'Personagem em vestido maid com composição em colagem pastel e lettering ilustrado.',
    image: '/images/portfolio/aku.webp',
    rotationClass: '-rotate-1 hover:rotate-0',
    tapePosition: 'top-center',
  },
  {
    id: 'boina-vermelha',
    title: 'Boina e sombra',
    category: 'personagens',
    categoryLabel: 'Personagem',
    medium: 'Ilustração com iluminação dramática',
    year: '2026',
    description: 'Retrato estilizado com paleta escura, luz vermelha intensa e detalhes de expressão.',
    image: '/images/portfolio/boina-vermelha.webp',
    rotationClass: 'rotate-1 hover:rotate-0',
    tapePosition: 'top-left',
  },
  {
    id: 'guaxinim',
    title: 'Guaxinim urbano',
    category: 'personagens',
    categoryLabel: 'Personagem',
    medium: 'Retrato digital colorido',
    year: '2026',
    description: 'Personagem autoral com touca de guaxinim, pinturas faciais e iluminação azulada.',
    image: '/images/portfolio/guaxinim.webp',
    rotationClass: '-rotate-[0.75deg] hover:rotate-0',
    tapePosition: 'top-right',
  },
  {
    id: 'ficha-jasper',
    title: 'Ficha: Jasper',
    category: 'fichas',
    categoryLabel: 'Ficha de OC',
    medium: 'Character sheet em estilo colagem',
    year: '2026',
    description: 'Ficha de personagem completa com paleta de cores, referências visuais e curiosidades.',
    image: '/images/portfolio/ficha-jasper.webp',
    rotationClass: 'rotate-[0.75deg] hover:rotate-0',
    tapePosition: 'top-center',
  },
  {
    id: 'ficha-kyuryin',
    title: 'Ficha: Kyuryin',
    category: 'fichas',
    categoryLabel: 'Ficha de OC',
    medium: 'Character sheet com rendas e papel',
    year: '2026',
    description: 'Apresentação de OC com estética de scrapbook, fitas, paleta e anotações de perfil.',
    image: '/images/portfolio/ficha-kyuryin.webp',
    rotationClass: '-rotate-1 hover:rotate-0',
    tapePosition: 'top-left',
  },
  {
    id: 'casal-quimono',
    title: 'Casal de quimono',
    category: 'cenas',
    categoryLabel: 'Cena e casal',
    medium: 'Ilustração de casal com textura vintage',
    year: '2026',
    description: 'Dupla em trajes tradicionais japoneses com padronagens detalhadas e fundo de papel envelhecido.',
    image: '/images/portfolio/casal-quimono.webp',
    rotationClass: 'rotate-1 hover:rotate-0',
    tapePosition: 'top-right',
  },
  {
    id: 'sofa-vitoriano',
    title: 'Sala vitoriana',
    category: 'cenas',
    categoryLabel: 'Cena e casal',
    medium: 'Cena ilustrada com cenário',
    year: '2026',
    description: 'Cena cinematográfica com vestido vitoriano detalhado, iluminação quente e ambiente de biblioteca.',
    image: '/images/portfolio/sofa-vitoriano.webp',
    rotationClass: '-rotate-[0.75deg] hover:rotate-0',
    tapePosition: 'top-center',
  },
  {
    id: 'visita-inesperada',
    title: 'Visita inesperada',
    category: 'cenas',
    categoryLabel: 'Cena e casal',
    medium: 'Ilustração narrativa com diálogo',
    year: '2026',
    description: 'Mistura de terror analógico e humor com efeitos cromáticos e ambientação noturna.',
    image: '/images/portfolio/visita-inesperada.webp',
    rotationClass: 'rotate-[0.75deg] hover:rotate-0',
    tapePosition: 'top-left',
  },
  {
    id: 'freira-sombria',
    title: 'Ritual sombrio',
    category: 'cenas',
    categoryLabel: 'Cena e casal',
    medium: 'Cena completa com hachura e textura',
    year: '2026',
    description: 'Composição gótica com luzes pontuais, retículas e contraste dramático.',
    image: '/images/portfolio/freira-sombria.webp',
    rotationClass: '-rotate-1 hover:rotate-0',
    tapePosition: 'top-right',
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Envie sua ideia ou pergunta',
    description:
      'Escolha entre comissão de desenho ou leitura de tarô e envie os detalhes pelo formulário.',
  },
  {
    number: '02',
    title: 'Alinhamento de prazo e valor',
    description:
      'Combinamos referências, formato de entrega, data e pagamento antes de começar.',
  },
  {
    number: '03',
    title: 'Criação ou abertura da mesa',
    description:
      'Nas comissões, você aprova o rascunho antes da pintura. No tarô, preparo a mesa e gravo ou conduzo a leitura.',
  },
  {
    number: '04',
    title: 'Entrega final',
    description:
      'Você recebe os arquivos em alta resolução ou o registro completo da sua tiragem.',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'comissoes',
    question: 'O que posso pedir em uma comissão de desenho?',
    answer:
      'Retratos, casais, pets, personagens autorais (OCs), fichas de personagem, fanarts, avatares para redes sociais e cenas ilustradas.',
  },
  {
    id: 'faq-2',
    category: 'comissoes',
    question: 'Como funciona o pagamento das encomendas?',
    answer:
      'O pagamento é aceito via Pix ou Wise, sendo 50% na reserva da vaga e 50% após a aprovação do rascunho, ou 100% à vista.',
  },
  {
    id: 'faq-3',
    category: 'comissoes',
    question: 'Posso imprimir a ilustração que encomendar?',
    answer:
      'Sim. As ilustrações acompanham arquivo em alta resolução (300 DPI) pronto para emoldurar ou presentear.',
  },
  {
    id: 'faq-7',
    category: 'comissoes',
    question: 'Posso enviar um desenho tradicional para transformar em digital?',
    answer:
      'Pode sim! Na verdade é muito mais útil receber um desenho, rascunho ou mesmo referências (imagens) de características especiais de seu/s OC’s :3',
  },
  {
    id: 'faq-8',
    category: 'comissoes',
    question: 'NSFW é aceito?',
    answer:
      '👀 Sim, mas…\nCom gore ❌\nCom personagens menores ou infantilizados ❌\nAuto ship ✅\nOC’s ✅\nFanmade ✅',
  },
  {
    id: 'faq-4',
    category: 'taro',
    question: 'Nunca fiz leitura de tarô. Preciso saber algo antes?',
    answer:
      'Não precisa. A leitura usa linguagem simples e podemos formular suas perguntas juntas antes de abrir as cartas.',
  },
  {
    id: 'faq-5',
    category: 'taro',
    question: 'Como recebo a minha leitura de cartas?',
    answer:
      'Você escolhe entre áudios com fotos das cartas no WhatsApp ou Telegram, ou chamada de vídeo agendada.',
  },
  {
    id: 'faq-6',
    category: 'taro',
    question: 'Posso encomendar uma leitura de tarô com ilustração da minha carta?',
    answer:
      'Sim. Basta mencionar essa opção na mensagem do formulário para receber um orçamento combinado.',
  },
]
