import { ArrowIcon } from '@/components/landing/ui/ArrowIcon';
import { cn } from '@/utils/cn';

export function MegaCue({ glass }: { glass?: boolean }) {
  return (
    <span
      className={cn(
        'flex items-center gap-6 self-start rounded-[calc(2.8*var(--landing-rem))] px-12 py-5 text-[calc(1.4*var(--landing-rem))]/[1.2] font-semibold text-white transition-[gap,background-color] duration-150 group-landing-hover:gap-12 group-landing-hover:bg-landing-brand',
        glass ? 'bg-white/16' : 'bg-landing-ink',
      )}
    >
      Descubrir <ArrowIcon name="flecha-larga" className="h-9 w-13" />
    </span>
  );
}
