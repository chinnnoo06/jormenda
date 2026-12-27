import { z } from 'zod';
import { WEEK_DAY_OPTIONS } from '@/utils/data/dashboard/formOptions';
import { ageOn } from '@/utils/age';
import { curpBirthDate, isValidCurp } from '@/utils/curp';
import { isValidDate } from '@/utils/dateOnly';
import { ImageFileSchema } from '../../common/common.form.schemas';
import { LACTATION_MODALITIES, WORKER_CONDITION_TYPES } from './condition/condition.schemas';

const WEEK_DAY_VALUES = WEEK_DAY_OPTIONS.map((day) => day.value) as [string, ...string[]];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const TIME_REGEX = /^(([01]\d|2[0-3]):[0-5]\d)?$/;
const MIN_WORKER_AGE = 15;

// Igual que validateCreateWorkerInput y validateWorkerConditionFields del backend. «No puede ser futura»
// (fecha de alta e inicio de la condición) depende de la zona de la empresa: lo revisa el backend.
export const CreateWorkerFormSchema = z
  .object({
    fullName: z.string().trim().min(1, 'El nombre completo es obligatorio').max(120, 'Máximo 120 caracteres'),
    username: z
      .string()
      .trim()
      .min(1, 'El nombre de usuario es obligatorio')
      .min(3, 'El nombre de usuario debe tener entre 3 y 60 caracteres')
      .max(60, 'El nombre de usuario debe tener entre 3 y 60 caracteres')
      .regex(/^[a-zA-Z0-9._-]+$/, 'Usa solo letras sin acentos, números, punto, guion o guion bajo, sin espacios')
      .toLowerCase(),
    employeeNumber: z.string().trim().max(20, 'Máximo 20 caracteres'),
    phone: z
      .string()
      .trim()
      .transform((phone) => phone.replace(/\s/g, ''))
      .pipe(z.string().regex(/^(\d{10})?$/, 'El teléfono debe tener 10 dígitos')),
    email: z
      .string()
      .trim()
      .max(160, 'Máximo 160 caracteres')
      .pipe(z.union([z.literal(''), z.email('El correo electrónico no es válido').toLowerCase()])),
    birthDate: z
      .string()
      .trim()
      .min(1, { message: 'La fecha de nacimiento es obligatoria', abort: true })
      .refine(isValidDate, { message: 'La fecha de nacimiento no es válida', abort: true })
      .refine((value) => ageOn(value, new Date().toISOString().slice(0, 10)) >= MIN_WORKER_AGE, `No se pueden dar de alta trabajadores menores de ${MIN_WORKER_AGE} años`),
    curp: z
      .string()
      .trim()
      .toUpperCase()
      .min(1, { message: 'La CURP es obligatoria', abort: true })
      .length(18, { message: 'La CURP debe tener 18 caracteres', abort: true })
      .refine(isValidCurp, 'La CURP no es válida'),
    position: z.string().trim().min(1, { message: 'El puesto es obligatorio', abort: true }).max(80, 'Máximo 80 caracteres'),
    startTime: z.string().trim().regex(TIME_REGEX, 'La hora de entrada no es válida (HH:mm)'),
    endTime: z.string().trim().regex(TIME_REGEX, 'La hora de salida no es válida (HH:mm)'),
    restDay: z.enum(WEEK_DAY_VALUES, { error: (issue) => (issue.input ? 'El día de descanso no es válido' : 'El día de descanso es obligatorio') }),
    hireDate: z.string().trim().min(1, 'La fecha de alta es obligatoria').refine(isValidDate, 'La fecha de alta no es válida'),
    workerAvatar: ImageFileSchema.optional(),
    // Sin tipo = sin condición: el service no la envía.
    condition: z.object({
      type: z.union([z.literal(''), z.enum(WORKER_CONDITION_TYPES, { error: 'La condición no es válida' })]),
      modality: z.union([z.literal(''), z.enum(LACTATION_MODALITIES, { error: 'La modalidad de la lactancia no es válida' })]),
      startDate: z.string().trim(),
      endDate: z.string().trim(),
    }),
  })
  .superRefine((data, ctx) => {
    if (isValidCurp(data.curp) && DATE_REGEX.test(data.birthDate) && curpBirthDate(data.curp) !== data.birthDate) {
      ctx.addIssue({ code: 'custom', message: 'La CURP no coincide con la fecha de nacimiento', path: ['curp'] });
    }

    if (!data.endTime !== !data.startTime) {
      ctx.addIssue({ code: 'custom', message: 'Captura la hora de entrada y la de salida, o ninguna', path: ['endTime'] });
    }

    const { type, modality, startDate, endDate } = data.condition;
    if (!type) return;

    if (type === 'lactation' && !modality) {
      ctx.addIssue({ code: 'custom', message: 'La modalidad de la lactancia es obligatoria', path: ['condition', 'modality'] });
    }

    if (!startDate) {
      ctx.addIssue({ code: 'custom', message: 'La fecha de inicio es obligatoria', path: ['condition', 'startDate'] });
    } else if (!isValidDate(startDate)) {
      ctx.addIssue({ code: 'custom', message: 'La fecha de inicio no es válida', path: ['condition', 'startDate'] });
    }

    if (endDate && !isValidDate(endDate)) {
      ctx.addIssue({ code: 'custom', message: 'La fecha de fin no es válida', path: ['condition', 'endDate'] });
    } else if (endDate && endDate < startDate) {
      ctx.addIssue({ code: 'custom', message: 'La fecha de fin no puede ser anterior a la de inicio', path: ['condition', 'endDate'] });
    }
  });

