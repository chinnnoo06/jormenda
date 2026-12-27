import { z } from 'zod';
import { PlanSchema } from '../company/plan/plan.schemas';
import { MEXICO_TIME_ZONES } from '@/utils/data/dashboard/formOptions';

const TIME_ZONE_VALUES = MEXICO_TIME_ZONES.map((zone) => zone.value) as [string, ...string[]];

export const StateSchema = z.object({
  id: z.number(),
  name: z.string(),
  defaultTimeZone: z.enum(TIME_ZONE_VALUES),
});

export const IndustrySchema = z.object({
  id: z.number(),
  name: z.string(),
});

// GET /api/catalog/company-form
export const CompanyFormCatalogSchema = z.object({
  states: z.array(StateSchema),
  industries: z.array(IndustrySchema),
});

// GET /api/catalog/plans
export const PlansCatalogSchema = z.object({
  plans: z.array(PlanSchema),
});

// GET /api/catalog/correction-form y /incident-form: motivos y tipos activos
export const CatalogItemSchema = z.object({
  id: z.number(),
  name: z.string(),
});

export const CorrectionFormCatalogSchema = z.object({
  reasons: z.array(CatalogItemSchema),
});

export const IncidentFormCatalogSchema = z.object({
  types: z.array(CatalogItemSchema),
});

export type TState = z.infer<typeof StateSchema>;
export type TCompanyFormCatalog = z.infer<typeof CompanyFormCatalogSchema>;
export type TPlansCatalog = z.infer<typeof PlansCatalogSchema>;
export type TCatalogItem = z.infer<typeof CatalogItemSchema>;
export type TCorrectionFormCatalog = z.infer<typeof CorrectionFormCatalogSchema>;
export type TIncidentFormCatalog = z.infer<typeof IncidentFormCatalogSchema>;
