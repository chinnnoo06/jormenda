import {
  CreateServicePeriodFormSchema,
  OwnerPlanQuoteFormSchema,
  UpdateServicePeriodNoteFormSchema,
  VoidServicePeriodFormSchema,
  type TCreateServicePeriodForm,
  type TOwnerPlanQuoteForm,
  type TUpdateServicePeriodNoteForm,
  type TVoidServicePeriodForm,
} from '@/schemas/company/service-period/service-period.form.schemas';
import { SuccessResponseSchema } from '@/schemas/common/common.response.schemas';
import type { TCompanyForAdmin } from '@/schemas/company/company.schemas';
import { ServicePeriodQuoteSchema, type TServicePeriodForAdmin, type TServicePeriodQuote } from '@/schemas/company/service-period/service-period.schemas';
import type { TActionState } from '@/types/dashboard/common';
import { api, isAccountStateError, isNoSessionError, parseApiError } from '../api';

// En una ampliación no van el ciclo ni los meses (salen del periodo vigente); los opcionales vacíos no se envían.
// Una cortesía no lleva referencia de pago.
const toServicePeriodBody = (data: TCreateServicePeriodForm) => ({
  type: data.type,
  seats: data.seats,
  ...(data.type === 'renewal' && { billingCycle: data.billingCycle, months: data.months }),
  customMonthlyPrice: data.customMonthlyPrice || undefined,
  isComplimentary: data.isComplimentary,
  paymentReference: (!data.isComplimentary && data.paymentReference) || undefined,
  note: data.note || undefined,
});

export type TServicePeriodPreview = { quote: TServicePeriodQuote | null; error: string };

// El periodo calculado sin guardarlo. Un 400 o 409 (p. ej. menos lugares que los activos) no es un fallo de la pantalla: va como error de la vista previa.
export const previewServicePeriod = async (companyId: TCompanyForAdmin['id'], data: TCreateServicePeriodForm): Promise<TServicePeriodPreview> => {
  try {
    const { data: json } = await api.post(`/admin/companies/${companyId}/service-periods/preview`, toServicePeriodBody(data));

    const result = ServicePeriodQuoteSchema.safeParse(json);
    if (!result.success) return { quote: null, error: 'Respuesta inesperada de POST /admin/companies/:companyId/service-periods/preview' };

    return { quote: result.data, error: '' };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    return { quote: null, error: parseApiError(error).message };
  }
};

// La cotización del dueño en «Mi plan»: las mismas cuentas que al registrar el pago, con sus fechas y su descuento de fundadora reales.
// Un 400 o 409 (más lugares que el último tramo, menos que los activos, ampliar sin periodo vigente) va como error de la cotización.
export const quoteCompanyPlan = async (data: TOwnerPlanQuoteForm): Promise<TServicePeriodPreview> => {
  const parsed = OwnerPlanQuoteFormSchema.safeParse(data);
  if (!parsed.success) return { quote: null, error: 'Datos inválidos' };

  try {
    const { data: json } = await api.post('/company/plan/quote', {
      type: parsed.data.type,
      seats: parsed.data.seats,
      ...(parsed.data.type === 'renewal' && { billingCycle: parsed.data.billingCycle, months: parsed.data.months }),
    });

    const result = ServicePeriodQuoteSchema.safeParse(json);
    if (!result.success) return { quote: null, error: 'Respuesta inesperada de POST /company/plan/quote' };

    return { quote: result.data, error: '' };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    return { quote: null, error: parseApiError(error).message };
  }
};

export const createServicePeriod = async (companyId: TCompanyForAdmin['id'], data: TCreateServicePeriodForm): Promise<TActionState> => {
  const parsed = CreateServicePeriodFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.post(`/admin/companies/${companyId}/service-periods`, toServicePeriodBody(parsed.data));

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de POST /admin/companies/:companyId/service-periods', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const voidServicePeriod = async (companyId: TCompanyForAdmin['id'], servicePeriodId: TServicePeriodForAdmin['id'], data: TVoidServicePeriodForm): Promise<TActionState> => {
  const parsed = VoidServicePeriodFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch(`/admin/companies/${companyId}/service-periods/${servicePeriodId}/void`, parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/companies/:companyId/service-periods/:servicePeriodId/void', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};

export const updateServicePeriodNote = async (companyId: TCompanyForAdmin['id'], servicePeriodId: TServicePeriodForAdmin['id'], data: TUpdateServicePeriodNoteForm): Promise<TActionState> => {
  const parsed = UpdateServicePeriodNoteFormSchema.safeParse(data);
  if (!parsed.success) return { error: 'Datos inválidos', success: '' };

  try {
    const { data: json } = await api.patch(`/admin/companies/${companyId}/service-periods/${servicePeriodId}/note`, parsed.data);

    const result = SuccessResponseSchema.safeParse(json);
    if (!result.success) return { error: 'Respuesta inesperada de PATCH /admin/companies/:companyId/service-periods/:servicePeriodId/note', success: '' };

    return { error: '', success: result.data.message };
  } catch (error) {
    if (isNoSessionError(error) || isAccountStateError(error)) throw error;
    const { message, code } = parseApiError(error);
    return { error: message, success: '', code };
  }
};
