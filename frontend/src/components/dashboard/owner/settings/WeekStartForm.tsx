import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useWeekStart } from '@/hooks/company/week-start/useWeekStart';
import type { TCompanyForOwner } from '@/schemas/company/company.schemas';
import { UpdateWeekStartFormSchema, type TUpdateWeekStartForm } from '@/schemas/company/week-start/week-start.form.schemas';
import { WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { formatLocalDate, todayIn } from '@/utils/formatDate';
import { getWeekDayLabel, getWeekStartChange } from '@/utils/dashboard/weekStart';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { InfoList } from '../../ui/data-display/InfoList';
import { Notice } from '../../ui/feedback/Notice';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { Label } from '../../ui/form/Label';
import { Select } from '../../ui/form/Select';
import { SpanError } from '../../ui/form/SpanError';
import { ConfirmModal } from '../../ui/modal/ConfirmModal';

type TWeekStartFormProps = {
  company: TCompanyForOwner;
  readOnly: boolean;
};

// Qué pasa si se guarda ese día: nada, cancelar el cambio programado o programar uno nuevo (con su fecha y la semana corta).
const getPreview = (company: TCompanyForOwner, newDay: string) => {
  const { weekStartDay, scheduledWeekStart } = company;

  if (newDay === weekStartDay) {
    return scheduledWeekStart ? { canSave: true, text: `Se cancela el cambio programado y las semanas siguen empezando en ${getWeekDayLabel(weekStartDay).toLowerCase()}.` } : { canSave: false, text: 'Es el día actual.' };
  }
  if (newDay === scheduledWeekStart?.weekStartDay) return { canSave: false, text: 'Ya está programado.' };

  const { effectiveFrom, shortWeek } = getWeekStartChange(todayIn(company.timeZone), weekStartDay, newDay);
  const short = shortWeek
    ? ` Del ${formatLocalDate(shortWeek.from)} al ${formatLocalDate(shortWeek.to)} será una semana corta de ${shortWeek.days} ${shortWeek.days === 1 ? 'día' : 'días'}: sus límites semanales se ajustan a esos días.`
    : '';

  return { canSave: true, text: `Las semanas empezarán en ${getWeekDayLabel(newDay).toLowerCase()} desde el ${formatLocalDate(effectiveFrom)}.${short}` };
};

export const WeekStartForm = ({ company, readOnly }: TWeekStartFormProps) => {
  const { updateWeekStart } = useWeekStart();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const { weekStartDay, scheduledWeekStart } = company;

  const { register, handleSubmit, control, formState: { errors } } = useForm<TUpdateWeekStartForm>({
    resolver: zodResolver(UpdateWeekStartFormSchema),
    defaultValues: { weekStartDay: scheduledWeekStart?.weekStartDay ?? weekStartDay },
  });

  const newDay = useWatch({ control, name: 'weekStartDay' });
  const preview = getPreview(company, newDay);

  useEffect(() => {
    if (updateWeekStart.error) toast.error(updateWeekStart.error, { id: 'update-week-start' });
  }, [updateWeekStart.error]);

  useEffect(() => {
    if (updateWeekStart.success) toast.success(updateWeekStart.success, { id: 'update-week-start' });
  }, [updateWeekStart.success]);

  const onConfirm = handleSubmit((data) => {
    setConfirmOpen(false);
    updateWeekStart.handleUpdateWeekStart(data);
  });

  return (
    <form
      className="flex w-full flex-col gap-6"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setConfirmOpen(true);
      }}
    >
      <InfoList items={[{ label: 'Día actual', value: getWeekDayLabel(weekStartDay) }]} />

      {scheduledWeekStart && (
        <Notice tone="neutral" title={`Cambio programado: ${getWeekDayLabel(scheduledWeekStart.weekStartDay).toLowerCase()}, desde el ${formatLocalDate(scheduledWeekStart.effectiveFrom)}`}>
          Mientras no llegue esa fecha puedes cambiarlo por otro día o cancelarlo eligiendo el día actual.
        </Notice>
      )}

      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="weekStartDay">Nuevo día de inicio</Label>
          <Select id="weekStartDay" disabled={readOnly} aria-invalid={!!errors.weekStartDay} {...register('weekStartDay')}>
            {WEEK_DAY_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </Select>
          {errors.weekStartDay ? <SpanError message={errors.weekStartDay.message} /> : <HelpText>{preview.text}</HelpText>}
        </div>
      </FormSection>

      <ActionButton type="submit" loading={updateWeekStart.loading} disabled={readOnly || !preview.canSave}>
        {updateWeekStart.loading ? 'Guardando…' : 'Guardar cambio'}
        <HiOutlineCheck aria-hidden />
      </ActionButton>

      <ConfirmModal
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="¿Cambiar el inicio de semana?"
        desc={`${preview.text} La semana en curso no cambia y lo ya calculado no se recalcula.`}
        confirmText="Confirmar"
        handleConfirm={onConfirm}
      />
    </form>
  );
};
