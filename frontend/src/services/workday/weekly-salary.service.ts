import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import { WeeklySalariesFormSchema, WeeklySalaryFormSchema, type TWeeklySalariesForm, type TWeeklySalaryForm } from '@/schemas/workday/weekly-salary/weekly-salary.form.schemas';
import {
  WeeklyCloseResponseSchema,
  WeeklyCloseWorkersResponseSchema,
  type TWeeklyCloseResponse,
  type TWeeklyCloseWorkersResponse,
} from '@/schemas/workday/weekly-salary/weekly-salary.response.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { toCents } from '@/utils/formatMoney';
import { api, isAccountStateError, isNoSessionError, isNotFoundError, parseApiError } from '../api';

// Corte de la semana (weekStart = su primer día; sin él, la última semana terminada). null si la fecha no es un
// inicio de semana de la empresa o esa semana todavía no empieza (400).
export const getWeeklyClose = async (weekStart?: string): Promise<TWeeklyCloseResponse | null> => {
  try {
    const { data } = await api.get('/workers/weekly-close', { params: { weekStart } });

    const result = WeeklyCloseResponseSchema.safeParse(data);
    if (!result.success) throw new Error('Respuesta inesperada de GET /workers/weekly-close');

    return result.data;
  } catch (error) {
    if (isNotFoundError(error)) return null;
    throw error;
  }
};

// Lista del corte, de 20 en 20 (weekStart = el primer día de la semana, el que trae el resumen). La búsqueda y «falta
// salario» los resuelve el backend.
export const getWeeklyCloseWorkers = async (weekStart: string, cursor: number | null, search: string, salary?: 'missing'): Promise<TWeeklyCloseWorkersResponse> => {
  const { data } = await api.get('/workers/weekly-close/workers', {
    params: {
      weekStart,
      cursor: cursor ?? undefined,
      search: search.trim() || undefined,
      salary,
    },
  });

  const result = WeeklyCloseWorkersResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /workers/weekly-close/workers');

  return result.data;
};

// Crea o reemplaza el salario diario de esa semana (weekStartDate = su primer día).
export const upsertWeeklySalary = async (workerId: string, weekStartDate: string, data: TWeeklySalaryForm): Promise<TActionState> => {
  const parsed = WeeklySalaryFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.put(`/workers/${workerId}/weekly-salaries/${weekStartDate}`, parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PUT /workers/:workerId/weekly-salaries/:weekStartDate', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// Guardado en bloque del corte: solo los salarios que no estén ya guardados (los prellenados y los cambiados), de todas
// las páginas cargadas aunque ya no se vean por la búsqueda o el filtro.
export const upsertWeeklySalaries = async (weekStartDate: string, data: TWeeklySalariesForm): Promise<TActionState> => {
  const parsed = WeeklySalariesFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const salaries = Object.entries(parsed.data.salaries)
    .filter(([, row]) => row.dailySalary !== '' && toCents(row.dailySalary) !== row.savedSalaryCents)
    .map(([workerId, row]) => ({ workerId, dailySalary: row.dailySalary }));
  if (salaries.length === 0) return { error: 'No hay salarios por guardar', success: '' };

  try {
    const { data: json } = await api.put(`/workers/weekly-salaries/${weekStartDate}`, { salaries });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PUT /workers/weekly-salaries/:weekStartDate', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
