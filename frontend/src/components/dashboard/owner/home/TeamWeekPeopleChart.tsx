import { Bar, BarChart, CartesianGrid, Rectangle, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { TTeamWeekHoursResponse } from '@/schemas/workday/daily-summary/daily-summary.response.schemas';
import { ChartTooltip } from '@/components/dashboard/charts/ChartTooltip';
import {
  AXIS_PROPS,
  CHART_HEIGHT,
  HORIZONTAL_AXIS_HEIGHT,
  HORIZONTAL_BAR_SIZE,
  HORIZONTAL_CHART_MARGIN,
  HORIZONTAL_GRID_PROPS,
  HORIZONTAL_NAME_WIDTH,
  HORIZONTAL_ROW_HEIGHT,
  HOURS_SERIES,
  REFERENCE_LINE_PROPS,
  STACKED_BAR_PROPS,
  TOOLTIP_CURSOR,
  barRadiusRight,
  formatHourTick,
  formatHoursLabel,
  getHourTicks,
  type THoursSeriesKey,
} from '@/components/dashboard/charts/chartStyles';
import { toTeamValues, totalOf, type TTeamChartValues } from './teamWeekRows';

type TTeamWeekPeopleChartProps = {
  workers: TTeamWeekHoursResponse['workers'];
  weeklyMaxMinutes: number;
  keys: THoursSeriesKey[];
};

type TChartRow = TTeamChartValues & { id: string; name: string };

const NAME_MAX_LENGTH = 16;

const shortName = (name: string) => (name.length > NAME_MAX_LENGTH ? `${name.slice(0, NAME_MAX_LENGTH - 1)}…` : name);

// Horas de cada persona en la semana (de más a menos), con el tope semanal de ordinarias como raya punteada.
// Con mucha gente la gráfica crece y la tarjeta la deja deslizar.
export const TeamWeekPeopleChart = ({ workers, weeklyMaxMinutes, keys }: TTeamWeekPeopleChartProps) => {
  const rows: TChartRow[] = workers.map((worker) => ({ ...toTeamValues(worker), id: worker.publicId, name: worker.fullName }));
  const ticks = getHourTicks(Math.max(...rows.map(totalOf), weeklyMaxMinutes));
  const height = Math.max(CHART_HEIGHT, rows.length * HORIZONTAL_ROW_HEIGHT + HORIZONTAL_AXIS_HEIGHT);

  return (
    <div role="img" aria-label="Horas de cada persona en la semana, con el tope semanal de ordinarias." className="scrollbar-thin max-h-96 overflow-y-auto">
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={rows} layout="vertical" margin={HORIZONTAL_CHART_MARGIN}>
          <CartesianGrid {...HORIZONTAL_GRID_PROPS} />
          <XAxis type="number" domain={[0, ticks[ticks.length - 1]]} ticks={ticks} tickFormatter={formatHourTick} {...AXIS_PROPS} />
          <YAxis type="category" dataKey="id" width={HORIZONTAL_NAME_WIDTH} tickFormatter={(id: string) => shortName(rows.find((row) => row.id === id)?.name ?? '')} {...AXIS_PROPS} />
          <Tooltip
            cursor={TOOLTIP_CURSOR}
            content={<ChartTooltip format={formatHoursLabel} labelFormat={(id) => rows.find((row) => row.id === id)?.name ?? ''} showTotal />}
          />
          {keys.map((key) => (
            <Bar
              key={key}
              dataKey={key}
              name={HOURS_SERIES[key].name}
              fill={HOURS_SERIES[key].color}
              stackId="hours"
              {...STACKED_BAR_PROPS}
              barSize={HORIZONTAL_BAR_SIZE}
              shape={(props: { payload?: TChartRow }) => <Rectangle {...props} radius={barRadiusRight(props.payload?.top === key)} />}
            />
          ))}
          <ReferenceLine x={weeklyMaxMinutes} {...REFERENCE_LINE_PROPS} ifOverflow="extendDomain" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
