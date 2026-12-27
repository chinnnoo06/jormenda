import type { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router';
import { HiOutlineEye } from 'react-icons/hi2';
import type { TCompanyInList } from '@/schemas/company/company.schemas';
import { cn } from '@/utils/cn';
import { COMPANY_SERVICE, COMPANY_VALIDATION } from '@/utils/data/dashboard/companyLabels';
import { formatDay, formatLocalDate } from '@/utils/formatDate';
import { LinkButton } from '../../ui/buttons/LinkButton';
import { FOCUS_RING } from '../../ui/styles';
import { DataTableColumnHeader } from '../../ui/table/DataTableColumnHeader';
import { CompanyStatusBadges } from './CompanyStatusBadges';

// Validación o, si está aprobada, estado del servicio (un solo estado visible por empresa).
const companyStatusLabel = (company: TCompanyInList) =>
  company.validationStatus !== 'approved' || !company.service ? COMPANY_VALIDATION[company.validationStatus].label : COMPANY_SERVICE[company.service.status].label;

// Columnas de la lista de empresas del admin.
export const COMPANIES_COLUMNS: ColumnDef<TCompanyInList>[] = [
  {
    accessorKey: 'legalName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Razón social" />,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <Link to={`/admin/empresas/${row.original.id}`} className={cn('w-fit rounded-xl font-medium transition-colors duration-300 hover:text-brand', FOCUS_RING)}>
          {row.original.legalName}
        </Link>
        <span className="text-secondary">{row.original.tradeName ? `${row.original.tradeName} · ` : ''}{row.original.state.name}</span>
      </div>
    ),
    enableHiding: false,
    meta: { title: 'Razón social', card: 'title' },
  },
  {
    accessorKey: 'rfc',
    header: ({ column }) => <DataTableColumnHeader column={column} title="RFC" />,
    cell: ({ row }) => <span className="text-secondary">{row.original.rfc}</span>,
    meta: { title: 'RFC' },
  },
  {
    id: 'status',
    accessorFn: companyStatusLabel,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => <CompanyStatusBadges validation={row.original.validationStatus} service={row.original.service?.status} />,
    meta: { title: 'Estado', card: 'badge' },
  },
  {
    id: 'endsOn',
    accessorFn: (company) => company.service?.endsOn ?? '',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Vencimiento del plan" />,
    cell: ({ row }) => (row.original.service?.endsOn ? formatLocalDate(row.original.service.endsOn) : '—'),
    meta: { title: 'Vencimiento del plan' },
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Alta" />,
    cell: ({ row }) => <span className="text-secondary">{formatDay(row.original.createdAt)}</span>,
    meta: { title: 'Alta' },
  },
  {
    id: 'actions',
    cell: ({ row }) => (
      <LinkButton href={`/admin/empresas/${row.original.id}`} variant="outline" aria-label={`Ver detalle de ${row.original.legalName}`}>
        <HiOutlineEye aria-hidden />
        Ver detalle
      </LinkButton>
    ),
    meta: { className: 'text-right', card: 'actions' },
  },
];
