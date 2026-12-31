import { Bar, CartesianGrid, ComposedChart, Rectangle, ResponsiveContainer, Scatter, Tooltip, XAxis, YAxis } from 'recharts';
import type { TSummaryDay } from '@/schemas/workday/daily-summary/daily-summary.schemas';
import { formatLocalWeekDay } from '@/utils/formatDate';
import { ChartLegend } from '../charts/ChartLegend';
import { ChartTooltip } from '../charts/ChartTooltip';
import {
  AXIS_PROPS,
  BAR_SIZE,
  CHART_HEIGHT,
  CHART_MARGIN,
  GRID_PROPS,
  HOURS_SERIES,
  REFERENCE_COLOR,
  REFERENCE_LINE_PROPS,
  STACKED_BAR_PROPS,
  TOOLTIP_CURSOR,
  barRadius,
  formatHourTick,
  formatHoursLabel,
  getHourTicks,
  type THoursSeriesKey,
} from '../charts/chartStyles';

const SERIES_KEYS: THoursSeriesKey[] = ['ordinary', 'double', 'triple', 'restDay'];

type TChartRow = Record<THoursSeriesKey, number> & { date: string; label: string; limit: number | null; top: THoursSeriesKey | null };

const toRow = (day: TSummaryDay): TChartRow => {
  // El descanso trabajado no entra a ordinarias ni extra: sus horas van en su propia serie.
  const values: Record<THoursSeriesKey, number> = day.isRestDayWorked
    ? { ordinary: 0, double: 0, triple: 0, restDay: day.workedMinutes }
    : { ordinary: day.ordinaryMinutes, double: day.doubleOvertimeMinutes, triple: day.tripleOvertimeMinutes, restDay: 0 };
  const top = [...SERIES_KEYS].reverse().find((key) => values[key] > 0) ?? null;
  // Un día sin horas no tiene tipo de jornada: sin raya de límite.
  const limit = top === null ? null : day.maxDailyMinutes;
  return { ...values, date: day.localDate, label: formatLocalWeekDay(day.localDate).split(' ').slice(0, 2).join(' '), limit, top };
};

// Horas de cada día apiladas (ordinarias, dobles, triples o descanso trabajado), con el límite diario de su tipo de jornada.
export const WeekHoursChart = ({ days }: { days: TSummaryDay[] }) => {
  const rows = days.map(toRow);
  const keys = SERIES_KEYS.filter((key) => key !== 'restDay' || rows.some((row) => row.restDay > 0));
  const ticks = getHourTicks(Math.max(...rows.map((row) => row.ordinary + row.double + row.triple + row.restDay)), 720);

  if (rows.every((row) => row.top === null)) {
    return <p className="text-xs text-secondary lg:text-sm">Sin horas registradas esta semana.</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      <ChartLegend items={[...keys.map((key) => HOURS_SERIES[key]), { name: 'Límite diario', color: REFERENCE_COLOR, variant: 'line' }]} />
      <div role="img" aria-label="Horas por día de la semana. El detalle está en la tabla Día por día.">
        <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
          <ComposedChart data={rows} margin={CHART_MARGIN}>
            <CartesianGrid {...GRID_PROPS} />
            <XAxis dataKey="label" {...AXIS_PROPS} />
            <YAxis domain={[0, ticks[ticks.length - 1]]} ticks={ticks} tickFormatter={formatHourTick} {...AXIS_PROPS} />
            <Tooltip
              cursor={TOOLTIP_CURSOR}
              content={
                <ChartTooltip
                  format={formatHoursLabel}
                  labelFormat={(label) => {
                    const row = rows.find((item) => item.label === label);
                    if (!row) return String(label);
                    return row.limit === null ? formatLocalWeekDay(row.date) : `${formatLocalWeekDay(row.date)} · límite ${formatHoursLabel(row.limit)}`;
                  }}
                  showTotal
                />
              }
            />
            {keys.map((key) => (
              <Bar
                key={key}
                dataKey={key}
                name={HOURS_SERIES[key].name}
                fill={HOURS_SERIES[key].color}
                stackId="hours"
                {...STACKED_BAR_PROPS}
                shape={(props: { payload?: TChartRow }) => <Rectangle {...props} radius={barRadius(props.payload?.top === key)} />}
              />
            ))}
            <Scatter
              dataKey="limit"
              tooltipType="none"
              isAnimationActive={false}
              shape={({ cx, cy, payload }: { cx?: number; cy?: number; payload?: TChartRow }) =>
                payload?.limit == null || cx === undefined || cy === undefined ? (
                  <g />
                ) : (
                  <line
                    x1={cx - BAR_SIZE / 2 - 4}
                    x2={cx + BAR_SIZE / 2 + 4}
                    y1={cy}
                    y2={cy}
                    {...REFERENCE_LINE_PROPS}
                  />
                )
              }
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
