import { useQuery } from '@tanstack/react-query';
import { getCompanyPlan } from '@/services/company/company.service';

// «Mi plan» del dueño: lo comparten la tarjeta de la barra lateral, el aviso del servicio y la página Plan.
export const useGetCompanyPlan = ({ enabled = true }: { enabled?: boolean } = {}) =>
  useQuery({
    queryKey: ['company', 'plan'],
    queryFn: getCompanyPlan,
    enabled,
  });
