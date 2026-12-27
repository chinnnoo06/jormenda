import { Bar, BarChart, CartesianGrid, Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { TTeamWeekHoursResponse } from '@/schemas/workday/daily-summary/daily-summary.response.schemas';
import { formatLocalWeekDay } from '@/utils/formatDate';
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
  type THoursSeriesKey,
} from '@/components/dashboard/charts/chartStyles';
import { toTeamValues, totalOf, type TTeamChartValues } from './teamWeekRows';

type TTeamWeekDaysChartProps = {
  days: TTeamWeekHoursResponse['days'];
  keys: THoursSeriesKey[];
};

type TChartRow = TTeamChartValues & { date: string; label: string };

// Horas de toda la plantilla por día, apiladas por tipo.
export const TeamWeekDaysChart = ({ days, keys }: TTeamWeekDaysChartProps) => {
  const rows: TChartRow[] = days.map((day) => ({
    ...toTeamValues(day),
    date: day.localDate,
    label: formatLocalWeekDay(day.localDate).split(' ').slice(0, 2).join(' '),
  }));
  const ticks = getHourTicks(Math.max(...rows.map(totalOf)));

  return (
    <div role="img" aria-label="Horas de la plantilla por día de la semana.">
      <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
        <BarChart data={rows} margin={CHART_MARGIN}>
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
                  return row ? formatLocalWeekDay(row.date) : String(label);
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
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
