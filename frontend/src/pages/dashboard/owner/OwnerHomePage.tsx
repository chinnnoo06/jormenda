import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useSearch } from '@/hooks/dashboard/useSearch';
import { useUrlFilter, type TUrlFilterOption } from '@/hooks/dashboard/useUrlFilter';
import { useGetWorkersToday } from '@/hooks/workday/time-record/useGetWorkersToday';
import { useGetWorkersTodayCounts } from '@/hooks/workday/time-record/useGetWorkersTodayCounts';
import { useGetWorkersTodayWarnings } from '@/hooks/workday/time-record/useGetWorkersTodayWarnings';
import { useGetCorrections } from '@/hooks/workday/correction/useGetCorrections';
import { useGetPendingCorrectionsCount } from '@/hooks/workday/correction/useGetPendingCorrectionsCount';
import { useGetTeamWeekHours } from '@/hooks/workday/daily-summary/useGetTeamWeekHours';
import type { TWorkdayState } from '@/schemas/workday/time-record/time-record.response.schemas';
import { capitalize } from '@/utils/dashboard/capitalize';
import { WORKDAY_STATE } from '@/utils/data/dashboard/punchLabels';
import { formatLocalDateLong, todayIn } from '@/utils/formatDate';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { PageHeading } from '@/components/dashboard/ui/layout/PageHeading';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { TeamStatCards } from '@/components/dashboard/owner/home/TeamStatCards';
import { PendingCorrectionsCard } from '@/components/dashboard/owner/home/PendingCorrectionsCard';
import { TodayWarningsCard } from '@/components/dashboard/owner/home/TodayWarningsCard';
import { TeamTodayCard } from '@/components/dashboard/owner/home/TeamTodayCard';
import { TeamWeekCard } from '@/components/dashboard/owner/home/TeamWeekCard';

const STATE_OPTIONS: TUrlFilterOption<TWorkdayState>[] = [
  { value: 'working', label: WORKDAY_STATE.working.label, param: 'trabajando' },
  { value: 'on_break', label: WORKDAY_STATE.on_break.label, param: 'en-descanso' },
  { value: 'none', label: WORKDAY_STATE.none.label, param: 'fuera-de-turno' },
];

// /empresa/inicio — panel «ahora»: quién trabaja, quién descansa, horas de la semana y de hoy, solicitudes pendientes y avisos.
export const OwnerHomePage = () => {
  const { data: session } = useGetOwnerMe();
  const { searchTerm, debouncedSearch, actions } = useSearch();
  const { value: state, filter } = useUrlFilter({ id: 'state', title: 'Estado', param: 'estado', options: STATE_OPTIONS });

  const { data: counts } = useGetWorkersTodayCounts();
  const today = useGetWorkersToday({ search: debouncedSearch, state });
  const { data: todayWarnings } = useGetWorkersTodayWarnings();
  const pending = useGetCorrections({ status: 'pending' });
  // La misma consulta que el contador del menú: no hace otra petición.
  const { data: pendingCount = 0, isPending: isCountPending } = useGetPendingCorrectionsCount({ enabled: true });
  const { data: weekHours } = useGetTeamWeekHours();

  const date = session ? capitalize(formatLocalDateLong(todayIn(session.company.timeZone))) : '';

  return (
    <>
      <PageHeading
        title="Así va tu gente ahora"
        description={`${date}. Se actualiza cada minuto.`}
        actions={
          <LinkButton href="/empresa/corte-semanal">
            Ver corte semanal
            <HiOutlineArrowRight aria-hidden />
          </LinkButton>
        }
      />
      <PageContent>
        {!counts || today.isPending || !todayWarnings || pending.isPending || isCountPending || !weekHours ? (
          <DashboardSkeleton />
        ) : (
          <>
            <TeamStatCards counts={counts} pendingCorrections={pendingCount} />
            <TeamTodayCard
              workers={today.workers}
              search={{ value: searchTerm, onChange: actions.setSearchTerm, placeholder: 'Buscar por nombre, usuario o número…' }}
              filter={filter}
              pagination={{ hasMore: today.hasNextPage, loadingMore: today.isFetchingNextPage, onLoadMore: () => today.fetchNextPage(), totalCount: today.totalCount }}
              refreshing={today.isPlaceholderData}
              filtered={Boolean(debouncedSearch || state)}
            />
            <div className="flex flex-col gap-4 lg:flex-row">
              <PendingCorrectionsCard corrections={pending.corrections} totalCount={pendingCount} />
              <TodayWarningsCard warnings={todayWarnings.warnings} />
            </div>
            <TeamWeekCard data={weekHours} />
          </>
        )}
      </PageContent>
    </>
  );
};
