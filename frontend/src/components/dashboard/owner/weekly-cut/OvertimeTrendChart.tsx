import { HiOutlineArrowTrendingDown, HiOutlineArrowTrendingUp, HiOutlineMinus } from 'react-icons/hi2';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { Bar, BarChart, CartesianGrid, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { TOvertimeTrendWeek } from '@/schemas/workday/weekly-salary/weekly-salary.response.schemas';
import { cn } from '@/utils/cn';
import { formatLocalDate } from '@/utils/formatDate';
import { ChartLegend } from '@/components/dashboard/charts/ChartLegend';
import { ChartTooltip } from '@/components/dashboard/charts/ChartTooltip';
import {
  AXIS_PROPS,
  CHART_HEIGHT,
  CHART_MARGIN,
  GRID_PROPS,
  HOURS_SERIES,
  STACKED_BAR_PROPS,
  TOOLTIP_CURSOR,
  barRadius,
  formatHourTick,
  formatHoursLabel,
  getHourTicks,
} from '@/components/dashboard/charts/chartStyles';

const SERIES_KEYS = ['double', 'triple'] as const;

type TChartRow = { label: string; range: string; double: number; triple: number };

// «2027-01-04» → «4 ene».
const shortDate = (date: string) => formatLocalDate(date).split(' ').slice(0, 2).join(' ');

const toRow = (week: TOvertimeTrendWeek): TChartRow => ({
  label: shortDate(week.startDate),
  range: `${shortDate(week.startDate)} al ${formatLocalDate(week.endDate)}`,
  double: week.doubleOvertimeMinutes,
  triple: week.tripleOvertimeMinutes,
});

const total = (row: TChartRow) => row.double + row.triple;

// Más extra que la semana anterior es lo que hay que mirar (warning); menos, va bien (success).
const CHANGE = {
  up: { icon: HiOutlineArrowTrendingUp, color: 'text-warning', text: 'más que la semana anterior' },
  down: { icon: HiOutlineArrowTrendingDown, color: 'text-success', text: 'menos que la semana anterior' },
  same: { icon: HiOutlineMinus, color: 'text-secondary', text: 'igual que la semana anterior' },
} as const;

// Horas extra de toda la plantilla en las 8 semanas que terminan en la elegida: dobles y triples apiladas.
export const OvertimeTrendChart = ({ weeks }: { weeks: TOvertimeTrendWeek[] }) => {
  const rows = weeks.map(toRow);
  const last = rows.at(-1);
  const previous = rows.at(-2);

  if (!last || rows.every((row) => total(row) === 0)) {
    return (
      <EmptyState title="Sin horas extra" icon={<HiOutlineArrowTrendingUp aria-hidden />}>
        Nadie hizo horas extra en estas 8 semanas.
      </EmptyState>
    );
  }

  const ticks = getHourTicks(Math.max(...rows.map(total)));
  const difference = previous ? total(last) - total(previous) : 0;
  const change = CHANGE[difference > 0 ? 'up' : difference < 0 ? 'down' : 'same'];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="tabular-nums text-xl font-bold lg:text-2xl">{formatHoursLabel(total(last))}</p>
        {previous && (
          <p className="flex items-center gap-2 text-xs text-secondary lg:text-sm">
            <change.icon className={cn('size-4 shrink-0 lg:size-4.5', change.color)} aria-hidden />
            {difference !== 0 && <span className="tabular-nums font-medium text-main">{formatHoursLabel(Math.abs(difference))}</span>}
            {change.text}
          </p>
        )}
      </div>
      <ChartLegend items={SERIES_KEYS.map((key) => HOURS_SERIES[key])} />
      <div role="img" aria-label={`Horas extra de la plantilla por semana. Esta semana: ${formatHoursLabel(total(last))}.`}>
        <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
          <BarChart data={rows} margin={CHART_MARGIN}>
            <CartesianGrid {...GRID_PROPS} />
            <XAxis dataKey="label" {...AXIS_PROPS} />
            <YAxis domain={[0, ticks[ticks.length - 1]]} ticks={ticks} tickFormatter={formatHourTick} {...AXIS_PROPS} />
            <Tooltip
              cursor={TOOLTIP_CURSOR}
              content={<ChartTooltip format={formatHoursLabel} labelFormat={(label) => `Semana del ${rows.find((row) => row.label === label)?.range ?? label}`} showTotal />}
            />
            {SERIES_KEYS.map((key) => (
              <Bar
                key={key}
                dataKey={key}
                name={HOURS_SERIES[key].name}
                fill={HOURS_SERIES[key].color}
                stackId="overtime"
                {...STACKED_BAR_PROPS}
                // El segmento de arriba es triples si hay; si no, dobles.
                shape={(props: { payload?: TChartRow }) => {
                  const hasTriple = (props.payload?.triple ?? 0) > 0;
                  return <Rectangle {...props} radius={barRadius(key === 'triple' ? hasTriple : !hasTriple)} />;
                }}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
