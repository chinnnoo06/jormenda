import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useCorrectionResponse } from '@/hooks/workday/correction/useCorrectionResponse';
import { RespondCorrectionFormSchema, type TRespondCorrectionForm } from '@/schemas/workday/correction/correction.form.schemas';
import type { TCorrection, TCorrectionResponse } from '@/schemas/workday/correction/correction.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';
import { Textarea } from '@/components/dashboard/ui/form/Textarea';

type TRespondCorrectionFormProps = {
  correction: TCorrection;
  response: TCorrectionResponse;
  onSuccess: () => void;
  onCancel: () => void;
};

const COMMENT_HELP: Record<TCorrectionResponse, string> = {
  accept: 'Opcional. Lo verá tu patrón. Máximo 500 caracteres.',
  dispute: 'Opcional. Explica por qué no estás de acuerdo (p. ej. a qué hora entraste o saliste en realidad). Lo verá tu patrón. Máximo 500 caracteres.',
};

export const RespondCorrectionForm = ({ correction, response, onSuccess, onCancel }: TRespondCorrectionFormProps) => {
  const { handleRespond, loading, error, success } = useCorrectionResponse();
  const toastId = `respond-correction-${correction.publicId}`;
  const isDispute = response === 'dispute';

  const { register, handleSubmit, formState: { errors } } = useForm<TRespondCorrectionForm>({
    resolver: zodResolver(RespondCorrectionFormSchema),
    defaultValues: { comment: '' },
  });

  useEffect(() => {
    if (error) toast.error(error, { id: toastId, toasterId: MODAL_TOASTER_ID });
  }, [error, toastId]);

  useEffect(() => {
    if (!success) return;
    toast.success(success, { id: toastId });
    onSuccess();
  }, [success, toastId, onSuccess]);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => handleRespond({ correction, response, data }))}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="responseComment">Comentario</Label>
          <Textarea id="responseComment" aria-invalid={!!errors.comment} {...register('comment')} />
          {errors.comment ? <SpanError message={errors.comment.message} /> : <HelpText>{COMMENT_HELP[response]}</HelpText>}
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        {isDispute ? (
          <ActionButton width="responsive" type="submit" variant="danger" loading={loading}>
            <HiOutlineXMark aria-hidden />
            {loading ? 'Enviando…' : 'Impugnar cambio'}
          </ActionButton>
        ) : (
          <ActionButton width="responsive" type="submit" loading={loading}>
            {loading ? 'Enviando…' : 'Aceptar cambio'}
            <HiOutlineCheck aria-hidden />
          </ActionButton>
        )}
      </div>
    </form>
  );
};
