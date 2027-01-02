import { Face } from '@/components/landing/illustrations/Face';
import { ART_RADIUS } from '@/components/landing/illustrations/styles';
import { useLoop } from '@/hooks/landing/useLoop';
import { cn } from '@/utils/cn';
import { OVERTIME_USED } from '@/utils/data/landing/bento';
import { WEEK } from '@/utils/data/landing/law';
import { LOOP } from '@/utils/motion/illustrations';

const { year, extra } = WEEK[1];

// Horas extra de la semana contra el tope, un gajo por hora.
export const OvertimeRing = () => {
  const { ref, step } = useLoop({ steps: OVERTIME_USED + 1, ...LOOP.overtime });
  const arc = 360 / extra;
  const point = (deg: number) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return `${(100 + 82 * Math.cos(a)).toFixed(2)} ${(100 + 82 * Math.sin(a)).toFixed(2)}`;
  };
  return (
    <div ref={ref} className="flex flex-col items-center gap-[1em]">
      <div className="relative size-[15em]">
        <svg viewBox="0 0 200 200" className="size-full fill-none" strokeWidth="20" strokeLinecap="round">
          {Array.from({ length: extra }, (_, i) => (
            <path key={i} d={`M${point(i * arc + 9)}A82 82 0 0 1 ${point((i + 1) * arc - 9)}`} className={cn('transition-[stroke] duration-300', step > i ? 'stroke-brand' : 'stroke-on-brand/30')} />
          ))}
        </svg>
        <p className="absolute inset-0 flex flex-col items-center justify-center gap-[0.5em] text-center">
          <b className="text-[4.5em] leading-none font-bold tracking-tight tabular-nums">
            {step}
            <span className="text-[0.45em]"> h</span>
          </b>
          <span className="text-on-brand/80">de {extra} en {year}</span>
        </p>
      </div>
      <p className={cn('flex items-center gap-[0.75em] bg-card/10 py-[0.5em] pr-[1.25em] pl-[0.5em] font-medium', ART_RADIUS)}>
        <Face who="luis" className="size-[2.25em]" />
        Luis Hernández
      </p>
    </div>
  );
};
