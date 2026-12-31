import { LuPointer } from 'react-icons/lu';
import { cn } from '@/utils/cn';

/** Pista de gesto en móvil. */
export function SwipeHint({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('flex size-12 shrink-0 items-center justify-center text-secondary', className)}>
      <LuPointer aria-hidden="true" className="size-6 animate-landing-desliza" strokeWidth={1.5} />
    </span>
  );
}
