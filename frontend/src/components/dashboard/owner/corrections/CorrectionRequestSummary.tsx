import type { TCorrection } from '@/schemas/workday/correction/correction.schemas';
import { CorrectionTimeChange } from './CorrectionTimeChange';

// Lo que pidió el trabajador, arriba del formulario de aprobar o rechazar.
export const CorrectionRequestSummary = ({ correction }: { correction: TCorrection }) => (
  <div className="flex flex-col gap-2 rounded-xl bg-surface p-4 text-xs lg:text-sm">
    <CorrectionTimeChange correction={correction} />
    <p>
      Motivo: {correction.reason.name}
      {correction.note && <span className="text-secondary"> · «{correction.note}»</span>}
    </p>
  </div>
);
