import { cn } from '@/utils/cn';

/** Texto resaltado con un trazo de firma que se dibuja debajo: el recurso propio de los títulos. */
export function Signed({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn('relative inline-block pb-[0.16em] text-landing-brand', className)}>
      {children}
      <svg aria-hidden="true" viewBox="0 0 300 26" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute -bottom-[0.1em] left-0 h-[0.26em] w-full overflow-visible">
        <path pathLength={1} strokeWidth={4.5} d="M3 15C62 6 176 2 297 6C214 9 128 13 84 22C122 18 170 16 214 17" className="animate-landing-firma [stroke-dasharray:1]" />
      </svg>
    </span>
  );
}
