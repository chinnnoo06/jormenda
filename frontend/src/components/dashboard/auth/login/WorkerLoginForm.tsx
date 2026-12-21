import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { LoginWorkerFormSchema, type TLoginWorkerForm } from '@/schemas/auth/auth.form.schemas';
import { loginWorker } from '@/services/auth/auth.service';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';

type TWorkerLoginFormProps = {
  onSuccess: () => void;
};

export const WorkerLoginForm = ({ onSuccess }: TWorkerLoginFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<TLoginWorkerForm>({
    resolver: zodResolver(LoginWorkerFormSchema),
  });


  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: loginWorker,
    onSuccess: (state) => {
      if (state.error) {
        toast.error(state.error, { id: 'worker-login' });
        return;
      }
      // Sin esto, el layout tomaría de la caché la sesión anterior (p. ej. null) y regresaría al login.
      queryClient.removeQueries({ queryKey: ['session'] });
      onSuccess();
    },
  });

  const onSubmit = (data: TLoginWorkerForm) => mutate(data);

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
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

      <ActionButton type="submit" width="full" loading={isPending}>
        {isPending ? 'Entrando…' : 'Iniciar sesión'}
        <HiOutlineArrowRight aria-hidden />
      </ActionButton>
    </form>
  );
};
