import type { ColumnDef } from '@tanstack/react-table';
import type { TDemoRequest } from '@/schemas/demo-request/demo-request.schemas';
import { DEMO_REQUEST_STATUS } from '@/utils/data/dashboard/demoRequestLabels';
import { formatDateTime, formatDay } from '@/utils/formatDate';
import { Badge } from '../../ui/data-display/Badge';
import { DataTableColumnHeader } from '../../ui/table/DataTableColumnHeader';

const getStatus = (demoRequest: TDemoRequest) => DEMO_REQUEST_STATUS[demoRequest.viewedAt ? 'viewed' : 'pending'];

// Columnas de las solicitudes de demo del admin. Solo consulta: no hay detalle ni acciones.
export const DEMO_REQUESTS_COLUMNS: ColumnDef<TDemoRequest>[] = [
  {
    accessorKey: 'fullName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Persona" />,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-medium">{row.original.fullName}</span>
        <span className="text-secondary">
          {row.original.email} · {row.original.phone}
        </span>
      </div>
    ),
    enableHiding: false,
    meta: { title: 'Persona', card: 'title' },
  },
  {
    accessorKey: 'companyName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Empresa" />,
    cell: ({ row }) => {
      const { companyName, industry, workersCount } = row.original;

      return (
        <div className="flex flex-col">
          <span>{companyName}</span>
          <span className="text-secondary">{[industry?.name, `${workersCount} personas`].filter(Boolean).join(' · ')}</span>
        </div>
      );
    },
    meta: { title: 'Empresa' },
  },
  {
    id: 'status',
    accessorFn: (demoRequest) => getStatus(demoRequest).label,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => {
      const status = getStatus(row.original);
      return <Badge tone={status.tone}>{status.label}</Badge>;
    },
    meta: { title: 'Estado', card: 'badge' },
  },
  {
    accessorKey: 'viewCount',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Vistas" />,
    cell: ({ row }) => {
      const { viewCount, viewedAt } = row.original;
      if (!viewedAt) return <span className="text-secondary">Todavía no abre el enlace</span>;

      return (
        <div className="flex flex-col">
          <span>{viewCount === 1 ? '1 vez' : `${viewCount} veces`}</span>
          <span className="text-secondary">La primera, el {formatDateTime(viewedAt)}</span>
        </div>
      );
    },
    meta: { title: 'Vistas' },
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Pedida" />,
    cell: ({ row }) => <span className="text-secondary">{formatDay(row.original.createdAt)}</span>,
    meta: { title: 'Pedida' },
  },
];
