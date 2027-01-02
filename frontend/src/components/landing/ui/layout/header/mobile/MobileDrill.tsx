import { HiOutlineChevronDown } from 'react-icons/hi2';
import { MobileIcon } from '@/components/landing/ui/layout/header/mobile/MobileIcon';
import type { TNavIcon } from '@/types/landing/navigation';
import { cn } from '@/utils/cn';

type TMobileDrillProps = {
  open: boolean;
  onToggle: () => void;
  icon?: TNavIcon;
  children: string;
};

export const MobileDrill = ({ open, onToggle, icon, children }: TMobileDrillProps) => {
  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={onToggle}
      className={cn(
        'flex w-full cursor-pointer items-center gap-2 rounded-3xl text-left text-sm font-medium outline-none transition-colors duration-300 hover:text-brand focus-visible:text-brand',
        icon ? 'py-2' : 'py-4',
      )}
    >
      {icon && <MobileIcon name={icon} />}
      <span className="flex-1">{children}</span>
      <HiOutlineChevronDown aria-hidden="true" className={cn('size-4 transition-transform duration-300', open && 'rotate-180')} />
    </button>
  );
};
