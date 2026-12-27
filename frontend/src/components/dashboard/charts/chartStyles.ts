import { formatMinutes } from '@/utils/formatHours';

// Estilo único de las gráficas del panel: colores de cada serie, medidas, ejes y escalas.
// Toda gráfica nueva (barras, áreas, líneas) sale de aquí para que todas se vean iguales.

// Series de horas: siempre con este nombre, este color y este orden (de abajo hacia arriba al apilar).
export const HOURS_SERIES = {
  ordinary: { name: 'Ordinarias', color: 'var(--color-chart-1)' },
  double: { name: 'Extra dobles', color: 'var(--color-chart-2)' },
  triple: { name: 'Extra triples', color: 'var(--color-chart-3)' },
  restDay: { name: 'Descanso trabajado', color: 'var(--color-chart-4)' },
} as const;

export type THoursSeriesKey = keyof typeof HOURS_SERIES;

export const CHART_HEIGHT = 240;
export const CHART_MARGIN = { top: 8, right: 0, bottom: 0, left: -12 };
export const BAR_SIZE = 40;

// Ejes sin línea ni marcas, con el texto en secondary; cuadrícula solo horizontal en line.
export const AXIS_PROPS = { tick: { fill: 'var(--color-secondary)', fontSize: 12 }, tickLine: false, axisLine: false } as const;
export const GRID_PROPS = { vertical: false, stroke: 'var(--color-line)' } as const;
export const TOOLTIP_CURSOR = { fill: 'var(--color-surface)' };

// Referencia (límite diario, tope semanal): raya punteada en secondary, igual en la gráfica y en su leyenda.
export const REFERENCE_COLOR = 'var(--color-secondary)';
export const REFERENCE_LINE_PROPS = { stroke: REFERENCE_COLOR, strokeWidth: 2, strokeDasharray: '4 3' } as const;

// Segmento de una barra apilada: 2 px de separación (borde del color de la tarjeta) y sin animación de entrada.
export const STACKED_BAR_PROPS = { stroke: 'var(--color-card)', strokeWidth: 2, barSize: BAR_SIZE, isAnimationActive: false } as const;

// Esquina de 4 px solo arriba del segmento superior de cada barra.
export const barRadius = (isTop: boolean): [number, number, number, number] | number => (isTop ? [4, 4, 0, 0] : 0);

// Barras horizontales (una por persona): más delgadas para que quepan muchas y la esquina al final, a la derecha.
export const HORIZONTAL_BAR_SIZE = 20;
export const HORIZONTAL_ROW_HEIGHT = 36;
export const HORIZONTAL_CHART_MARGIN = { top: 0, right: 8, bottom: 0, left: 0 };
// Cuadrícula solo vertical: las marcas de horas van en el eje X.
export const HORIZONTAL_GRID_PROPS = { horizontal: false, stroke: 'var(--color-line)' } as const;
// Ancho del eje con los nombres y alto del eje de horas (para calcular el alto de la gráfica).
export const HORIZONTAL_NAME_WIDTH = 120;
export const HORIZONTAL_AXIS_HEIGHT = 32;
export const barRadiusRight = (isEnd: boolean): [number, number, number, number] | number => (isEnd ? [0, 4, 4, 0] : 0);

export const formatHoursLabel = (minutes: number) => `${formatMinutes(minutes)} h`;

const HOUR_STEPS = [1, 2, 4, 5, 10, 20, 40, 50, 100, 200];
const MAX_TICKS = 5;

// Marcas del eje Y en horas redondas (en minutos), con el paso más chico que deje 5 marcas o menos arriba del 0.
// `minMinutes` fija un alto mínimo (p. ej. 12 h para un día) para que una semana corta no se vea enorme.
export const getHourTicks = (maxMinutes: number, minMinutes = 60) => {
  const top = Math.max(maxMinutes, minMinutes);
  const step = (HOUR_STEPS.find((hours) => Math.ceil(top / (hours * 60)) <= MAX_TICKS) ?? HOUR_STEPS[HOUR_STEPS.length - 1]) * 60;
  return Array.from({ length: Math.ceil(top / step) + 1 }, (_, index) => index * step);
};

export const formatHourTick = (minutes: number) => `${minutes / 60} h`;
