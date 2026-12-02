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
    title: 'Simulação: salário de R$ 1.750 na escala 12x36',
    intro: 'Premissas: 15 plantões de 12 horas por mês (180 h), mesmo salário e mesmos encargos nas duas escalas.',
    rows: [
      ['Salário mensal', 'R$ 1.750,00'],
      ['Horas trabalhadas por mês', '180 h'],
      ['Valor da hora normal', 'R$ 9,72'],
      ['Hora extra (50% + reflexo do DSR)', 'R$ 17,01'],
      ['10 horas extras no mês', 'R$ 170,14'],
    ],
  },
  {
    layout: 'table',
    title: 'Simulação: salário de R$ 1.750 na escala 5x2',
    intro: 'Premissas: 42 horas semanais (cerca de 182 h por mês), mesmo salário e mesmos encargos.',
    rows: [
      ['Salário mensal', 'R$ 1.750,00'],
      ['Horas trabalhadas por mês', '182 h'],
      ['Valor da hora normal', 'R$ 9,62'],
      ['Hora extra (50% + reflexo do DSR)', 'R$ 14,58'],
      ['10 horas extras no mês', 'R$ 145,83'],
    ],
  },
  {
    layout: 'bullets',
    title: 'Comparativo: 12x36 x 5x2',
    intro:
      'Com o mesmo salário e horas parecidas, o custo mensal fica praticamente igual. A diferença aparece em horas extras, feriados e adicionais.',
    items: [
      'Salário e encargos iguais: o custo base é o mesmo nas duas escalas.',
      'Hora normal: R$ 9,72 (12x36) x R$ 9,62 (5x2 em 42 h). A diferença é pequena.',
      'Hora extra: a 5x2 fica mais barata por hora, porque o divisor é maior. A 12x36 fica mais cara.',
      'A 5x2 só fica mais cara se exigir mais horas do que o contratado, com adicionais e reflexos.',
    ],
    note: 'Simulação ilustrativa, sem adicional noturno, feriados ou benefícios. Não é cálculo trabalhista oficial.',
  },
];
