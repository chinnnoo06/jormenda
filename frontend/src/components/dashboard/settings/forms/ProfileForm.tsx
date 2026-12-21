import { HiOutlineCheck } from 'react-icons/hi2';
import { toast } from 'sonner';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { maskPhone } from '@/utils/masks';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { HelpText } from '../../ui/form/HelpText';
import { Input } from '../../ui/form/Input';
import { Label } from '../../ui/form/Label';
import { AvatarField } from './AvatarField';

type TProfileFormProps = {
  name: string;
  phone: string;
  initials: string;
  /** Sin teléfono (cuenta del admin). */
  hidePhone?: boolean;
};

// Perfil: foto, nombre y teléfono (solo diseño: la validación y el envío se conectan después).
export const ProfileForm = ({ name, phone, initials, hidePhone = false }: TProfileFormProps) => {
  const { pending, wrap } = usePendingSubmit();

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        wrap(() => toast.success('Actualizamos tu perfil'))(undefined);
      }}
      className="flex flex-col gap-4"
    >
      <AvatarField label="Foto" initials={initials} description="JPG, PNG o WebP, hasta 2 MB. Tu gente la ve en la app." />
      <div className="flex flex-col gap-2">
        <Label htmlFor="profile-name">Nombre completo</Label>
        <Input id="profile-name" autoComplete="name" placeholder="Laura Hernández" defaultValue={name} />
        <HelpText>Así apareces en los registros y en la app de tu gente.</HelpText>
      </div>
      {!hidePhone && (
        <div className="flex flex-col gap-2">
          <Label htmlFor="profile-phone">Teléfono</Label>
          <Input
            id="profile-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="477 318 9902"
            defaultValue={phone}
            onChange={(event) => (event.target.value = maskPhone(event.target.value))}
          />
          <HelpText>10 dígitos. Lo usamos solo para avisos del servicio.</HelpText>
        </div>
      )}
      <ActionButton type="submit" loading={pending}>
        {pending ? 'Guardando…' : 'Actualizar perfil'}
        <HiOutlineCheck aria-hidden />
      </ActionButton>
    </form>
  );
};
