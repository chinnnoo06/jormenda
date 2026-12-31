import { LuPanelLeft } from 'react-icons/lu';
import type { TSessionUser } from '@/types/dashboard/navigation';
import { IconButton } from '../../buttons/IconButton';
import { Logo } from '@/components/ui/Logo';
import { ProfileDropdown } from './ProfileDropdown';
import { Search } from './Search';
import { ThemeSwitch } from './ThemeSwitch';

type TDashboardHeaderProps = {
  collapsed: boolean;
  toggleCollapsed: () => void;
  user: TSessionUser;
  openSearch: () => void;
};

export const DashboardHeader = ({ collapsed, toggleCollapsed, user, openSearch }: TDashboardHeaderProps) => (
  <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-line bg-card px-4 md:rounded-t-xl">

    <div className="flex items-center gap-4">
      <IconButton variant="outline" className="max-md:hidden" aria-label={collapsed ? 'Abrir la barra lateral' : 'Plegar la barra lateral'} aria-expanded={!collapsed} onClick={toggleCollapsed}>
        <LuPanelLeft aria-hidden />
      </IconButton>
      <span aria-hidden className="h-6 w-px bg-line max-md:hidden" />
      <Logo variant="isotype" className="md:hidden" />
      <Search onOpen={openSearch} />
    </div>

    <div className="flex items-center gap-4">
      <ThemeSwitch />
      <ProfileDropdown user={user} />
    </div>
  </header>
);
