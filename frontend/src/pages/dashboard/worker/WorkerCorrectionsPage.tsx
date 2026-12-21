import { useState } from 'react';
import { toast } from 'sonner';
import { HiOutlinePlus } from 'react-icons/hi2';
import { DisputeCorrectionModal } from '@/components/dashboard/corrections/DisputeCorrectionModal';
import { WorkerPageTitle } from '@/components/dashboard/ui/layout/WorkerPageTitle';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { SectionDescription } from '@/components/dashboard/ui/typography/SectionDescription';
import { CorrectionCard } from '@/components/dashboard/worker/corrections/CorrectionCard';
import { MY_REQUESTS, OWNER_CHANGES_FOR_WORKER } from '@/utils/data/corrections';

// /trabajador/correcciones — mis solicitudes y las correcciones del patrón.
export const WorkerCorrectionsPage = () => {
  const [disputing, setDisputing] = useState(false);

  return (
    <>
      <WorkerPageTitle
        action={
          <LinkButton href="/trabajador/correcciones/nueva">
            <HiOutlinePlus aria-hidden /> Solicitar
          </LinkButton>
        }
        description="Revisa los cambios que hizo tu patrón y sigue tus solicitudes."
      >
        Correcciones
      </WorkerPageTitle>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
      <section className="space-y-3">
        <SectionDescription variant="brand">Cambios de tu patrón</SectionDescription>
        {OWNER_CHANGES_FOR_WORKER.map((correction) => (
          <CorrectionCard
            key={correction.id}
            correction={correction}
            actions={
              correction.status === 'awaiting' && (
                <>
                  <ActionButton variant="outline" onClick={() => setDisputing(true)}>Impugnar</ActionButton>
                  <ActionButton onClick={() => toast.success('Aceptaste el cambio', { description: 'Queda en tu registro.' })}>Aceptar</ActionButton>
                </>
              )
            }
          />
        ))}
      </section>

      <section className="space-y-3">
        <SectionDescription>Mis solicitudes</SectionDescription>
        {MY_REQUESTS.map((correction) => (
          <CorrectionCard key={correction.id} correction={correction} />
        ))}
      </section>

      </div>

      <DisputeCorrectionModal open={disputing} onClose={() => setDisputing(false)} />
    </>
  );
};
