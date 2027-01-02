import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlinePaperAirplane, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useGetCorrectionFormCatalog } from '@/hooks/catalog/useGetCorrectionFormCatalog';
import { useCorrectionRequest } from '@/hooks/workday/correction/useCorrectionRequest';
import { VoidWorkdayFormSchema, type TVoidWorkdayForm } from '@/schemas/workday/correction/correction.form.schemas';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { CorrectionReasonFields } from '@/components/dashboard/corrections/CorrectionReasonFields';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { FormSkeleton } from '@/components/dashboard/ui/skeletons/FormSkeleton';

type TRequestVoidWorkdayFormProps = {
  record: TTimeRecord;
  onSuccess: () => void;
  onCancel: () => void;
};

export const RequestVoidWorkdayForm = ({ record, onSuccess, onCancel }: TRequestVoidWorkdayFormProps) => {
  const { data: catalog } = useGetCorrectionFormCatalog();
  const { voidWorkday } = useCorrectionRequest();

  const { register, handleSubmit, formState: { errors } } = useForm<TVoidWorkdayForm>({
    resolver: zodResolver(VoidWorkdayFormSchema),
    defaultValues: { reasonId: '', note: '' },
  });

  useEffect(() => {
    if (voidWorkday.error) toast.error(voidWorkday.error, { id: 'request-void-workday', toasterId: MODAL_TOASTER_ID });
  }, [voidWorkday.error]);

  useEffect(() => {
    if (!voidWorkday.success) return;
    toast.success(voidWorkday.success, { id: 'request-void-workday' });
    onSuccess();
  }, [voidWorkday.success, onSuccess]);

  if (!catalog) return <FormSkeleton fields={2} />;

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => voidWorkday.handleVoidWorkday({ timeRecordId: record.id, data }))}>
      <FormSection>
        <CorrectionReasonFields
          audience="worker"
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
          {voidWorkday.loading ? 'Enviando…' : 'Enviar solicitud'}
          <HiOutlinePaperAirplane aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
