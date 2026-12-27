import { useEffect } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { toast } from 'sonner';

// Cada hora pregunta si hay un build nuevo: en una SPA casi no hay navegaciones completas que lo revisen solas.
const UPDATE_CHECK_INTERVAL = 60 * 60 * 1000;

// Registra el service worker de la PWA (los tres paneles y la landing) y, cuando se sube un build nuevo, avisa con un
// toast fijo. La versión nueva solo entra al tocar «Actualizar» (registerType: 'prompt'), para no recargar la página a
// media acción (marcando, capturando salarios…).
export const AppUpdatePrompt = () => {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW: (_url, registration) => {
      if (!registration) return;
      setInterval(() => {
        if (navigator.onLine) registration.update();
      }, UPDATE_CHECK_INTERVAL);
    },
  });

  useEffect(() => {
    if (!needRefresh) return;
    toast('Hay una versión nueva de Jormenda', {
      id: 'app-update',
      description: 'Actualiza para usar la más reciente. Si estás capturando algo, guárdalo antes.',
      duration: Infinity,
      action: { label: 'Actualizar', onClick: () => updateServiceWorker(true) },
    });
  }, [needRefresh, updateServiceWorker]);

  return null;
};
