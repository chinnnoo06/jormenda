import type { FormEventHandler } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { HiOutlineCheck } from 'react-icons/hi2';
import type { TResetPasswordForm } from '@/schemas/auth/auth.form.schemas';
import { PASSWORD_HELP } from '@/utils/data/dashboard/formOptions';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';

type TResetPasswordFormProps = {
  register: UseFormRegister<TResetPasswordForm>;
  errors: FieldErrors<TResetPasswordForm>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  loading: boolean;
};

// Campos de «restablecer contraseña» (dueño y admin). La petición y los avisos los pone el componente de cada cuenta.
export const ResetPasswordForm = ({ register, errors, onSubmit, loading }: TResetPasswordFormProps) => {
  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={onSubmit}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Contraseña nueva</Label>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            placeholder="De 8 a 72 caracteres"
            aria-invalid={!!errors.password}
            {...register('password')}
          />
          {errors.password ? <SpanError message={errors.password.message} /> : <HelpText>{PASSWORD_HELP}</HelpText>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">Repítela</Label>
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            placeholder="Escríbela otra vez"
            aria-invalid={!!errors.confirmPassword}
            {...register('confirmPassword')}
          />
          <SpanError message={errors.confirmPassword?.message} />
        </div>
      </FormSection>

      <ActionButton type="submit" width="full" loading={loading}>
        {loading ? 'Guardando…' : 'Guardar contraseña'}
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    </form>
  );
};
