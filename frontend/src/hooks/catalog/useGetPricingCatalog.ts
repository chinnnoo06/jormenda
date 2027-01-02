import { useQuery } from '@tanstack/react-query';
import { getPricingCatalog } from '@/services/catalog.service';

// Los precios casi nunca cambian (los lugares de fundadora sí, pero solo al registrar un pago).
// La landing la pide con `throwOnError: false`: si falla, la sección se queda sin cifras en vez de mandar al 500.
type TUseGetPricingCatalogParams = {
  enabled?: boolean;
  throwOnError?: boolean;
};

export const useGetPricingCatalog = ({ enabled = true, throwOnError = true }: TUseGetPricingCatalogParams = {}) =>
  useQuery({
    queryKey: ['catalog', 'pricing'],
    queryFn: getPricingCatalog,
    staleTime: 60 * 60 * 1000,
    enabled,
    throwOnError,
  });
