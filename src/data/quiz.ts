import type { QuizProfileId } from '../lib/quiz-profiles';

export type QuizObjective = 'vender' | 'economizar' | 'rotina' | 'iniciante';

export type QuizAnswers = {
  objetivo?: QuizObjective;
  uso?: string;
  tempo?: string;
  mecanismo?: string;
  valor?: string;
};

export type QuizOption = {
  value: string;
  icon: string;
  label: string;
};

export type QuizQuestion = {
  id: keyof QuizAnswers;
  title: string | ((answers: QuizAnswers) => string);
  hint: string;
  options: QuizOption[];
};

export type QuizResultProfile = {
  badge: string;
  title: string;
  diagnosis: (answers: QuizAnswers) => string;
  bridge: string;
  bad: string;
  good: string;
  freePromptTitle: string;
  freePrompt: string;
};

export const QUIZ_MEDIA = {
  avatar: '/assets/aistudio/copy_criativo2_5673dca6.png',
  vslVideo: '/assets/aistudio/vsl_atualizado_75aa6741.mp4',
} as const;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'objetivo',
    title: 'Qual dessas situações mais parece com a sua semana hoje?',
    hint: 'Toque na opção que mais pesa no seu bolso ou na sua rotina.',
    options: [
      {
        value: 'vender',
        icon: '💬',
        label: 'Respondo clientes no Instagram/WhatsApp e vários somem depois do preço',
      },
      {
        value: 'economizar',
        icon: '🛒',
        label: 'Compro online ou no mercado e depois vejo que paguei mais caro',
      },
      {
        value: 'rotina',
        icon: '⏳',
        label: 'Perco horas tentando criar posts, legendas ou organizar minhas tarefas',
      },
      {
        value: 'iniciante',
        icon: '✨',
        label: 'Tenho o Muse/IA no celular, mas ainda uso só por curiosidade',
      },
    ],
  },
  {
    id: 'uso',
    title: 'Quando você tenta usar o Muse (ou outra IA) hoje, o que acontece?',
    hint: 'Seja sincero — isso define o seu diagnóstico.',
    options: [
      { value: 'generica', icon: '🤖', label: 'Testei e achei as respostas genéricas ou robóticas' },
      { value: 'nao_sei', icon: '?', label: 'Abro a conversa e travo porque não sei exatamente o que pedir' },
      { value: 'pouco', icon: '⚡', label: 'Uso às vezes, mas sinto que aproveito menos de 10% do potencial' },
      { value: 'nunca', icon: '📱', label: 'Ainda não usei para nada prático no meu dia a dia' },
    ],
  },
  {
    id: 'tempo',
    title: (ans) => {
      const map: Record<QuizObjective, string> = {
        vender: 'Quanto tempo por dia você gasta tentando responder clientes ou criar ofertas?',
        economizar: 'Quanto tempo por semana você gasta pesquisando preços antes de comprar?',
        rotina: 'Quanto tempo por dia você gasta tentando destravar posts e tarefas?',
        iniciante: 'Quanto tempo por dia você sente que poderia economizar com um assistente?',
      };
      return ans.objetivo ? map[ans.objetivo] : map.iniciante;
    },
    hint: 'Use sua estimativa real para o cálculo do diagnóstico.',
    options: [
      { value: 'menos de 30 min', icon: '⏱️', label: 'Menos de 30 minutos' },
      { value: '30 min a 1 hora', icon: '🕒', label: 'De 30 minutos a 1 hora' },
      { value: '1 a 2 horas', icon: '⌛', label: 'De 1 a 2 horas' },
      { value: 'mais de 2 horas', icon: '🔥', label: 'Mais de 2 horas' },
    ],
  },
  {
    id: 'mecanismo',
    title: 'Você sabia que 2 pessoas no mesmo Muse grátis têm resultados opostos só pela forma como escrevem o pedido?',
    hint: 'A ferramenta é a mesma; o que muda tudo é a instrução.',
    options: [
      { value: 'nao_sabia', icon: '💡', label: 'Não sabia — achei que a IA respondia igual para todo mundo' },
      { value: 'desconfiava', icon: '🎯', label: 'Já desconfiava, porque minhas respostas sempre saem rasas' },
      { value: 'sem_tempo', icon: '🚀', label: 'Sei disso, mas não tenho tempo para ficar testando comandos' },
    ],
  },
  {
    id: 'valor',
    title: 'Se você tivesse pedidos prontos para copiar e colar no Muse e resolver isso em minutos, quanto valeria por mês?',
    hint: 'Pense no dinheiro economizado ou nas vendas recuperadas.',
    options: [
      { value: 'até R$ 100/mês', icon: '💵', label: 'Até R$ 100 por mês' },
      { value: 'de R$ 100 a R$ 500/mês', icon: '💰', label: 'De R$ 100 a R$ 500 por mês' },
      { value: 'de R$ 500 a R$ 1.000/mês', icon: '📈', label: 'De R$ 500 a R$ 1.000 por mês' },
      { value: 'mais de R$ 1.000/mês', icon: '🏆', label: 'Mais de R$ 1.000 por mês' },
    ],
  },
];

