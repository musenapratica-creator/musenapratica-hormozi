export type ModelCategory = 'compras' | 'negocios' | 'instagram' | 'rotina';

export type CategoryPack = {
  id: ModelCategory;
  label: string;
  chapterTag: string;
  image: string;
  imageAlt: string;
  shortDesc: string;
  sampleTitle: string;
  samplePrompt: string;
  includedModels: string[];
};

export const CATEGORY_PACKS: CategoryPack[] = [
  {
    id: 'compras',
    label: 'Compras',
    chapterTag: 'Cap. 3 · 4 modelos',
    image: '/img/uso-compras.webp',
    imageAlt: 'Ilustração 3D de sacola lavanda com etiqueta de preço',
    shortDesc: 'Preço final, frete por CEP e garantia em tabela.',
    sampleTitle: '01 · Comparar o mesmo produto',
    samplePrompt:
      'Ache [produto e modelo] nas lojas conectadas e compare preço final com frete para o CEP [CEP], prazo e garantia. Mostre em tabela e não finalize nada.',
    includedModels: [
      '01. Comparar o mesmo produto',
      '02. Melhor opção dentro do orçamento',
      '03. Presente com limite',
      '04. Vale a pena esperar?',
    ],
  },
  {
    id: 'rotina',
    label: 'Viagem & Casa',
    chapterTag: 'Cap. 4 e 5 · 8 modelos',
    image: '/img/uso-viagem.webp',
    imageAlt: 'Ilustração 3D de mala lavanda com avião azul',
    shortDesc: 'Roteiro com teto de gasto, mercado e cardápio.',
    sampleTitle: '05 · Roteiro de viagem pelo orçamento',
    samplePrompt:
      'Monte um roteiro de [nº] dias em [cidade] para [nº] pessoas em [mês], com orçamento total de [valor]. Separe por dia, com manhã, tarde e noite.',
    includedModels: [
      '05. Roteiro de viagem',
      '06. Orçamento total da viagem',
      '07. Carro na viagem',
      '08. Fim de semana barato',
      '09. Receita vira lista de compras',
      '10. Cardápio da semana',
      '11. Programa para o sábado',
      '12. Organizar a semana',
    ],
  },
  {
    id: 'instagram',
    label: 'Instagram',
    chapterTag: 'Cap. 6 · 4 modelos',
    image: '/img/uso-instagram.webp',
    imageAlt: 'Ilustração 3D de câmera lavanda com balões de conversa',
    shortDesc: 'Análise de bio, 30 ideias, legendas e Reels.',
    sampleTitle: '14 · 30 ideias de posts em 3 grupos',
    samplePrompt:
      'Meu público é [quem] e eu vendo [o quê]. Liste 30 ideias de posts em 3 grupos: ensinar, mostrar bastidores e vender. Uma linha por ideia.',
    includedModels: [
      '13. Ler o meu perfil',
      '14. 30 ideias de posts',
      '15. Legenda com chamada',
      '16. Roteiro de Reels',
    ],
  },
  {
    id: 'negocios',
    label: 'Negócio & Segurança',
    chapterTag: 'Cap. 7 e 8 · 4 modelos + bônus',
    image: '/img/uso-negocio.webp',
    imageAlt: 'Ilustração 3D de gráfico ascendente com balão de conversa',
    shortDesc: 'Dores do cliente, abordagem e checklist.',
    sampleTitle: '18 · Primeira mensagem sem parecer anúncio',
    samplePrompt:
      'Escreva 3 mensagens curtas de primeiro contato para [tipo de cliente] que comentou em [assunto]. Sem parecer anúncio, sem link, terminando com uma pergunta.',
    includedModels: [
      '17. Dores do meu cliente',
      '18. Primeira mensagem',
      '19. Retomar quem sumiu',
      '20. Checklist antes de aprovar',
    ],
  },
];

