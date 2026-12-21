import { z } from 'zod';
import { PlanSchema } from '../company/plan/plan.schemas';
import { MEXICO_TIME_ZONES } from '@/utils/data/catalogs';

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

export type TState = z.infer<typeof StateSchema>;
export type TIndustry = z.infer<typeof IndustrySchema>;
export type TCompanyFormCatalog = z.infer<typeof CompanyFormCatalogSchema>;
export type TPlansCatalog = z.infer<typeof PlansCatalogSchema>;
