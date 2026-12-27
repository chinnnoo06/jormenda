import { useQuery } from '@tanstack/react-query';
import { getCorrectionFormCatalog } from '@/services/catalog.service';

// Los motivos casi nunca cambian.
export const useGetCorrectionFormCatalog = () =>
  useQuery({
    queryKey: ['catalog', 'correction-form'],
    queryFn: getCorrectionFormCatalog,
    staleTime: 60 * 60 * 1000,
  });
