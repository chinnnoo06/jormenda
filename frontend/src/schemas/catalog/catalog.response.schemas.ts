import { z } from 'zod';
import { BILLING_CYCLES } from '@/schemas/company/service-period/service-period.schemas';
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

// Un tramo de precio: los primeros lugares tienen un precio base (baseCents) y los demás uno por lugar (perWorkerCents).
export const PricingTierSchema = z.object({
  minWorkers: z.number().nonnegative(),
  maxWorkers: z.number().nonnegative(),
  baseCents: z.number().nonnegative().nullable(),
  perWorkerCents: z.number().nonnegative().nullable(),
});

// GET /api/catalog/pricing (público): tramos, anual, prueba y fundadoras. Más lugares que el último tramo: precio acordado.
export const PricingCatalogSchema = z.object({
  tiers: z.array(PricingTierSchema),
  annualMonthsPaid: z.number().nonnegative(),
  vatPercent: z.number().nonnegative(),
  trial: z.object({ days: z.number().nonnegative(), workerLimit: z.number().nonnegative(), readOnlyDays: z.number().nonnegative() }),
  founder: z.object({
    spots: z.number().nonnegative(),
    spotsLeft: z.number().nonnegative(),
    discountPercent: z.number().nonnegative(),
    months: z.number().nonnegative(),
    growthPercent: z.number().nonnegative(),
    growthMax: z.number().nonnegative(),
    growthMonths: z.number().nonnegative(),
    deadline: z.string(),
    isOpen: z.boolean(),
  }),
});

// GET /api/catalog/pricing/quote (público): el precio normal y, con la oferta abierta, el de fundadora. Sin fechas: no sabe de la empresa.
const QuoteChargeSchema = z.object({
  amountCents: z.number().nonnegative(),
  vatCents: z.number().nonnegative(),
  totalCents: z.number().nonnegative(),
});

export const PricingQuoteSchema = QuoteChargeSchema.extend({
  seats: z.number().nonnegative(),
  billingCycle: z.enum(BILLING_CYCLES),
  months: z.number().nonnegative(),
  monthlyPriceCents: z.number().nonnegative(),
  tiers: z.array(PricingTierSchema.extend({ seats: z.number().nonnegative(), amountCents: z.number().nonnegative() })),
  vatPercent: z.number().nonnegative(),
  founder: QuoteChargeSchema.extend({
    discountPercent: z.number().nonnegative(),
    discountedMonths: z.number().nonnegative(),
  }).nullable(),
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
export type TPricingTier = z.infer<typeof PricingTierSchema>;
export type TPricingCatalog = z.infer<typeof PricingCatalogSchema>;
export type TPricingQuote = z.infer<typeof PricingQuoteSchema>;
export type TCatalogItem = z.infer<typeof CatalogItemSchema>;
export type TCorrectionFormCatalog = z.infer<typeof CorrectionFormCatalogSchema>;
export type TIncidentFormCatalog = z.infer<typeof IncidentFormCatalogSchema>;
