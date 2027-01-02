import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import { useWorker } from '@/hooks/user/worker/useWorker';
import { DeactivateWorkerFormSchema, type TDeactivateWorkerForm } from '@/schemas/user/worker/worker.form.schemas';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { todayIn } from '@/utils/formatDate';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';

type TDeactivateWorkerFormProps = {
  worker: TWorkerForOwner;
  onSuccess: () => void;
  onCancel: () => void;
};

// Prellena hoy (en la zona de la empresa); se puede poner una fecha pasada para registrar una baja tarde.
export const DeactivateWorkerForm = ({ worker, onSuccess, onCancel }: TDeactivateWorkerFormProps) => {
  const { data: session } = useGetOwnerMe();
  const { deactivateWorker } = useWorker({ workerId: worker.publicId });

  const { register, handleSubmit, formState: { errors } } = useForm<TDeactivateWorkerForm>({
    resolver: zodResolver(DeactivateWorkerFormSchema),
    defaultValues: { terminationDate: session ? todayIn(session.company.timeZone) : '' },
  });

  useEffect(() => {
    if (deactivateWorker.error) toast.error(deactivateWorker.error, { id: 'deactivate-worker', toasterId: MODAL_TOASTER_ID });
  }, [deactivateWorker.error]);

  useEffect(() => {
    if (!deactivateWorker.success) return;
    toast.success(deactivateWorker.success, { id: 'deactivate-worker' });
    onSuccess();
  }, [deactivateWorker.success, onSuccess]);

  const onSubmit = (data: TDeactivateWorkerForm) => deactivateWorker.handleDeactivateWorker(data);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="terminationDate">Fecha de baja</Label>
          <Input id="terminationDate" type="date" min={worker.hireDate} aria-invalid={!!errors.terminationDate} {...register('terminationDate')} />
          {errors.terminationDate ? <SpanError message={errors.terminationDate.message} /> : <HelpText>Su último día de trabajo. No puede ser futura.</HelpText>}
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" variant="danger" loading={deactivateWorker.loading}>
          {deactivateWorker.loading ? 'Dando de baja…' : 'Dar de baja'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
