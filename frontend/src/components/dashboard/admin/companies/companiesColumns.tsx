import type { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router';
import { HiOutlineEye } from 'react-icons/hi2';
import type { TCompanyInList } from '@/schemas/company/company.schemas';
import { COMPANY_SERVICE, COMPANY_VALIDATION } from '@/utils/data/dashboard/companyLabels';
import { formatDay } from '@/utils/formatDate';
import { LinkButton } from '../../ui/buttons/LinkButton';
import { DataTableColumnHeader } from '../../ui/table/DataTableColumnHeader';
import { CompanyEndsOn } from './CompanyEndsOn';
import { CompanyStatusBadges } from './CompanyStatusBadges';

// Para ordenar: el servicio y, si no está aprobada, su validación.
const companyStatusLabel = (company: TCompanyInList) =>
  [COMPANY_SERVICE[company.service.status].label, company.validationStatus !== 'approved' && COMPANY_VALIDATION[company.validationStatus].label].filter(Boolean).join(' ');

// Columnas de la lista de empresas del admin.
export const COMPANIES_COLUMNS: ColumnDef<TCompanyInList>[] = [
  {
    accessorKey: 'tradeName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Empresa" />,
    cell: ({ row }) => (
      <div className="flex flex-col">
        <Link to={`/admin/empresas/${row.original.id}`} className="w-fit rounded-xl font-medium outline-none transition-colors duration-300 hover:text-brand focus-visible:text-brand">
          {row.original.tradeName}
        </Link>
        <span className="text-secondary">{row.original.legalName ? `${row.original.legalName} · ` : ''}{row.original.state.name}</span>
      </div>
    ),
    enableHiding: false,
    meta: { title: 'Empresa', card: 'title' },
  },
  {
    accessorKey: 'rfc',
    header: ({ column }) => <DataTableColumnHeader column={column} title="RFC" />,
    cell: ({ row }) => <span className="text-secondary">{row.original.rfc ?? 'Sin capturar'}</span>,
    meta: { title: 'RFC' },
  },
  {
    id: 'status',
    accessorFn: companyStatusLabel,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => <CompanyStatusBadges validation={row.original.validationStatus} service={row.original.service.status} />,
    meta: { title: 'Estado', card: 'badge' },
  },
  {
    id: 'endsOn',
    accessorFn: (company) => company.service.endsOn ?? '',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Vence" />,
    cell: ({ row }) => <CompanyEndsOn service={row.original.service} />,
    meta: { title: 'Vence' },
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
      <LinkButton href={`/admin/empresas/${row.original.id}`} variant="outline" aria-label={`Ver detalle de ${row.original.tradeName}`}>
        <HiOutlineEye aria-hidden />
        Ver detalle
      </LinkButton>
    ),
    meta: { className: 'text-right', card: 'actions' },
  },
];
