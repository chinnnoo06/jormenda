import { z } from 'zod';

export const WARNING_LEVELS = ['general', 'industry', 'condition'] as const;
export const WARNING_CONDITIONS = ['minor', 'minor_under_16', 'pregnancy', 'lactation'] as const;
export const WARNING_SEVERITIES = ['info', 'warning', 'critical'] as const;

export const LegalWarningSchema = z.object({
  key: z.string(),
  level: z.enum(WARNING_LEVELS),
  condition: z.enum(WARNING_CONDITIONS).nullable(),
  severity: z.enum(WARNING_SEVERITIES),
  description: z.string(),
  legalSource: z.string(),
});

export type TLegalWarning = z.infer<typeof LegalWarningSchema>;

// Aviso ya armado con su texto (alta y edición de un trabajador, resumen de la semana…).
export const WarningSchema = z.object({
  key: z.string(),
  severity: z.enum(WARNING_SEVERITIES),
  message: z.string(),
  legalSource: z.string().nullable(),
  localDate: z.string().nullable(),
});

export type TWarning = z.infer<typeof WarningSchema>;
