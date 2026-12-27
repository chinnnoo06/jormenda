import { Link } from 'react-router';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { COMPANY_VALIDATION, COMPANY_SERVICE } from '@/utils/data/dashboard/companyLabels';
import { cn } from '@/utils/cn';
import { Badge } from '@/components/dashboard/ui/data-display/Badge';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';
import { FOCUS_RING } from '@/components/dashboard/ui/styles';

// Otras cuentas (sucursales) con el mismo RFC. Al validar, el admin revisa que sean del mismo patrón; si no, rechaza.
export const SameRfcNotice = ({ company }: { company: TCompanyForAdmin }) => {
  const others = company.sameRfcCompanies;
  const isPending = company.validationStatus === 'pending';

  return (
    <Notice
      tone={isPending ? 'alert' : 'neutral'}
      title={others.length === 1 ? 'Este RFC ya tiene otra cuenta' : `Este RFC ya tiene ${others.length} cuentas más`}
    >
      <div className="flex flex-col gap-2">
        {isPending && <p>Un patrón puede tener una cuenta por sucursal. Revisa que sean del mismo patrón antes de aprobar.</p>}
        <ul className="flex flex-col gap-2">
          {others.map((other) => {
            const status = other.isSuspended ? COMPANY_SERVICE.suspended : COMPANY_VALIDATION[other.validationStatus];
            return (
              <li key={other.id} className="flex flex-wrap items-center gap-2">
                <Link to={`/admin/empresas/${other.id}`} className={cn('rounded-xl font-medium text-main transition-colors duration-300 hover:text-brand', FOCUS_RING)}>
                  {other.tradeName ?? other.legalName}
                </Link>
                <span>
                  {other.owner.fullName} · {other.owner.email}
                </span>
                <Badge tone={status.tone}>{status.label}</Badge>
              </li>
            );
          })}
        </ul>
      </div>
    </Notice>
  );
};
