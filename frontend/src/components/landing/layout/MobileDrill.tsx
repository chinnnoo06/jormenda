import { LuChevronDown } from 'react-icons/lu';
import { MobileIcon } from '@/components/landing/layout/MobileIcon';
import type { TNavIcon } from '@/types/landing/navigation';
import { cn } from '@/utils/cn';

export function MobileDrill({
  id,
  open,
  onToggle,
  icon,
  children,
}: {
  id: string;
  open: boolean;
  onToggle: () => void;
  icon?: TNavIcon;
  children: string;
}) {
  return (
    <button
      type="button"
      data-drill-ir={id}
      aria-expanded={open}
      onClick={onToggle}
      className={cn(
        'flex w-full items-center gap-10 text-left text-[calc(1.6*var(--landing-rem))]/[1.33]',
        icon ? 'min-h-58 py-15 leading-[1.4]' : 'py-15',
      )}
    >
      {icon && <MobileIcon name={icon} />}
      <span className="flex-1">{children}</span>
      <LuChevronDown
        aria-hidden="true"
        className={cn('-mr-1 size-22 transition-transform duration-200', open && 'rotate-180')}
      />
    </button>
  );
}
