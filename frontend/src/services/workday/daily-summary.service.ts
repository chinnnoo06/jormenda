import { TeamWeekHoursResponseSchema, WeekSummaryForOwnerResponseSchema, WeekSummaryForWorkerResponseSchema, type TTeamWeekHoursResponse, type TWeekSummaryForOwnerResponse, type TWeekSummaryForWorkerResponse } from '@/schemas/workday/daily-summary/daily-summary.response.schemas';
import { api, isNotFoundError } from '../api';

// Sin weekStart, la semana en curso. null con 400: la fecha no es un inicio de semana de la empresa o esa semana no empieza.
export const getWorkerWeekSummary = async (workerId: string, weekStart?: string): Promise<TWeekSummaryForOwnerResponse | null> => {
  try {
    const { data } = await api.get(`/workers/${workerId}/summary`, { params: { weekStart } });

    const result = WeekSummaryForOwnerResponseSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de GET /workers/:workerId/summary');

    return result.data;
  } catch (error) {
    if (isNotFoundError(error)) return null;
    throw error;
  }
};

// Horas de toda la plantilla en la semana en curso (gráfica del inicio).
export const getTeamWeekHours = async (): Promise<TTeamWeekHoursResponse> => {
  const { data } = await api.get('/workers/week-hours');

  const result = TeamWeekHoursResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /workers/week-hours');

  return result.data;
};

// --- Trabajador ---

// Su semana, sin montos. Mismas reglas que la del dueño: sin weekStart, la en curso; null con 400.
export const getWeekSummary = async (weekStart?: string): Promise<TWeekSummaryForWorkerResponse | null> => {
  try {
    const { data } = await api.get('/my-workday/summary', { params: { weekStart } });

    const result = WeekSummaryForWorkerResponseSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de GET /my-workday/summary');

    return result.data;
  } catch (error) {
    if (isNotFoundError(error)) return null;
    throw error;
  }
};
