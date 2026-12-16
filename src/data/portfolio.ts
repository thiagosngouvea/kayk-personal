export type FilterCategory = 'all' | 'hipertrofia' | 'recomposicao' | 'postura-saude' | 'emagrecimento';

export interface TransformationCase {
  id: string;
  title: string;
  categoryLabel: string;
  categories: Exclude<FilterCategory, 'all'>[];
  metricBadge: string;
  metricFull: string;
  numbersLabel: string;
  image: string;
  alt: string;
  shortDesc: string;
  summary: string;
  protocol: string;
  quote?: string;
  igUrl: string;
}

export interface MethodologyStep {
  number: string;
  title: string;
  description: string;
}

export interface ServicePlan {
  id: string;
  badge: string;
  featured: boolean;
  title: string;
  subtitle: string;
  features: string[];
  ctaLabel: string;
  whatsappHref: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CONTACT = {
  brandName: 'KAYK LIMA',
  brandSub: 'PERSONAL TRAINER · TIME KL',
  phoneDisplay: '(81) 97325-2042',
  whatsappBase: 'https://wa.me/5581973252042',
  instagramUrl: 'https://www.instagram.com/kayklima.personal/',
  instagramHandle: '@kayklima.personal',
  threadsUrl: 'https://www.threads.com/@kayklima.personal',
  locationSummary: 'Caruaru-PE · Life Academia Caruaru & Online',
  whatsappUrl: (message: string) =>
    `https://wa.me/5581973252042?text=${encodeURIComponent(message)}`,
};

export const SPECIALTIES = [
  'Hipertrofia',
  'Recomposição Corporal',
  'Correção Postural',
  'Reabilitação Pós-Lesão',
  'Emagrecimento',
  'Saúde & Longevidade',
  'Treinamento Feminino',
  'Prep. Física BJJ',
];

export const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'Todos (6)' },
  { id: 'hipertrofia', label: 'Hipertrofia' },
  { id: 'recomposicao', label: 'Recomposição' },
  { id: 'postura-saude', label: 'Postura & Saúde' },
  { id: 'emagrecimento', label: 'Emagrecimento' },
];

