import { HiOutlineArrowDownTray, HiOutlineArrowRightOnRectangle } from 'react-icons/hi2';
import { WorkerPageTitle } from '@/components/dashboard/ui/layout/WorkerPageTitle';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { WorkerProfileCard } from '@/components/dashboard/worker/profile/WorkerProfileCard';
import { DEMO_WORKER_ID, WORKERS } from '@/utils/data/workers';

// /trabajador/perfil — solo lectura. Sin «Cambiar contraseña»: el patrón le genera un enlace nuevo.
export const WorkerProfilePage = () => {
  const worker = WORKERS.find((item) => item.id === DEMO_WORKER_ID) ?? WORKERS[0];

  return (
    <>
      <WorkerPageTitle description="Tus datos los registra tu patrón. Si algo está mal, pídele que lo corrija.">Mi perfil</WorkerPageTitle>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      <div className="min-w-0 lg:flex-3">
        <WorkerProfileCard worker={worker} />
      </div>
      <div className="min-w-0 space-y-3 lg:flex-2">
      <p className="text-sm text-muted-foreground">Aceptaste el aviso de privacidad, versión 1.0, el 2 ene 2027.</p>
        <ActionButton variant="outline" width="full"><HiOutlineArrowDownTray aria-hidden /> Instala Jormenda</ActionButton>
        <LinkButton href="/iniciar-sesion" variant="ghost" width="full"><HiOutlineArrowRightOnRectangle aria-hidden /> Cerrar sesión</LinkButton>
      </div>
      </div>
    </>
  );
};
