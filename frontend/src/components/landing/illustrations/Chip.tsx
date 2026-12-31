import type { IconType } from 'react-icons';
import { HiOutlineCheck, HiOutlineClock, HiOutlineExclamationTriangle, HiOutlinePencilSquare } from 'react-icons/hi2';
import type { TMarkState } from '@/types/landing/art';
import { cn } from '@/utils/cn';

// Mismos tonos que el `Badge` del panel: así la ilustración se ve como la app.
const STATE: Record<TMarkState, [string, IconType]> = {
  Registrada: ['border-success/30 bg-success/10 text-success', HiOutlineCheck],
  Aceptada: ['border-success/30 bg-success/10 text-success', HiOutlineCheck],
  'Por aceptar': ['border-warning/30 bg-warning/10 text-warning', HiOutlineExclamationTriangle],
  'En desacuerdo': ['border-warning/30 bg-warning/10 text-warning', HiOutlinePencilSquare],
  Pendiente: ['border-line bg-surface text-secondary', HiOutlineClock],
};

export const Chip = ({ state }: { state: TMarkState }) => {
  const [tone, Icon] = STATE[state];
  return (
    <span key={state} className={cn('inline-flex animate-landing-pop items-center gap-[0.35em] rounded-xl border px-[0.6em] py-[0.35em] text-[0.78em] leading-none font-medium whitespace-nowrap', tone)}>
      <Icon aria-hidden="true" className="size-[1.05em] stroke-2" />
      {state}
    </span>
  );
};