export type TCreateWorkerForm = z.infer<typeof CreateWorkerFormSchema>;

// Igual que validateUpdateWorkerInput: los campos del alta, sin foto ni condición (tienen sus propios endpoints).
export const UpdateWorkerFormSchema = z
  .object({
    fullName: z.string().trim().min(1, 'El nombre completo es obligatorio').max(120, 'Máximo 120 caracteres'),
    username: z
      .string()
      .trim()
      .min(1, 'El nombre de usuario es obligatorio')
      .min(3, 'El nombre de usuario debe tener entre 3 y 60 caracteres')
      .max(60, 'El nombre de usuario debe tener entre 3 y 60 caracteres')
      .regex(/^[a-zA-Z0-9._-]+$/, 'Usa solo letras sin acentos, números, punto, guion o guion bajo, sin espacios')
      .toLowerCase(),
    employeeNumber: z.string().trim().max(20, 'Máximo 20 caracteres'),
    phone: z
      .string()
      .trim()
      .transform((phone) => phone.replace(/\s/g, ''))
      .pipe(z.string().regex(/^(\d{10})?$/, 'El teléfono debe tener 10 dígitos')),
    email: z
      .string()
      .trim()
      .max(160, 'Máximo 160 caracteres')
      .pipe(z.union([z.literal(''), z.email('El correo electrónico no es válido').toLowerCase()])),
    birthDate: z
      .string()
      .trim()
      .min(1, { message: 'La fecha de nacimiento es obligatoria', abort: true })
      .refine(isValidDate, { message: 'La fecha de nacimiento no es válida', abort: true })
      .refine((value) => ageOn(value, new Date().toISOString().slice(0, 10)) >= MIN_WORKER_AGE, `No se pueden dar de alta trabajadores menores de ${MIN_WORKER_AGE} años`),
    curp: z
      .string()
      .trim()
      .toUpperCase()
      .min(1, { message: 'La CURP es obligatoria', abort: true })
      .length(18, { message: 'La CURP debe tener 18 caracteres', abort: true })
      .refine(isValidCurp, 'La CURP no es válida'),
    position: z.string().trim().min(1, { message: 'El puesto es obligatorio', abort: true }).max(80, 'Máximo 80 caracteres'),
    startTime: z.string().trim().regex(TIME_REGEX, 'La hora de entrada no es válida (HH:mm)'),
    endTime: z.string().trim().regex(TIME_REGEX, 'La hora de salida no es válida (HH:mm)'),
    restDay: z.enum(WEEK_DAY_VALUES, { error: (issue) => (issue.input ? 'El día de descanso no es válido' : 'El día de descanso es obligatorio') }),
    hireDate: z.string().trim().min(1, 'La fecha de alta es obligatoria').refine(isValidDate, 'La fecha de alta no es válida'),
  })
  .superRefine((data, ctx) => {
    if (isValidCurp(data.curp) && DATE_REGEX.test(data.birthDate) && curpBirthDate(data.curp) !== data.birthDate) {
      ctx.addIssue({ code: 'custom', message: 'La CURP no coincide con la fecha de nacimiento', path: ['curp'] });
    }

    if (!data.endTime !== !data.startTime) {
      ctx.addIssue({ code: 'custom', message: 'Captura la hora de entrada y la de salida, o ninguna', path: ['endTime'] });
    }
  });

// Igual que validateDeactivateWorkerInput. «No puede ser futura» depende de la zona de la empresa: lo revisa el backend.
export const DeactivateWorkerFormSchema = z.object({
  terminationDate: z.string().trim().min(1, 'La fecha de baja es obligatoria').refine(isValidDate, 'La fecha de baja no es válida'),
});

export type TUpdateWorkerForm = z.infer<typeof UpdateWorkerFormSchema>;
export type TDeactivateWorkerForm = z.infer<typeof DeactivateWorkerFormSchema>;
