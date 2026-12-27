import { LegalWarningsResponseSchema, type TLegalWarningsResponse } from '@/schemas/legal/warning/warning.response.schemas';
import { api } from '../api';

// --- Dueño ---

export const getLegalWarnings = async (): Promise<TLegalWarningsResponse> => {
  const { data } = await api.get('/company/legal-warnings');

  const result = LegalWarningsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /company/legal-warnings');

  return result.data;
};
