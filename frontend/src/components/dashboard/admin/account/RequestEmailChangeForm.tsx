import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlinePaperAirplane } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useAdmin } from '@/hooks/user/admin/useAdmin';
import { RequestAdminEmailChangeFormSchema, type TRequestAdminEmailChangeForm } from '@/schemas/user/admin/admin.form.schemas';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';

type TRequestEmailChangeFormProps = {
  currentEmail: string;
};

export const RequestEmailChangeForm = ({ currentEmail }: TRequestEmailChangeFormProps) => {
  const { requestEmailChange } = useAdmin();

  const { register, handleSubmit, getValues, reset, formState: { errors } } = useForm<TRequestAdminEmailChangeForm>({
    resolver: zodResolver(RequestAdminEmailChangeFormSchema),
    defaultValues: { email: '', currentPassword: '' },
  });

  useEffect(() => {
    if (requestEmailChange.error) toast.error(requestEmailChange.error, { id: 'request-email-change' });
  }, [requestEmailChange.error]);

  useEffect(() => {
    if (requestEmailChange.success) {
      toast.success(requestEmailChange.success, { id: 'request-email-change', description: `Ábrelo en ${getValues('email')} para confirmar el cambio.` });
      reset();
    }
  }, [requestEmailChange.success, getValues, reset]);

  const onSubmit = (data: TRequestAdminEmailChangeForm) => requestEmailChange.handleRequestEmailChange(data);

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="current-email">Correo actual</Label>
          <Input id="current-email" value={currentEmail} disabled readOnly />
          <HelpText>Con él entras al panel y te llegan los avisos.</HelpText>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Correo nuevo</Label>
          <Input id="email" type="email" inputMode="email" autoComplete="off" placeholder="nombre@jormenda.com" aria-invalid={!!errors.email} {...register('email')} />
          {errors.email ? <SpanError message={errors.email.message} /> : <HelpText>Te mandamos un enlace para confirmarlo. Mientras, sigues entrando con el actual.</HelpText>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="currentPassword">Contraseña actual</Label>
          <PasswordInput id="currentPassword" autoComplete="current-password" placeholder="Para confirmar que eres tú" aria-invalid={!!errors.currentPassword} {...register('currentPassword')} />
          <SpanError message={errors.currentPassword?.message} />
        </div>
      </FormSection>

      <ActionButton type="submit" loading={requestEmailChange.loading}>
        {requestEmailChange.loading ? 'Enviando…' : 'Enviar enlace'}
        <HiOutlinePaperAirplane aria-hidden />
      </ActionButton>
    </form>
  );
};
