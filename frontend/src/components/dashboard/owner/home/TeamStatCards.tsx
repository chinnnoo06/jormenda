import { HiOutlineClipboardDocumentCheck, HiOutlineMoon, HiOutlinePause, HiOutlinePlay } from 'react-icons/hi2';
import type { TWorkersTodayCounts } from '@/schemas/workday/time-record/time-record.response.schemas';
import { StatCard } from '@/components/dashboard/ui/data-display/StatCard';

type TTeamStatCardsProps = {
  counts: TWorkersTodayCounts;
  pendingCorrections: number;
};

// Cuántos están trabajando, en descanso y fuera de turno ahora, y cuántas correcciones esperan respuesta.
export const TeamStatCards = ({ counts, pendingCorrections }: TTeamStatCardsProps) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <StatCard label="Trabajando" value={counts.working} caption={`de ${counts.activeCount} activos`} icon={<HiOutlinePlay />} hint="Marcaron entrada y no han salido ni están en descanso." />
    <StatCard label="En descanso" value={counts.onBreak} caption="con descanso abierto" icon={<HiOutlinePause />} hint="Marcaron inicio de descanso y aún no lo terminan." />
    <StatCard label="Fuera de turno" value={counts.off} caption="sin jornada abierta" icon={<HiOutlineMoon />} hint="No han marcado hoy o ya marcaron su salida." />
    <StatCard
      label="Por revisar"
      value={pendingCorrections}
      caption="solicitudes de corrección"
      icon={<HiOutlineClipboardDocumentCheck />}
      hint="Correcciones que tu gente pidió y esperan tu respuesta."
      highlight={pendingCorrections > 0}
    />
  </div>
);
