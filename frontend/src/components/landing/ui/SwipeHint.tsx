import { LuPointer } from 'react-icons/lu';
import { cn } from '@/utils/cn';

/** Pista de gesto en móvil. */
export function SwipeHint({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('flex h-66 w-60 shrink-0 items-center justify-center text-landing-mute', className)}>
      <LuPointer aria-hidden="true" className="size-24 animate-landing-desliza" strokeWidth={1.5} />
    </span>
  );
}
