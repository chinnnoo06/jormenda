import { useQuery } from '@tanstack/react-query';
import { getCompanyForAdmin } from '@/services/company/company.service';

// El detalle de una empresa para el admin. Las acciones (aprobar, suspender, periodos…) invalidan ['company'] y la lista, ['companies'].
export const useGetCompanyForAdmin = ({ companyId }: { companyId: string | undefined }) =>
  useQuery({
    queryKey: ['company', Number(companyId)],
    queryFn: () => getCompanyForAdmin(companyId as string),
    enabled: Boolean(companyId),
  });
