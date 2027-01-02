import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useGetCorrectionFormCatalog } from '@/hooks/catalog/useGetCorrectionFormCatalog';
import { useOwnerCorrection } from '@/hooks/workday/correction/useOwnerCorrection';
import { AddWorkdayFormSchema, type TAddWorkdayForm } from '@/schemas/workday/correction/correction.form.schemas';
import { todayIn } from '@/utils/formatDate';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';
import { FormSkeleton } from '@/components/dashboard/ui/skeletons/FormSkeleton';
import { CorrectionReasonFields } from '@/components/dashboard/corrections/CorrectionReasonFields';

type TAddWorkdayFormProps = {
  workerId: string;
  companyTimeZone: string;
  onSuccess: () => void;
  onCancel: () => void;
};

// Las marcas nuevas toman la zona actual de la empresa, como una entrada normal.
export const AddWorkdayForm = ({ workerId, companyTimeZone, onSuccess, onCancel }: TAddWorkdayFormProps) => {
  const { data: catalog } = useGetCorrectionFormCatalog();
  const { addWorkday } = useOwnerCorrection({ workerId });
  const today = todayIn(companyTimeZone);

  const { register, handleSubmit, formState: { errors } } = useForm<TAddWorkdayForm>({
    resolver: zodResolver(AddWorkdayFormSchema),
    defaultValues: { localDate: today, time: '', endDate: today, endTime: '', reasonId: '', note: '' },
  });

  useEffect(() => {
    if (addWorkday.error) toast.error(addWorkday.error, { id: 'add-workday', toasterId: MODAL_TOASTER_ID });
  }, [addWorkday.error]);

  useEffect(() => {
    if (!addWorkday.success) return;
    toast.success(addWorkday.success, { id: 'add-workday' });
    onSuccess();
  }, [addWorkday.success, onSuccess]);

  if (!catalog) return <FormSkeleton fields={6} />;

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit((data) => addWorkday.handleAddWorkday({ timeZone: companyTimeZone, data }))}>
      <FormSection>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="workdayDate">Día de la jornada</Label>
            <Input id="workdayDate" type="date" max={today} aria-invalid={!!errors.localDate} {...register('localDate')} />
            {errors.localDate && <SpanError message={errors.localDate.message} />}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="workdayStart">Entrada</Label>
            <Input id="workdayStart" type="time" aria-invalid={!!errors.time} {...register('time')} />
            {errors.time && <SpanError message={errors.time.message} />}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="workdayEndDate">Fecha de salida</Label>
            <Input id="workdayEndDate" type="date" max={today} aria-invalid={!!errors.endDate} {...register('endDate')} />
            {errors.endDate ? <SpanError message={errors.endDate.message} /> : <HelpText>Si salió al día siguiente, cambia la fecha.</HelpText>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="workdayEnd">Salida</Label>
            <Input id="workdayEnd" type="time" aria-invalid={!!errors.endTime} {...register('endTime')} />
            {errors.endTime && <SpanError message={errors.endTime.message} />}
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
        <ActionButton width="responsive" type="submit" loading={addWorkday.loading}>
          {addWorkday.loading ? 'Guardando…' : 'Agregar jornada'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
