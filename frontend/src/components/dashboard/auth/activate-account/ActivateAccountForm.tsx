import { HiOutlineCheck } from 'react-icons/hi2';
import { Link } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ActivateAccountFormSchema, type TActivateAccountForm } from '@/schemas/auth/auth.form.schemas';
import { activateWorker } from '@/services/auth/auth.service';
import { PASSWORD_HELP } from '@/utils/data/catalogs';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Checkbox } from '../../ui/form/Checkbox';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { SpanError } from '../../ui/form/SpanError';
import { FOCUS_RING } from '../../ui/styles';

type TActivateAccountFormProps = {
  token: string;
  username: string;
  onSuccess: () => void;
};

export const ActivateAccountForm = ({ token, username, onSuccess }: TActivateAccountFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<TActivateAccountForm>({
    resolver: zodResolver(ActivateAccountFormSchema),
    defaultValues: { acceptPrivacy: false },
  });


  const { mutate, isPending } = useMutation({
    mutationFn: (data: TActivateAccountForm) => activateWorker(token, data.password, data.acceptPrivacy),
    onSuccess: (state) => {
      if (state.error) {
        toast.error(state.error, { id: 'activate-account' });
        return;
      }
      onSuccess();
    },
  });

  const onSubmit = (data: TActivateAccountForm) => mutate(data);

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="username">Tu usuario</Label>
          <Input id="username" value={username} readOnly />
          <HelpText>Con él entras siempre. Te lo dio tu patrón.</HelpText>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Crea tu contraseña</Label>
          <PasswordInput
            id="password"
            autoComplete="new-password"
            placeholder="De 8 a 72 caracteres"
            aria-invalid={!!errors.password}
            {...register('password')}
          />
          {errors.password ? <SpanError message={errors.password.message} /> : <HelpText>{PASSWORD_HELP}</HelpText>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">Repítela</Label>
          <PasswordInput
            id="confirmPassword"
            autoComplete="new-password"
            placeholder="Escríbela otra vez"
            aria-invalid={!!errors.confirmPassword}
            {...register('confirmPassword')}
          />
          <SpanError message={errors.confirmPassword?.message} />
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-4">
          <Checkbox aria-invalid={!!errors.acceptPrivacy} {...register('acceptPrivacy')}>
            Leí y acepto el{' '}
            <Link to="/aviso-de-privacidad" className={`font-medium text-main underline underline-offset-2 transition-colors duration-300 hover:text-brand ${FOCUS_RING}`}>
              aviso de privacidad
            </Link>
            .
          </Checkbox>
          <SpanError message={errors.acceptPrivacy?.message} />
        </div>
      </FormSection>

      <ActionButton type="submit" width="full" loading={isPending}>
        {isPending ? 'Activando…' : 'Activar mi cuenta'}
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    </form>
  );
};
