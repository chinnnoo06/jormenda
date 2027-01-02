import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useGetCorrectionFormCatalog } from '@/hooks/catalog/useGetCorrectionFormCatalog';
import { useOwnerCorrection } from '@/hooks/workday/correction/useOwnerCorrection';
import { VoidWorkdayFormSchema, type TVoidWorkdayForm } from '@/schemas/workday/correction/correction.form.schemas';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { FormSkeleton } from '@/components/dashboard/ui/skeletons/FormSkeleton';
import { CorrectionReasonFields } from '@/components/dashboard/corrections/CorrectionReasonFields';

type TVoidWorkdayFormProps = {
  workerId: string;
  record: TTimeRecord;
  onSuccess: () => void;
  onCancel: () => void;
};

export const VoidWorkdayForm = ({ workerId, record, onSuccess, onCancel }: TVoidWorkdayFormProps) => {
  const { data: catalog } = useGetCorrectionFormCatalog();
  const { voidWorkday } = useOwnerCorrection({ workerId });

  const { register, handleSubmit, formState: { errors } } = useForm<TVoidWorkdayForm>({
    resolver: zodResolver(VoidWorkdayFormSchema),
    defaultValues: { reasonId: '', note: '' },
  });

  useEffect(() => {
    if (voidWorkday.error) toast.error(voidWorkday.error, { id: 'void-workday', toasterId: MODAL_TOASTER_ID });
  }, [voidWorkday.error]);

  useEffect(() => {
    if (!voidWorkday.success) return;
    toast.success(voidWorkday.success, { id: 'void-workday' });
    onSuccess();
  }, [voidWorkday.success, onSuccess]);

  if (!catalog) return <FormSkeleton fields={2} />;

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => voidWorkday.handleVoidWorkday({ timeRecordId: record.id, data }))}>
      <FormSection>
        <CorrectionReasonFields
          reasons={catalog.reasons}
          reasonField={register('reasonId')}
          noteField={register('note')}
          reasonError={errors.reasonId?.message}
          noteError={errors.note?.message}
        />
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" variant="danger" type="submit" loading={voidWorkday.loading}>
          {voidWorkday.loading ? 'Anulando…' : 'Anular jornada'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
