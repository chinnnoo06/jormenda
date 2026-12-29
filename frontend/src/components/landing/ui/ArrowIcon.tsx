import { cn } from '@/utils/cn';

const PATHS = {
  'flecha-larga': ['0 0 17 12', 'M1 6h15M11 1l5 5-5 5'],
  flecha: ['0 0 9 6', 'M1 1l3.5 3.5L8 1'],
} as const;

/** Flechas del sitio; heredan el color del texto. */
export function ArrowIcon({ name, className }: { name: keyof typeof PATHS; className?: string }) {
  const [box, d] = PATHS[name];
  return (
    <svg viewBox={box} aria-hidden="true" className={cn('inline-block shrink-0 fill-none stroke-current stroke-[1.6]', className)} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
