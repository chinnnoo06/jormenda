import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import { CorrectionsResponseSchema, PendingCountResponseSchema, type TCorrectionsResponse } from '@/schemas/workday/correction/correction.response.schemas';
import {
  AddRecordFormSchema,
  AddWorkdayFormSchema,
  ApproveCorrectionFormSchema,
  ApproveWorkdayCorrectionFormSchema,
  ChangeTimeFormSchema,
  RejectCorrectionFormSchema,
  RespondCorrectionFormSchema,
  VoidWorkdayFormSchema,
  type TAddRecordForm,
  type TAddWorkdayForm,
  type TApproveCorrectionForm,
  type TApproveWorkdayCorrectionForm,
  type TChangeTimeForm,
  type TRejectCorrectionForm,
  type TRespondCorrectionForm,
  type TVoidWorkdayForm,
} from '@/schemas/workday/correction/correction.form.schemas';
import type { TCorrectionResponse, TCorrectionStatus } from '@/schemas/workday/correction/correction.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { fromZonedParts } from '@/utils/zonedTime';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../api';

// Bandeja del dueño: una página (cursor = id de la última fila), filtrada por estado.
export const getCorrectionsForOwner = async (cursor: number | null, status?: TCorrectionStatus): Promise<TCorrectionsResponse> => {
  const { data } = await api.get('/corrections', { params: { cursor: cursor ?? undefined, status } });

  const result = CorrectionsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /corrections');

  return result.data;
};

// Solicitudes que esperan respuesta del dueño: el contador del menú y la cifra del inicio.
export const getPendingCorrectionsCount = async (): Promise<number> => {
  const { data } = await api.get('/corrections/pending-count');

  const result = PendingCountResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /corrections/pending-count');

  return result.data.pendingCount;
};

// Historial de una marca: sus correcciones (también la salida de una jornada agregada).
export const getRecordCorrections = async (timeRecordId: string): Promise<TCorrectionsResponse> => {
  const { data } = await api.get('/corrections', { params: { timeRecordId } });

  const result = CorrectionsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /corrections');

  return result.data;
};

