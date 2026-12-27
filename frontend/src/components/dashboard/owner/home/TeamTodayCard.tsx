import type { TWorkerToday } from '@/schemas/workday/time-record/time-record.response.schemas';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { DataTable, type TDataTablePagination } from '@/components/dashboard/ui/table/DataTable';
import type { TDataTableFilter } from '@/components/dashboard/ui/table/DataTableFacetedFilter';
import type { TDataTableSearch } from '@/components/dashboard/ui/table/DataTableToolbar';
import { TEAM_TODAY_COLUMNS } from './teamTodayColumns';

type TTeamTodayCardProps = {
  workers: TWorkerToday[];
  search: TDataTableSearch;
  filter: TDataTableFilter;
  pagination: TDataTablePagination;
  refreshing: boolean;
  filtered: boolean;
};

// GET /workers/today llega paginado, como la lista de trabajadores: la búsqueda y el estado los resuelve el backend.
export const TeamTodayCard = ({ workers, search, filter, pagination, refreshing, filtered }: TTeamTodayCardProps) => (
  <Card title="Tu gente hoy" description="Estado, desde qué hora y horas de hoy contra el límite del día de cada quien.">
    <DataTable
      columns={TEAM_TODAY_COLUMNS}
      data={workers}
      search={search}
      filters={[filter]}
      pagination={pagination}
      refreshing={refreshing}
      emptyText={filtered ? 'Ningún trabajador coincide con la búsqueda.' : 'Todavía no tienes trabajadores activos.'}
    />
  </Card>
);
