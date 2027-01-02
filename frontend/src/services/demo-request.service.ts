import { isAxiosError } from 'axios';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import { DemoRequestFormSchema, DemoTokenSchema, type TDemoRequestFormInput } from '@/schemas/demo-request/demo-request.form.schemas';
import { DemoRequestsResponseSchema, DemoViewResponseSchema, type TDemoRequestsResponse, type TDemoView } from '@/schemas/demo-request/demo-request.response.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, parseApiError } from './api';

// --- Público ---

export const createDemoRequest = async (data: TDemoRequestFormInput): Promise<TActionState> => {
  const parsed = DemoRequestFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.post('/demo-requests', parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /demo-requests', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// Cada vez que se abre el enlace cuenta como una vista. Un token que no existe es 400.
export const viewDemo = async (token: string): Promise<TDemoView> => {
  const parsed = DemoTokenSchema.safeParse(token);
  if (!parsed.success) return { status: 'invalid' };

  try {
    const { data } = await api.post('/demo-requests/view', { token: parsed.data });

    const result = DemoViewResponseSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de POST /demo-requests/view');

    return { status: 'valid', ...result.data };
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 400) return { status: 'invalid' };
    throw error;
  }
};

// --- Admin ---

export const getDemoRequests = async (cursor: number | null, search: string): Promise<TDemoRequestsResponse> => {
  const { data } = await api.get('/admin/demo-requests', {
    params: {
      cursor: cursor ?? undefined,
      search: search.trim() || undefined,
    },
  });

  const result = DemoRequestsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /admin/demo-requests');

  return result.data;
};
