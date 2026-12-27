import { useSearchParams } from 'react-router';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { WarningMessages } from '@/components/dashboard/warnings/WarningMessages';
import { WeekHoursChart } from '@/components/dashboard/week/WeekHoursChart';
import { WeekNavigator } from '@/components/dashboard/week/WeekNavigator';
import { WeekSummaryTable } from '@/components/dashboard/week/WeekSummaryTable';
import { OfflineUnavailable } from '@/components/dashboard/worker/offline/OfflineUnavailable';
import { useGetWeekSummary } from '@/hooks/workday/daily-summary/useGetWeekSummary';
import { cn } from '@/utils/cn';
import { formatLocalDate } from '@/utils/formatDate';

// /trabajador/semana?semana= (el primer día de una semana de su empresa; sin él, la semana en curso). Solo horas.
export const WorkerWeekPage = () => {
  const [params, setParams] = useSearchParams();
  const { data: summary, isPlaceholderData, fetchStatus } = useGetWeekSummary({ weekStart: params.get('semana') ?? undefined });

  const goToWeek = (weekStart?: string) => setParams(weekStart ? { semana: weekStart } : {});

  const heading = <PageHeading title="Tu semana" description="Tus horas día por día: ordinarias, extra dobles, extra triples y descansos." />;

  // Sin conexión, una semana que no se había abierto no tiene datos (o solo los de la anterior, como placeholder).
  if (fetchStatus === 'paused' && (summary === undefined || isPlaceholderData)) {
    return (
      <>
        {heading}
        <OfflineUnavailable
          action={
            params.get('semana') && (
              <ActionButton variant="outline" onClick={() => goToWeek()}>
                Ir a la semana en curso
                <HiOutlineArrowRight aria-hidden />
              </ActionButton>
            )
          }
        />
      </>
    );
  }
  if (summary === undefined) return <DashboardSkeleton />;

  if (summary === null) {
    return (
      <>
        {heading}
        <Card>
          <EmptyState
            title="No encontramos esa semana"
            action={
              <ActionButton variant="outline" onClick={() => goToWeek()}>
                Ir a la semana en curso
                <HiOutlineArrowRight aria-hidden />
              </ActionButton>
            }
          >
            La fecha no es el primer día de una semana de tu empresa, o esa semana todavía no empieza.
          </EmptyState>
        </Card>
      </>
    );
  }

  const { week, warnings } = summary;
  const { previousStartDate, nextStartDate } = week;

  return (
    <>
      {heading}
      <PageContent className={cn('transition-opacity duration-300', isPlaceholderData && 'opacity-60')}>
        <WeekNavigator
          label={`${formatLocalDate(week.startDate)} al ${formatLocalDate(week.endDate)}`}
          caption={week.isCurrent ? 'En curso' : week.lengthDays < 7 ? `Semana corta de ${week.lengthDays} días` : undefined}
          onPrevious={previousStartDate ? () => goToWeek(previousStartDate) : undefined}
          onNext={nextStartDate ? () => goToWeek(nextStartDate) : undefined}
        />
        <Card title="Horas por día" description="La línea punteada es tu límite de horas ordinarias de cada día, según el tipo de jornada de ese día.">
          <WeekHoursChart days={summary.days} />
        </Card>
        <Card title="Día por día" description="Las horas extra se cuentan con los topes de esta semana." flush>
          <WeekSummaryTable days={summary.days} totals={summary.totals} limits={summary.limits} />
        </Card>
        <Card title="Tus avisos de la semana" footer={<WarningsLegend />} flush={warnings.length > 0}>
          {warnings.length > 0 ? <WarningMessages warnings={warnings} /> : <p className="text-xs text-secondary lg:text-sm">Sin avisos esta semana.</p>}
        </Card>
      </PageContent>
    </>
  );
};
