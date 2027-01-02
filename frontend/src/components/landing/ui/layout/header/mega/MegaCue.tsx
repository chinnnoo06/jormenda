import { HiOutlineArrowLongRight } from 'react-icons/hi2';
import { cn } from '@/utils/cn';

// `glass`: sobre foto, fondo blanco translúcido en vez de negro.
export const MegaCue = ({ glass }: { glass?: boolean }) => {
  return (
    <span
      className={cn(
        'flex h-8 items-center gap-2 self-start rounded-3xl px-4 text-sm font-medium text-on-brand transition-[gap,background-color] duration-300 group-hover:gap-4 group-hover:bg-brand group-focus-visible:gap-4 group-focus-visible:bg-brand',
        glass ? 'bg-card/16' : 'bg-main',
      )}
    >
      Descubrir <HiOutlineArrowLongRight aria-hidden="true" className="size-4.5" />
    </span>
  );
};
