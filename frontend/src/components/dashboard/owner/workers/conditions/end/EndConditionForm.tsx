import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useWorkerCondition } from '@/hooks/user/worker/condition/useWorkerCondition';
import { EndWorkerConditionFormSchema, type TEndWorkerConditionForm } from '@/schemas/user/worker/condition/condition.form.schemas';
import type { TWorkerCondition } from '@/schemas/user/worker/condition/condition.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';

type TEndConditionFormProps = {
  workerId: string;
  condition: TWorkerCondition;
  onSuccess: () => void;
  onCancel: () => void;
};

export const EndConditionForm = ({ workerId, condition, onSuccess, onCancel }: TEndConditionFormProps) => {
  const { endCondition } = useWorkerCondition({ workerId });

  const { register, handleSubmit, formState: { errors } } = useForm<TEndWorkerConditionForm>({
    resolver: zodResolver(EndWorkerConditionFormSchema),
    defaultValues: { endDate: condition.endDate ?? '' },
  });

  useEffect(() => {
    if (endCondition.error) toast.error(endCondition.error, { id: 'end-worker-condition', toasterId: MODAL_TOASTER_ID });
  }, [endCondition.error]);

  useEffect(() => {
    if (!endCondition.success) return;
    toast.success(endCondition.success, { id: 'end-worker-condition' });
    onSuccess();
  }, [endCondition.success, onSuccess]);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => endCondition.handleEndCondition(data))}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="conditionEnd">Fecha de fin</Label>
          <Input id="conditionEnd" type="date" min={condition.startDate} aria-invalid={!!errors.endDate} {...register('endDate')} />
          {errors.endDate ? <SpanError message={errors.endDate.message} /> : <HelpText>El último día de la condición. Puede ser futura: termina sola ese día.</HelpText>}
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={endCondition.loading}>
          {endCondition.loading ? 'Guardando…' : 'Guardar fecha'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
