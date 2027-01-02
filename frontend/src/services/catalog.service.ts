import {
  CompanyFormCatalogSchema,
  CorrectionFormCatalogSchema,
  IncidentFormCatalogSchema,
  PricingCatalogSchema,
  PricingQuoteSchema,
  type TCompanyFormCatalog,
  type TCorrectionFormCatalog,
  type TIncidentFormCatalog,
  type TPricingCatalog,
  type TPricingQuote,
} from '@/schemas/catalog/catalog.response.schemas';
import { PricingQuoteFormSchema, type TPricingQuoteForm } from '@/schemas/catalog/catalog.form.schemas';
import { api, parseApiError } from './api';

// Público: lo usa el registro de empresa. Si la petición falla, el error de axios sigue hasta React Query.
export const getCompanyFormCatalog = async (): Promise<TCompanyFormCatalog> => {
  const { data } = await api.get('/catalog/company-form');

  const result = CompanyFormCatalogSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /catalog/company-form');

  return result.data;
};

// Público: lo usan el admin (registrar un periodo), «Mi plan» del dueño y la landing.
export const getPricingCatalog = async (): Promise<TPricingCatalog> => {
  const { data } = await api.get('/catalog/pricing');

  const result = PricingCatalogSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /catalog/pricing');

  return result.data;
};

// Público: la calculadora de /precios. Un 400 (más lugares que el último tramo) es el error de la cotización, no un toast.
export const getPricingQuote = async (data: TPricingQuoteForm): Promise<{ quote: TPricingQuote | null; error: string }> => {
  const parsed = PricingQuoteFormSchema.safeParse(data);
  if (!parsed.success) return { quote: null, error: 'Datos inválidos' };

  try {
    const { seats, billingCycle } = parsed.data;
    const { data: json } = await api.get('/catalog/pricing/quote', { params: { seats, billingCycle, months: billingCycle === 'annual' ? 12 : 1 } });

    const result = PricingQuoteSchema.safeParse(json);
    if (!result.success) return { quote: null, error: 'Respuesta inesperada de GET /catalog/pricing/quote' };

    return { quote: result.data, error: '' };
  } catch (error) {
    return { quote: null, error: parseApiError(error).message };
  }
};

// Motivos de corrección activos.
export const getCorrectionFormCatalog = async (): Promise<TCorrectionFormCatalog> => {
  const { data } = await api.get('/catalog/correction-form');

  const result = CorrectionFormCatalogSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /catalog/correction-form');

  return result.data;
};

// Tipos de incidencia activos.
export const getIncidentFormCatalog = async (): Promise<TIncidentFormCatalog> => {
  const { data } = await api.get('/catalog/incident-form');

  const result = IncidentFormCatalogSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /catalog/incident-form');

  return result.data;
};
