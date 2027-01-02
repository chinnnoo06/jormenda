import { useQuery } from '@tanstack/react-query';
import { getCompanyFormCatalog } from '@/services/catalog.service';

// Giros y estados casi nunca cambian. La landing la pide con `throwOnError: false`: si falla, el campo no sale.
type TUseGetCompanyFormCatalogParams = {
  enabled?: boolean;
  throwOnError?: boolean;
};

export const useGetCompanyFormCatalog = ({ enabled = true, throwOnError = true }: TUseGetCompanyFormCatalogParams = {}) =>
  useQuery({
    queryKey: ['catalog', 'company-form'],
    queryFn: getCompanyFormCatalog,
    staleTime: 60 * 60 * 1000,
    enabled,
    throwOnError,
  });
