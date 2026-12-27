import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useAuthAdmin } from '@/hooks/auth/useAuthAdmin';
import { LoginFormSchema, type TLoginForm } from '@/schemas/auth/auth.form.schemas';
import { LoginForm } from './LoginForm';

export const AdminLoginForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const { login } = useAuthAdmin();

  const { register, handleSubmit, formState: { errors } } = useForm<TLoginForm>({
    resolver: zodResolver(LoginFormSchema),
  });

  useEffect(() => {
    if (login.error) toast.error(login.error, { id: 'login' });
  }, [login.error]);

  useEffect(() => {
    if (login.success) onSuccess();
  }, [login.success, onSuccess]);

  const onSubmit = (data: TLoginForm) => login.handleLogin(data);

  return <LoginForm placeholder="admin@jormenda.com" forgotPasswordHref="/admin/olvide-mi-contrasena" register={register} errors={errors} onSubmit={handleSubmit(onSubmit)} loading={login.loading} />;
};
