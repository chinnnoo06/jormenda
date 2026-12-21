import { z } from 'zod';

// Igual que ErrorCode del backend, más el del rate limit.
export const ERROR_CODES = [
  'ACCOUNT_DISABLED',
  'EMAIL_NOT_VERIFIED',
  'COMPANY_PENDING',
  'COMPANY_REJECTED',
  'COMPANY_SUSPENDED',
  'SERVICE_EXPIRED',
  'LEGAL_ACCEPTANCE_REQUIRED',
  'RATE_LIMIT_EXCEEDED',
] as const;

export const SuccessResponseSchema = z.object({
  message: z.string(),
});

// Lo que responde el middleware de error. Un código que el frontend no conozca llega como undefined.
export const ErrorResponseSchema = z.object({
  message: z.string().optional(),
  code: z.enum(ERROR_CODES).optional().catch(undefined),
});

export type TErrorCode = (typeof ERROR_CODES)[number];
export type TSuccessResponse = z.infer<typeof SuccessResponseSchema>;
export type TErrorResponse = z.infer<typeof ErrorResponseSchema>;
