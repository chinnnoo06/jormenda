import type { FormEventHandler } from 'react';
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { HiOutlinePaperAirplane } from 'react-icons/hi2';
import type { TRequestEmailChangeForm } from '@/schemas/user/user.form.schemas';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Notice } from '../../ui/feedback/Notice';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';

type TEmailFormProps = {
  currentEmail: string;
  pendingEmail?: string | null;
  register: UseFormRegister<TRequestEmailChangeForm>;
  errors: FieldErrors<TRequestEmailChangeForm>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  loading: boolean;
};

// Campos del cambio de correo (admin y dueño). El formulario, la petición y los avisos los pone el componente de cada rol.
export const EmailForm = ({ currentEmail, pendingEmail, register, errors, onSubmit, loading }: TEmailFormProps) => (
  <form className="flex w-full flex-col gap-6" noValidate onSubmit={onSubmit}>
    <FormSection>
      <div className="flex flex-col gap-2">
        <Label htmlFor="current-email">Correo actual</Label>
        <Input id="current-email" value={currentEmail} disabled readOnly />
        <HelpText>Con él entras a Jormenda y te llegan los avisos.</HelpText>
      </div>

      {pendingEmail && (
        <Notice tone="neutral" title={`Pendiente de confirmar: ${pendingEmail}`}>
          Abre el enlace que te mandamos a ese correo. Vence en 24 horas.
        </Notice>
      )}

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Correo nuevo</Label>
        <Input id="email" type="email" inputMode="email" autoComplete="off" placeholder="nombre@correo.com" aria-invalid={!!errors.email} {...register('email')} />
        {errors.email ? <SpanError message={errors.email.message} /> : <HelpText>Te mandamos un enlace para confirmarlo. Mientras, sigues entrando con el actual.</HelpText>}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="currentPassword">Contraseña actual</Label>
        <PasswordInput id="currentPassword" autoComplete="current-password" placeholder="Para confirmar que eres tú" aria-invalid={!!errors.currentPassword} {...register('currentPassword')} />
        <SpanError message={errors.currentPassword?.message} />
      </div>
    </FormSection>

    <ActionButton type="submit" loading={loading}>
      {loading ? 'Enviando…' : 'Enviar enlace'}
      <HiOutlinePaperAirplane aria-hidden />
    </ActionButton>
  </form>
);
