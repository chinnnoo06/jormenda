import { onlineManager } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';

// Si hay conexión, según el mismo estado que usa TanStack Query para pausar las consultas.
export const useOnline = () => useSyncExternalStore((listener) => onlineManager.subscribe(listener), () => onlineManager.isOnline());
