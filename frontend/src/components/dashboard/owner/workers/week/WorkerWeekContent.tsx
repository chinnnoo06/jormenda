import { useSearchParams } from 'react-router';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useGetWorkerWeekSummary } from '@/hooks/workday/daily-summary/useGetWorkerWeekSummary';
import { cn } from '@/utils/cn';
import { formatLocalDate } from '@/utils/formatDate';
import { WarningsLegend } from '@/components/dashboard/legal/WarningsLegend';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { WarningMessages } from '@/components/dashboard/warnings/WarningMessages';
import { WeekHoursChart } from '@/components/dashboard/week/WeekHoursChart';
import { WeekNavigator } from '@/components/dashboard/week/WeekNavigator';
import { WeekSummaryTable } from '@/components/dashboard/week/WeekSummaryTable';
import { EstimatedPayCard } from './EstimatedPayCard';

// La semana de la empresa (?semana= con su primer día; sin él, la semana en curso).
export const WorkerWeekContent = ({ workerId }: { workerId: string }) => {
  const [params, setParams] = useSearchParams();
  const { data: summary, isPlaceholderData } = useGetWorkerWeekSummary({ workerId, weekStart: params.get('semana') ?? undefined });

  const goToWeek = (weekStart?: string) => setParams(weekStart ? { semana: weekStart } : {});

  if (summary === undefined) return <TableSkeleton toolbar={false} rows={7} columns={7} />;

  if (summary === null) {
    return (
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
    );
  }

  const { week, warnings } = summary;
  const { previousStartDate, nextStartDate } = week;

  return (
    <PageContent className={cn('transition-opacity duration-300', isPlaceholderData && 'opacity-60')}>
      <WeekNavigator
        label={`${formatLocalDate(week.startDate)} al ${formatLocalDate(week.endDate)}`}
        caption={week.isCurrent ? 'En curso' : week.lengthDays < 7 ? `Semana corta de ${week.lengthDays} días` : undefined}
        onPrevious={previousStartDate ? () => goToWeek(previousStartDate) : undefined}
        onNext={nextStartDate ? () => goToWeek(nextStartDate) : undefined}
      />
      <Card title="Horas por día" description="La línea punteada es el límite de horas ordinarias de cada día, según su tipo de jornada.">
        <WeekHoursChart days={summary.days} />
      </Card>
      <Card title="Día por día" description="Las horas extra se calculan con los topes de esta semana." flush>
        <WeekSummaryTable days={summary.days} totals={summary.totals} limits={summary.limits} />
      </Card>
      <div className="flex flex-col gap-4 lg:flex-row">
        <Card className="min-w-0 lg:w-4/7" title="Avisos de la semana" footer={<WarningsLegend />} flush={warnings.length > 0}>
          {warnings.length > 0 ? <WarningMessages warnings={warnings} /> : <p className="text-xs text-secondary lg:text-sm">Sin avisos esta semana.</p>}
        </Card>
        <EstimatedPayCard workerId={workerId} weekStartDate={week.startDate} pay={summary.pay} />
      </div>
    </PageContent>
  );
};
