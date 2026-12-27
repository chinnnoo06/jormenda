import type { FormEventHandler } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { HiOutlineCheck } from 'react-icons/hi2';
import type { TChangePasswordForm } from '@/schemas/user/user.form.schemas';
import { PASSWORD_HELP } from '@/utils/data/dashboard/formOptions';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';

type TPasswordFormProps = {
  register: UseFormRegister<TChangePasswordForm>;
  errors: FieldErrors<TChangePasswordForm>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  loading: boolean;
};

// Campos del cambio de contraseña (admin y dueño). El formulario, la petición y los avisos los pone el componente de cada rol.
export const PasswordForm = ({ register, errors, onSubmit, loading }: TPasswordFormProps) => (
  <form className="flex w-full flex-col gap-6" noValidate onSubmit={onSubmit}>
    <FormSection>
      <div className="flex flex-col gap-2">
        <Label htmlFor="currentPassword">Contraseña actual</Label>
        <PasswordInput id="currentPassword" autoComplete="current-password" aria-invalid={!!errors.currentPassword} {...register('currentPassword')} />
        <SpanError message={errors.currentPassword?.message} />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Contraseña nueva</Label>
        <PasswordInput id="password" autoComplete="new-password" aria-invalid={!!errors.password} {...register('password')} />
        {errors.password ? <SpanError message={errors.password.message} /> : <HelpText>{PASSWORD_HELP} Usa una que no uses en otro lado.</HelpText>}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="confirmPassword">Repite la contraseña nueva</Label>
        <PasswordInput id="confirmPassword" autoComplete="new-password" aria-invalid={!!errors.confirmPassword} {...register('confirmPassword')} />
        <SpanError message={errors.confirmPassword?.message} />
      </div>
    </FormSection>

    <ActionButton type="submit" loading={loading}>
      {loading ? 'Cambiando…' : 'Cambiar contraseña'}
      <HiOutlineCheck aria-hidden />
    </ActionButton>
  </form>
);
