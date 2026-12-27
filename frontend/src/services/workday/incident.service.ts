import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import { CreateIncidentFormSchema, VoidIncidentFormSchema, type TCreateIncidentForm, type TVoidIncidentForm } from '@/schemas/workday/incident/incident.form.schemas';
import {
  CreateIncidentResponseSchema,
  IncidentsForOwnerResponseSchema,
  IncidentsForWorkerResponseSchema,
  type TIncidentsForOwnerResponse,
  type TIncidentsForWorkerResponse,
} from '@/schemas/workday/incident/incident.response.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../api';

export const getWorkerIncidents = async (workerId: string, from: string, to: string): Promise<TIncidentsForOwnerResponse> => {
  const { data } = await api.get(`/workers/${workerId}/incidents`, { params: { from, to } });

  const result = IncidentsForOwnerResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /workers/:workerId/incidents');

  return result.data;
};

export const createIncident = async (workerId: string, data: TCreateIncidentForm): Promise<TActionState & { warning: string | null }> => {
  const parsed = CreateIncidentFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '', warning: null };

  const { incidentTypeId, startDate, endDate, note } = parsed.data;

  try {
    const { data: json } = await api.post(`/workers/${workerId}/incidents`, { incidentTypeId: Number(incidentTypeId), startDate, endDate, note });

    const result = CreateIncidentResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /workers/:workerId/incidents', success: '', warning: null };

    return { error: '', success: result.data.message, warning: result.data.warning };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code, warning: null };
  }
};

export const voidIncident = async (workerId: string, incidentId: string, data: TVoidIncidentForm): Promise<TActionState> => {
  const parsed = VoidIncidentFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch(`/workers/${workerId}/incidents/${incidentId}/void`, parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /workers/:workerId/incidents/:incidentId/void', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// --- Trabajador ---

// Sus incidencias que se cruzan con el rango, sin las anuladas.
export const getMyIncidents = async (from: string, to: string): Promise<TIncidentsForWorkerResponse> => {
  const { data } = await api.get('/my-workday/incidents', { params: { from, to } });

  const result = IncidentsForWorkerResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /my-workday/incidents');

  return result.data;
};
