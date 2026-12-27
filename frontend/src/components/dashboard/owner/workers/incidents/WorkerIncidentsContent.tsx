import { useSearchParams } from 'react-router';
import { useGetWorkerIncidents } from '@/hooks/workday/incident/useGetWorkerIncidents';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { cn } from '@/utils/cn';
import { todayIn } from '@/utils/formatDate';
import { WeekNavigator } from '@/components/dashboard/week/WeekNavigator';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { PageContent } from '@/components/dashboard/ui/layout/PageContent';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { CreateIncidentButton } from './create/CreateIncidentButton';
import { IncidentsHistory } from './IncidentsHistory';

type TWorkerIncidentsContentProps = {
  worker: TWorkerForOwner;
  companyTimeZone: string;
};

// Las incidencias de un año (?anio=), anuladas incluidas. Se puede ir al año siguiente: hay vacaciones programadas.
export const WorkerIncidentsContent = ({ worker, companyTimeZone }: TWorkerIncidentsContentProps) => {
  const [params, setParams] = useSearchParams();
  const currentYear = Number(todayIn(companyTimeZone).slice(0, 4));
  const hireYear = Number(worker.hireDate.slice(0, 4));
  // Un ?anio= que no es número o queda fuera de lo navegable regresa al año en curso.
  const yearParam = Number(params.get('anio'));
  const year = Number.isInteger(yearParam) && yearParam >= hireYear && yearParam <= currentYear + 1 ? yearParam : currentYear;

  const { data, isPlaceholderData } = useGetWorkerIncidents({ workerId: worker.publicId, from: `${year}-01-01`, to: `${year}-12-31` });

  return (
    <PageContent>
      <WeekNavigator
        unit="Año"
        label={String(year)}
        onPrevious={year > hireYear ? () => setParams({ anio: String(year - 1) }) : undefined}
        onNext={year <= currentYear ? () => setParams({ anio: String(year + 1) }) : undefined}
      />
      <Card
        title="Incidencias"
        description="Justifican días sin marcas: vacaciones, incapacidad, permisos… No cambian las horas ni el estimado. El trabajador las ve."
        flush={!!data && data.incidents.length > 0}
        action={<CreateIncidentButton worker={worker} />}
      >
        {data === undefined ? (
          <TableSkeleton toolbar={false} rows={3} columns={6} />
        ) : data.incidents.length === 0 ? (
          <EmptyState title={`Sin incidencias en ${year}`}>Registra vacaciones, incapacidades o permisos para justificar los días sin marcas.</EmptyState>
        ) : (
          <div className={cn('transition-opacity duration-300', isPlaceholderData && 'opacity-60')}>
            <IncidentsHistory workerId={worker.publicId} incidents={data.incidents} />
          </div>
        )}
      </Card>
    </PageContent>
  );
};
