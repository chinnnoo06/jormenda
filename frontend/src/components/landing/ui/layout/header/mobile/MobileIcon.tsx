import { NavIcon } from '@/components/landing/ui/NavIcon';
import type { TNavIcon } from '@/types/landing/navigation';

export const MobileIcon = ({ name }: { name: TNavIcon }) => {
  return (
    <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-3xl bg-card">
      <NavIcon name={name} className="size-4" />
    </span>
  );
};
