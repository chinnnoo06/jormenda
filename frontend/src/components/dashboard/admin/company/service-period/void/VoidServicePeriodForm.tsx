import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { ActionButton } from '../../../../ui/buttons/ActionButton';
import { FormSection } from '../../../../ui/form/FormSection';
import { Label } from '../../../../ui/form/Label';
import { SpanError } from '../../../../ui/form/SpanError';
import { Textarea } from '../../../../ui/form/Textarea';
import type { TServicePeriod } from '@/schemas/company/service-period/service-period.schemas';
import { useServicePeriod } from '@/hooks/company/service-period/useServicePeriod';
import { VoidServicePeriodFormSchema, type TVoidServicePeriodForm } from '@/schemas/company/service-period/service-period.form.schemas';

type TVoidServicePeriodFormProps = {
  companyId: number;
  period: TServicePeriod;
  onSuccess: () => void;
  onCancel: () => void;
};

export const VoidServicePeriodForm = ({ companyId, period, onSuccess, onCancel }: TVoidServicePeriodFormProps) => {
  const { voidServicePeriod } = useServicePeriod({ companyId });

  const { register, handleSubmit, formState: { errors } } = useForm<TVoidServicePeriodForm>({
    resolver: zodResolver(VoidServicePeriodFormSchema),
    defaultValues: { reason: '' },
  });

  useEffect(() => {
    if (voidServicePeriod.error) toast.error(voidServicePeriod.error, { id: 'void-service-period' });
  }, [voidServicePeriod.error]);

  useEffect(() => {
    if (voidServicePeriod.success) {
      toast.success(voidServicePeriod.success, { id: 'void-service-period' });
      onSuccess();
    }
  }, [voidServicePeriod.success, onSuccess]);

  const onSubmit = (data: TVoidServicePeriodForm) => voidServicePeriod.handleVoidServicePeriod({ servicePeriodId: period.id, data });

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="reason">Motivo de la anulación</Label>
          <Textarea id="reason" placeholder="Queda en la bitácora de la empresa." aria-invalid={!!errors.reason} {...register('reason')} />
          <SpanError message={errors.reason?.message} />
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <ActionButton variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton type="submit" variant="danger" loading={voidServicePeriod.loading}>
          {voidServicePeriod.loading ? 'Anulando…' : 'Anular periodo'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
