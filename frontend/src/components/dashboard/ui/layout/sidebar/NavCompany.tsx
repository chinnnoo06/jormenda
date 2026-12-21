import { Link } from 'react-router';
import { HiOutlineChevronUpDown } from 'react-icons/hi2';
import type { TSidebarCompany } from '@/types/navigation';
import { cn } from '@/utils/cn';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../../shadcn/dropdown-menu';
import { useSidebarCollapsed } from './sidebarContext';
import { SIDEBAR_ITEM, SIDEBAR_ITEM_COLLAPSED } from './styles';

type TNavCompanyProps = {
  company: TSidebarCompany;
};

// Empresa del dueño, al pie de la barra lateral, con su menú (datos, semana laboral, plan).
export const NavCompany = ({ company }: TNavCompanyProps) => {
  const collapsed = useSidebarCollapsed();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={collapsed ? `Menú de ${company.name}` : undefined}
        className={cn(SIDEBAR_ITEM, 'h-12 data-[state=open]:bg-surface lg:h-14', collapsed && cn(SIDEBAR_ITEM_COLLAPSED, 'h-auto lg:h-auto'))}
      >
        <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-xl bg-brand text-xs font-medium text-on-brand lg:size-10 lg:text-sm">
          {company.logo ? <img src={company.logo} alt="" className="size-8 object-cover lg:size-10" /> : <span aria-hidden>{company.initials}</span>}
        </span>
        {!collapsed && (
          <>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-xs font-medium text-main lg:text-sm">{company.name}</span>
              <span className="truncate text-xs font-normal text-secondary lg:text-sm">{company.detail}</span>
            </span>
            <HiOutlineChevronUpDown aria-hidden className="ml-auto text-secondary" />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-56" side="right" align="end" sideOffset={8}>
        <DropdownMenuLabel className="flex flex-col">
          <span className="truncate">{company.name}</span>
          <span className="truncate font-normal text-secondary">{company.detail}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {company.links.map((link) => (
          <DropdownMenuItem key={link.url} asChild>
            <Link to={link.url}>
              <link.icon aria-hidden />
              {link.title}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
