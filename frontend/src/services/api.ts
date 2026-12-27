import axios, { isAxiosError } from 'axios';
import { ErrorResponseSchema, type TErrorCode } from '@/schemas/common/common.response.schemas';

// /api lo pasa Nginx en producción y el proxy de Vite en desarrollo.
export const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  timeout: 30_000,
});

// Las descargas piden un Blob, y si fallan el JSON del error también llega como Blob: se lee antes de los demás
// interceptores para que encuentren su message y su code.
api.interceptors.response.use(undefined, async (error) => {
  const data = isAxiosError(error) ? error.response?.data : undefined;
  if (data instanceof Blob && data.type.includes('json')) {
    try {
      error.response.data = JSON.parse(await data.text());
    } catch {
      // Sin JSON válido, parseApiError da el mensaje genérico.
    }
  }
  return Promise.reject(error);
});

export type TApiError = {
  message: string;
  code?: TErrorCode;
};

const UNKNOWN_ERROR = 'Error desconocido. Intenta de nuevo.';
const CONNECTION_ERROR = 'No se pudo conectar. Revisa tu conexión e intenta de nuevo.';

// Sin respuesta (sin red, timeout) o una que no es del backend (p. ej. el HTML de un 502 de Nginx) → mensaje genérico.
export const parseApiError = (error: unknown): TApiError => {
  if (!isAxiosError(error)) return { message: UNKNOWN_ERROR };
  if (!error.response) return { message: CONNECTION_ERROR };

  const parsed = ErrorResponseSchema.safeParse(error.response.data);
  if (!parsed.success) return { message: UNKNOWN_ERROR };

  return { message: parsed.data.message ?? UNKNOWN_ERROR, code: parsed.data.code };
};

export const isNotFoundError = (error: unknown) =>
  isAxiosError(error) && (error.response?.status === 400 || error.response?.status === 404);

export const isNoSessionError = (error: unknown) =>
  isAxiosError(error) &&
  (error.response?.status === 401 || (error.response?.status === 403 && parseApiError(error).code === 'ACCOUNT_DISABLED'));

const ACCOUNT_STATE_CODES: TErrorCode[] = ['COMPANY_PENDING', 'COMPANY_REJECTED', 'COMPANY_SUSPENDED', 'SERVICE_EXPIRED', 'LEGAL_ACCEPTANCE_REQUIRED'];

// La sesión sigue, pero cambió algo de la cuenta (estado de la empresa, servicio o aviso legal nuevo).
export const isAccountStateError = (error: unknown) => {
  if (!isAxiosError(error) || error.response?.status !== 403) return false;
  const { code } = parseApiError(error);
  return !!code && ACCOUNT_STATE_CODES.includes(code);
};
