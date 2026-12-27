import { HiOutlineCheck, HiOutlineComputerDesktop, HiOutlineMoon, HiOutlineSun } from 'react-icons/hi2';
import type { ElementType } from 'react';
import { useTheme } from '@/hooks/useTheme';
import type { TTheme } from '@/types/dashboard/theme';
import { cn } from '@/utils/cn';
import { IconButton } from '../../buttons/IconButton';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../shadcn/dropdown-menu';

const OPTIONS: { value: TTheme; label: string; icon: ElementType }[] = [
  { value: 'light', label: 'Claro', icon: HiOutlineSun },
  { value: 'dark', label: 'Oscuro', icon: HiOutlineMoon },
  { value: 'system', label: 'Sistema', icon: HiOutlineComputerDesktop },
];

// Selector de tema: claro, oscuro o el del sistema. El icono del botón es el del tema que se ve.
export const ThemeSwitch = () => {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <IconButton variant="outline" aria-label="Cambiar tema">{resolvedTheme === 'dark' ? <HiOutlineMoon aria-hidden /> : <HiOutlineSun aria-hidden />}</IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-40">
        {OPTIONS.map((option) => (
          <DropdownMenuItem key={option.value} onClick={() => setTheme(option.value)} className={cn(theme === option.value && 'font-medium')}>
            <option.icon aria-hidden />
            {option.label}
            <HiOutlineCheck aria-hidden className={cn('ml-auto', theme !== option.value && 'invisible')} />
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