export const TRANSFORMATIONS: TransformationCase[] = [
  {
    id: 'pedro',
    title: 'Pedro (@phsjuliao)',
    categoryLabel: 'Hipertrofia & Postura',
    categories: ['hipertrofia', 'postura-saude'],
    metricBadge: '+17,5 kg',
    metricFull: '+17,5 kg (54,60 kg → 72,10 kg)',
    numbersLabel: '54,6 kg → 72,1 kg',
    image: '/images/result-pedro.jpg',
    alt: 'Comparativo Antes e Depois do aluno Pedro: de 54,60 kg para 72,10 kg com ganho de massa muscular e melhora postural',
    shortDesc:
      'Ganho expressivo de massa muscular em todo o físico, correção do alinhamento postural com prumo e alívio de dores decorrentes da postura inadequada.',
    summary:
      'Exemplo de constância e disciplina dentro e fora da academia. Pedro manteve frequência consistente — inclusive treinando em casa quando não conseguia ir à academia — conquistando aumento expressivo de massa muscular, maior força, resistência e melhora nítida de postura.',
    protocol:
      'Progressão estruturada de força, volume direcionado para membros inferiores e superiores, e ajustes posturais com linha de prumo.',
    quote: '“O melhor que tem!” — @phsjuliao',
    igUrl: 'https://www.instagram.com/kayklima.personal/p/DgF514-mzF6/',
  },
  {
    id: 'thiago',
    title: 'Thiago (@thiagosngouvea)',
    categoryLabel: 'Recomposição Corporal',
    categories: ['recomposicao'],
    metricBadge: '-300 g na balança',
    metricFull: '-300 g na balança (72,60 kg → 72,30 kg)',
    numbersLabel: '72,6 kg → 72,3 kg',
    image: '/images/result-thiago.jpg',
    alt: 'Comparativo Antes e Depois do aluno Thiago: de 72,60 kg para 72,30 kg com forte recomposição corporal',
    shortDesc:
      'Apenas 300 g de diferença na balança, mas mudança visual brutal: ganho de massa em peitoral, dorsal e coxas com redução simultânea de gordura e cintura.',
    summary:
      'Na balança, a diferença foi de apenas 300 g; no espelho, a transformação foi brutal. Thiago ganhou massa muscular expressiva em peitoral, dorsal e coxas enquanto reduzia o percentual de gordura simultaneamente.',
    protocol:
      'Treino inteligente e direcionado, controle de tensão muscular e constância — sem dietas malucas.',
    quote: '“@kayklima.personal você é o melhor, my friend 👏” — @thiagosngouvea',
    igUrl: 'https://www.instagram.com/kayklima.personal/p/DfXY-JtG92U/',
  },
  {
    id: 'postura',
    title: 'Aluna Time KL',
    categoryLabel: 'Correção Postural',
    categories: ['postura-saude', 'recomposicao'],
    metricBadge: 'Sway Back Corrigida',
    metricFull: 'Postura Sway Back Corrigida',
    numbersLabel: 'Alinhamento Pélvico',
    image: '/images/result-postura.jpg',
    alt: 'Comparativo Antes e Depois de aluna do Time KL mostrando correção da postura Sway Back e melhora do tônus',
    shortDesc:
      'Correção expressiva da postura Sway Back por meio de fortalecimento da musculatura profunda, foco em CORE e exercícios de alta demanda neuromuscular.',
    summary:
      'Evolução postural expressiva vista no perfil lateral, com a postura Sway Back praticamente corrigida. Em paralelo, houve recomposição corporal visível com ganho de massa muscular e redução de gordura.',
    protocol:
      'Fortalecimento da musculatura profunda, exercícios de maior demanda neuromuscular e foco estratégico em CORE.',
    igUrl: 'https://www.instagram.com/kayklima.personal/p/De9cPd0HK6p/',
  },
  {
    id: 'tresmeses',
    title: 'Aluno Time KL',
    categoryLabel: 'Hipertrofia',
    categories: ['hipertrofia'],
    metricBadge: '+1,3 kg músculo · 3 meses',
    metricFull: '+1,3 kg de músculo em 3 meses (61,80 kg → 63,90 kg)',
    numbersLabel: '61,8 kg → 63,9 kg',
    image: '/images/result-3meses.jpg',
    alt: 'Comparativo Antes e Depois de aluno em 3 meses: de 61,80 kg para 63,90 kg com +1,3 kg de massa muscular',
    shortDesc:
      'Em apenas 3 meses de treino inteligente e constância: +1,3 kg de massa muscular pura, abdômen mais seco e maior densidade em ombros, peito e coxas.',
    summary:
      'Em apenas 3 meses de acompanhamento, garantimos 1,3 kg de ganho real de massa muscular e mudamos completamente a composição corporal: menos gordura abdominal e um físico visivelmente mais denso.',
    protocol:
      'Constância semanal, seleção eficiente de exercícios multiarticulares e progressão controlada de carga.',
    igUrl: 'https://www.instagram.com/kayklima.personal/p/De2H0tfmyVp/',
  },
  {
    id: 'ana',
    title: 'Ana Beatriz (@anabeatrizleonel)',
    categoryLabel: 'Emagrecimento',
    categories: ['emagrecimento'],
    metricBadge: '-7,6 kg · 8 meses',
    metricFull: '-7,6 kg em 8 meses (61,60 kg → 54,00 kg)',
    numbersLabel: '61,6 kg → 54,0 kg',
    image: '/images/result-ana.jpg',
    alt: 'Comparativo Antes e Depois da aluna Ana Beatriz de fevereiro a outubro: de 61,60 kg para 54,00 kg (-7,6 kg)',
    shortDesc:
      'Evolução de fevereiro a outubro sem romantizar o processo: estratégia, passo a passo consistente e acompanhamento próximo para perda sustentável de gordura.',
    summary:
      'De fevereiro a outubro, uma nova versão construída sem atalhos nem romantização do processo. Um passo de cada vez com estratégia clara, acompanhamento profissional e constância.',
    protocol:
      'Treino de força intenso aliado a organização de rotina para emagrecimento sustentável sem flacidez.',
    igUrl: 'https://www.instagram.com/kayklima.personal/p/DecBrZGxgn5/',
  },
  {
    id: 'jaciara',
    title: 'Jaciara Fernandes (@jaciarafernandespe)',
    categoryLabel: 'Saúde & Longevidade',
    categories: ['postura-saude'],
    metricBadge: 'Reversão de Sarcopenia',
    metricFull: 'Reversão de Sarcopenia & Diabetes Tipo 2',
    numbersLabel: 'Diabetes Tipo 2 & Força',
    image: '/images/result-jaciara.jpg',
    alt: 'Comparativo Antes e Depois de Jaciara Fernandes mostrando reversão de sarcopenia, ganho muscular e melhora postural',
    shortDesc:
      'Musculação voltada para saúde e autonomia: reverteu quadro de perda de massa muscular, melhorou marcadores metabólicos, postura e qualidade de vida.',
    summary:
      'Jaci iniciou buscando saúde, sem pressa, apenas querendo se sentir bem. Portadora de Diabetes Tipo 2 e em quadro evolutivo de Sarcopenia, conseguiu reverter a perda de massa muscular, melhorar taxas metabólicas e conquistar ganhos funcionais e posturais.',
    protocol:
      'Musculação terapêutica progressiva, respeito à individualidade clínica e consistência no treino.',
    igUrl: 'https://www.instagram.com/kayklima.personal/p/DSSnOvvEcmX/',
  },
];

