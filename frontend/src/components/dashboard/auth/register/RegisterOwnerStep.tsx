import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi2';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { RegisterOwnerFormSchema, type TRegisterOwnerForm, type TRegisterOwnerFormInput } from '@/schemas/auth/auth.form.schemas';
import { PASSWORD_HELP } from '@/utils/data/catalogs';
import { getInitials } from '@/utils/initials';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { FormSection } from '../../ui/form/FormSection';
import { HelpText } from '../../ui/form/HelpText';
import { ImageField } from '../../ui/form/ImageField';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { PasswordInput } from '../../ui/form/PasswordInput';
import { MaskedInput } from '../../ui/form/MaskedInput';
import { SpanError } from '../../ui/form/SpanError';

type TRegisterOwnerStepProps = {
  defaultValues?: TRegisterOwnerFormInput;
  onBack: (draft: TRegisterOwnerFormInput) => void;
  onSubmit: (owner: TRegisterOwnerForm) => void;
};

const EMPTY_OWNER: TRegisterOwnerFormInput = { fullName: '', email: '', phone: '', password: '', confirmPassword: '' };

export const RegisterOwnerStep = ({ defaultValues, onBack, onSubmit }: TRegisterOwnerStepProps) => {
  const { register, handleSubmit, control, setValue, getValues, formState: { errors } } = useForm<TRegisterOwnerFormInput, unknown, TRegisterOwnerForm>({
    resolver: zodResolver(RegisterOwnerFormSchema),
    defaultValues: defaultValues ?? EMPTY_OWNER,
  });

  const [ownerAvatar, fullName] = useWatch({ control, name: ['ownerAvatar', 'fullName'] });


  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormSection>
        <div className="flex flex-col gap-2">
          <Label htmlFor="fullName">Nombre completo</Label>
          <Input id="fullName" autoComplete="name" placeholder="Como aparece en tu identificación" aria-invalid={!!errors.fullName} {...register('fullName')} />
          <SpanError message={errors.fullName?.message} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">Correo</Label>
            <Input id="email" type="email" autoComplete="email" placeholder="nombre@tuempresa.mx" aria-invalid={!!errors.email} {...register('email')} />
            {errors.email ? <SpanError message={errors.email.message} /> : <HelpText>Te mandamos un enlace para confirmarlo.</HelpText>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="phone">Teléfono</Label>
            <MaskedInput id="phone" type="tel" mask="phone" defaultValue={defaultValues?.phone} autoComplete="tel-national" placeholder="477 318 9902" aria-invalid={!!errors.phone} {...register('phone')} />
            <SpanError message={errors.phone?.message} />
          </div>
        </div>

        <ImageField
          image={ownerAvatar ?? null}
          onChange={(file) => setValue('ownerAvatar', file ?? undefined, { shouldValidate: true })}
          error={errors.ownerAvatar?.message}
          label="Tu foto"
          optional
          initials={getInitials(fullName)}
          help="JPG, PNG o WebP."
        />

        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Crea una contraseña</Label>
          <PasswordInput id="password" autoComplete="new-password" placeholder="De 8 a 72 caracteres" aria-invalid={!!errors.password} {...register('password')} />
          {errors.password ? <SpanError message={errors.password.message} /> : <HelpText>{PASSWORD_HELP}</HelpText>}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="confirmPassword">Repite la contraseña</Label>
          <PasswordInput id="confirmPassword" autoComplete="new-password" placeholder="Escríbela otra vez" aria-invalid={!!errors.confirmPassword} {...register('confirmPassword')} />
          <SpanError message={errors.confirmPassword?.message} />
        </div>
      </FormSection>

      <div className="flex gap-2">
        <ActionButton variant="outline" onClick={() => onBack(getValues())}>
          <HiOutlineArrowLeft aria-hidden />
          Atrás
        </ActionButton>
        <ActionButton type="submit" className="flex-1">
          Continuar
          <HiOutlineArrowRight aria-hidden />
        </ActionButton>
      </div>
    </form>
  );
};
