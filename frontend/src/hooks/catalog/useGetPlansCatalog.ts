import { useQuery } from '@tanstack/react-query';
import { getPlansCatalog } from '@/services/catalog.service';

// Los planes casi nunca cambian.
export const useGetPlansCatalog = ({ enabled = true }: { enabled?: boolean } = {}) =>
  useQuery({
    queryKey: ['catalog', 'plans'],
    queryFn: getPlansCatalog,
    staleTime: 60 * 60 * 1000,
    enabled,
  });
