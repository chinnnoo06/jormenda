import { HiOutlineArrowRightOnRectangle } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa6';
import { useLogout } from '@/hooks/dashboard/useLogout';
import { CONTACT_WHATSAPP } from '@/utils/data/contact';
import { ActionButton } from '../ui/buttons/ActionButton';
import { LinkButton } from '../ui/buttons/LinkButton';

type TContactCardProps = {
  title: string;
  text: string;
};

// Tarjeta para escribir por WhatsApp o cerrar sesión desde una pantalla de estado de la empresa.
export const ContactCard = ({ title, text }: TContactCardProps) => {
  const { mutate, isPending } = useLogout('/iniciar-sesion?rol=dueno');

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-4">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium text-main lg:text-sm">{title}</p>
        <p className="text-xs leading-relaxed text-secondary lg:text-sm">{text}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <LinkButton href={CONTACT_WHATSAPP.url} variant="outline">
          <FaWhatsapp aria-hidden />
          Escribir por WhatsApp
        </LinkButton>
        <ActionButton variant="ghost" loading={isPending} onClick={() => mutate()}>
          <HiOutlineArrowRightOnRectangle aria-hidden />
          {isPending ? 'Cerrando sesión…' : 'Cerrar sesión'}
        </ActionButton>
      </div>
    </div>
  );
};
