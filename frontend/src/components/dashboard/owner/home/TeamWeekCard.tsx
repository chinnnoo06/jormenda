import { useState } from 'react';
import { HiOutlineCalendarDays, HiOutlineUsers } from 'react-icons/hi2';
import type { TTeamWeekHoursResponse } from '@/schemas/workday/daily-summary/daily-summary.response.schemas';
import { formatLocalDate } from '@/utils/formatDate';
import { ChartLegend } from '@/components/dashboard/charts/ChartLegend';
import { HOURS_SERIES, REFERENCE_COLOR, formatHoursLabel } from '@/components/dashboard/charts/chartStyles';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { SegmentedControl } from '@/components/dashboard/ui/navigation/SegmentedControl';
import { TeamWeekDaysChart } from './TeamWeekDaysChart';
import { TeamWeekPeopleChart } from './TeamWeekPeopleChart';
import { TEAM_SERIES_KEYS, toTeamValues } from './teamWeekRows';

type TView = 'days' | 'people';

const VIEW_OPTIONS = [
  { value: 'days' as const, label: 'Por día', icon: HiOutlineCalendarDays },
  { value: 'people' as const, label: 'Por persona', icon: HiOutlineUsers },
];

// Horas de la plantilla en la semana en curso: por día o por persona (con el tope semanal). Solo días cerrados.
export const TeamWeekCard = ({ data }: { data: TTeamWeekHoursResponse }) => {
  const [view, setView] = useState<TView>('days');
  const { week, days, workers, weeklyOrdinaryMaxMinutes } = data;

  const totals = days.reduce(
    (sum, day) => {
      const values = toTeamValues(day);
      return { ordinary: sum.ordinary + values.ordinary, double: sum.double + values.double, triple: sum.triple + values.triple, restDay: sum.restDay + values.restDay };
    },
    { ordinary: 0, double: 0, triple: 0, restDay: 0 },
  );
  // Ordinarias siempre; las demás series solo si tienen horas, para no llenar la leyenda de ceros.
  const keys = TEAM_SERIES_KEYS.filter((key) => key === 'ordinary' || totals[key] > 0);
  const legend = keys.map((key) => ({ ...HOURS_SERIES[key], value: formatHoursLabel(totals[key]) }));

  return (
    <Card
      title="Horas de la plantilla esta semana"
      description={`${formatLocalDate(week.startDate)} al ${formatLocalDate(week.endDate)}. Solo días cerrados: una jornada abierta cuenta al marcar su salida.`}
      action={<SegmentedControl value={view} options={VIEW_OPTIONS} onChange={setView} label="Ver horas" size="sm" />}
    >
      {workers.length === 0 ? (
        <EmptyState title="Sin días cerrados esta semana" icon={<HiOutlineCalendarDays aria-hidden />}>
          Cada día aparece aquí cuando tu gente marca su salida.
        </EmptyState>
      ) : (
        <div className="flex flex-col gap-4">
          <ChartLegend
            items={view === 'people' ? [...legend, { name: 'Tope semanal', value: formatHoursLabel(weeklyOrdinaryMaxMinutes), color: REFERENCE_COLOR, variant: 'line' as const }] : legend}
          />
          {view === 'days' ? (
            <TeamWeekDaysChart days={days} keys={keys} />
          ) : (
            <TeamWeekPeopleChart workers={workers} weeklyMaxMinutes={weeklyOrdinaryMaxMinutes} keys={keys} />
          )}
        </div>
      )}
    </Card>
  );
};
