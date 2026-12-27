import { useQuery } from '@tanstack/react-query';
import { getIncidentFormCatalog } from '@/services/catalog.service';

// Los tipos casi nunca cambian.
export const useGetIncidentFormCatalog = () =>
  useQuery({
    queryKey: ['catalog', 'incident-form'],
    queryFn: getIncidentFormCatalog,
    staleTime: 60 * 60 * 1000,
  });
