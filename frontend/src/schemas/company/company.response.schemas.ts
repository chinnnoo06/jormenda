import { z } from 'zod';
import { CompanyInListSchema } from './company.schemas';

// GET /admin/companies: una página (cursor = id de la última fila)
export const CompaniesResponseSchema = z.object({
  companies: z.array(CompanyInListSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number().nonnegative(),
});

export type TCompaniesResponse = z.infer<typeof CompaniesResponseSchema>;
