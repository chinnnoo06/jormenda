/**
 * Cifras y fechas legales, cotejadas el 22 dic 2026 con el DOF del 16 dic 2026 (código 5807804)
 * y con el texto vigente de la LFT (arts. 59, 66, 68, 71, 73, 74, 75 y 132).
 */
export const SIZES = [
  { id: '251', slug: 'mas-de-250', label: '251 o más', date: '1 de mayo de 2027', note: 'Son las primeras empresas obligadas.' },
  { id: '51', slug: '51-a-250', label: '51 a 250', date: '1 de enero de 2029', note: 'Hay tiempo para prepararse, pero las horas extra ya tienes que poder comprobarlas.' },
  { id: '11', slug: '11-a-50', label: '11 a 50', date: '1 de enero de 2030', note: 'Hay tiempo para prepararse, pero las horas extra ya tienes que poder comprobarlas.' },
  { id: '1', slug: 'hasta-10', label: 'Hasta 10', date: 'Registro voluntario', voluntary: true, note: 'Los centros de trabajo de 1 a 10 personas están exceptuados. Siguen vigentes los límites de jornada y el pago de horas extra.' },
];

export const WEEK = [
  { year: 2026, hours: 48, extra: 9 },
  { year: 2027, hours: 46, extra: 9 },
  { year: 2028, hours: 44, extra: 10 },
  { year: 2029, hours: 42, extra: 11 },
  { year: 2030, hours: 40, extra: 12 },
];

export const EXCEPTIONS = 'También hay excepciones por actividad, como el autotransporte, el trabajo del hogar y el personal de confianza. Pueden llevar el registro de forma voluntaria.';

export const SOURCE_STPS = 'Fuente: disposiciones de la STPS, DOF, 16 de diciembre de 2026.';

export const SOURCE_LFT = 'Fuente: reforma a la LFT, DOF, 1 de mayo de 2026.';

/** Horas triples que la ley admite a la semana después del tope de dobles (art. 68). */
export const TRIPLE_MAX = 4;

// Las cifras de la calculadora de horas extra (jornada diurna), las mismas que usa Jormenda: límite diario (art. 61), máximos
// por día y días con extra (arts. 66 y 68) y la tolerancia de los avisos de un día (decisión de producto, 15 min).
export const OVERTIME_RULES = { dailyLimit: 8, dayExtraMax: 4, dayTotalMax: 12, extraDaysMax: 4, warningTolerance: 0.25 };

export const WEEK_DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

/** Descansos obligatorios de 2027 (art. 74 de la LFT), con el mes desde 1. */
export const HOLIDAYS_2027: { month: number; day: number; name: string; why?: string }[] = [
  { month: 1, day: 1, name: 'Año Nuevo' },
  { month: 2, day: 1, name: 'Día de la Constitución', why: 'Primer lunes de febrero, por el 5 de febrero' },
  { month: 3, day: 15, name: 'Natalicio de Benito Juárez', why: 'Tercer lunes de marzo, por el 21 de marzo' },
  { month: 5, day: 1, name: 'Día del Trabajo' },
  { month: 9, day: 16, name: 'Día de la Independencia' },
  { month: 11, day: 15, name: 'Día de la Revolución', why: 'Tercer lunes de noviembre, por el 20 de noviembre' },
  { month: 12, day: 25, name: 'Navidad' },
];

export const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

export const WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
