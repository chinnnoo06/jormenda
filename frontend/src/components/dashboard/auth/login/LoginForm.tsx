import type { FormEventHandler } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { Link } from 'react-router';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import type { TLoginForm } from '@/schemas/auth/auth.form.schemas';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';
import { FOCUS_RING } from '../../ui/styles';

type TLoginFormProps = {
  placeholder: string;
  forgotPasswordHref: string;
  register: UseFormRegister<TLoginForm>;
  errors: FieldErrors<TLoginForm>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  loading: boolean;
};

// Campos del login con correo (dueño y admin). La petición y los avisos los pone el componente de cada cuenta.
export const LoginForm = ({ placeholder, forgotPasswordHref, register, errors, onSubmit, loading }: TLoginFormProps) => {
  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={onSubmit}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Correo</Label>
          <Input id="email" type="email" autoComplete="username" placeholder={placeholder} aria-invalid={!!errors.email} {...register('email')} />
          <SpanError message={errors.email?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="password">Contraseña</Label>
            <Link to={forgotPasswordHref} className={`text-xs font-medium text-brand transition-colors duration-300 hover:text-brand-hover lg:text-sm ${FOCUS_RING}`}>
              ¿La olvidaste?
            </Link>
          </div>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="Escribe tu contraseña"
            aria-invalid={!!errors.password}
            {...register('password')}
          />
          <SpanError message={errors.password?.message} />
        </div>
      </FormSection>

      <ActionButton type="submit" width="full" loading={loading}>
        {loading ? 'Entrando…' : 'Iniciar sesión'}
        <HiOutlineArrowRight aria-hidden />
      </ActionButton>
    </form>
  );
};
