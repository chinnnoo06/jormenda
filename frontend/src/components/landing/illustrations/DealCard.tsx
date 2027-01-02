import { HiOutlineCheck } from 'react-icons/hi2';
import { Card } from '@/components/landing/illustrations/Card';
import { ART_SMALL } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { DEAL_POINTS } from '@/utils/data/landing/art';
import { LOOP } from '@/utils/motion/illustrations';

// El acuerdo por escrito: sus puntos se marcan uno por uno y al final se dibuja la firma.
export const DealCard = ({ className }: { className?: string }) => {
  const { ref, step } = useLoop(LOOP.deal);
  return (
    <Card ref={ref} title="Acuerdo de registro" className={cn('w-[22em]', className)}>
      <ul className="flex flex-col gap-[0.75em]">
        {DEAL_POINTS.map((t, i) => (
          <li key={t} className="flex items-center gap-[0.75em]">
            <span className={cn('flex size-[1.5em] shrink-0 items-center justify-center rounded-full transition-colors duration-300', step > i ? 'bg-brand text-on-brand' : 'bg-surface text-transparent')}>
              <HiOutlineCheck aria-hidden="true" className="size-[1em] stroke-2" />
            </span>
            {t}
          </li>
        ))}
      </ul>
      {/* La firma se dibuja más lenta que el resto (900 ms): a 300 ms no se alcanza a ver el trazo. */}
      <svg viewBox="0 0 220 50" aria-hidden="true" className="mt-[1em] w-full border-b border-line fill-none stroke-main stroke-2">
        <path pathLength={1} strokeDasharray={1} strokeDashoffset={step > 3 ? 0 : 1} className="transition-[stroke-dashoffset] duration-900" d="M30 38c14-34 24-32 20-8s10 12 16-4 12-10 10 4 12 8 20-4 10 14 22 2 14 8 30-4 20 4 36-2" />
      </svg>
      <p className={cn('mt-[0.5em] text-secondary', ART_SMALL)}>Firmado por las dos partes</p>
    </Card>
  );
};
