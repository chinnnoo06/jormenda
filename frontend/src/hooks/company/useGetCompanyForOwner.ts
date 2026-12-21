import { useQuery } from '@tanstack/react-query';
import { getCompanyForOwner } from '@/services/company/company.service';

// La empresa completa del dueño: la usan la pantalla de rechazada y Mi empresa.
export const useGetCompanyForOwner = ({ enabled = true }: { enabled?: boolean } = {}) =>
  useQuery({
    queryKey: ['company', 'owner'],
    queryFn: getCompanyForOwner,
    enabled,
  });
