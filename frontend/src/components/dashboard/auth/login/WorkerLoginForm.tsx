import { useEffect } from 'react';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { LoginWorkerFormSchema, type TLoginWorkerForm } from '@/schemas/auth/auth.form.schemas';
import { useAuthWorker } from '@/hooks/auth/useAuthWorker';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';

export const WorkerLoginForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<TLoginWorkerForm>({
    resolver: zodResolver(LoginWorkerFormSchema),
  });

  const { login } = useAuthWorker();

  useEffect(() => {
    if (login.error) toast.error(login.error, { id: 'worker-login' });
  }, [login.error]);

  useEffect(() => {
    if (login.success) onSuccess();
  }, [login.success, onSuccess]);

  const onSubmit = (data: TLoginWorkerForm) => login.handleLogin(data);

  return (
    <form className="flex w-full flex-col gap-6" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="username">Usuario</Label>
          <Input
            id="username"
            autoComplete="username"
            autoCapitalize="none"
            placeholder="El que te dio tu patrón, ej. hector.arriaga"
            aria-invalid={!!errors.username}
            {...register('username')}
          />
          <SpanError message={errors.username?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Contraseña</Label>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="Escribe tu contraseña"
            aria-invalid={!!errors.password}
            {...register('password')}
          />
          <SpanError message={errors.password?.message} />
        </div>
      </FormSection>

      <ActionButton type="submit" width="full" loading={login.loading}>
        {login.loading ? 'Entrando…' : 'Iniciar sesión'}
        <HiOutlineArrowRight aria-hidden />
      </ActionButton>
    </form>
  );
};
