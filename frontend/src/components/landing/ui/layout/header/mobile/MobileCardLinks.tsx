import { Link } from 'react-router';
import { MobileIcon } from '@/components/landing/ui/layout/header/mobile/MobileIcon';
import type { TNavEntry } from '@/types/landing/navigation';

export const MobileCardLinks = ({ items }: { items: TNavEntry[] }) => {
  return items.map((item) => (
    <Link
      key={item.title}
      to={item.href}
      className="group flex items-start gap-2 rounded-3xl border-b border-line py-4 outline-none last:border-b-0"
    >
      <MobileIcon name={item.icon} />
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-sm font-medium transition-colors duration-300 group-hover:text-brand group-focus-visible:text-brand">{item.title}</span>
        <span className="text-xs text-secondary">{item.desc}</span>
      </span>
    </Link>
  ));
};
