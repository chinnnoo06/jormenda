import type { ReactNode } from 'react';
import type { TNavGroup, TSidebarCompany } from '@/types/dashboard/navigation';
import { cn } from '@/utils/cn';
import { Logo } from '@/components/ui/Logo';
import { NavGroup } from './nav/NavGroup';
import { NavCompany } from './NavCompany';
import { SidebarContext } from './sidebarContext';

type TAppSidebarProps = {
  collapsed: boolean;
  nav: TNavGroup[];
  company?: TSidebarCompany;
  exactUrls?: string[];
  footer?: ReactNode;
};

export const AppSidebar = ({ collapsed, nav, company, exactUrls, footer }: TAppSidebarProps) => (
  <aside className={cn('sticky top-0 hidden h-dvh shrink-0 bg-page transition-[width] duration-300 md:block', collapsed ? 'w-16' : 'w-64')}>
    <SidebarContext.Provider value={collapsed}>
      <div className="flex h-full flex-col gap-4 p-4">
        <div className={cn('mb-4', collapsed ? 'justify-center' : 'px-2')}>
          <Logo variant={collapsed ? 'isotype' : 'lockup'} />
        </div>
        <nav aria-label="Secciones del panel" className="scrollbar-thin flex flex-1 flex-col gap-4 overflow-y-auto pr-2">
          {nav.map((group) => (
            <NavGroup key={group.title} {...group} exactUrls={exactUrls} />
          ))}
        </nav>
        {!collapsed && footer}
        {company && <NavCompany company={company} />}
      </div>
    </SidebarContext.Provider>
  </aside>
);
