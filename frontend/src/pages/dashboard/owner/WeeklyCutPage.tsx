import { useSearchParams } from 'react-router';
import { HiOutlineArrowRight, HiOutlineArrowTrendingUp, HiOutlineBanknotes, HiOutlineClock, HiOutlineUserGroup, HiOutlineUsers } from 'react-icons/hi2';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { StatCard } from '@/components/dashboard/ui/data-display/StatCard';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { ProgressBar } from '@/components/dashboard/ui/feedback/ProgressBar';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { WeekNavigator } from '@/components/dashboard/week/WeekNavigator';
import { WeeklySalariesForm } from '@/components/dashboard/owner/weekly-cut/WeeklySalariesForm';
import { OvertimeTrendChart } from '@/components/dashboard/owner/weekly-cut/OvertimeTrendChart';
import { useGetWeeklyClose } from '@/hooks/workday/weekly-salary/useGetWeeklyClose';
import { useGetWeeklyCloseWorkers } from '@/hooks/workday/weekly-salary/useGetWeeklyCloseWorkers';
import { useSearch } from '@/hooks/dashboard/useSearch';
import { useUrlFilter, type TUrlFilterOption } from '@/hooks/dashboard/useUrlFilter';
import { cn } from '@/utils/cn';
import { formatLocalDate } from '@/utils/formatDate';
import { formatMinutes } from '@/utils/formatHours';
import { formatMoney } from '@/utils/formatMoney';

const TITLE = 'Corte semanal';
const DESCRIPTION = 'Horas de toda tu gente en la semana y su salario diario. Con eso calculamos el pago estimado.';

const SALARY_OPTIONS: TUrlFilterOption<'missing'>[] = [{ value: 'missing', label: 'Falta salario', param: 'falta' }];

// /empresa/corte-semanal?semana=&salario=falta — por defecto, la última semana terminada. Dos consultas: el resumen
// (cifras y tendencia) y la lista paginada, con la búsqueda y el filtro en el backend. Los salarios van en
// WeeklySalariesForm (uno por semana: key).
export const WeeklyCutPage = () => {
  const [params, setParams] = useSearchParams();
  const { searchTerm, debouncedSearch, actions } = useSearch();
  const { value: salary, filter } = useUrlFilter({ id: 'salary', title: 'Salario', param: 'salario', options: SALARY_OPTIONS });
  const { data: close, isPlaceholderData } = useGetWeeklyClose({ weekStart: params.get('semana') ?? undefined });
  const list = useGetWeeklyCloseWorkers({ weekStart: close?.week.startDate, search: debouncedSearch, salary });

  // Cambia de semana sin perder el filtro de la URL.
  const goToWeek = (weekStart?: string) =>
    setParams((current) => {
      if (weekStart) current.set('semana', weekStart);
      else current.delete('semana');
      return current;
    });

  if (close === undefined || (close && close.totals.workers > 0 && list.isPending)) {
    return (
      <>
        <PageHeading title={TITLE} description={DESCRIPTION} />
        <PageContent>
          <DashboardSkeleton />
        </PageContent>
      </>
    );
  }

  if (close === null) {
    return (
      <>
        <PageHeading title={TITLE} description={DESCRIPTION} />
        <PageContent>
          <Card>
            <EmptyState
              title="No encontramos esa semana"
              action={
                <ActionButton variant="outline" onClick={() => goToWeek()}>
                  Ir a la última semana terminada
                  <HiOutlineArrowRight aria-hidden />
                </ActionButton>
              }
            >
              La fecha no es el primer día de una semana de tu empresa, o esa semana todavía no empieza.
            </EmptyState>
          </Card>
        </PageContent>
      </>
    );
  }

  const { week, totals, legend, overtimeTrend } = close;
  const { previousStartDate, nextStartDate } = week;
  const allCaptured = totals.capturedSalaries === totals.workers;

  return (
    <>
      <PageHeading
        title={TITLE}
        description={DESCRIPTION}
        actions={
          <WeekNavigator
            label={`${formatLocalDate(week.startDate)} al ${formatLocalDate(week.endDate)}`}
            caption={week.isCurrent ? 'En curso' : week.lengthDays < 7 ? `Semana corta de ${week.lengthDays} días` : undefined}
            onPrevious={previousStartDate ? () => goToWeek(previousStartDate) : undefined}
            onNext={nextStartDate ? () => goToWeek(nextStartDate) : undefined}
          />
        }
      />
      <PageContent className={cn('transition-opacity duration-300', isPlaceholderData && 'opacity-60')}>
        {week.isCurrent && (
          <Notice title="La semana todavía no termina" tone="neutral">
            Las horas pueden cambiar hasta el último día. Puedes capturar los salarios desde ahora.
          </Notice>
        )}

        {totals.workers === 0 ? (
          <Card>
            <EmptyState title="Nadie tiene horas esta semana" icon={<HiOutlineUsers />}>
              Cuando tu gente marque su jornada y se cierre el día, aquí aparecerán sus horas para capturar el salario.
            </EmptyState>
          </Card>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Pago estimado"
                value={<span className="tabular-nums">{formatMoney(totals.payTotalCents)}</span>}
                caption={`${totals.workers} trabajadores con horas`}
                icon={<HiOutlineBanknotes />}
                hint="Suma de los trabajadores con salario capturado. Estimado bruto."
              />
              <StatCard
                label="Ordinarias"
                value={<span className="tabular-nums">{formatMinutes(totals.ordinaryMinutes)} h</span>}
                caption="suma de la plantilla"
                icon={<HiOutlineClock />}
                hint="Horas dentro de la jornada legal de cada trabajador."
              />
              <StatCard
                label="Extra"
                value={<span className="tabular-nums">{formatMinutes(totals.doubleOvertimeMinutes + totals.tripleOvertimeMinutes)} h</span>}
                caption={`${formatMinutes(totals.doubleOvertimeMinutes)} h dobles · ${formatMinutes(totals.tripleOvertimeMinutes)} h triples`}
                icon={<HiOutlineArrowTrendingUp />}
                hint="Dobles: las primeras extra de cada trabajador, hasta el tope del año. Triples: las que pasan de ese tope (art. 68 LFT)."
              />
              <StatCard
                label="Salarios capturados"
                value={<span className="tabular-nums">{`${totals.capturedSalaries} de ${totals.workers}`}</span>}
                caption={<ProgressBar value={(totals.capturedSalaries / totals.workers) * 100} tone={allCaptured ? 'active' : 'brand'} label="Salarios capturados" />}
                highlight={!allCaptured}
                icon={<HiOutlineUserGroup />}
                hint="Trabajadores con salario guardado esta semana. Sin salario no se calcula su pago estimado."
              />
            </div>

            <WeeklySalariesForm
              key={week.startDate}
              weekStartDate={week.startDate}
              workers={list.workers}
              legend={legend}
              search={{ value: searchTerm, onChange: actions.setSearchTerm, placeholder: 'Buscar por nombre, usuario o número…' }}
              filter={filter}
              pagination={{ hasMore: list.hasNextPage, loadingMore: list.isFetchingNextPage, onLoadMore: () => list.fetchNextPage(), totalCount: list.totalCount }}
              refreshing={list.isPlaceholderData}
              filtered={!!debouncedSearch || !!salary}
            />
          </>
        )}

        <Card title="Horas extra por semana" description="Las últimas 8 semanas de toda la plantilla, para ver si van subiendo.">
          <OvertimeTrendChart weeks={overtimeTrend} />
        </Card>
      </PageContent>
    </>
  );
};