const postOwnerCorrection = async (workerId: string, body: Record<string, unknown>): Promise<TActionState> => {
  try {
    const { data: json } = await api.post(`/workers/${workerId}/corrections`, body);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /workers/:workerId/corrections', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// La hora se captura en la zona de la marca (timeZone) y viaja como instante ISO.
export const changeRecordTime = async (workerId: string, timeRecordId: string, timeZone: string, data: TChangeTimeForm): Promise<TActionState> => {
  const parsed = ChangeTimeFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const { date, time, reasonId, note } = parsed.data;

  return postOwnerCorrection(workerId, { kind: 'change_time', timeRecordId, time: fromZonedParts(date, time, timeZone), reasonId: Number(reasonId), note });
};

export const addRecord = async (workerId: string, localDate: string, timeZone: string, data: TAddRecordForm): Promise<TActionState> => {
  const parsed = AddRecordFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const { recordType, date, time, reasonId, note } = parsed.data;

  return postOwnerCorrection(workerId, { kind: 'add_record', recordType, localDate, time: fromZonedParts(date, time, timeZone), reasonId: Number(reasonId), note });
};

export const addWorkday = async (workerId: string, timeZone: string, data: TAddWorkdayForm): Promise<TActionState> => {
  const parsed = AddWorkdayFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const { localDate, time, endDate, endTime, reasonId, note } = parsed.data;

  return postOwnerCorrection(workerId, {
    kind: 'add_workday',
    localDate,
    time: fromZonedParts(localDate, time, timeZone),
    endTime: fromZonedParts(endDate, endTime, timeZone),
    reasonId: Number(reasonId),
    note,
  });
};

// timeRecordId = la entrada de la jornada.
export const voidWorkday = async (workerId: string, timeRecordId: string, data: TVoidWorkdayForm): Promise<TActionState> => {
  const parsed = VoidWorkdayFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  return postOwnerCorrection(workerId, { kind: 'void_workday', timeRecordId, reasonId: Number(parsed.data.reasonId), note: parsed.data.note });
};

// --- Resolver una solicitud ---

const patchCorrection = async (correctionId: string, action: 'approve' | 'reject', body: Record<string, unknown>): Promise<TActionState> => {
  try {
    const { data: json } = await api.patch(`/corrections/${correctionId}/${action}`, body);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: `Respuesta inesperada de PATCH /corrections/:correctionId/${action}`, success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// Cambiar hora o agregar marca. La hora, en la zona de la corrección (timeZone).
export const approveCorrection = async (correctionId: string, timeZone: string, data: TApproveCorrectionForm): Promise<TActionState> => {
  const parsed = ApproveCorrectionFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  return patchCorrection(correctionId, 'approve', { appliedTime: fromZonedParts(parsed.data.date, parsed.data.time, timeZone) });
};

export const approveWorkdayCorrection = async (correctionId: string, timeZone: string, data: TApproveWorkdayCorrectionForm): Promise<TActionState> => {
  const parsed = ApproveWorkdayCorrectionFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const { date, time, endDate, endTime } = parsed.data;

  return patchCorrection(correctionId, 'approve', { appliedTime: fromZonedParts(date, time, timeZone), appliedEndTime: fromZonedParts(endDate, endTime, timeZone) });
};

// Anular una jornada no lleva hora.
export const approveVoidCorrection = async (correctionId: string): Promise<TActionState> => patchCorrection(correctionId, 'approve', {});

export const rejectCorrection = async (correctionId: string, data: TRejectCorrectionForm): Promise<TActionState> => {
  const parsed = RejectCorrectionFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  return patchCorrection(correctionId, 'reject', { reason: parsed.data.reason });
};

// --- Trabajador: solicitudes (su patrón las aprueba o rechaza) ---

// Sus correcciones: las que pidió y las que hizo su patrón. Una página (cursor = id de la última fila), por estado.
export const getMyCorrections = async (cursor: number | null, status?: TCorrectionStatus): Promise<TCorrectionsResponse> => {
  const { data } = await api.get('/my-workday/corrections', { params: { cursor: cursor ?? undefined, status } });

  const result = CorrectionsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /my-workday/corrections');

  return result.data;
};

// Historial de una de sus marcas.
export const getMyRecordCorrections = async (timeRecordId: string): Promise<TCorrectionsResponse> => {
  const { data } = await api.get('/my-workday/corrections', { params: { timeRecordId } });

  const result = CorrectionsResponseSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /my-workday/corrections');

  return result.data;
};

const postCorrectionRequest = async (body: Record<string, unknown>): Promise<TActionState> => {
  try {
    const { data: json } = await api.post('/my-workday/corrections', body);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /my-workday/corrections', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

// Mismos datos que las correcciones del dueño (el backend usa el mismo validador); la hora, en la zona de la marca.
export const requestChangeTime = async (timeRecordId: string, timeZone: string, data: TChangeTimeForm): Promise<TActionState> => {
  const parsed = ChangeTimeFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const { date, time, reasonId, note } = parsed.data;

  return postCorrectionRequest({ kind: 'change_time', timeRecordId, time: fromZonedParts(date, time, timeZone), reasonId: Number(reasonId), note });
};

export const requestAddRecord = async (localDate: string, timeZone: string, data: TAddRecordForm): Promise<TActionState> => {
  const parsed = AddRecordFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const { recordType, date, time, reasonId, note } = parsed.data;

  return postCorrectionRequest({ kind: 'add_record', recordType, localDate, time: fromZonedParts(date, time, timeZone), reasonId: Number(reasonId), note });
};

export const requestAddWorkday = async (timeZone: string, data: TAddWorkdayForm): Promise<TActionState> => {
  const parsed = AddWorkdayFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  const { localDate, time, endDate, endTime, reasonId, note } = parsed.data;

  return postCorrectionRequest({
    kind: 'add_workday',
    localDate,
    time: fromZonedParts(localDate, time, timeZone),
    endTime: fromZonedParts(endDate, endTime, timeZone),
    reasonId: Number(reasonId),
    note,
  });
};

// timeRecordId = la entrada de la jornada.
export const requestVoidWorkday = async (timeRecordId: string, data: TVoidWorkdayForm): Promise<TActionState> => {
  const parsed = VoidWorkdayFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  return postCorrectionRequest({ kind: 'void_workday', timeRecordId, reasonId: Number(parsed.data.reasonId), note: parsed.data.note });
};

// Responder a una corrección de su patrón (ya aplicada): aceptarla o impugnarla.
export const respondToCorrection = async (correctionId: string, response: TCorrectionResponse, data: TRespondCorrectionForm): Promise<TActionState> => {
  const parsed = RespondCorrectionFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.post(`/my-workday/corrections/${correctionId}/response`, { response, comment: parsed.data.comment || undefined });

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /my-workday/corrections/:correctionId/response', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
