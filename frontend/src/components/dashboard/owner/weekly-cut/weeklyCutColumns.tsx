import type { ColumnDef } from '@tanstack/react-table';
import { HiOutlineEye } from 'react-icons/hi2';
import type { TWeeklyCloseWorker } from '@/schemas/workday/weekly-salary/weekly-salary.response.schemas';
import { SUMMARY_DAY_FLAG } from '@/utils/data/dashboard/dailySummaryLabels';
import { WORKER_STATUS } from '@/utils/data/dashboard/workerLabels';
import { cn } from '@/utils/cn';
import { formatMinutes } from '@/utils/formatHours';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { DataTableColumnHeader } from '@/components/dashboard/ui/table/DataTableColumnHeader';
import { WorkerIdentity } from '@/components/dashboard/owner/workers/WorkerIdentity';
import { WeeklyEstimateCell } from './WeeklyEstimateCell';
import { WeeklyWageInput } from './WeeklyWageInput';

// Fila del corte: el trabajador más el primer día de la semana, para que «Ver semana» abra esa misma semana en su
// detalle. Su campo de salario en el formulario va por su publicId.
export type TWeeklyCutRow = TWeeklyCloseWorker & { weekStartDate: string };

type TMinutesKey = 'ordinaryMinutes' | 'doubleOvertimeMinutes' | 'tripleOvertimeMinutes' | 'breakMinutes';

const minutesColumn = (key: TMinutesKey, title: string): ColumnDef<TWeeklyCutRow> => ({
  accessorKey: key,
  header: ({ column }) => <DataTableColumnHeader column={column} title={title} className="justify-end" />,
  cell: ({ row }) => {
    const minutes = row.original[key];
    return <span className={cn('tabular-nums block text-right', minutes === 0 && 'text-secondary')}>{formatMinutes(minutes)}</span>;
  },
  meta: { title, thClassName: 'text-right' },
});

// Columnas del corte semanal: quién, cuántos días (con sus marcas), horas por tipo, salario diario y pago estimado.
export const WEEKLY_CUT_COLUMNS: ColumnDef<TWeeklyCutRow>[] = [
  {
    accessorKey: 'fullName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Trabajador" />,
    cell: ({ row }) => (
      <WorkerIdentity
        name={row.original.fullName}
        initials={getInitials(row.original.fullName)}
        avatar={getUploadUrl('workers', row.original.avatar)}
        detail={[row.original.position, row.original.employeeNumber && `No. ${row.original.employeeNumber}`].filter(Boolean).join(' · ') || undefined}
        href={`/empresa/trabajadores/${row.original.publicId}`}
      />
    ),
    enableHiding: false,
    meta: { title: 'Trabajador', card: 'title' },
  },
  {
    accessorKey: 'workedDays',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Días" />,
    cell: ({ row }) => {
      const { workedDays, needsReviewDays, restDayWorkedDays, isActive } = row.original;
      return (
        <div className="flex flex-wrap items-center gap-2">
          <span className="tabular-nums">{workedDays}</span>
          {!isActive && <Badge tone={WORKER_STATUS.inactive.tone}>{WORKER_STATUS.inactive.label}</Badge>}
          {needsReviewDays > 0 && <Badge tone={SUMMARY_DAY_FLAG.needsReview.tone}>{`${SUMMARY_DAY_FLAG.needsReview.label} (${needsReviewDays})`}</Badge>}
          {restDayWorkedDays > 0 && <Badge tone={SUMMARY_DAY_FLAG.restDayWorked.tone}>{`${SUMMARY_DAY_FLAG.restDayWorked.label} (${restDayWorkedDays})`}</Badge>}
        </div>
      );
    },
    meta: { title: 'Días' },
  },
  minutesColumn('ordinaryMinutes', 'Ordinarias'),
  minutesColumn('doubleOvertimeMinutes', 'Dobles'),
  minutesColumn('tripleOvertimeMinutes', 'Triples'),
  minutesColumn('breakMinutes', 'Descansos'),
  {
    id: 'wage',
    header: 'Salario diario',
    cell: ({ row }) => <WeeklyWageInput worker={row.original} />,
    enableSorting: false,
    meta: { title: 'Salario diario' },
  },
  {
    id: 'estimate',
    accessorKey: 'payTotalCents',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Pago estimado" className="justify-end" />,
    cell: ({ row }) => <WeeklyEstimateCell worker={row.original} />,
    meta: { title: 'Pago estimado', thClassName: 'text-right' },
  },
  {
    id: 'actions',
    cell: ({ row }) => (
      <LinkButton href={`/empresa/trabajadores/${row.original.publicId}/semana?semana=${row.original.weekStartDate}`} variant="outline" aria-label={`Ver la semana de ${row.original.fullName}`}>
        <HiOutlineEye aria-hidden />
        Ver semana
      </LinkButton>
    ),
    meta: { className: 'text-right', card: 'actions' },
  },
];
