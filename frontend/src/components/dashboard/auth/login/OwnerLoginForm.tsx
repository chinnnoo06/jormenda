import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useAuthOwner } from '@/hooks/auth/useAuthOwner';
import { LoginFormSchema, type TLoginForm } from '@/schemas/auth/auth.form.schemas';
import { LoginForm } from './LoginForm';

type TOwnerLoginFormProps = {
  onSuccess: () => void;
  onUnverified: (email: string) => void;
};

export const OwnerLoginForm = ({ onSuccess, onUnverified }: TOwnerLoginFormProps) => {
  const { login } = useAuthOwner();

  const { register, handleSubmit, getValues, formState: { errors } } = useForm<TLoginForm>({
    resolver: zodResolver(LoginFormSchema),
  });

  useEffect(() => {
    if (!login.error) return;
    if (login.code === 'EMAIL_NOT_VERIFIED') return onUnverified(getValues('email'));
    toast.error(login.error, { id: 'login' });
  }, [login.error, login.code, onUnverified, getValues]);

  useEffect(() => {
    if (login.success) onSuccess();
  }, [login.success, onSuccess]);

  const onSubmit = (data: TLoginForm) => login.handleLogin(data);

  return <LoginForm placeholder="nombre@tuempresa.mx" forgotPasswordHref="/olvide-mi-contrasena" register={register} errors={errors} onSubmit={handleSubmit(onSubmit)} loading={login.loading} />;
};
