import { QueryClient } from '@tanstack/react-query';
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
      // Los errores de sesión y de estado de la cuenta los resuelve el interceptor; los demás van a la pantalla 500.
      throwOnError: (error) => !isNoSessionError(error) && !isAccountStateError(error),
      staleTime: 60_000,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
});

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
