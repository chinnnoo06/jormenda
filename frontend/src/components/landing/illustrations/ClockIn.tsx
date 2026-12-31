import { HiOutlineCheck } from 'react-icons/hi2';
import { Card } from '@/components/landing/illustrations/Card';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

type TClockInProps = { className?: string; label?: string; time?: string };

// Reloj, botón y confirmación.
export const ClockIn = ({ className, label = 'Registrar entrada', time = '8:02' }: TClockInProps) => {
  const { ref, step } = useLoop(...LOOP.clock);
  return (
    <Card ref={ref} className={cn('w-[17em] text-center', className)}>
      <p className="text-[0.85em] text-secondary">Hora actual</p>
      <p className="my-[0.15em] text-[3.6em] leading-none font-semibold tracking-tight text-brand tabular-nums">{time}</p>
      <span className={cn('mt-[1em] flex h-[3.2em] items-center justify-center gap-[0.5em] rounded-xl font-medium text-on-brand transition-all duration-300', step === 1 && 'scale-94', step === 2 ? 'bg-success' : 'bg-main')}>
        {step === 2 && <HiOutlineCheck aria-hidden="true" className="size-[1.2em] animate-landing-pop stroke-2" />}
        {step === 2 ? 'Registrada' : label}
      </span>
    </Card>
  );
};
