import type { TWorkerSession } from '@/schemas/user/worker/worker.schemas';
import { MEXICO_TIME_ZONES } from '@/utils/data/dashboard/formOptions';
import { getUploadUrl } from '@/utils/files';
import { getInitials } from '@/utils/dashboard/initials';
import { Avatar } from '@/components/dashboard/ui/data-display/Avatar';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { InfoList } from '@/components/dashboard/ui/data-display/InfoList';

export const WorkerCompanyCard = ({ company }: { company: TWorkerSession['company'] }) => {
  const name = company.tradeName ?? company.legalName;

  return (
    <Card title="Empresa" description="Donde trabajas. Tus marcas se registran con su hora local.">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <Avatar initials={getInitials(name)} src={getUploadUrl('companies', company.logo)} alt={name} size="lg" shape="square" className="bg-brand text-on-brand" />
          <div className="flex min-w-0 flex-col gap-1">
            <p className="truncate text-xs font-medium text-main lg:text-sm">{name}</p>
            {company.tradeName && <p className="truncate text-xs text-secondary lg:text-sm">{company.legalName}</p>}
          </div>
        </div>
        <InfoList
          items={[
            { label: 'Nombre comercial', value: company.tradeName ?? '—' },
            { label: 'Razón social', value: company.legalName },
            { label: 'Zona horaria', value: MEXICO_TIME_ZONES.find((zone) => zone.value === company.timeZone)?.label ?? company.timeZone },
          ]}
        />
      </div>
    </Card>
  );
};
