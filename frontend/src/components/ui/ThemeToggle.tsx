import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi2';
import { IconButton } from '@/components/dashboard/ui/buttons/IconButton';
import { useTheme } from '@/hooks/useTheme';

export const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  return (
    <IconButton variant="outline" onClick={() => setTheme(isDark ? 'light' : 'dark')} aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}>
      {isDark ? <HiOutlineSun aria-hidden /> : <HiOutlineMoon aria-hidden />}
    </IconButton>
  );
};
