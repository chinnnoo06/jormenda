import { ART_RADIUS, ART_TINY, appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

type TMessagesProps = { a: string; b: string };

const BUBBLE = 'flex max-w-[17em] flex-col gap-[0.25em] px-[1.25em] py-[0.75em] text-left leading-snug font-medium shadow-md';

// Dos mensajes que entran uno tras otro: la corrección del patrón y la respuesta del trabajador.
export const Messages = ({ a, b }: TMessagesProps) => {
  const { ref, step } = useLoop(LOOP.messages);
  return (
    <div ref={ref} className="flex w-[19em] flex-col gap-[0.5em]">
      <p className={cn(BUBBLE, ART_RADIUS, 'border border-line bg-card text-main', appear(step > 0))}>
        {a}
        <span className={cn('self-end text-secondary tabular-nums', ART_TINY)}>9:12</span>
      </p>
      <p className={cn(BUBBLE, ART_RADIUS, 'self-end bg-brand text-on-brand', appear(step > 1))}>
        {b}
        <span className={cn('self-end text-on-brand/80 tabular-nums', ART_TINY)}>9:40 ✓✓</span>
      </p>
    </div>
  );
};
