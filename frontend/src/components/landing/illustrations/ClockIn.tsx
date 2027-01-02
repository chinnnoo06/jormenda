import { Card } from '@/components/landing/illustrations/Card';
import { ArtStamp } from '@/components/landing/illustrations/ArtStamp';
import { ART_FIGURE, ART_RADIUS, ART_SMALL } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { LOOP } from '@/utils/motion/illustrations';

type TClockInProps = { className?: string; label?: string; time?: string };

// La hora, el botón y el sello de «registrada», como en la pantalla «Hoy» del trabajador.
export const ClockIn = ({ className, label = 'Registrar entrada', time = '8:02' }: TClockInProps) => {
  const { ref, step } = useLoop(LOOP.clock);
  return (
    <Card ref={ref} className={cn('flex w-[17em] flex-col items-center gap-[1em] text-center', className)}>
      <div className="flex flex-col items-center gap-[0.5em]">
        <p className={cn('text-secondary', ART_SMALL)}>Hora actual</p>
        <p className={ART_FIGURE}>{time}</p>
      </div>
      <div className="flex h-[2em] items-center">{step === 2 && <ArtStamp>Entrada {time}</ArtStamp>}</div>
      <span className={cn('flex h-[3em] w-full items-center justify-center bg-brand font-medium text-on-brand transition-transform duration-300', ART_RADIUS, step === 1 && 'scale-94')}>{label}</span>
    </Card>
  );
};
