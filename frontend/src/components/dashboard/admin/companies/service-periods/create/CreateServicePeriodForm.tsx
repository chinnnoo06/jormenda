import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { FormSection } from '../../../../ui/form/FormSection';
import { FormSkeleton } from '../../../../ui/skeletons/FormSkeleton';
import { HelpText } from '../../../../ui/form/HelpText';
import { Label } from '../../../../ui/form/Label';
import { OptionCards } from '../../../../ui/form/OptionCards';
import { Select } from '../../../../ui/form/Select';
import { SpanError } from '../../../../ui/form/SpanError';
import { Textarea } from '../../../../ui/form/Textarea';
import { useGetPlansCatalog } from '@/hooks/catalog/useGetPlansCatalog';
import { useServicePeriod } from '@/hooks/company/service-period/useServicePeriod';
import { CreateServicePeriodFormSchema, type TCreateServicePeriodForm } from '@/schemas/company/service-period/service-period.form.schemas';
import { getPlanOptionLabel, MONTH_OPTIONS, SERVICE_PERIOD_TYPE_OPTIONS } from '@/utils/data/dashboard/servicePeriodOptions';
import { MODAL_TOASTER_ID } from '@/utils/toast';

type TCreateServicePeriodFormProps = {
  companyId: number;
  onSuccess: () => void;
  onCancel: () => void;
};

export const CreateServicePeriodForm = ({ companyId, onSuccess, onCancel }: TCreateServicePeriodFormProps) => {
  const { createServicePeriod } = useServicePeriod({ companyId });
  const { data: catalog } = useGetPlansCatalog();

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<TCreateServicePeriodForm>({
    resolver: zodResolver(CreateServicePeriodFormSchema),
    defaultValues: { type: 'renewal', planId: '', months: '1', note: '' },
  });

  useEffect(() => {
    if (createServicePeriod.error) toast.error(createServicePeriod.error, { id: 'create-service-period', toasterId: MODAL_TOASTER_ID });
  }, [createServicePeriod.error]);

  useEffect(() => {
    if (createServicePeriod.success) {
      toast.success(createServicePeriod.success, { id: 'create-service-period' });
      onSuccess();
    }
  }, [createServicePeriod.success, onSuccess]);

  const onSubmit = (data: TCreateServicePeriodForm) => createServicePeriod.handleCreateServicePeriod(data);

  if (!catalog) return <FormSkeleton fields={4} />;

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <OptionCards
          legend="Tipo"
          name="type"
          options={SERVICE_PERIOD_TYPE_OPTIONS}
          onValueChange={(value) => setValue('type', value as TCreateServicePeriodForm['type'])}
        />
        <div className="flex flex-col gap-2">
          <Label htmlFor="planId">Plan</Label>
          <Select id="planId" aria-invalid={!!errors.planId} {...register('planId')}>
            <option value="" disabled>Elige un plan</option>
            {catalog.plans.map((plan) => (
              <option key={plan.id} value={plan.id}>{getPlanOptionLabel(plan)}</option>
            ))}
          </Select>
          <SpanError message={errors.planId?.message} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="months">Meses</Label>
          <Select id="months" aria-invalid={!!errors.months} {...register('months')}>
            {MONTH_OPTIONS.map((month) => (
              <option key={month.value} value={month.value}>{month.label}</option>
            ))}
          </Select>
          {errors.months ? <SpanError message={errors.months.message} /> : <HelpText>De 1 a 36.</HelpText>}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="note" optional>Nota</Label>
          <Textarea id="note" placeholder="Ej. Pagó por transferencia." aria-invalid={!!errors.note} {...register('note')} />
          <SpanError message={errors.note?.message} />
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={createServicePeriod.loading}>
          {createServicePeriod.loading ? 'Registrando…' : 'Registrar periodo'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
