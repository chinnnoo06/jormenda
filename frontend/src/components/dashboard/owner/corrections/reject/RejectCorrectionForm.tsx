import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useCorrection } from '@/hooks/workday/correction/useCorrection';
import { RejectCorrectionFormSchema, type TRejectCorrectionForm } from '@/schemas/workday/correction/correction.form.schemas';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';
import { Textarea } from '@/components/dashboard/ui/form/Textarea';

type TRejectCorrectionFormProps = {
  correction: TCorrection;
  onSuccess: () => void;
  onCancel: () => void;
};

export const RejectCorrectionForm = ({ correction, onSuccess, onCancel }: TRejectCorrectionFormProps) => {
  const { rejectCorrection } = useCorrection();

  const { register, handleSubmit, formState: { errors } } = useForm<TRejectCorrectionForm>({
    resolver: zodResolver(RejectCorrectionFormSchema),
    defaultValues: { reason: '' },
  });

  useEffect(() => {
    if (rejectCorrection.error) toast.error(rejectCorrection.error, { id: `reject-correction-${correction.publicId}`, toasterId: MODAL_TOASTER_ID });
  }, [rejectCorrection.error, correction.publicId]);

  useEffect(() => {
    if (!rejectCorrection.success) return;
    toast.success(rejectCorrection.success, { id: `reject-correction-${correction.publicId}` });
    onSuccess();
  }, [rejectCorrection.success, correction.publicId, onSuccess]);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => rejectCorrection.handleReject({ correction, data }))}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="rejectionReason">Motivo del rechazo</Label>
          <Textarea id="rejectionReason" aria-invalid={!!errors.reason} {...register('reason')} />
          {errors.reason ? <SpanError message={errors.reason.message} /> : <HelpText>Lo verá el trabajador. Máximo 1000 caracteres.</HelpText>}
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" variant="danger" loading={rejectCorrection.loading}>
          <HiOutlineXMark aria-hidden />
          {rejectCorrection.loading ? 'Rechazando…' : 'Rechazar solicitud'}
        </ActionButton>
      </div>
    </form>
  );
};
