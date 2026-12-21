import type { ReactNode } from 'react';
import * as Tooltip from '@radix-ui/react-tooltip';
import { useSidebarCollapsed } from './sidebarContext';

type TSidebarTooltipProps = {
  label: string;
  children: ReactNode;
};

// Plegada, cada renglón muestra su nombre al pasar el mouse o con el foco; abierta no hace nada.
export const SidebarTooltip = ({ label, children }: TSidebarTooltipProps) => {
  const collapsed = useSidebarCollapsed();

  if (!collapsed) return children;

  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content side="right" sideOffset={8} className="z-50 rounded-xl bg-main px-2 py-2 text-xs font-medium text-page lg:text-sm">
          {label}
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
};
