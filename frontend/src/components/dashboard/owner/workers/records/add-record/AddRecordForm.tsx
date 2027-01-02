import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useGetCorrectionFormCatalog } from '@/hooks/catalog/useGetCorrectionFormCatalog';
import { useOwnerCorrection } from '@/hooks/workday/correction/useOwnerCorrection';
import { AddRecordFormSchema, type TAddRecordForm } from '@/schemas/workday/correction/correction.form.schemas';
import { TIME_RECORD_TYPES } from '@/schemas/workday/time-record/time-record.schemas';
import { TIME_RECORD_TYPE_LABEL } from '@/utils/data/dashboard/punchLabels';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { Select } from '@/components/dashboard/ui/form/Select';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';
import { FormSkeleton } from '@/components/dashboard/ui/skeletons/FormSkeleton';
import { CorrectionReasonFields } from '@/components/dashboard/corrections/CorrectionReasonFields';

type TAddRecordFormProps = {
  workerId: string;
  localDate: string;
  timeZone: string;
  onSuccess: () => void;
  onCancel: () => void;
};

export const AddRecordForm = ({ workerId, localDate, timeZone, onSuccess, onCancel }: TAddRecordFormProps) => {
  const { data: catalog } = useGetCorrectionFormCatalog();
  const { addRecord } = useOwnerCorrection({ workerId });

  const { register, handleSubmit, formState: { errors } } = useForm<TAddRecordForm>({
    resolver: zodResolver(AddRecordFormSchema),
    defaultValues: { date: localDate, time: '', reasonId: '', note: '' },
  });

  useEffect(() => {
    if (addRecord.error) toast.error(addRecord.error, { id: 'add-record', toasterId: MODAL_TOASTER_ID });
  }, [addRecord.error]);

  useEffect(() => {
    if (!addRecord.success) return;
    toast.success(addRecord.success, { id: 'add-record' });
    onSuccess();
  }, [addRecord.success, onSuccess]);

  if (!catalog) return <FormSkeleton fields={5} />;

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => addRecord.handleAddRecord({ localDate, timeZone, data }))}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="recordType">Marca</Label>
          <Select id="recordType" defaultValue="" required aria-invalid={!!errors.recordType} {...register('recordType')}>
            <option value="" disabled>Elige la marca</option>
            {TIME_RECORD_TYPES.map((type) => (
              <option key={type} value={type}>{TIME_RECORD_TYPE_LABEL[type]}</option>
            ))}
          </Select>
          {errors.recordType && <SpanError message={errors.recordType.message} />}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="recordDate">Fecha</Label>
            <Input id="recordDate" type="date" aria-invalid={!!errors.date} {...register('date')} />
            {errors.date ? <SpanError message={errors.date.message} /> : <HelpText>Del día de la jornada o del siguiente.</HelpText>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="recordTime">Hora</Label>
            <Input id="recordTime" type="time" aria-invalid={!!errors.time} {...register('time')} />
            {errors.time && <SpanError message={errors.time.message} />}
          </div>
        </div>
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
        <ActionButton width="responsive" type="submit" loading={addRecord.loading}>
          {addRecord.loading ? 'Guardando…' : 'Agregar marca'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
