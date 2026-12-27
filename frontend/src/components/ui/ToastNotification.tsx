import type { CSSProperties } from 'react';
import { Toaster } from 'sonner';
import { useTheme } from '@/hooks/useTheme';

// Colores con los tokens de index.css; el tamaño del texto va en index.css ([data-sonner-toast]).
const STYLE = {
  '--normal-bg': 'var(--color-page)',
  '--normal-text': 'var(--color-main)',
  '--normal-border': 'var(--color-line)',
  '--border-radius': '12px',
} as CSSProperties;

// Sin id: el de la app. Con id: otro Toaster que solo muestra los toasts con ese toasterId (el del modal, en Dialog).
export const ToastNotification = ({ id }: { id?: string }) => {
  const { resolvedTheme } = useTheme();

  return <Toaster id={id} theme={resolvedTheme} position="bottom-right" style={STYLE} />;
};
