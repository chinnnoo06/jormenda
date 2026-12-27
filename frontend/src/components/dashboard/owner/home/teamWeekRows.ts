import type { TTeamHours } from '@/schemas/workday/daily-summary/daily-summary.response.schemas';
import type { THoursSeriesKey } from '@/components/dashboard/charts/chartStyles';

export const TEAM_SERIES_KEYS: THoursSeriesKey[] = ['ordinary', 'double', 'triple', 'restDay'];

export type TTeamChartValues = Record<THoursSeriesKey, number> & { top: THoursSeriesKey | null };

// Las horas de un día o de una persona en las series de las gráficas; `top` es el último segmento con horas (lleva la esquina).
export const toTeamValues = (hours: TTeamHours): TTeamChartValues => {
  const values: Record<THoursSeriesKey, number> = {
    ordinary: hours.ordinaryMinutes,
    double: hours.doubleOvertimeMinutes,
    triple: hours.tripleOvertimeMinutes,
    restDay: hours.restDayWorkedMinutes,
  };
  return { ...values, top: [...TEAM_SERIES_KEYS].reverse().find((key) => values[key] > 0) ?? null };
};

export const totalOf = (values: Record<THoursSeriesKey, number>) => values.ordinary + values.double + values.triple + values.restDay;
