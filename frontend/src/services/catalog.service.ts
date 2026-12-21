import { CompanyFormCatalogSchema, PlansCatalogSchema, type TCompanyFormCatalog, type TPlansCatalog } from '@/schemas/catalog/catalog.response.schemas';
import { api } from './api';

// Público: lo usa el registro de empresa. Si la petición falla, el error de axios sigue hasta React Query.
export const getCompanyFormCatalog = async (): Promise<TCompanyFormCatalog> => {
  const { data } = await api.get('/catalog/company-form');

  const result = CompanyFormCatalogSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /catalog/company-form');

  return result.data;
};

// Público: lo usan el admin (elegir plan al aprobar o registrar un periodo) y las pantallas que listan los planes.
export const getPlansCatalog = async (): Promise<TPlansCatalog> => {
  const { data } = await api.get('/catalog/plans');

  const result = PlansCatalogSchema.safeParse(data);
  if (!result.success) throw new Error('Respuesta inesperada de GET /catalog/plans');

  return result.data;
};
