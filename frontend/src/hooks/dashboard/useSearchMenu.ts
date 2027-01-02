import { useEffect, useState } from 'react';
import { isMacPlatform } from '@/utils/dashboard/platform';

// Lógica del buscador del panel: abierto o cerrado, y el atajo ⌘K (Mac) o Ctrl+K (Windows y Linux).
export const useSearchMenu = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const mac = isMacPlatform();

    const onKeyDown = (event: KeyboardEvent) => {
      const modifier = mac ? event.metaKey : event.ctrlKey;
      if (event.key.toLowerCase() === 'k' && modifier) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return {
    open,
    actions: {
      openMenu: () => setOpen(true),
      setOpen,
    },
  };
};
