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
import { useServicePeriod } from '@/hooks/company/service-period/useServicePeriod';
import { UpdateServicePeriodNoteFormSchema, type TUpdateServicePeriodNoteForm } from '@/schemas/company/service-period/service-period.form.schemas';
import type { TServicePeriodForAdmin } from '@/schemas/company/service-period/service-period.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';

type TUpdateServicePeriodNoteFormProps = {
  companyId: number;
  period: TServicePeriodForAdmin;
  onSuccess: () => void;
  onCancel: () => void;
};

export const UpdateServicePeriodNoteForm = ({ companyId, period, onSuccess, onCancel }: TUpdateServicePeriodNoteFormProps) => {
  const { updateServicePeriodNote } = useServicePeriod({ companyId });

  const { register, handleSubmit, formState: { errors } } = useForm<TUpdateServicePeriodNoteForm>({
    resolver: zodResolver(UpdateServicePeriodNoteFormSchema),
    defaultValues: { note: period.note ?? '' },
  });

  useEffect(() => {
    if (updateServicePeriodNote.error) toast.error(updateServicePeriodNote.error, { id: 'update-service-period-note', toasterId: MODAL_TOASTER_ID });
  }, [updateServicePeriodNote.error]);

  useEffect(() => {
    if (updateServicePeriodNote.success) {
      toast.success(updateServicePeriodNote.success, { id: 'update-service-period-note' });
      onSuccess();
    }
  }, [updateServicePeriodNote.success, onSuccess]);

  const onSubmit = (data: TUpdateServicePeriodNoteForm) => updateServicePeriodNote.handleUpdateServicePeriodNote({ servicePeriodId: period.id, data });

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="note">Nota</Label>
          <Textarea id="note" aria-invalid={!!errors.note} {...register('note')} />
          <SpanError message={errors.note?.message} />
        </div>
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={updateServicePeriodNote.loading}>
          {updateServicePeriodNote.loading ? 'Guardando…' : 'Guardar nota'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
