import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useAuthAdmin } from '@/hooks/auth/useAuthAdmin';
import { EmailFormSchema, type TEmailForm } from '@/schemas/common/common.form.schemas';
import { ForgotPasswordForm } from './ForgotPasswordForm';

export const AdminForgotPasswordForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const { forgotPassword } = useAuthAdmin();

  const { register, handleSubmit, formState: { errors } } = useForm<TEmailForm>({
    resolver: zodResolver(EmailFormSchema),
  });

  useEffect(() => {
    if (forgotPassword.error) toast.error(forgotPassword.error, { id: 'forgot-password' });
  }, [forgotPassword.error]);

  useEffect(() => {
    if (forgotPassword.success) onSuccess();
  }, [forgotPassword.success, onSuccess]);

  const onSubmit = (data: TEmailForm) => forgotPassword.handleForgotPassword(data.email);

  return <ForgotPasswordForm placeholder="admin@jormenda.com" register={register} errors={errors} onSubmit={handleSubmit(onSubmit)} loading={forgotPassword.loading} />;
};
