import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getPricingQuote } from '@/services/catalog.service';
import type { TPricingQuoteForm } from '@/schemas/catalog/catalog.form.schemas';

// La cotización de la calculadora de /precios. Solo con datos válidos; conserva la anterior mientras llega la nueva.
// Nunca va al 500: el service regresa el error como dato.
type TUseGetPricingQuoteParams = {
  data: TPricingQuoteForm;
  enabled: boolean;
};

export const useGetPricingQuote = ({ data, enabled }: TUseGetPricingQuoteParams) =>
  useQuery({
    queryKey: ['catalog', 'pricing', 'quote', data.seats, data.billingCycle],
    queryFn: () => getPricingQuote(data),
    placeholderData: keepPreviousData,
    enabled,
    throwOnError: false,
  });
