import { useState, useSyncExternalStore } from 'react';

type TBeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

// standalone: ya se abrió como app · installed: se acaba de instalar · available: el navegador ofrece instalarla ·
// ios: Safari no tiene aviso, se instala a mano · unavailable: este navegador no la ofrece (o ya está instalada).
export type TInstallStatus = 'standalone' | 'installed' | 'available' | 'ios' | 'unavailable';

let deferredPrompt: TBeforeInstallPromptEvent | null = null;
let justInstalled = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

// El navegador lanza beforeinstallprompt una sola vez y al cargar, antes de que exista la página de instalar:
// por eso se escucha desde main.tsx y el aviso se guarda aquí.
export const listenInstallPrompt = () => {
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event as TBeforeInstallPromptEvent;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    justInstalled = true;
    notify();
  });
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

// El iPad con iPadOS se presenta como Mac: se distingue porque tiene pantalla táctil.
const isIos = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);

const getStatus = (): TInstallStatus => {
  if (isStandalone()) return 'standalone';
  if (justInstalled) return 'installed';
  if (deferredPrompt) return 'available';
  if (isIos()) return 'ios';
  return 'unavailable';
};

export const useInstallApp = () => {
  const status = useSyncExternalStore(subscribe, getStatus);
  const [loading, setLoading] = useState(false);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    const promptEvent = deferredPrompt;
    setLoading(true);
    try {
      await promptEvent.prompt();
      await promptEvent.userChoice;
    } finally {
      // El aviso solo se puede mostrar una vez; si lo cierra, el navegador puede volver a ofrecerlo después.
      deferredPrompt = null;
      setLoading(false);
      notify();
    }
  };

  return { status, handleInstall, loading };
};