export const QUIZ_RESULT_PROFILES: Record<QuizObjective, QuizResultProfile> = {
  vender: {
    badge: 'Perfil: Vendedor no Escuro',
    title: 'Você está perdendo vendas por responder no improviso',
    diagnosis: (a) =>
      `Você gasta ${a.tempo || '30 min a 1 hora'} por dia em atendimento e conteúdo — e avaliou que destravar isso valeria ${a.valor || 'de R$ 100 a R$ 500/mês'}. Quando o cliente pergunta o preço e recebe uma resposta seca, ele esfria e some.`,
    bridge:
      'O Muse já está de graça no seu Instagram, WhatsApp e app da Meta AI, mas sem contexto de venda ele devolve texto robótico que espanta o cliente. Com a Fórmula de 4 Partes (Objetivo + Limite + Prazo + Preferências), ele gera respostas humanas que conduzem para o fechamento em segundos.',
    bad: '“Faz uma mensagem de venda pro meu produto de R$ 97” → texto genérico cheio de clichê.',
    good: '“Aja como vendedor consultivo. Cliente perguntou o preço e sumiu. Gere 2 respostas curtas para WhatsApp sem parecer desesperado.”',
    freePromptTitle: 'Seu Modelo #1 Grátis · Retomar cliente que sumiu',
    freePrompt:
      'Escreva 2 mensagens curtas para WhatsApp para um cliente que perguntou o preço de [seu produto/serviço] há 2 dias e não respondeu. Limite: até 3 linhas cada. Tom humano e leve, sem dar desconto, terminando com uma pergunta simples.',
  },
  economizar: {
    badge: 'Perfil: Comprador Sem Escudo',
    title: 'Você paga mais caro por não comparar do jeito certo',
    diagnosis: (a) =>
      `Você perde ${a.tempo || '30 min a 1 hora'} pesquisando e sente que evitar compras ruins vale ${a.valor || 'de R$ 100 a R$ 500/mês'}. Olhar só o menor preço na vitrine esconde frete caro, juros no parcelamento e prazo longo.`,
    bridge:
      'Pedir “qual é mais barato?” faz a IA chutar. Quando você cola o pedido estruturado de comparação (preço + frete por CEP + prazo + garantia), o Muse organiza a decisão em tabela em 10 segundos e evita prejuízo.',
    bad: '“Qual airfryer é melhor?” → lista vaga que não compara frete nem o seu orçamento.',
    good: '“Compare estas 3 opções considerando preço final com frete, prazo e garantia. Me diga qual vence e por quê.”',
    freePromptTitle: 'Seu Modelo #1 Grátis · Comparar preço real com frete',
    freePrompt:
      'Compare [produto e modelo] em 3 lojas considerando preço final com frete para o CEP [seu CEP], juros no parcelamento, prazo de entrega e garantia. Mostre em tabela do mais barato real para o mais caro e não finalize nada.',
  },
  rotina: {
    badge: 'Perfil: Produtividade Travada',
    title: 'Você gasta horas no que deveria levar 5 minutos',
    diagnosis: (a) =>
      `Você gasta ${a.tempo || '30 min a 1 hora'} por dia travado na tela em branco — e recuperar esse tempo vale ${a.valor || 'de R$ 100 a R$ 500/mês'}. O desgaste não é falta de ideia, é começar do zero toda vez.`,
    bridge:
      'O Muse gratuito no Instagram e WhatsApp funciona como um assistente rápido, mas só se você der o briefing certo. Com pedidos prontos de legenda, calendário e organização, você troca horas de esforço por 5 minutos de revisão.',
    bad: '“Me dá ideias de post para Instagram” → 10 ideias genéricas que não têm a sua cara.',
    good: '“Crie 3 legendas curtas para [nicho] com gancho de dor na 1ª linha e CTA para direct, tom direto.”',
    freePromptTitle: 'Seu Modelo #1 Grátis · 3 legendas com chamada para direct',
    freePrompt:
      'Meu público é [quem compra de você] e eu vendo [o que você oferece]. Crie 3 legendas curtas para Instagram com gancho direto na 1ª linha, tom natural de conversa e chamada para direct no final. Limite: até 6 linhas por legenda.',
  },
  iniciante: {
    badge: 'Perfil: Potencial Adormecido',
    title: 'Você tem uma IA grátis no bolso usando 5% dela',
    diagnosis: (a) =>
      `Mesmo gastando ${a.tempo || '30 min a 1 hora'} em tarefas manuais, você já percebeu que usar o Muse do jeito certo pode render ou economizar ${a.valor || 'de R$ 100 a R$ 500/mês'}.`,
    bridge:
      'Você não precisa entender de tecnologia nem pagar mensalidades caras. O que faltava era um guia prático com os 20 pedidos testados para copiar, trocar 2 palavras entre colchetes e usar na hora.',
    bad: 'Perguntar coisas soltas e achar que a IA “não serve para o meu dia a dia”.',
    good: 'Copiar um pedido pronto do guia, trocar 2 palavras entre colchetes e receber a solução pronta.',
    freePromptTitle: 'Seu Modelo #1 Grátis · Organizar sua semana em 1 minuto',
    freePrompt:
      'Organize minha semana de segunda a sexta considerando estas tarefas: [liste 4 tarefas]. Limite: máximo 2 prioridades por dia, blocos de 45 minutos e 1 pausa livre. Mostre em tabela simples para ler no celular.',
  },
};

export const mapQuizObjectiveToLpProfile = (objetivo?: QuizObjective): QuizProfileId => {
  switch (objetivo) {
    case 'vender':
      return 'negocio';
    case 'economizar':
      return 'compras';
    case 'rotina':
      return 'rotina';
    case 'iniciante':
    default:
      return 'geral';
  }
};

export const buildBridgeText = (profile: QuizResultProfile, answers: QuizAnswers): string => {
  if (answers.uso === 'generica') {
    return `${profile.bridge} Como você marcou que as respostas saem genéricas, isso confirma: o problema nunca foi o Muse, e sim a falta do pedido estruturado.`;
  }
  return profile.bridge;
};

export const shouldStartOnLandingPage = (pageSearch: string): boolean => {
  const params = new URLSearchParams(pageSearch);
  return Boolean(
    params.get('perfil')?.trim() ||
      params.get('lp') === '1' ||
      params.get('autostart') === '1',
  );
};
