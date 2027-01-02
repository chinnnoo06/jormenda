import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { quoteCompanyPlan } from '@/services/company/service-period.service';
import type { TOwnerPlanQuoteForm } from '@/schemas/company/service-period/service-period.form.schemas';

// La cotización de «Mi plan». Solo con datos válidos; conserva la anterior mientras llega la nueva.
// Empieza con ['company', 'plan']: un pago registrado o un cambio de trabajadores la vuelve a pedir.
type TUseGetCompanyPlanQuoteParams = {
  data: TOwnerPlanQuoteForm;
  enabled: boolean;
};

export const useGetCompanyPlanQuote = ({ data, enabled }: TUseGetCompanyPlanQuoteParams) =>
  useQuery({
    queryKey: ['company', 'plan', 'quote', data.type, data.seats, data.billingCycle, data.months],
    queryFn: () => quoteCompanyPlan(data),
    placeholderData: keepPreviousData,
    staleTime: 0,
    enabled,
  });