export const COACH_EVOLUTION: TransformationCase = {
  id: 'kayk',
  title: 'Kayk Lima · Evolução Pessoal',
  categoryLabel: 'Na Pele · Treinador',
  categories: ['recomposicao'],
  metricBadge: '98 kg → 88 kg',
  metricFull: '98 kg → 88 kg em 8 meses (-14,47 kg gordura | +7,03 kg músculo)',
  numbersLabel: '8 meses de processo',
  image: '/images/result-kayk.jpg',
  alt: 'Transformação pessoal de Kayk Lima: de 98 kg para 88 kg em 8 meses',
  shortDesc:
    'Antes de cobrar disciplina dos alunos, vivi o processo na pele: eliminei 14,47 kg de gordura e ganhei 7,03 kg de massa muscular com organização da rotina, ajuste alimentar e treino de força intenso.',
  summary:
    'Antes de cobrar disciplina, vivi o processo na pele. Em 8 meses saí de 98 kg para 88 kg, eliminando 14,47 kg de gordura e ganhando 7,03 kg de massa muscular com organização de rotina, ajuste alimentar e treino de força intenso.',
  protocol: 'Organização, Constância e Paciência — pilares aplicados em cada aluno do Time KL.',
  quote: '“O segredo está na ORGANIZAÇÃO, CONSTÂNCIA e PACIÊNCIA.” — Kayk Lima',
  igUrl: 'https://www.instagram.com/kayklima.personal/p/C-WF2JgPfSX/',
};

export const ALL_LIGHTBOX_CASES: Record<string, TransformationCase> = {
  ...Object.fromEntries(TRANSFORMATIONS.map((item) => [item.id, item])),
  [COACH_EVOLUTION.id]: COACH_EVOLUTION,
};

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: '01',
    title: 'Anamnese & Histórico de Lesões',
    description:
      'Levantamento completo da sua rotina, nível de treino, cirurgias, dores articulares (joelho, ombro, tornozelo, lombar) e objetivos reais.',
  },
  {
    number: '02',
    title: 'Avaliação Física & Composição Corporal',
    description:
      'Aferição precisa de perimetria (circunferências), dobras cutâneas e IMC para acompanhar perda de gordura e ganho de massa magra com dados objetivos.',
  },
  {
    number: '03',
    title: 'Postura, FMS, RML & VO2 Máx',
    description:
      'Registro fotográfico postural com linha de prumo, triagem funcional de movimento (FMS), resistência muscular localizada (RML) e capacidade cardiorrespiratória.',
  },
  {
    number: '04',
    title: 'Prescrição Individualizada & Reavaliações',
    description:
      'Planejamento sob medida (respeitando inclusive fases do ciclo feminino e rotina semanal) com reavaliações periódicas e suporte direto via WhatsApp.',
  },
];

