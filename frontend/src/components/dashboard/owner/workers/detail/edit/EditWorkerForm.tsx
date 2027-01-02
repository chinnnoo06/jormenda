import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck, HiOutlineXMark } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useWorker } from '@/hooks/user/worker/useWorker';
import { UpdateWorkerFormSchema, type TUpdateWorkerForm } from '@/schemas/user/worker/worker.form.schemas';
import type { TWorkerForOwner } from '@/schemas/user/worker/worker.schemas';
import { WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { MODAL_TOASTER_ID } from '@/utils/dashboard/toast';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { FormSection } from '@/components/dashboard/ui/form/FormSection';
import { FormSectionTitle } from '@/components/dashboard/ui/form/FormSectionTitle';
import { HelpText } from '@/components/dashboard/ui/form/HelpText';
import { Input } from '@/components/dashboard/ui/form/Input';
import { Label } from '@/components/dashboard/ui/form/Label';
import { MaskedInput } from '@/components/dashboard/ui/form/MaskedInput';
import { Select } from '@/components/dashboard/ui/form/Select';
import { SpanError } from '@/components/dashboard/ui/form/SpanError';

type TEditWorkerFormProps = {
  worker: TWorkerForOwner;
  /** Con los avisos del horario base (vacío si no hay). */
  onSuccess: (warnings: string[]) => void;
  onCancel: () => void;
};

// Mismos campos que el alta, sin foto (se cambia en la tarjeta) ni condición (tiene su pestaña).
export const EditWorkerForm = ({ worker, onSuccess, onCancel }: TEditWorkerFormProps) => {
  const { updateWorker } = useWorker({ workerId: worker.publicId });

  const { register, handleSubmit, formState: { errors } } = useForm<TUpdateWorkerForm>({
    resolver: zodResolver(UpdateWorkerFormSchema),
    defaultValues: {
      fullName: worker.fullName,
      username: worker.username,
      employeeNumber: worker.employeeNumber ?? '',
      phone: worker.phone ?? '',
      email: worker.email ?? '',
      birthDate: worker.birthDate,
      curp: worker.curp,
      position: worker.position,
      startTime: worker.startTime?.slice(0, 5) ?? '',
      endTime: worker.endTime?.slice(0, 5) ?? '',
      restDay: worker.restDay,
      hireDate: worker.hireDate,
    },
  });

  useEffect(() => {
    if (updateWorker.error) toast.error(updateWorker.error, { id: 'update-worker', toasterId: MODAL_TOASTER_ID });
  }, [updateWorker.error]);

  useEffect(() => {
    if (!updateWorker.success) return;
    toast.success(updateWorker.success, { id: 'update-worker', toasterId: updateWorker.warnings.length > 0 ? MODAL_TOASTER_ID : undefined });
    onSuccess(updateWorker.warnings);
  }, [updateWorker.success, updateWorker.warnings, onSuccess]);

  const onSubmit = (data: TUpdateWorkerForm) => updateWorker.handleUpdateWorker(data);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <FormSectionTitle>Datos personales</FormSectionTitle>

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
          {errors.username ? <SpanError message={errors.username.message} /> : <HelpText>Con él inicia sesión. Si lo cambias, avísale: el anterior deja de servir.</HelpText>}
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

      <div className="flex flex-col-reverse gap-2 small:flex-row small:justify-end">
        <ActionButton width="responsive" variant="outline" onClick={onCancel}>
          <HiOutlineXMark aria-hidden />
          Cancelar
        </ActionButton>
        <ActionButton width="responsive" type="submit" loading={updateWorker.loading}>
          {updateWorker.loading ? 'Guardando…' : 'Guardar cambios'}
          <HiOutlineCheck aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
