import { useMemo, type ReactNode } from 'react';
import * as Tooltip from '@radix-ui/react-tooltip';
import { useSearchMenu } from '@/hooks/ui/useSearchMenu';
import { useSidebar } from '@/hooks/ui/useSidebar';
import type { TBottomNav, TNavGroup, TSessionUser, TSidebarCompany } from '@/types/dashboard/navigation';
import { cn } from '@/utils/cn';
import { FOCUS_RING } from '../styles';
import { DashboardHeader } from './header/DashboardHeader';
import { BottomNav } from './BottomNav';
import { CommandMenu, type TCommandPerson } from './CommandMenu';
import { AppSidebar } from './sidebar/AppSidebar';

type TDashboardShellProps = {
  nav: TNavGroup[];
  user: TSessionUser;
  company?: TSidebarCompany;
  people?: TCommandPerson[];
  onPeopleSearch?: (value: string) => void;
  exactUrls?: string[];
  sidebarFooter?: ReactNode;
  banner?: ReactNode;
  /** Navegación del celular (fija abajo); en escritorio va la barra lateral. */
  bottomNav: TBottomNav;
  children: ReactNode;
};

export const DashboardShell = ({ nav, user, company, people, onPeopleSearch, exactUrls, sidebarFooter, banner, bottomNav, children }: TDashboardShellProps) => {
  const sidebar = useSidebar();
  const search = useSearchMenu();

  // El buscador encuentra todos los enlaces: los de la barra y los de los menús del perfil y de la empresa, sin repetir.
  const searchLinks = useMemo(() => {
    const seen = new Set(nav.flatMap((group) => group.items.flatMap((item) => [item.url, ...(item.items?.map((sub) => sub.url) ?? [])])));
    const extra = [...(user.highlight ? [user.highlight] : []), ...user.links, ...(company?.links ?? [])];
    return extra.filter((link) => !seen.has(link.url) && seen.add(link.url)).map(({ title, url }) => ({ title, url }));
  }, [nav, user, company]);

  return (
    <Tooltip.Provider delayDuration={0}>
      <div className="flex min-h-dvh bg-page text-main">
        <a
          href="#content"
          className={cn('fixed left-44 z-999 -translate-y-52 rounded-xl bg-brand px-4 py-2 text-xs font-medium whitespace-nowrap text-on-brand transition-transform duration-300 focus:translate-y-4 lg:text-sm', FOCUS_RING)}
        >
          Ir al contenido
        </a>

        <AppSidebar collapsed={sidebar.collapsed} nav={nav} company={company} exactUrls={exactUrls} footer={sidebarFooter} />

        <div className="flex min-w-0 flex-1 flex-col bg-card pb-20 md:my-2 md:pb-0 md:mr-2 md:rounded-xl md:border md:border-line">
          <DashboardHeader collapsed={sidebar.collapsed} toggleCollapsed={sidebar.actions.toggleCollapsed} user={user} openSearch={search.actions.openMenu} />
          <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8">
            {banner}
            {children}
          </main>
        </div>
        <BottomNav {...bottomNav} exactUrls={exactUrls} />
        <CommandMenu open={search.open} onOpenChange={search.actions.setOpen} nav={nav} links={searchLinks} people={people} onSearchChange={onPeopleSearch} />
      </div>
    </Tooltip.Provider>
  );
};
