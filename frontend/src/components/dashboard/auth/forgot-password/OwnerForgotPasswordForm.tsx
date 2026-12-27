import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useAuthOwner } from '@/hooks/auth/useAuthOwner';
import { EmailFormSchema, type TEmailForm } from '@/schemas/common/common.form.schemas';
import { ForgotPasswordForm } from './ForgotPasswordForm';

export const OwnerForgotPasswordForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const { forgotPassword } = useAuthOwner();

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

  return <ForgotPasswordForm placeholder="nombre@tuempresa.mx" register={register} errors={errors} onSubmit={handleSubmit(onSubmit)} loading={forgotPassword.loading} />;
};
