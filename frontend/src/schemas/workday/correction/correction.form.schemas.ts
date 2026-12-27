import { z } from 'zod';
import { isValidDate } from '@/utils/dateOnly';
import { TIME_RECORD_TYPES } from '../time-record/time-record.schemas';

// Correcciones directas del dueño (POST /workers/:workerId/corrections), igual que validateCreateCorrectionInput.
// Las horas se capturan como fecha + hora del reloj de la marca; el service las pasa a ISO con su zona.
const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

export const ChangeTimeFormSchema = z.object({
  date: z.string().trim().min(1, 'La fecha es obligatoria').refine(isValidDate, 'La fecha no es válida'),
  time: z.string().trim().min(1, 'La hora es obligatoria').regex(TIME_REGEX, 'La hora no es válida'),
  reasonId: z.string().min(1, 'El motivo es obligatorio'),
  note: z.string().trim().max(500, 'Máximo 500 caracteres'),
});

export const AddRecordFormSchema = z.object({
  recordType: z.enum(TIME_RECORD_TYPES, { error: (issue) => (issue.input ? 'El tipo de marca no es válido' : 'Indica el tipo de marca que falta') }),
  date: z.string().trim().min(1, 'La fecha es obligatoria').refine(isValidDate, 'La fecha no es válida'),
  time: z.string().trim().min(1, 'La hora es obligatoria').regex(TIME_REGEX, 'La hora no es válida'),
  reasonId: z.string().min(1, 'El motivo es obligatorio'),
  note: z.string().trim().max(500, 'Máximo 500 caracteres'),
});

// Que la salida vaya después de la entrada (y sea del día o del siguiente) lo revisa el backend.
export const AddWorkdayFormSchema = z.object({
  localDate: z.string().trim().min(1, 'Indica el día de la jornada').refine(isValidDate, 'El día de la jornada no es válido'),
  time: z.string().trim().min(1, 'La hora es obligatoria').regex(TIME_REGEX, 'La hora no es válida'),
  endDate: z.string().trim().min(1, 'La fecha de salida es obligatoria').refine(isValidDate, 'La fecha de salida no es válida'),
  endTime: z.string().trim().min(1, 'La hora de salida es obligatoria').regex(TIME_REGEX, 'La hora de salida no es válida'),
  reasonId: z.string().min(1, 'El motivo es obligatorio'),
  note: z.string().trim().max(500, 'Máximo 500 caracteres'),
});

export const VoidWorkdayFormSchema = z.object({
  reasonId: z.string().min(1, 'El motivo es obligatorio'),
  note: z.string().trim().max(500, 'Máximo 500 caracteres'),
});

export type TChangeTimeForm = z.infer<typeof ChangeTimeFormSchema>;
export type TAddRecordForm = z.infer<typeof AddRecordFormSchema>;
export type TAddWorkdayForm = z.infer<typeof AddWorkdayFormSchema>;
export type TVoidWorkdayForm = z.infer<typeof VoidWorkdayFormSchema>;

// Aprobar una solicitud (PATCH /corrections/:correctionId/approve): la hora que queda, prellenada con la pedida. Si es
// la misma, se aprueba tal cual; si cambia, el trabajador la acepta o la impugna. El service la pasa a ISO con la zona
// de la corrección.
export const ApproveCorrectionFormSchema = z.object({
  date: z.string().trim().min(1, 'La fecha es obligatoria').refine(isValidDate, 'La fecha no es válida'),
  time: z.string().trim().min(1, 'La hora es obligatoria').regex(TIME_REGEX, 'La hora no es válida'),
});

// Igual, para una jornada completa: entrada y salida.
export const ApproveWorkdayCorrectionFormSchema = z.object({
  date: z.string().trim().min(1, 'La fecha es obligatoria').refine(isValidDate, 'La fecha no es válida'),
  time: z.string().trim().min(1, 'La hora es obligatoria').regex(TIME_REGEX, 'La hora no es válida'),
  endDate: z.string().trim().min(1, 'La fecha de salida es obligatoria').refine(isValidDate, 'La fecha de salida no es válida'),
  endTime: z.string().trim().min(1, 'La hora de salida es obligatoria').regex(TIME_REGEX, 'La hora de salida no es válida'),
});

// Igual que validateRejectCorrectionInput.
export const RejectCorrectionFormSchema = z.object({
  reason: z.string().trim().min(1, { message: 'El motivo del rechazo es obligatorio', abort: true }).max(1000, 'Máximo 1000 caracteres'),
});

// Igual que validateRespondCorrectionInput: el comentario es opcional al aceptar y al impugnar.
export const RespondCorrectionFormSchema = z.object({
  comment: z.string().trim().max(500, 'Máximo 500 caracteres'),
});

export type TApproveCorrectionForm = z.infer<typeof ApproveCorrectionFormSchema>;
export type TApproveWorkdayCorrectionForm = z.infer<typeof ApproveWorkdayCorrectionFormSchema>;
export type TRejectCorrectionForm = z.infer<typeof RejectCorrectionFormSchema>;
export type TRespondCorrectionForm = z.infer<typeof RespondCorrectionFormSchema>;
