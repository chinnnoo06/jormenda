import { HiOutlineCheck } from 'react-icons/hi2';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ResetPasswordFormSchema, type TResetPasswordForm } from '@/schemas/auth/auth.form.schemas';
import { resetAdminPassword, resetOwnerPassword } from '@/services/auth/auth.service';
import { PASSWORD_HELP } from '@/utils/data/catalogs';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';

const RESET_PASSWORD = {
  owner: resetOwnerPassword,
  admin: resetAdminPassword,
} as const;

type TResetPasswordFormProps = {
  account: keyof typeof RESET_PASSWORD;
  token: string;
  onSuccess: () => void;
};

export const ResetPasswordForm = ({ account, token, onSuccess }: TResetPasswordFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<TResetPasswordForm>({
    resolver: zodResolver(ResetPasswordFormSchema),
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (password: string) => RESET_PASSWORD[account](token, password),
    onSuccess: (state) => {
      if (state.error) {
        toast.error(state.error, { id: 'reset-password' });
        return;
      }
      onSuccess();
    },
  });


  const onSubmit = (data: TResetPasswordForm) => mutate(data.password);

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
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

      <ActionButton type="submit" width="full" loading={isPending}>
        {isPending ? 'Guardando…' : 'Guardar contraseña'}
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    </form>
  );
};
