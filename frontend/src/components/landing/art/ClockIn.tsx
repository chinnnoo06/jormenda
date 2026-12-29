import { LuCheck } from 'react-icons/lu';
import { Card } from '@/components/landing/art/Card';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';

/** Reloj, botón y confirmación. */
export function ClockIn({ className, label = 'Registrar entrada', time = '08:02' }: { className?: string; label?: string; time?: string }) {
  const { ref, step } = useLoop(3, 1200);
  return (
    <Card ref={ref} className={cn('w-[17em] text-center', className)}>
      <p className="text-[0.85em] text-landing-mute-strong">Hora actual</p>
      <p className="my-[0.15em] text-[3.6em] leading-none font-semibold tracking-[-0.03em] text-landing-brand">{time}</p>
      <span className={cn('mt-[1em] flex h-[3.2em] items-center justify-center gap-[0.5em] rounded-full font-semibold text-white transition-all duration-300', step === 1 && 'scale-94', step === 2 ? 'bg-landing-ok' : 'bg-landing-ink')}>
        {step === 2 && <LuCheck aria-hidden="true" className="size-[1.2em] animate-landing-pop" strokeWidth={3} />}
        {step === 2 ? 'Registrada' : label}
      </span>
    </Card>
  );
}
