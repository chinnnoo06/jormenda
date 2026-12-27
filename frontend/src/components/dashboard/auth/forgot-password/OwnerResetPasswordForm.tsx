import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useAuthOwner } from '@/hooks/auth/useAuthOwner';
import { ResetPasswordFormSchema, type TResetPasswordForm } from '@/schemas/auth/auth.form.schemas';
import { ResetPasswordForm } from './ResetPasswordForm';

type TOwnerResetPasswordFormProps = {
  token: string;
  onSuccess: () => void;
};

export const OwnerResetPasswordForm = ({ token, onSuccess }: TOwnerResetPasswordFormProps) => {
  const { resetPassword } = useAuthOwner();

  const { register, handleSubmit, formState: { errors } } = useForm<TResetPasswordForm>({
    resolver: zodResolver(ResetPasswordFormSchema),
  });

  useEffect(() => {
    if (resetPassword.error) toast.error(resetPassword.error, { id: 'reset-password' });
  }, [resetPassword.error]);

  useEffect(() => {
    if (resetPassword.success) onSuccess();
  }, [resetPassword.success, onSuccess]);

  const onSubmit = (data: TResetPasswordForm) => resetPassword.handleResetPassword({ token, password: data.password });

  return <ResetPasswordForm register={register} errors={errors} onSubmit={handleSubmit(onSubmit)} loading={resetPassword.loading} />;
};