export const SERVICES: ServicePlan[] = [
  {
    id: 'presencial',
    badge: 'Mais Procurado · Caruaru-PE',
    featured: true,
    title: 'Personal Trainer Presencial',
    subtitle: 'Acompanhamento 1 a 1 na Life Academia Caruaru com correção em tempo real.',
    features: [
      'Avaliação física e postural completa incluída',
      'Supervisão direta em cada treino e ajuste de carga',
      'Segurança total para reabilitação pós-lesão',
      'Foco em força, postura e hipertrofia sem lesões',
    ],
    ctaLabel: 'Consultar Horários Presenciais',
    whatsappHref: CONTACT.whatsappUrl(
      'Olá, Kayk! Tenho interesse no Personal Trainer Presencial em Caruaru.'
    ),
  },
  {
    id: 'online',
    badge: 'Para Qualquer Cidade',
    featured: false,
    title: 'Consultoria Fitness Online',
    subtitle: 'Treino estruturado e personalizado para você executar na sua academia ou em casa.',
    features: [
      'Ficha 100% individualizada para seu objetivo e rotina',
      'Análise de execução por vídeo e ajustes posturais',
      'Reavaliações periódicas por fotos e medidas',
      'Suporte direto pelo WhatsApp para dúvidas',
    ],
    ctaLabel: 'Entrar na Consultoria Online',
    whatsappHref: CONTACT.whatsappUrl(
      'Olá, Kayk! Quero saber como funciona a Consultoria Fitness Online.'
    ),
  },
  {
    id: 'avaliacao',
    badge: 'Diagnóstico 360°',
    featured: false,
    title: 'Avaliação Física & Postural',
    subtitle: 'Mapeamento completo para quem quer clareza sobre composição corporal e movimento.',
    features: [
      'Anamnese, dobras cutâneas, perimetria e IMC',
      'Análise postural detalhada com linha de prumo',
      'Testes de movimento (FMS), RML e VO2 Máx',
      'Relatório claro com prioridades de evolução',
    ],
    ctaLabel: 'Agendar Avaliação 360°',
    whatsappHref: CONTACT.whatsappUrl(
      'Olá, Kayk! Quero agendar uma Avaliação Física e Postural Completa.'
    ),
  },
];

export const FEATURED_TESTIMONIAL = {
  tag: 'Caso Real · Reabilitação de Tendinopatia no Ombro',
  quote:
    '“Kayk, eu estou praticamente sem dor agora, consigo pegar coisas acima da minha cabeça, que antes não conseguia.”',
  author: 'Cláudia (@claudiafer0712)',
  context:
    'Recuperou amplitude e voltou a treinar sem dor em apenas 2 meses após orientação anterior para parar com a academia.',
  igUrl: 'https://www.instagram.com/kayklima.personal/reel/DGMmrRlNTE0/',
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: '“Você é o melhor, my friend 👏”',
    author: 'Thiago (@thiagosngouvea)',
    role: 'Recomposição corporal · Time KL',
  },
  {
    quote: '“O melhor que tem!”',
    author: 'Pedro (@phsjuliao)',
    role: '+17,5 kg de massa e correção postural',
  },
  {
    quote:
      '“Você é o profissional que faz acontecer e acredita em cada aluno que encontra. Parabéns Professor Kayk!”',
    author: '@pretaadoula',
    role: 'Aluna · Comentário verificado no Instagram',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Tenho dor ou já tive lesão no joelho, ombro ou coluna. Posso treinar?',
    answer:
      'Sim. Esse é justamente um dos principais diferenciais do meu trabalho: começamos pela anamnese e triagem funcional (FMS) para entender suas limitações articulares e prescrever força, mobilidade e estabilidade com segurança.',
  },
  {
    id: 'faq-2',
    question: 'Onde acontecem os treinos presenciais em Caruaru?',
    answer:
      'O atendimento presencial acontece na Life Academia Caruaru, com horários agendados conforme disponibilidade. Entre em contato pelo WhatsApp para verificar as vagas da semana.',
  },
  {
    id: 'faq-3',
    question: 'Como funciona a Consultoria Fitness Online?',
    answer:
      'Você preenche a anamnese inicial, envia fotos e informações da sua rotina e academia (ou treino em casa). A partir disso, monto seu programa personalizado com orientações de técnica, progressão, reavaliações periódicas e suporte direto pelo WhatsApp.',
  },
  {
    id: 'faq-4',
    question: 'Sou iniciante e nunca treinei musculação. O acompanhamento serve para mim?',
    answer:
      'Com certeza. Começar com orientação técnica evita vícios de movimento, dores desnecessárias e garante que você evolua de forma constante desde o primeiro mês.',
  },
  {
    id: 'faq-5',
    question: 'Preciso seguir dieta restritiva para ter resultados?',
    answer:
      'Não. Os resultados do Time KL são construídos com treino inteligente, organização de rotina e constância — sem dietas malucas ou promessas irreais.',
  },
];
