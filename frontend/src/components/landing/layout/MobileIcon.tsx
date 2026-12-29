import { NavIcon } from '@/components/landing/ui/NavIcon';
import type { TNavIcon } from '@/types/landing/navigation';

export function MobileIcon({ name }: { name: TNavIcon }) {
  return (
    <span aria-hidden="true" className="size-28 shrink-0 rounded-[calc(0.8*var(--landing-rem))] bg-white p-4">
      <NavIcon name={name} />
    </span>
  );
}
