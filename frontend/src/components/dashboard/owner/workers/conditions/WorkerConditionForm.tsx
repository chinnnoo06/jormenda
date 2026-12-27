import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { LACTATION_MODALITIES, WORKER_CONDITION_TYPES } from '@/schemas/user/worker/condition/condition.schemas';
import type { TWorkerConditionForm } from '@/schemas/user/worker/condition/condition.form.schemas';
import { CONDITION, LACTATION_MODALITY } from '@/utils/data/dashboard/workerLabels';
import { LACTATION_OWNER_HELP } from '@/utils/data/dashboard/warningTexts';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { Select } from '@/components/dashboard/ui/form/Select';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';

type TWorkerConditionFormProps = {
  register: UseFormRegister<TWorkerConditionForm>;
  errors: FieldErrors<TWorkerConditionForm>;
  conditionType: TWorkerConditionForm['type'] | '';
  onSubmit: () => void;
  onCancel: () => void;
  loading: boolean;
  submitText: string;
  loadingText: string;
};

// Campos comunes de registrar un periodo y corregir el vigente (mismo validador en el backend).
export const WorkerConditionForm = ({ register, errors, conditionType, onSubmit, onCancel, loading, submitText, loadingText }: TWorkerConditionFormProps) => (
  <form className="flex w-full flex-col gap-6" noValidate onSubmit={onSubmit}>
    <FormSection>
      <div className="flex flex-col gap-2">
        <Label htmlFor="conditionType">Condición</Label>
        <Select id="conditionType" defaultValue="" required aria-invalid={!!errors.type} {...register('type')}>
          <option value="" disabled>Elige la condición</option>
          {WORKER_CONDITION_TYPES.map((type) => (
            <option key={type} value={type}>{CONDITION[type]}</option>
          ))}
        </Select>
        {errors.type ? <SpanError message={errors.type.message} /> : <HelpText>Dato sensible: solo lo ves tú.</HelpText>}
      </div>

      {conditionType === 'lactation' && (
        <div className="flex flex-col gap-2">
          <Label htmlFor="conditionModality">Modalidad</Label>
          <Select id="conditionModality" required aria-invalid={!!errors.modality} {...register('modality')}>
            <option value="" disabled>Elige la modalidad</option>
            {LACTATION_MODALITIES.map((modality) => (
              <option key={modality} value={modality}>{LACTATION_MODALITY[modality]}</option>
            ))}
          </Select>
          {errors.modality ? <SpanError message={errors.modality.message} /> : <HelpText>{LACTATION_OWNER_HELP}</HelpText>}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="conditionStartDate">Desde</Label>
          <Input id="conditionStartDate" type="date" aria-invalid={!!errors.startDate} {...register('startDate')} />
          {errors.startDate ? <SpanError message={errors.startDate.message} /> : <HelpText>No puede ser futura.</HelpText>}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="conditionEndDate" optional>Hasta</Label>
          <Input id="conditionEndDate" type="date" aria-invalid={!!errors.endDate} {...register('endDate')} />
          {errors.endDate ? <SpanError message={errors.endDate.message} /> : <HelpText>Vacía, sigue vigente. Puede ser futura: termina sola ese día.</HelpText>}
        </div>
      </div>
    </FormSection>

    <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
      <ActionButton width="responsive" variant="outline" onClick={onCancel}>
        <HiOutlineXMark aria-hidden />
        Cancelar
      </ActionButton>
      <ActionButton width="responsive" type="submit" loading={loading}>
        {loading ? loadingText : submitText}
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    </div>
  </form>
);
