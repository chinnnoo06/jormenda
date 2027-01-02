import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useCorrection } from '@/hooks/workday/correction/useCorrection';
import { ApproveWorkdayCorrectionFormSchema, type TApproveWorkdayCorrectionForm } from '@/schemas/workday/correction/correction.form.schemas';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { toZonedParts } from '@/utils/zonedTime';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';

type TApproveWorkdayCorrectionFormProps = {
  correction: TCorrection;
  onSuccess: () => void;
  onCancel: () => void;
};

// Jornada completa: entrada y salida, prellenadas con las pedidas y en la zona de la corrección.
export const ApproveWorkdayCorrectionForm = ({ correction, onSuccess, onCancel }: TApproveWorkdayCorrectionFormProps) => {
  const { approveCorrection } = useCorrection();
  const toastId = `approve-correction-${correction.publicId}`;
  const start = correction.requestedTime ? toZonedParts(correction.requestedTime, correction.timeZone) : { date: correction.localDate, time: '' };
  const end = correction.requestedEndTime ? toZonedParts(correction.requestedEndTime, correction.timeZone) : { date: correction.localDate, time: '' };

  const { register, handleSubmit, formState: { errors } } = useForm<TApproveWorkdayCorrectionForm>({
    resolver: zodResolver(ApproveWorkdayCorrectionFormSchema),
    defaultValues: { date: start.date, time: start.time, endDate: end.date, endTime: end.time },
  });

  useEffect(() => {
    if (approveCorrection.error) toast.error(approveCorrection.error, { id: toastId, toasterId: MODAL_TOASTER_ID });
  }, [approveCorrection.error, toastId]);

  useEffect(() => {
    if (!approveCorrection.success) return;
    toast.success(approveCorrection.success, { id: toastId });
    onSuccess();
  }, [approveCorrection.success, toastId, onSuccess]);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => approveCorrection.handleApproveWorkday({ correction, data }))}>
      <FormSection>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="approveDate">Fecha de entrada</Label>
            <Input id="approveDate" type="date" aria-invalid={!!errors.date} {...register('date')} />
            {errors.date && <SpanError message={errors.date.message} />}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="approveTime">Hora de entrada</Label>
            <Input id="approveTime" type="time" aria-invalid={!!errors.time} {...register('time')} />
            {errors.time && <SpanError message={errors.time.message} />}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="approveEndDate">Fecha de salida</Label>
            <Input id="approveEndDate" type="date" aria-invalid={!!errors.endDate} {...register('endDate')} />
            {errors.endDate ? <SpanError message={errors.endDate.message} /> : <HelpText>Del día de la jornada o del siguiente.</HelpText>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="approveEndTime">Hora de salida</Label>
            <Input id="approveEndTime" type="time" aria-invalid={!!errors.endTime} {...register('endTime')} />
            {errors.endTime && <SpanError message={errors.endTime.message} />}
          </div>
        </div>
        <HelpText>Prellenadas con las que pidió; cámbialas si no son correctas.</HelpText>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={approveCorrection.loading}>
          {approveCorrection.loading ? 'Aprobando…' : 'Aprobar'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
