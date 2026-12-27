import type { TLegalWarningsResponse } from '@/schemas/legal/warning/warning.response.schemas';
import { formatHours } from '@/utils/formatHours';

export type TLegalRule = { title: string; text: string; source?: string };

type TLimits = TLegalWarningsResponse['limits'];
type TRules = TLegalWarningsResponse['rules'];

const toHours = (minutes: number) => formatHours(minutes / 60);

const toClock = (minuteOfDay: number) =>
  `${String(Math.floor(minuteOfDay / 60)).padStart(2, '0')}:${String(minuteOfDay % 60).padStart(2, '0')}`;

// Reglas de la ley que aplica el cálculo, con las cifras del año que manda el backend.
export const getLawRules = (limits: TLimits, rules: TRules): TLegalRule[] => [
  {
    title: 'Tipo de jornada',
    text: `De ${toClock(rules.nightStartMinute)} a ${toClock(rules.nightEndMinute)} es horario nocturno. Una jornada con ${toHours(rules.nightWorkdayMinMinutes)} nocturnas o más es nocturna; con menos, mixta; sin horas nocturnas, diurna.`,
    source: 'Art. 60 LFT',
  },
  {
    title: 'Horas extra dobles y triples',
    text: `Las primeras ${toHours(limits.weeklyDoubleOvertimeMaxMinutes)} de extra de la semana se pagan dobles (× ${rules.doubleOvertimeMultiplier}) y las siguientes, triples (× ${rules.tripleOvertimeMultiplier}).`,
    source: 'Arts. 66, 67 y 68 LFT',
  },
  {
    title: 'Descanso semanal',
    text: `Un día de descanso por cada ${limits.workdaysPerRestDay} de trabajo. En el pago estimado se paga en proporción a los días trabajados de la semana.`,
    source: 'Arts. 69 y 72 LFT',
  },
  {
    title: 'Día de descanso trabajado',
    text: `Se pagan ${rules.restDayWorkedExtraSalaries} salarios diarios adicionales, sin horas extra aunque pase su límite. Esas horas no cuentan para el tope semanal.`,
    source: 'Art. 73 LFT; jurisprudencia I.13o.T. J/6 (10a.)',
  },
  {
    title: 'Prima dominical',
    text: `${rules.sundayPremiumPercent} % del salario diario por cada domingo trabajado, sea o no su día de descanso.`,
    source: 'Art. 71 LFT',
  },
  {
    title: 'Descansos dentro de la jornada',
    text: `Si los descansos de una jornada suman ${toHours(rules.paidBreakMaxMinutes)} o menos, cuentan como tiempo trabajado y se pagan. Si suman más, la jornada es discontinua y no cuentan.`,
    source: 'Art. 63 LFT; jurisprudencia 2a./J. 84/2007; tesis II.1o.T. J/42',
  },
  {
    title: 'Menores de edad',
    text: `Menores de ${rules.minorReducedDayMaxAge} años: máximo ${toHours(rules.minorReducedDailyMaxMinutes)} al día. Menores de ${rules.adultAge}: las horas extra están prohibidas (si ocurren, se pagan × ${rules.minorOvertimeMultiplier} desde la primera), igual que trabajar en domingo o después de las ${toClock(rules.minorNightStartMinute)}.`,
    source: 'Arts. 175 a 178 LFT',
  },
  {
    title: 'Embarazo y lactancia',
    text: `Si pone en riesgo su salud o la del producto, no deben hacer horas extra ni trabajar después de las ${toClock(rules.minorNightStartMinute)}. En lactancia, las pausas cuentan como tiempo trabajado o, por acuerdo, la jornada se reduce ${toHours(rules.lactationDailyReductionMinutes)}.`,
    source: 'Arts. 166 y 170, fr. IV LFT',
  },
  {
    title: 'Correcciones del trabajador',
    text: `El trabajador puede pedir la aclaración o corrección de sus registros dentro de los ${rules.correctionRequestDays} días siguientes a la jornada.`,
    source: 'Disposición Sexta del registro electrónico de jornada (STPS, DOF 16-dic-2026)',
  },
];

// Criterios propios de Jormenda donde la ley no dice cómo calcularlo.
export const getProductDecisions = (rules: TRules): TLegalRule[] => [
  {
    title: 'Días de descanso obligatorio (festivos)',
    text: 'Jormenda no los calcula: sus horas cuentan como un día normal y el pago estimado no incluye su pago adicional. Si alguien trabajó uno, calcúlalo aparte.',
    source: 'Arts. 74 y 75 LFT',
  },
  {
    title: 'Jornada que cruza la medianoche',
    text: 'Cuenta completa en el día de su entrada.',
  },
  {
    title: 'Semana que cruza el año',
    text: 'Usa los límites del año de su primer día para toda la semana.',
  },
  {
    title: 'Tipo de jornada de cada día',
    text: 'Se calcula con las horas reales de ese día. Con la jornada abierta, los avisos usan el tipo en que caería si sigue trabajando, para avisar antes.',
  },
  {
    title: 'Tolerancia del descanso',
    text: `Hasta ${toHours(rules.paidBreakMaxMinutes + rules.paidBreakToleranceMinutes)} de descanso la jornada sigue siendo continua: unos minutos de más al marcar el regreso no la vuelven discontinua.`,
  },
  ...(rules.overtimeWarningToleranceMinutes
    ? [
        {
          title: 'Tolerancia en los avisos de extra',
          text: `Un día con ${rules.overtimeWarningToleranceMinutes} min de extra o menos no dispara los avisos de extra de un día (menores, embarazo y lactancia) ni cuenta como día con extra. Esos minutos sí cuentan en el cálculo y en el pago estimado.`,
        },
      ]
    : []),
  {
    title: 'Pago de cada día trabajado',
    text: 'Cada día con registros paga un salario diario completo, aunque tenga menos horas que su límite. Los días incompletos solo salen como aviso.',
  },
  {
    title: 'Incidencias',
    text: 'Vacaciones, incapacidades, permisos y demás solo justifican el día: no cambian las horas ni el pago estimado.',
  },
];
