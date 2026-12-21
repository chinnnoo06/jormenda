import { Link } from 'react-router';
import { HiOutlineArrowRightOnRectangle } from 'react-icons/hi2';
import { useModal } from '@/hooks/ui/useModal';
import type { TSessionUser } from '@/types/navigation';
import { cn } from '@/utils/cn';
import { Avatar } from '../../data-display/Avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../../shadcn/dropdown-menu';
import { FOCUS_RING } from '../../styles';
import { SignOutModal } from '../SignOutModal';

type TProfileDropdownProps = {
  user: TSessionUser;
};

export const ProfileDropdown = ({ user }: TProfileDropdownProps) => {
  const signOut = useModal();

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger aria-label={`Menú de ${user.name}`} className={cn('cursor-pointer rounded-full', FOCUS_RING)}>
          <Avatar initials={user.initials} />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="min-w-56" align="end">
          <DropdownMenuLabel className="flex flex-col">
            <span className="truncate">{user.name}</span>
            <span className="truncate font-normal text-secondary">{user.email}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {user.highlight && (
            <>
              <DropdownMenuItem asChild>
                <Link to={user.highlight.url}>
                  <user.highlight.icon aria-hidden />
                  {user.highlight.title}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
            </>
          )}
          <DropdownMenuGroup>
            {user.links.map((link) => (
              <DropdownMenuItem key={link.url} asChild>
                <Link to={link.url}>
                  <link.icon aria-hidden />
                  {link.title}
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={signOut.actions.openModal}>
            <HiOutlineArrowRightOnRectangle aria-hidden />
            Cerrar sesión
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <SignOutModal open={signOut.open} onOpenChange={signOut.actions.setOpen} logoutUrl={user.logoutUrl} />
    </>
  );
};
