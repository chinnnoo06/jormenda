import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useGetCorrectionFormCatalog } from '@/hooks/catalog/useGetCorrectionFormCatalog';
import { useOwnerCorrection } from '@/hooks/workday/correction/useOwnerCorrection';
import { ChangeTimeFormSchema, type TChangeTimeForm } from '@/schemas/workday/correction/correction.form.schemas';
import type { TTimeRecord } from '@/schemas/workday/time-record/time-record.schemas';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { toZonedParts } from '@/utils/zonedTime';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';
import { FormSkeleton } from '@/components/dashboard/ui/skeletons/FormSkeleton';
import { CorrectionReasonFields } from '@/components/dashboard/corrections/CorrectionReasonFields';

type TChangeTimeFormProps = {
  workerId: string;
  record: TTimeRecord;
  confirmDate?: string;
  onSuccess: () => void;
  onCancel: () => void;
};

// La hora se captura en la zona de la marca, no en la del navegador.
export const ChangeTimeForm = ({ workerId, record, confirmDate, onSuccess, onCancel }: TChangeTimeFormProps) => {
  const { data: catalog } = useGetCorrectionFormCatalog();
  const { changeTime } = useOwnerCorrection({ workerId });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<TChangeTimeForm>({
    resolver: zodResolver(ChangeTimeFormSchema),
    // La salida automática es de la entrada + N horas: para confirmarla se parte del día de la jornada y la hora real
    // se escribe, así no queda una salida de madrugada del día siguiente por no cambiar la fecha.
    defaultValues: confirmDate
      ? { date: confirmDate, time: '', reasonId: '', note: '' }
      : { ...toZonedParts(record.time, record.timeZone), reasonId: '', note: '' },
  });

  // Al confirmar un cierre automático, el motivo «Cierre automático» ya elegido.
  useEffect(() => {
    if (!catalog || !confirmDate) return;
    const autoClose = catalog.reasons.find((reason) => reason.name === 'Cierre automático');
    if (autoClose) reset((values) => ({ ...values, reasonId: String(autoClose.id) }));
  }, [catalog, confirmDate, reset]);

  useEffect(() => {
    if (changeTime.error) toast.error(changeTime.error, { id: 'change-record-time', toasterId: MODAL_TOASTER_ID });
  }, [changeTime.error]);

  useEffect(() => {
    if (!changeTime.success) return;
    toast.success(changeTime.success, { id: 'change-record-time' });
    onSuccess();
  }, [changeTime.success, onSuccess]);

  if (!catalog) return <FormSkeleton fields={4} />;

  return (
    <form
      className="flex w-full flex-col gap-6"
      noValidate
      onSubmit={handleSubmit((data) => changeTime.handleChangeTime({ timeRecordId: record.id, timeZone: record.timeZone, data }))}
    >
      <FormSection>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="correctionDate">Fecha</Label>
            <Input id="correctionDate" type="date" aria-invalid={!!errors.date} {...register('date')} />
            {errors.date ? <SpanError message={errors.date.message} /> : <HelpText>Del día de la jornada o del siguiente.</HelpText>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="correctionTime">{confirmDate ? 'Hora de salida' : 'Hora correcta'}</Label>
            <Input id="correctionTime" type="time" aria-invalid={!!errors.time} {...register('time')} />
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
        <ActionButton width="responsive" type="submit" loading={changeTime.loading}>
          {changeTime.loading ? 'Guardando…' : confirmDate ? 'Confirmar salida' : 'Guardar corrección'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
