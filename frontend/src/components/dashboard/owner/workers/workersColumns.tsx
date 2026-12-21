import type { ColumnDef } from '@tanstack/react-table';
import { Link2, RotateCcw, UserMinus, UserPen } from 'lucide-react';
import type { TWorker } from '@/types/worker';
import { DataTableColumnHeader } from '../../ui/table/DataTableColumnHeader';
import { ActionMenu } from '../../ui/navigation/ActionMenu';
import { Checkbox } from '../../ui/form/Checkbox';
import { Badge } from '../../ui/data-display/Badge';
import { WorkerIdentity } from '../../workers/WorkerIdentity';
import { CONDITION } from '@/utils/data/dashboard/workerLabels';

type TWorkerActions = {
  readOnly: boolean;
  onEdit: (worker: TWorker) => void;
  onResetAccess: (worker: TWorker) => void;
  onDeactivate: (worker: TWorker) => void;
  onReactivate: (worker: TWorker) => void;
};

const filterIn = (row: { getValue: (id: string) => unknown }, id: string, value: string[]) => value.includes(String(row.getValue(id)));

// Columnas de la tabla de trabajadores (como la tabla de usuarios de la referencia).
export const getWorkersColumns = ({ readOnly, onEdit, onResetAccess, onDeactivate, onReactivate }: TWorkerActions): ColumnDef<TWorker>[] => [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox checked={table.getIsAllPageRowsSelected()} onChange={(event) => table.toggleAllPageRowsSelected(event.target.checked)}>
        <span className="sr-only">Elegir todos</span>
      </Checkbox>
    ),
    cell: ({ row }) => (
      <Checkbox checked={row.getIsSelected()} onChange={(event) => row.toggleSelected(event.target.checked)}>
        <span className="sr-only">Elegir trabajador</span>
      </Checkbox>
    ),
    meta: { className: 'w-10' },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Trabajador" />,
    cell: ({ row }) => <WorkerIdentity name={row.original.name} initials={row.original.initials} detail={row.original.phone} href={`/empresa/trabajadores/${row.original.id}`} />,
    enableHiding: false,
  },
  {
    accessorKey: 'employeeNumber',
    header: ({ column }) => <DataTableColumnHeader column={column} title="No. empleado" />,
    cell: ({ row }) => <span className="cifra text-muted-foreground">{row.original.employeeNumber}</span>,
    meta: { title: 'No. empleado', className: 'max-md:hidden' },
  },
  {
    accessorKey: 'position',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Puesto" />,
    meta: { title: 'Puesto', className: 'max-lg:hidden' },
  },
  {
    id: 'status',
    accessorFn: (worker) => (worker.status === 'active' ? 'Activo' : 'De baja'),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => (row.original.status === 'active' ? <Badge tone="active">Activo</Badge> : <Badge tone="muted">De baja</Badge>),
    filterFn: filterIn,
    meta: { title: 'Estado' },
  },
  {
    id: 'account',
    accessorFn: (worker) => (worker.accountActivated ? 'Activada' : 'Sin activar'),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Cuenta" />,
    cell: ({ row }) => (row.original.accountActivated ? <Badge tone="active">Activada</Badge> : <Badge tone="alert">Sin activar</Badge>),
    filterFn: filterIn,
    meta: { title: 'Cuenta', className: 'max-sm:hidden' },
  },
  {
    id: 'tags',
    accessorFn: (worker) => [worker.age < 18 ? 'Menor de edad' : '', worker.condition ? CONDITION[worker.condition] : ''].filter(Boolean).join(', '),
    header: 'Etiquetas',
    cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">
        {row.original.age < 18 && <Badge tone="alert">Menor de edad</Badge>}
        {row.original.condition && <Badge tone="primary">{CONDITION[row.original.condition]}</Badge>}
      </div>
    ),
    enableSorting: false,
    meta: { title: 'Etiquetas', className: 'max-xl:hidden' },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const worker = row.original;
      return (
        <ActionMenu
          label={`Acciones para ${worker.name}`}
          items={
            worker.status === 'inactive'
              ? [{ label: 'Reactivar', icon: <RotateCcw />, disabled: readOnly, onSelect: () => onReactivate(worker) }]
              : [
                  { label: 'Editar datos', icon: <UserPen />, disabled: readOnly, onSelect: () => onEdit(worker) },
                  { label: worker.accountActivated ? 'Restablecer acceso' : 'Enlace de activación', icon: <Link2 />, disabled: readOnly, onSelect: () => onResetAccess(worker) },
                  { label: 'Dar de baja', icon: <UserMinus />, tone: 'danger', disabled: readOnly, onSelect: () => onDeactivate(worker) },
                ]
          }
        />
      );
    },
    meta: { className: 'w-12 text-right' },
  },
];
