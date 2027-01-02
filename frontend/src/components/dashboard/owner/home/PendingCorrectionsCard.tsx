import { HiOutlineArrowRight } from 'react-icons/hi2';
import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { CORRECTION_KIND } from '@/utils/data/dashboard/correctionLabels';
import { correctionTarget } from '@/utils/dashboard/correction';
import { getInitials } from '@/utils/dashboard/initials';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { Card } from '@/components/dashboard/ui/data-display/Card';
import { EmptyState } from '@/components/dashboard/ui/feedback/EmptyState';
import { WorkerIdentity } from '@/components/dashboard/owner/workers/WorkerIdentity';
import { CorrectionTimeChange } from '@/components/dashboard/owner/corrections/CorrectionTimeChange';

type TPendingCorrectionsCardProps = {
  corrections: TCorrection[];
  totalCount: number;
};

const SHOWN = 5;

// Las solicitudes de corrección más recientes que esperan respuesta; se aprueban o rechazan en la bandeja.
export const PendingCorrectionsCard = ({ corrections, totalCount }: TPendingCorrectionsCardProps) => (
  <Card
    className="min-w-0 lg:w-3/7"
    title="Solicitudes pendientes"
    description={totalCount === 1 ? 'Tienes 1 corrección por revisar.' : `Tienes ${totalCount} correcciones por revisar.`}
    action={
      totalCount > 0 && (
        <LinkButton href="/empresa/correcciones?estado=pendiente" variant="outline">
          Ver todas
          <HiOutlineArrowRight aria-hidden />
        </LinkButton>
      )
    }
    flush={corrections.length > 0}
  >
    {corrections.length ? (
      <ul className="flex flex-col divide-y divide-line">
        {corrections.slice(0, SHOWN).map((correction) => (
          <li key={correction.publicId} className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 text-xs lg:px-6 lg:text-sm">
            <WorkerIdentity
              name={correction.worker.fullName}
              initials={getInitials(correction.worker.fullName)}
              detail={`${CORRECTION_KIND[correction.kind]} · ${correctionTarget(correction)}`}
              href={`/empresa/trabajadores/${correction.worker.publicId}`}
            />
            <div className="ml-auto">
              <CorrectionTimeChange correction={correction} />
            </div>
          </li>
        ))}
      </ul>
    ) : (
      <EmptyState title="Nada pendiente">Cuando alguien pida una corrección, aparecerá aquí.</EmptyState>
    )}
  </Card>
);
