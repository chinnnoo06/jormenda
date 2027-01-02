import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useWorker } from '@/hooks/user/worker/useWorker';
import { LACTATION_MODALITIES, WORKER_CONDITION_TYPES } from '@/schemas/user/worker/condition/condition.schemas';
import { CreateWorkerFormSchema, type TCreateWorkerForm } from '@/schemas/user/worker/worker.form.schemas';
import type { TCreatedWorker } from '@/types/dashboard/worker';
import { WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { CONDITION, LACTATION_MODALITY } from '@/utils/data/dashboard/workerLabels';
import { LACTATION_OWNER_HELP } from '@/utils/data/dashboard/warningTexts';
import { getInitials } from '@/utils/dashboard/initials';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { FormSectionTitle } from '@/components/dashboard/ui/form/FormSectionTitle';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { ImageField } from '@/components/dashboard/ui/form/ImageField';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { MaskedInput } from '@/components/dashboard/ui/form/MaskedInput';
import { Select } from '@/components/dashboard/ui/form/Select';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';

type TCreateWorkerFormProps = {
  onSuccess: (created: TCreatedWorker) => void;
  onCancel: () => void;
};

const EMPTY_WORKER: TCreateWorkerForm = {
  fullName: '',
  username: '',
  employeeNumber: '',
  phone: '',
  email: '',
  birthDate: '',
  curp: '',
  position: '',
  startTime: '',
  endTime: '',
  restDay: '',
  hireDate: '',
  condition: { type: '', modality: '', startDate: '', endDate: '' },
};

export const CreateWorkerForm = ({ onSuccess, onCancel }: TCreateWorkerFormProps) => {
  const { createWorker } = useWorker();

  const { register, handleSubmit, control, setValue, formState: { errors } } = useForm<TCreateWorkerForm>({
    resolver: zodResolver(CreateWorkerFormSchema),
    defaultValues: EMPTY_WORKER,
  });

  const [workerAvatar, fullName, conditionType] = useWatch({ control, name: ['workerAvatar', 'fullName', 'condition.type'] });

  useEffect(() => {
    if (createWorker.error) toast.error(createWorker.error, { id: 'create-worker', toasterId: MODAL_TOASTER_ID });
  }, [createWorker.error]);

  useEffect(() => {
    if (createWorker.success && createWorker.link) {
      toast.success(createWorker.success, { id: 'create-worker', toasterId: MODAL_TOASTER_ID });
      onSuccess({ link: createWorker.link, workerName: fullName.trim(), warnings: createWorker.warnings });
    }
  }, [createWorker.success, createWorker.link, createWorker.warnings, fullName, onSuccess]);

  const onSubmit = (data: TCreateWorkerForm) => createWorker.handleCreateWorker(data);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <FormSectionTitle>Datos personales</FormSectionTitle>

        <ImageField
          image={workerAvatar ?? null}
          onChange={(file) => setValue('workerAvatar', file ?? undefined, { shouldValidate: true })}
          error={errors.workerAvatar?.message}
          label="Foto"
          optional
          initials={getInitials(fullName)}
          help="JPG, PNG o WebP."
        />

        <div className="flex flex-col gap-2">
          <Label htmlFor="fullName">Nombre completo</Label>
          <Input id="fullName" autoComplete="off" placeholder="Nombre y apellidos" aria-invalid={!!errors.fullName} {...register('fullName')} />
          {errors.fullName ? <SpanError message={errors.fullName.message} /> : <HelpText>Así aparece en sus registros y reportes.</HelpText>}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="birthDate">Fecha de nacimiento</Label>
            <Input id="birthDate" type="date" aria-invalid={!!errors.birthDate} {...register('birthDate')} />
            {errors.birthDate ? <SpanError message={errors.birthDate.message} /> : <HelpText>Con ella sabemos si es menor de edad.</HelpText>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="curp">CURP</Label>
            <MaskedInput id="curp" mask="curp" autoComplete="off" spellCheck={false} placeholder="18 caracteres" className="placeholder:normal-case" aria-invalid={!!errors.curp} {...register('curp')} />
            {errors.curp ? <SpanError message={errors.curp.message} /> : <HelpText>La pide el registro de jornada de la STPS.</HelpText>}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="phone" optional>Teléfono</Label>
            <MaskedInput id="phone" type="tel" mask="phone" autoComplete="off" placeholder="477 318 9902" aria-invalid={!!errors.phone} {...register('phone')} />
            <SpanError message={errors.phone?.message} />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email" optional>Correo</Label>
            <Input id="email" type="email" autoComplete="off" placeholder="nombre@correo.com" aria-invalid={!!errors.email} {...register('email')} />
            <SpanError message={errors.email?.message} />
          </div>
        </div>
      </FormSection>

      <FormSection>
        <FormSectionTitle>Acceso</FormSectionTitle>

        <div className="flex flex-col gap-2">
          <Label htmlFor="username">Usuario</Label>
          <Input id="username" autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="Ej. hector.arriaga" aria-invalid={!!errors.username} {...register('username')} />
          {errors.username ? <SpanError message={errors.username.message} /> : <HelpText>Con él inicia sesión. Puede ser su teléfono. Sin espacios ni acentos.</HelpText>}
        </div>
      </FormSection>

      <FormSection>
        <FormSectionTitle>Datos laborales</FormSectionTitle>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="employeeNumber" optional>Número de empleado</Label>
            <Input id="employeeNumber" autoComplete="off" placeholder="Ej. 0012" aria-invalid={!!errors.employeeNumber} {...register('employeeNumber')} />
            {errors.employeeNumber ? <SpanError message={errors.employeeNumber.message} /> : <HelpText>El que usas en tu empresa para identificarlo.</HelpText>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="position">Puesto</Label>
            <Input id="position" autoComplete="off" placeholder="Ej. Operador de reparto" aria-invalid={!!errors.position} {...register('position')} />
            <SpanError message={errors.position?.message} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="hireDate">Fecha de alta</Label>
          <Input id="hireDate" type="date" aria-invalid={!!errors.hireDate} {...register('hireDate')} />
          {errors.hireDate ? <SpanError message={errors.hireDate.message} /> : <HelpText>No puede ser futura.</HelpText>}
        </div>
      </FormSection>

      <FormSection>
        <FormSectionTitle>Horario</FormSectionTitle>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="startTime" optional>Entrada</Label>
            <Input id="startTime" type="time" aria-invalid={!!errors.startTime} {...register('startTime')} />
            {errors.startTime ? <SpanError message={errors.startTime.message} /> : <HelpText>Captura entrada y salida, o ninguna.</HelpText>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="endTime" optional>Salida</Label>
            <Input id="endTime" type="time" aria-invalid={!!errors.endTime} {...register('endTime')} />
            {errors.endTime ? <SpanError message={errors.endTime.message} /> : <HelpText>Con el horario te avisamos si genera horas extra.</HelpText>}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="restDay">Día de descanso</Label>
          <Select id="restDay" required aria-invalid={!!errors.restDay} {...register('restDay')}>
            <option value="" disabled>Elige el día</option>
            {WEEK_DAY_OPTIONS.map((day) => (
              <option key={day.value} value={day.value}>{day.label}</option>
            ))}
          </Select>
          <SpanError message={errors.restDay?.message} />
        </div>
      </FormSection>

      <FormSection>
        <FormSectionTitle>Condición</FormSectionTitle>

        <div className="flex flex-col gap-2">
          <Label htmlFor="conditionType" optional>Embarazo o lactancia</Label>
          <Select id="conditionType" aria-invalid={!!errors.condition?.type} {...register('condition.type')}>
            <option value="">Ninguna</option>
            {WORKER_CONDITION_TYPES.map((type) => (
              <option key={type} value={type}>{CONDITION[type]}</option>
            ))}
          </Select>
          {errors.condition?.type ? <SpanError message={errors.condition.type.message} /> : <HelpText>Dato sensible: solo lo ves tú. Sirve para los avisos de horas extra y trabajo nocturno.</HelpText>}
        </div>

        {conditionType === 'lactation' && (
          <div className="flex flex-col gap-2">
            <Label htmlFor="conditionModality">Modalidad</Label>
            <Select id="conditionModality" required aria-invalid={!!errors.condition?.modality} {...register('condition.modality')}>
              <option value="" disabled>Elige la modalidad</option>
              {LACTATION_MODALITIES.map((modality) => (
                <option key={modality} value={modality}>{LACTATION_MODALITY[modality]}</option>
              ))}
            </Select>
            {errors.condition?.modality ? (
              <SpanError message={errors.condition.modality.message} />
            ) : (
              <HelpText>{LACTATION_OWNER_HELP}</HelpText>
            )}
          </div>
        )}

        {conditionType && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="conditionStartDate">Desde</Label>
              <Input id="conditionStartDate" type="date" aria-invalid={!!errors.condition?.startDate} {...register('condition.startDate')} />
              {errors.condition?.startDate ? <SpanError message={errors.condition.startDate.message} /> : <HelpText>No puede ser futura.</HelpText>}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="conditionEndDate" optional>Hasta</Label>
              <Input id="conditionEndDate" type="date" aria-invalid={!!errors.condition?.endDate} {...register('condition.endDate')} />
              {errors.condition?.endDate ? <SpanError message={errors.condition.endDate.message} /> : <HelpText>Si no la sabes, la terminas después.</HelpText>}
            </div>
          </div>
        )}
      </FormSection>

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={createWorker.loading}>
          {createWorker.loading ? 'Dando de alta…' : 'Dar de alta'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
