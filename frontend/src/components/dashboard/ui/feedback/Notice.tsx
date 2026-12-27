import type { ReactNode } from 'react';
import { HiOutlineCheckCircle, HiOutlineExclamationTriangle, HiOutlineInformationCircle } from 'react-icons/hi2';
import { cn } from '@/utils/cn';

type TNoticeProps = {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  tone?: 'alert' | 'neutral' | 'active';
  className?: string;
};

const TONE = {
  alert: { box: 'border-warning/40 bg-warning/10', icon: HiOutlineExclamationTriangle, iconColor: 'text-warning' },
  neutral: { box: 'border-line bg-card', icon: HiOutlineInformationCircle, iconColor: 'text-secondary' },
  active: { box: 'border-success/40 bg-success/10', icon: HiOutlineCheckCircle, iconColor: 'text-success' },
} as const;

// Aviso dentro de una página. El rojo nunca significa error: las alertas van en warning.
export const Notice = ({ title, children, action, tone = 'alert', className = '' }: TNoticeProps) => {
  const { box, icon: Icon, iconColor } = TONE[tone];

  return (
    <div role="status" className={cn('flex flex-col gap-4 rounded-xl border p-4 text-xs lg:text-sm sm:flex-row sm:items-center', box, className)}>
      <div className="flex flex-1 items-center gap-4">
        <Icon className={cn('size-4 shrink-0 lg:size-4.5', iconColor)} aria-hidden />
        <div className="flex flex-1 flex-col gap-1">
          <p className="font-medium text-main">{title}</p>
          {children && <div className="text-secondary">{children}</div>}
        </div>
      </div>
      {action}
    </div>
  );
};
