import { z } from 'zod';

// Igual que validateUpsertWeeklySalaryInput. Se manda como texto («500.00»): el backend lo pasa a centavos.
export const WeeklySalaryFormSchema = z.object({
  dailySalary: z
    .string()
    .trim()
    .min(1, { message: 'El salario diario es obligatorio', abort: true })
    .max(12, { message: 'El salario es demasiado grande', abort: true })
    .regex(/^\d+(\.\d{1,2})?$/, { message: 'Escribe el salario como número, con máximo 2 decimales', abort: true })
    .refine((value) => Number(value) > 0, 'El salario debe ser mayor a 0'),
});

export type TWeeklySalaryForm = z.infer<typeof WeeklySalaryFormSchema>;

// Corte semanal: un salario por trabajador, con su publicId como llave (así lo escrito no se pierde al cargar más, buscar
// o filtrar), con las reglas de validateUpsertWeeklySalariesInput. Vacío = sin capturar (no se manda), salvo que ya tenga
// uno guardado (no se puede borrar). savedSalaryCents (lo guardado esa semana) y previousSalaryCents (el de la semana
// anterior, con el que se prellena) no se mandan: con ellos se sabe qué falta guardar y qué sigue prellenado.
export const WeeklySalariesFormSchema = z.object({
  salaries: z.record(
    z.string(),
    z
      .object({
        savedSalaryCents: z.number().nullable(),
        previousSalaryCents: z.number().nullable(),
        dailySalary: z
          .string()
          .trim()
          .max(12, { message: 'El salario es demasiado grande', abort: true })
          .refine((value) => value === '' || /^\d+(\.\d{1,2})?$/.test(value), { message: 'Escribe el salario como número, con máximo 2 decimales', abort: true })
          .refine((value) => value === '' || Number(value) > 0, 'El salario debe ser mayor a 0'),
      })
      .refine((row) => row.savedSalaryCents === null || row.dailySalary !== '', { message: 'El salario diario es obligatorio', path: ['dailySalary'] }),
  ),
});

export type TWeeklySalariesForm = z.infer<typeof WeeklySalariesFormSchema>;
export type TWeeklySalaryRow = TWeeklySalariesForm['salaries'][string];
