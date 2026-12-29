import { MessageStamp } from '@/components/landing/art/MessageStamp';
import { dim, FLOAT } from '@/components/landing/art/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';

/** Dos mensajes que entran uno tras otro. */
export function Messages({ a, b, className }: { a: string; b: string; className?: string }) {
  const { ref, step } = useLoop(3, 1100);
  const base = 'max-w-[17em] rounded-[1.1em] px-[1.2em] py-[0.9em] text-left leading-[1.35] font-medium';
  return (
    <div ref={ref} className={cn('flex w-[19em] flex-col gap-[0.6em]', className)}>
      <p className={cn(base, 'bg-white text-landing-ink', FLOAT, dim(step > 0))}>{a}<MessageStamp>09:12</MessageStamp></p>
      <p className={cn(base, 'self-end bg-landing-brand text-white', FLOAT, dim(step > 1))}>{b}<MessageStamp>09:40 ✓✓</MessageStamp></p>
    </div>
  );
}
