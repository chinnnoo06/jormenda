import { createContext } from 'react';
import type { TThemeContext } from '@/types/dashboard/theme';

export const THEME_STORAGE_KEY = 'jormenda-theme';

export const ThemeContext = createContext<TThemeContext>({
  theme: 'system',
  resolvedTheme: 'light',
  setTheme: () => undefined,
});
