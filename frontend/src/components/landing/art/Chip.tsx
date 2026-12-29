import type { IconType } from 'react-icons';
import { LuCheck, LuClock, LuPenLine, LuTriangleAlert } from 'react-icons/lu';
import type { TMarkState } from '@/types/landing/art';
import { cn } from '@/utils/cn';

const STATE: Record<TMarkState, [string, IconType]> = {
  Registrada: ['bg-landing-ok-bg text-landing-ok', LuCheck],
  Aceptada: ['bg-landing-ok-bg text-landing-ok', LuCheck],
  'Por aceptar': ['bg-landing-warn-bg text-landing-warn', LuTriangleAlert],
  'En desacuerdo': ['bg-landing-line text-landing-ink', LuPenLine],
  Pendiente: ['bg-landing-icon-bg text-landing-mute-strong', LuClock],
};

export function Chip({ state }: { state: TMarkState }) {
  const [tone, Icon] = STATE[state];
  return (
    <span key={state} className={cn('inline-flex animate-landing-pop items-center gap-[0.35em] rounded-full px-[0.75em] py-[0.35em] text-[0.78em] leading-[1.2] font-semibold whitespace-nowrap', tone)}>
      <Icon aria-hidden="true" className="size-[1.05em]" strokeWidth={2.5} />
      {state}
    </span>
  );
}
