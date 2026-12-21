import { FaWhatsapp } from 'react-icons/fa6';
import { HiOutlineEnvelope } from 'react-icons/hi2';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Avatar } from '@/components/dashboard/ui/data-display/Avatar';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { getInitials } from '@/utils/initials';

type TCompanyOwnerCardProps = {
  company: TCompanyForAdmin;
};

export const CompanyOwnerCard = ({ company }: TCompanyOwnerCardProps) => {
  const { owner } = company;
  if (!owner) return null;

  return (
    <Card className="min-w-0 lg:w-3/7" title="Dueño" description="Quien administra la empresa en Jormenda.">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <Avatar size="lg" initials={getInitials(owner.fullName)} />
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-sm font-medium lg:text-base">{owner.fullName}</p>
            <p className="truncate text-sm text-secondary lg:text-base">{owner.email}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <LinkButton href={`mailto:${owner.email}`} variant="outline">
            <HiOutlineEnvelope aria-hidden />
            Escribir correo
          </LinkButton>
          <LinkButton href={`https://wa.me/52${owner.phone}`} variant="outline">
            <FaWhatsapp aria-hidden />
            Escribir por WhatsApp
          </LinkButton>
        </div>
      </div>
    </Card>
  );
};
