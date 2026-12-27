import type { FormEventHandler } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { HiOutlinePaperAirplane } from 'react-icons/hi2';
import type { TEmailForm } from '@/schemas/common/common.form.schemas';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { SpanError } from '../../ui/form/SpanError';

type TForgotPasswordFormProps = {
  placeholder: string;
  register: UseFormRegister<TEmailForm>;
  errors: FieldErrors<TEmailForm>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  loading: boolean;
};

// Campos de «olvidé mi contraseña» (dueño y admin). La petición y los avisos los pone el componente de cada cuenta.
export const ForgotPasswordForm = ({ placeholder, register, errors, onSubmit, loading }: TForgotPasswordFormProps) => {
  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={onSubmit}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Correo</Label>
          <Input id="email" type="email" autoComplete="email" placeholder={placeholder} aria-invalid={!!errors.email} {...register('email')} />
          <SpanError message={errors.email?.message} />
        </div>
      </FormSection>

      <ActionButton type="submit" width="full" loading={loading}>
        {loading ? 'Enviando…' : 'Enviar enlace'}
        <HiOutlinePaperAirplane aria-hidden />
      </ActionButton>
    </form>
  );
};
