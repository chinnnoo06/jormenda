import type { TErrorCode } from '@/schemas/common/common.response.schemas';

// Resultado de un service de mutación: un mensaje de éxito o uno de error (con su código si el backend lo manda).
export type TActionState = {
  error: string;
  success: string;
  code?: TErrorCode;
};
