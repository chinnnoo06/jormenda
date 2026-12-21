import type { ReactNode } from 'react';
import { HiOutlineInbox } from 'react-icons/hi2';

type TEmptyStateProps = {
  title: string;
  children?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
};

export const EmptyState = ({ title, children, icon, action }: TEmptyStateProps) => (
  <div className="flex flex-col items-center gap-4 px-4 py-12 text-center">
    <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface text-secondary lg:size-12 [&_svg]:size-5 lg:[&_svg]:size-6">{icon ?? <HiOutlineInbox aria-hidden />}</span>
    <div className="flex flex-col gap-2">
      <p className="text-xs font-medium lg:text-sm">{title}</p>
      {children && <p className="max-w-sm text-xs text-secondary lg:text-sm">{children}</p>}
    </div>
    {action}
  </div>
);
