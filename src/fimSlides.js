// Slides sobre o fim da escala 6x1 e a comparação de custo 12x36 x 5x2.
// Fontes da mudança: EC 141/2026 (notícias e escritórios jurídicos consultados).
// Valores de custo: simulação com premissas explícitas em cada slide.

export const fimSlides = [
  {
    layout: 'bullets',
    title: 'O fim da escala 6x1',
    intro:
      'A PEC 221/2019 foi aprovada em dois turnos em 14/10/2026 e promulgada como Emenda Constitucional 141/2026.',
    items: [
      'Acaba a obrigação de trabalhar seis dias para folgar um.',
      'A mudança passa a valer agora em dezembro de 2026.',
    ],
    note: 'Fontes: Agência Brasil, Barbieri Advogados e Jornal de Barueri (consultados em dez/2026).',
  },
  {
    layout: 'bullets',
    title: 'Como ficou',
    items: [
      'Jornada máxima de 42 horas semanais a partir de 16/12/2026.',
      'Dois dias de descanso semanal remunerado passam a ser obrigatórios.',
      'Redução para 40 horas semanais a partir de 16/12/2027.',
      'Órgãos públicos e terceirizados que prestam serviço ao Estado têm 12 meses para se adequar.',
    ],
  },
  {
    layout: 'bullets',
    title: 'O que começa agora em dezembro',
    intro: 'As fontes divergem em um dia (15 ou 16/12/2026). Considere 16/12 como referência e confira o texto oficial.',
    items: [
      '16/12/2026: início da jornada de 42 horas e dos dois dias de folga.',
      '15/01/2027: prazo final para registrar as alterações de contrato no eSocial.',
      '16/12/2027: início da jornada de 40 horas.',
    ],
  },
  {
    layout: 'bullets',
    title: 'Escala 5x2: como funciona',
    intro: 'Cinco dias de trabalho e dois dias de descanso por semana.',
    items: [
      'Com jornada de 42 horas, são cerca de 8h24 por dia em cinco dias.',
      'Os dois dias de descanso passam a ser obrigatórios a partir de 16/12/2026.',
      'A partir de 16/12/2027, a jornada cai para 40 horas: cerca de 8 horas por dia em cinco dias.',
      'No hotel, a 5x2 exige revezamento para cobrir a recepção 24 horas e a governança.',
    ],
    note: 'Os dias exatos de folga dependem da escala de cada setor e de eventual convenção coletiva.',
  },
  {
    layout: 'columns',
    title: '6x1 x 5x2: o que muda',
    columns: [
      {
        heading: 'Escala 6x1 (antes)',
        items: [
          'Seis dias seguidos de trabalho e um de folga.',
          'Jornada de até 44 horas semanais.',
        ],
      },
      {
        heading: 'Escala 5x2 (agora)',
        items: [
          'Cinco dias de trabalho e dois de folga.',
          'Jornada de 42 horas semanais, e 40 horas a partir de 16/12/2027.',
        ],
      },
    ],
  },
  {
    layout: 'bullets',
    title: 'O que a empresa precisa fazer',
    items: [
      'Revisar escalas e contratos e registrar as mudanças no eSocial até 15/01/2027.',
      'Recalcular horas extras, banco de horas e DSR com a nova jornada.',
      'Simular custos antes da virada, comparando os regimes de escala.',
      'Comunicar a equipe com antecedência e ajustar convenções coletivas, se houver.',
    ],
    note: 'Conteúdo informativo. Não substitui a orientação de um advogado trabalhista ou do contador responsável.',
  },
  {
    layout: 'table',
    title: 'Custo mensal: funcionário de R$ 1.750',
    rows: [
      ['Salário mensal', 'R$ 1.750,00'],
      ['13º salário (provisão)', 'R$ 145,83'],
      ['Férias + 1/3 (provisão)', 'R$ 194,44'],
      ['FGTS (8%)', 'R$ 167,22'],
      ['Uniforme', 'R$ 70,00'],
      ['Vale-transporte (parte da empresa)', 'R$ 115,00'],
      ['Alimentação', 'R$ 500,00'],
      ['Total mensal', 'R$ 2.942,49'],
    ],
    note: 'Simples Nacional: INSS patronal, RAT e Sistema S ficam no DAS. VT e alimentação são premissas.',
  },
];
