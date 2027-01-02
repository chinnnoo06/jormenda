import type { ReactNode } from 'react';
import { HiOutlineCalculator } from 'react-icons/hi2';
import { ActionButton } from '../../../ui/buttons/ActionButton';
import type { TButtonVariant } from '../../../ui/buttons/types';
import { ModalTrigger } from '../../../ui/modal/ModalTrigger';
import { useGetOwnerMe } from '@/hooks/auth/useGetOwnerMe';
import type { TCompanyPlan } from '@/schemas/company/company.schemas';
import { QuotePlanModal } from './QuotePlanModal';

type TQuotePlanButtonProps = {
  companyPlan: TCompanyPlan;
  variant?: TButtonVariant;
  children?: ReactNode;
};

// El nombre comercial (para el mensaje de WhatsApp) y la zona salen de la sesión, que ya cargó el layout.
export const QuotePlanButton = ({ companyPlan, variant = 'outline', children = 'Cotizar' }: TQuotePlanButtonProps) => {
  const { data: session } = useGetOwnerMe();
  if (!session) return null;

  return (
    <ModalTrigger
      renderTrigger={(openModal) => (
        <ActionButton variant={variant} onClick={openModal}>
          <HiOutlineCalculator aria-hidden />
          {children}
        </ActionButton>
      )}
    >
      {(closeModal, isOpen) => (
        <QuotePlanModal companyPlan={companyPlan} tradeName={session.company.tradeName} timeZone={session.company.timeZone} open={isOpen} onClose={closeModal} />
      )}
    </ModalTrigger>
  );
};
