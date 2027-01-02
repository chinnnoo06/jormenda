import { Link } from 'react-router';
import { NavIcon } from '@/components/landing/ui/NavIcon';
import type { TNavEntry } from '@/types/landing/navigation';

export const MegaItem = ({ item }: { item: TNavEntry }) => {
  return (
    <Link to={item.href} className="group flex items-start gap-4 rounded-3xl p-2 outline-none transition-colors duration-300 hover:bg-brand/10 focus-visible:bg-brand/10">
      <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-3xl bg-surface transition-colors duration-300 group-hover:bg-card group-hover:text-brand group-focus-visible:bg-card group-focus-visible:text-brand">
        <NavIcon name={item.icon} className="size-5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-base font-medium transition-colors duration-300 group-hover:text-brand group-focus-visible:text-brand">{item.title}</span>
        <span className="text-sm text-balance text-secondary">{item.desc}</span>
      </span>
    </Link>
  );
};
