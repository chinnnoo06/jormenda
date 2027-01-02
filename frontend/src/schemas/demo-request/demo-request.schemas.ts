import { z } from 'zod';

export const DemoRequestSchema = z.object({
  id: z.number(),
  fullName: z.string(),
  email: z.string(),
  phone: z.string(),
  companyName: z.string(),
  workersCount: z.number(),
  viewedAt: z.string().nullable(),
  viewCount: z.number().nonnegative(),
  createdAt: z.string(),
  industry: z.object({ id: z.number(), name: z.string() }).nullable(),
});

export type TDemoRequest = z.infer<typeof DemoRequestSchema>;
