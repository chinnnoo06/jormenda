import { HiOutlineArrowRight } from 'react-icons/hi2';
import { usePlanLimit } from '@/hooks/company/usePlanLimit';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Notice } from '@/components/dashboard/ui/feedback/Notice';

// Solo sale sin lugares libres. Con el servicio vencido o la prueba terminada no: ya está el aviso de arriba.
export const PlanLimitNotice = ({ readOnly }: { readOnly: boolean }) => {
  const { isFull, isTrial, workerLimit, activeWorkersCount } = usePlanLimit();

  if (!isFull || readOnly) return null;

  if (isTrial) {
    return (
      <Notice
        title="Llegaste al límite de la prueba"
        action={
          <LinkButton href="/empresa/ajustes/plan" variant="outline">
            Ver mi plan
            <HiOutlineArrowRight aria-hidden />
          </LinkButton>
        }
      >
        Durante la prueba puedes tener hasta {workerLimit} trabajadores activos. Para más, activa tu cuenta y contrata los lugares que necesites. Los dados de baja no cuentan.
      </Notice>
    );
  }

  return (
    <Notice
      title="Ya usas todos tus lugares"
      action={
        <LinkButton href="/empresa/ajustes/plan" variant="outline">
          Ampliar lugares
          <HiOutlineArrowRight aria-hidden />
        </LinkButton>
      }
    >
      Tienes {workerLimit} lugares y {activeWorkersCount} trabajadores activos. Para dar de alta o reactivar a alguien, amplía tus lugares desde tu plan: solo pagas la diferencia hasta el fin de tu periodo. Los dados de baja no cuentan.
    </Notice>
  );
};
