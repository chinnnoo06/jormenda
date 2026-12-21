import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { useAdmin } from '@/hooks/user/admin/useAdmin';
import { ChangeAdminPasswordFormSchema, type TChangeAdminPasswordForm } from '@/schemas/user/admin/admin.form.schemas';
import { PASSWORD_HELP } from '@/utils/data/catalogs';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';

export const ChangePasswordForm = () => {
  const { changePassword } = useAdmin();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<TChangeAdminPasswordForm>({
    resolver: zodResolver(ChangeAdminPasswordFormSchema),
    defaultValues: { currentPassword: '', password: '', confirmPassword: '' },
  });

  useEffect(() => {
    if (changePassword.error) toast.error(changePassword.error, { id: 'change-password' });
  }, [changePassword.error]);

  useEffect(() => {
    if (changePassword.success) {
      toast.success(changePassword.success, { id: 'change-password' });
      reset();
    }
  }, [changePassword.success, reset]);

  const onSubmit = (data: TChangeAdminPasswordForm) => changePassword.handleChangePassword(data);

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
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

      <ActionButton type="submit" loading={changePassword.loading}>
        {changePassword.loading ? 'Cambiando…' : 'Cambiar contraseña'}
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    </form>
  );
};
