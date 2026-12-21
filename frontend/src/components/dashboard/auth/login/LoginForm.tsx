import { Link } from 'react-router';
import { HiOutlineArrowRight } from 'react-icons/hi2';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { LoginFormSchema, type TLoginForm } from '@/schemas/auth/auth.form.schemas';
import { loginAdmin, loginOwner } from '@/services/auth/auth.service';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';
import { FOCUS_RING } from '../../ui/styles';

// Login con correo: dueño y administrador.
const ACCOUNT = {
  owner: { login: loginOwner, placeholder: 'nombre@tuempresa.mx', forgotPasswordHref: '/olvide-mi-contrasena' },
  admin: { login: loginAdmin, placeholder: 'admin@jormenda.com', forgotPasswordHref: '/admin/olvide-mi-contrasena' },
} as const;

type TLoginFormProps = {
  account: keyof typeof ACCOUNT;
  onSuccess: () => void;
  onUnverified?: (email: string) => void;
};

export const LoginForm = ({ account, onSuccess, onUnverified }: TLoginFormProps) => {
  const { login, placeholder, forgotPasswordHref } = ACCOUNT[account];

  const { register, handleSubmit, formState: { errors } } = useForm<TLoginForm>({
    resolver: zodResolver(LoginFormSchema),
  });


  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: login,
    onSuccess: (state, data) => {
      if (state.code === 'EMAIL_NOT_VERIFIED' && onUnverified) {
        onUnverified(data.email);
        return;
      }
      if (state.error) {
        toast.error(state.error, { id: 'login' });
        return;
      }
      // Sin esto, el layout tomaría de la caché la sesión anterior (p. ej. null) y regresaría al login.
      queryClient.removeQueries({ queryKey: ['session'] });
      onSuccess();
    },
  });

  const onSubmit = (data: TLoginForm) => mutate(data);

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Correo</Label>
          <Input id="email" type="email" autoComplete="username" placeholder={placeholder} aria-invalid={!!errors.email} {...register('email')} />
          <SpanError message={errors.email?.message} />
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="password">Contraseña</Label>
            <Link to={forgotPasswordHref} className={`text-xs font-medium text-brand transition-colors duration-300 hover:text-brand-hover lg:text-sm ${FOCUS_RING}`}>
              ¿La olvidaste?
            </Link>
          </div>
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