export type ProofScenario = {
  id: 'compras' | 'vendas' | 'roteiro';
  label: string;
  channelHint: string;
  beforePrompt: string;
  beforeReply: string;
  afterPrompt: string;
  afterLines: string[];
  afterBadge: string;
};

export const WHATSAPP_PROOFS: ProofScenario[] = [
  {
    id: 'compras',
    label: 'Compras',
    channelHint: 'Muse no app da Meta AI',
    beforePrompt: 'Quero uma air fryer.',
    beforeReply:
      'Existem vários modelos no mercado entre R$ 300 e R$ 800. Me diga o tamanho e o valor que você procura.',
    afterPrompt:
      'Ache a air fryer de 5 litros, 127 V, mais barata com entrega até sexta para o CEP [CEP]. Compare 3 lojas em tabela com frete e não finalize nada.',
    afterLines: [
      'Loja A — R$ 469,90 + frete R$ 20,00 = R$ 489,90 (quinta)',
      'Loja B — R$ 399,00 + frete R$ 13,00 = R$ 412,00 (sexta)',
      'Loja C — R$ 349,90 + frete grátis = R$ 349,90 (sexta)',
    ],
    afterBadge: 'Cap. 3 · Economia de R$ 140 no preço final',
  },
  {
    id: 'roteiro',
    label: 'Viagem',
    channelHint: 'Fórmula de 4 partes · Cap. 4',
    beforePrompt: 'O que fazer em Porto Seguro?',
    beforeReply:
      'Porto Seguro tem ótimas praias como Taperapuã, Passarela do Descobrimento e Arraial d’Ajuda. Planeje com antecedência.',
    afterPrompt:
      'Quero viajar 4 dias para Porto Seguro em janeiro, 2 pessoas, com até R$ 3.000 no total. Monte o roteiro por dia e uma tabela de custos. Se não couber, diga onde cortar.',
    afterLines: [
      'Roteiro Dia 1 a 4 por manhã, tarde e noite',
      'Tabela completa com teto de R$ 3.000',
      'Checklist antes de reservar: taxas e cancelamento',
    ],
    afterBadge: 'Cap. 4 · Orçamento fechado antes de reservar',
  },
  {
    id: 'vendas',
    label: 'Negócio',
    channelHint: 'Bônus Cap. 7 · Instagram e WhatsApp',
    beforePrompt: 'Escreve uma mensagem para vender meu serviço.',
    beforeReply:
      'Olá! Somos líderes no segmento com soluções imperdíveis! Clique no link e aproveite nossa oferta exclusiva hoje!',
    afterPrompt:
      'Escreva 3 mensagens curtas para quem comentou "[comentário]" num post sobre [tema]. Tom de conversa, sem link, sem parecer anúncio, terminando com uma pergunta.',
    afterLines: [
      '“Oi [Nome], vi sua dúvida sobre [tema]. Como você resolve isso hoje?”',
      'Você revisa, personaliza e envia no seu ritmo — sem robôs.',
    ],
    afterBadge: 'Bônus Cap. 7 · A IA escreve, você revisa e envia',
  },
];

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const SHORT_FAQ: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Preciso pagar algum plano da Meta para usar?',
    answer:
      'Não. Todo o e-book foi criado para funcionar no modo gratuito do Muse.',
  },
  {
    id: 'faq-2',
    question: 'Funciona no app da Meta AI, WhatsApp e Instagram?',
    answer:
      'Comparação de lojas e carrinhos fica no app da Meta AI; ideias, legendas e mensagens também funcionam no WhatsApp e Instagram.',
  },
  {
    id: 'faq-3',
    question: 'Como recebo o PDF e as atualizações?',
    answer:
      'Imediatamente após a confirmação na Cakto, no seu e-mail, com próximas edições sem custo extra.',
  },
  {
    id: 'faq-4',
    question: 'E se eu não gostar do material?',
    answer:
      'Você tem 7 dias de garantia incondicional pela Cakto para testar e pedir 100% de reembolso, sem burocracia.',
  },
];
