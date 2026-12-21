import { HiOutlinePaperAirplane } from 'react-icons/hi2';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { EmailFormSchema, type TEmailForm } from '@/schemas/common/common.form.schemas';
import { forgotAdminPassword, forgotOwnerPassword } from '@/services/auth/auth.service';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { SpanError } from '../../ui/form/SpanError';

const ACCOUNT = {
  owner: { requestLink: forgotOwnerPassword, placeholder: 'nombre@tuempresa.mx' },
  admin: { requestLink: forgotAdminPassword, placeholder: 'admin@jormenda.com' },
} as const;

type TForgotPasswordFormProps = {
  account: keyof typeof ACCOUNT;
  onSuccess: () => void;
};

export const ForgotPasswordForm = ({ account, onSuccess }: TForgotPasswordFormProps) => {
  const { requestLink, placeholder } = ACCOUNT[account];

  const { register, handleSubmit, formState: { errors } } = useForm<TEmailForm>({
    resolver: zodResolver(EmailFormSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: requestLink,
    onSuccess: (state) => {
      if (state.error) {
        toast.error(state.error, { id: 'forgot-password' });
        return;
      }
      onSuccess();
    },
  });

  const onSubmit = (data: TEmailForm) => mutate(data.email);

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Correo</Label>
          <Input id="email" type="email" autoComplete="email" placeholder={placeholder} aria-invalid={!!errors.email} {...register('email')} />
          <SpanError message={errors.email?.message} />
        </div>
      </FormSection>

      <ActionButton type="submit" width="full" loading={isPending}>
        {isPending ? 'Enviando…' : 'Enviar enlace'}
        <HiOutlinePaperAirplane aria-hidden />
      </ActionButton>
    </form>
  );
};
