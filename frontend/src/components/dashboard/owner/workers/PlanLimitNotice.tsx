import { FaWhatsapp } from 'react-icons/fa6';
import { usePlanLimit } from '@/hooks/company/usePlanLimit';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';

// Solo sale con el plan lleno. Con el servicio vencido no: ya está el aviso de renovar.
export const PlanLimitNotice = ({ readOnly }: { readOnly: boolean }) => {
  const { isFull, planName, workerLimit, activeWorkersCount } = usePlanLimit();

  if (!isFull || readOnly) return null;

  return (
    <Notice
      title="Llegaste al límite de tu plan"
      action={
        <LinkButton href="https://wa.me/" variant="outline">
          <FaWhatsapp aria-hidden />
          Cambiar de plan
        </LinkButton>
      }
    >
      Tu plan {planName} permite {workerLimit} trabajadores activos y ya tienes {activeWorkersCount}. Para dar de alta o reactivar a alguien, cambia de plan por WhatsApp. Los dados de baja no cuentan.
    </Notice>
  );
};
