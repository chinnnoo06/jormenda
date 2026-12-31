import { appear } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

type TMessagesProps = { a: string; b: string };

// Dos mensajes que entran uno tras otro: la corrección del patrón y la respuesta del trabajador.
export const Messages = ({ a, b }: TMessagesProps) => {
  const { ref, step } = useLoop(...LOOP.messages);
  return (
    <div ref={ref} className="flex w-[19em] flex-col gap-[0.6em]">
      <p className={cn('flex max-w-[17em] flex-col gap-[0.3em] rounded-xl bg-card px-[1.2em] py-[0.9em] text-left leading-snug font-medium text-main shadow-md', appear(step > 0))}>
        {a}
        <span className="self-end text-[0.72em] text-secondary tabular-nums">9:12</span>
      </p>
      <p className={cn('flex max-w-[17em] flex-col gap-[0.3em] self-end rounded-xl bg-brand px-[1.2em] py-[0.9em] text-left leading-snug font-medium text-on-brand shadow-md', appear(step > 1))}>
        {b}
        <span className="self-end text-[0.72em] text-on-brand/80 tabular-nums">9:40 ✓✓</span>
      </p>
    </div>
  );
};
