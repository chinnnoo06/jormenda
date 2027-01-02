import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { previewServicePeriod } from '@/services/company/service-period.service';
import type { TCreateServicePeriodForm } from '@/schemas/company/service-period/service-period.form.schemas';

// La cotización del formulario del periodo. Solo con datos válidos; conserva la anterior mientras llega la nueva.
type TUseGetServicePeriodPreviewParams = {
  companyId: number;
  data: TCreateServicePeriodForm;
  enabled: boolean;
};

export const useGetServicePeriodPreview = ({ companyId, data, enabled }: TUseGetServicePeriodPreviewParams) =>
  useQuery({
    queryKey: ['company', companyId, 'service-period-preview', data.type, data.seats, data.billingCycle, data.months, data.customMonthlyPrice],
    queryFn: () => previewServicePeriod(companyId, data),
    placeholderData: keepPreviousData,
    staleTime: 0,
    enabled,
  });
