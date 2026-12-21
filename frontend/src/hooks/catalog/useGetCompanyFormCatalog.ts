import { useQuery } from '@tanstack/react-query';
import { getCompanyFormCatalog } from '@/services/catalog.service';

// Giros y estados casi nunca cambian.
export const useGetCompanyFormCatalog = ({ enabled = true }: { enabled?: boolean } = {}) =>
  useQuery({
    queryKey: ['catalog', 'company-form'],
    queryFn: getCompanyFormCatalog,
    staleTime: 60 * 60 * 1000,
    enabled,
  });
