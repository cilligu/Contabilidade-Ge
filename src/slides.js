// Conteúdo dos slides da apresentação sobre a escala 6x1.
// Cada slide tem um `layout` que define como ele é renderizado em App.js.

import { fimSlides } from './fimSlides';

const baseSlides = [
  {
    layout: 'title',
    title: 'Escala 6x1',
    subtitle: 'O que é, por que está em debate e o que muda na prática',
    footer: 'Contabilidade GE',
  },
  {
    layout: 'bullets',
    title: 'O que é a escala 6x1',
    intro:
      'Na escala 6x1, o trabalhador cumpre seis dias de trabalho seguidos e tem um dia de folga na semana.',
    items: [
      'Exemplo comum: segunda a sábado em atividade e domingo de folga.',
      'Muito presente em comércio, saúde, segurança, limpeza e serviços que funcionam todos os dias.',
      'O termo descreve o padrão semanal, não uma regra fixa de dias da semana.',
    ],
  },
  {
    layout: 'bullets',
    title: 'Base legal hoje',
    items: [
      'Constituição, art. 7º, XIII: duração do trabalho de até 8 horas diárias e 44 horas semanais, com possibilidade de compensação.',
      'CLT, art. 67: descanso semanal de 24 horas consecutivas, preferencialmente aos domingos.',
      'Lei 605/1949: regula o repouso semanal remunerado (DSR).',
    ],
    note: 'Confira sempre o texto atualizado da legislação e a convenção coletiva da categoria.',
  },
  {
    layout: 'bullets',
    title: 'Por que o tema está em debate',
    intro:
      'Há propostas no Congresso Nacional para acabar com a escala 6x1 e/ou reduzir a jornada semanal. A tramitação muda com frequência.',
    items: [
      'O debate envolve saúde do trabalhador, vida pessoal e produtividade.',
      'Também envolve custos para empresas, competitividade e impacto em setores que operam todos os dias.',
    ],
  },
  {
    layout: 'columns',
    title: 'Argumentos do debate',
    columns: [
      {
        heading: 'A favor do fim da 6x1',
        items: [
          'Mais descanso e menos desgaste físico e mental.',
          'Mais tempo para família, estudo e cuidados pessoais.',
          'Possível redução de afastamentos e adoecimento.',
        ],
      },
      {
        heading: 'Preocupações apontadas',
        items: [
          'Aumento de custos com contratação ou horas extras.',
          'Dificuldade para pequenas empresas e serviços contínuos.',
          'Necessidade de ajustar escalas, turnos e atendimento.',
        ],
      },
    ],
  },
  {
    layout: 'bullets',
    title: 'Impactos práticos para o hotel',
    items: [
      'Folha de pagamento: horas extras habituais, como plantões noturnos da recepção ou reforço na governança em alta temporada, refletem no DSR (Súmula 172 do TST).',
      'Controle de ponto e banco de horas: acompanhar os limites diários e semanais de cada setor, principalmente recepção e governança, que funcionam todos os dias.',
      'Planejamento de escalas: garantir recepção 24 horas, café da manhã, limpeza dos quartos e manutenção em feriados, férias e temporada alta.',
      'Simulação de custos: comparar os cenários de jornada por setor antes de qualquer mudança.',
    ],
  },
  {
    layout: 'cards',
    title: 'Cenários possíveis',
    intro: 'Ilustrações para discussão, não previsões.',
    cards: [
      {
        heading: 'Manter a 6x1',
        text: 'Regras atuais continuam. Ajustes ficam nas convenções e nos acordos coletivos.',
      },
      {
        heading: 'Fim da 6x1',
        text: 'Mesma jornada semanal distribuída em outro padrão, como 5x2. Exige revisão de escalas.',
      },
      {
        heading: 'Redução de jornada',
        text: 'Menos horas por semana, com impacto direto em custos, produção e atendimento.',
      },
    ],
  },
  {
    layout: 'bullets',
    title: 'Próximos passos',
    items: [
      'Acompanhar a tramitação das propostas no Congresso Nacional.',
      'Revisar contratos, convenções coletivas e regras internas de jornada.',
      'Montar uma planilha de simulação de custos por cenário.',
      'Comunicar a equipe e os clientes com antecedência quando houver mudança.',
    ],
  },
  {
    layout: 'bullets',
    title: 'Fontes e observações',
    items: [
      'Constituição Federal de 1988, art. 7º, XIII.',
      'Consolidação das Leis do Trabalho (CLT), arts. 67 e 68.',
      'Lei nº 605/1949 (repouso semanal remunerado).',
      'Súmula 172 do Tribunal Superior do Trabalho (TST).',
    ],
    note: 'Conteúdo de caráter informativo. Não substitui a análise de um advogado trabalhista ou de um contador responsável.',
  },
  {
    layout: 'title',
    title: 'Perguntas?',
    subtitle: 'Obrigado pela atenção',
    footer: 'Escala 6x1',
  },
];

// Slides novos vêm logo após a capa.
// Custo mensal fica como penúltimo slide, antes de "Perguntas?".
const custoSlide = fimSlides[fimSlides.length - 1];
const fimSemCusto = fimSlides.slice(0, -1);
export const slides = [
  baseSlides[0],
  ...fimSemCusto,
  ...baseSlides.slice(1, -1),
  custoSlide,
  baseSlides[baseSlides.length - 1],
];
