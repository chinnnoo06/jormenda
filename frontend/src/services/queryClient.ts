import { defaultShouldDehydrateQuery, matchQuery, onlineManager, QueryClient, type Query } from '@tanstack/react-query';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import type { PersistQueryClientOptions } from '@tanstack/react-query-persist-client';
import { del, get, set } from 'idb-keyval';
import { BUILD_ID } from '@/config/env';
import { isAxiosError } from 'axios';
import { toast } from 'sonner';
import { api, isAccountStateError, isNoSessionError, parseApiError } from './api';

// Solo se reintenta lo pasajero (sin red o 5xx); un 4xx no cambia al repetirlo.
const shouldRetry = (failureCount: number, error: unknown) => {
  if (failureCount >= 2) return false;
  if (!isAxiosError(error)) return false;
  return !error.response || error.response.status >= 500;
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: shouldRetry,
      // Los errores de sesión y de estado de la cuenta los resuelve el interceptor; los demás van a la pantalla 500,
      // salvo que ya haya datos (p. ej. los guardados para leer sin conexión): se siguen mostrando.
      throwOnError: (error, query) => query.state.data === undefined && !isNoSessionError(error) && !isAccountStateError(error),
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
      // Sin red fallan de inmediato en vez de esperar a que vuelva: una marca enviada después llevaría otra hora.
      networkMode: 'always',
    },
  },
});

// TanStack empieza «en línea» y solo cambia con los eventos online / offline: si la app abre sin red, que lo sepa desde el inicio.
onlineManager.setOnline(navigator.onLine);

// ===== Lectura sin conexión (solo el trabajador) =====
// Estas consultas se guardan en el dispositivo (IndexedDB) y se restauran al abrir la app. Nada del dueño ni del admin:
// ['worker', id] es del dueño, por eso solo ['worker', 'profile'].
const OFFLINE_MAX_AGE = 7 * 24 * 60 * 60 * 1000;
const WORKER_OFFLINE_KEYS = [['session', 'worker'], ['my-workday'], ['notifications', 'worker'], ['worker', 'profile'], ['legal', 'worker']];

// Que no se borren de memoria a los 5 minutos sin usarse: si no, tampoco se quedarían guardadas.
WORKER_OFFLINE_KEYS.forEach((queryKey) => queryClient.setQueryDefaults(queryKey, { gcTime: OFFLINE_MAX_AGE }));

const isWorkerOfflineQuery = (query: Query) => WORKER_OFFLINE_KEYS.some((queryKey) => matchQuery({ queryKey }, query));

export const queryPersister = createAsyncStoragePersister({
  storage: { getItem: (key) => get<string>(key), setItem: (key, value) => set(key, value), removeItem: (key) => del(key) },
  key: 'jormenda-worker-cache',
});

export const persistOptions: Omit<PersistQueryClientOptions, 'queryClient'> = {
  persister: queryPersister,
  maxAge: OFFLINE_MAX_AGE,
  buster: BUILD_ID,
  dehydrateOptions: { shouldDehydrateQuery: (query) => defaultShouldDehydrateQuery(query) && isWorkerOfflineQuery(query) },
};

// ===== Errores que aplican a toda la app =====
// El login responde 401 por credenciales incorrectas: no es una sesión que terminó.
const LOGIN_URL = /\/login$/;
const SESSION_KEY = ['session'];

const hasSession = () => queryClient.getQueriesData({ queryKey: SESSION_KEY }).some(([, session]) => session);

api.interceptors.response.use(undefined, (error) => {
  if (!hasSession()) return Promise.reject(error);

  // Sesión terminada: el layout ve null y manda al login.
  if (isNoSessionError(error) && !LOGIN_URL.test(error.config?.url ?? '')) {
    queryClient.setQueriesData({ queryKey: SESSION_KEY }, null);
    queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== SESSION_KEY[0] });
    const { code, message } = parseApiError(error);
    toast.info(code === 'ACCOUNT_DISABLED' ? message : 'Tu sesión terminó. Inicia sesión de nuevo.', { id: 'session-ended' });
  }

  // Cambió el estado de la cuenta: el me nuevo lleva al layout a su pantalla de estado, el aviso de servicio o el modal legal.
  if (isAccountStateError(error)) {
    queryClient.invalidateQueries({ queryKey: SESSION_KEY });
    queryClient.invalidateQueries({ queryKey: ['company'] });
    toast.info(parseApiError(error).message, { id: 'account-state' });
  }

  return Promise.reject(error);
});
