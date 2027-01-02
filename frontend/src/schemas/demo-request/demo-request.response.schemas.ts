import { z } from 'zod';
import { DemoRequestSchema } from './demo-request.schemas';

export const DemoRequestsResponseSchema = z.object({
  demoRequests: z.array(DemoRequestSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable(),
  totalCount: z.number().nonnegative(),
});

export type TDemoRequestsResponse = z.infer<typeof DemoRequestsResponseSchema>;

// `video` es la ruta dentro de los uploads del backend (p. ej. «demo/jormenda-demo.mp4»).
export const DemoViewResponseSchema = z.object({
  fullName: z.string(),
  video: z.string().min(1),
});

export type TDemoViewResponse = z.infer<typeof DemoViewResponseSchema>;

export type TDemoView = { status: 'valid'; fullName: string; video: string } | { status: 'invalid' };
