export type QuizProfileId = 'geral' | 'compras' | 'negocio' | 'instagram' | 'rotina';

export type QuizProfileConfig = {
  id: QuizProfileId;
  shortLabel: string;
  diagnosisLabel: string;
  headlineLead: string;
  headlineHighlight: string;
  subheadline: string;
  recommendedCategory: 'compras' | 'negocios' | 'instagram' | 'rotina';
  defaultProofId: 'compras' | 'vendas' | 'roteiro';
};

export const QUIZ_PROFILES: Record<QuizProfileId, QuizProfileConfig> = {
  geral: {
    id: 'geral',
    shortLabel: 'Geral',
    diagnosisLabel: 'Diagnóstico pronto · Fórmula de 4 partes (Muse grátis)',
    headlineLead: 'Transforme o Muse grátis em respostas prontas para',
    headlineHighlight: 'economizar e vender',
    subheadline:
      'Copie 1 dos 20 modelos prontos, troque só o que está entre [colchetes] e resolva compras, viagens, Instagram e vendas em minutos.',
    recommendedCategory: 'compras',
    defaultProofId: 'compras',
  },
  compras: {
    id: 'compras',
    shortLabel: 'Compras',
    diagnosisLabel: 'Perfil Compras · Cap. 3 liberado',
    headlineLead: 'Nunca mais pague mais caro por frete e juros escondidos no',
    headlineHighlight: 'Muse',
    subheadline:
      'Cole as opções com o modelo pronto e receba em segundos a tabela com preço final, frete por CEP, prazo e garantia antes de comprar.',
    recommendedCategory: 'compras',
    defaultProofId: 'compras',
  },
  negocio: {
    id: 'negocio',
    shortLabel: 'Negócios',
    diagnosisLabel: 'Perfil Negócio · Bônus Cap. 7 liberado',
    headlineLead: 'Pare de perder clientes no WhatsApp e Instagram com o',
    headlineHighlight: 'Muse',
    subheadline:
      'Copie modelos com contexto real para gerar respostas humanas de preço, primeira abordagem e retomada — sem parecer robô.',
    recommendedCategory: 'negocios',
    defaultProofId: 'vendas',
  },
  instagram: {
    id: 'instagram',
    shortLabel: 'Instagram',
    diagnosisLabel: 'Perfil Instagram · Cap. 6 liberado',
    headlineLead: 'Saia da tela em branco: 30 ideias, legendas e Reels no',
    headlineHighlight: 'Muse',
    subheadline:
      'Troque 2 palavras entre [colchetes] para revisar sua bio em 10s e gerar conteúdo com gancho e chamada para direct.',
    recommendedCategory: 'instagram',
    defaultProofId: 'vendas',
  },
  rotina: {
    id: 'rotina',
    shortLabel: 'Rotina',
    diagnosisLabel: 'Perfil Viagem & Casa · Cap. 4 e 5 liberados',
    headlineLead: 'Troque horas de planejamento por 5 minutos de revisão no',
    headlineHighlight: 'Muse',
    subheadline:
      'Roteiro de viagem com teto de gasto, lista de mercado por receita e cardápio da semana prontos para copiar e colar.',
    recommendedCategory: 'rotina',
    defaultProofId: 'roteiro',
  },
};

const normalizeSlug = (raw: string): string =>
  raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

const PROFILE_ALIASES: Record<string, QuizProfileId> = {
  geral: 'geral',
  iniciante: 'geral',
  compras: 'compras',
  compra: 'compras',
  economizar: 'compras',
  economia: 'compras',
  negocio: 'negocio',
  negocios: 'negocio',
  vender: 'negocio',
  vendas: 'negocio',
  venda: 'negocio',
  clientes: 'negocio',
  instagram: 'instagram',
  conteudo: 'instagram',
  social: 'instagram',
  criador: 'instagram',
  rotina: 'rotina',
  produtividade: 'rotina',
  viagem: 'rotina',
  viagens: 'rotina',
  planejamento: 'rotina',
};

export const QUIZ_PROFILE_ORDER: QuizProfileId[] = [
  'geral',
  'compras',
  'negocio',
  'instagram',
  'rotina',
];

export const getNextQuizProfileId = (currentId: QuizProfileId): QuizProfileId => {
  const index = QUIZ_PROFILE_ORDER.indexOf(currentId);
  if (index === -1) return QUIZ_PROFILE_ORDER[0];
  return QUIZ_PROFILE_ORDER[(index + 1) % QUIZ_PROFILE_ORDER.length];
};

export const resolveQuizProfile = (pageSearch: string): QuizProfileConfig => {
  const params = new URLSearchParams(pageSearch);
  const raw = params.get('perfil') ?? '';
  if (!raw.trim()) {
    return QUIZ_PROFILES.geral;
  }
  const normalized = normalizeSlug(raw);
  const matchedId = PROFILE_ALIASES[normalized] ?? 'geral';
  return QUIZ_PROFILES[matchedId];
};
