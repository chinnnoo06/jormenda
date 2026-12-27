import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useProfileAdmin } from '@/hooks/user/admin/useProfileAdmin';
import { ChangePasswordFormSchema, type TChangePasswordForm } from '@/schemas/user/user.form.schemas';
import { PasswordForm } from '../../settings/forms/PasswordForm';

export const ChangePasswordForm = () => {
  const { changePassword } = useProfileAdmin();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<TChangePasswordForm>({
    resolver: zodResolver(ChangePasswordFormSchema),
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

  const onSubmit = (data: TChangePasswordForm) => changePassword.handleChangePassword(data);

  return <PasswordForm register={register} errors={errors} onSubmit={handleSubmit(onSubmit)} loading={changePassword.loading} />;
};
