import { Request, Response, NextFunction } from "express";
import { body, param, query } from "express-validator";
import { WeeklySalaryFilter } from "../../types/enums/workday/weeklySalary.enums";

const DATE_ONLY = { format: "YYYY-MM-DD", strictMode: true, delimiters: ["-"] }

export const validateWeekStartDateParam = async (req: Request, res: Response, next: NextFunction) => {
    await param("weekStartDate").isDate(DATE_ONLY).withMessage("La semana no es válida").run(req)
    next()
}

// Máximo por guardado masivo: el corte se pagina y se guardan juntos los pendientes de todas las páginas cargadas
const MAX_SALARIES_PER_REQUEST = 500

export const validateUpsertWeeklySalaryInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("dailySalary").trim()
        .notEmpty().withMessage("El salario diario es obligatorio").bail()
        .isLength({ max: 12 }).withMessage("El salario es demasiado grande").bail()
        .matches(/^\d+(\.\d{1,2})?$/)
        .withMessage("Escribe el salario como número, con máximo 2 decimales").bail()
        .custom(value => Number(value) > 0).withMessage("El salario debe ser mayor a 0").run(req)
    next()
}

export const validateUpsertWeeklySalariesInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("salaries")
        .isArray({ min: 1 }).withMessage("Manda al menos un salario").bail()
        .isArray({ max: MAX_SALARIES_PER_REQUEST }).withMessage(`Puedes guardar hasta ${MAX_SALARIES_PER_REQUEST} salarios a la vez`).bail()
        .custom((salaries: { workerId?: unknown }[]) => new Set(salaries.map(salary => salary?.workerId)).size === salaries.length)
        .withMessage("Un trabajador viene repetido").run(req)
    await body("salaries.*.workerId").isUUID(4).withMessage("El ID del trabajador no es válido").run(req)
    await body("salaries.*.dailySalary").trim()
        .notEmpty().withMessage("El salario diario es obligatorio").bail()
        .isLength({ max: 12 }).withMessage("El salario es demasiado grande").bail()
        .matches(/^\d+(\.\d{1,2})?$/)
        .withMessage("Escribe el salario como número, con máximo 2 decimales").bail()
        .custom(value => Number(value) > 0).withMessage("El salario debe ser mayor a 0").run(req)
    next()
}

export const validateGetWeeklyCloseQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query("weekStart").optional({ values: "falsy" }).trim()
        .isDate(DATE_ONLY).withMessage("La fecha de inicio de semana no es válida").run(req)
    next()
}

export const validateGetWeeklyCloseWorkersQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query("weekStart").optional({ values: "falsy" }).trim()
        .isDate(DATE_ONLY).withMessage("La fecha de inicio de semana no es válida").run(req)
    await query("cursor").optional().isInt({ min: 1 }).withMessage("Cursor no válido").run(req)
    await query("salary").optional().isString().withMessage("Filtro no válido").bail().isIn(Object.values(WeeklySalaryFilter)).withMessage("Filtro no válido").run(req)
    await query("search").optional().isString().withMessage("Búsqueda no válida").bail().trim().isLength({ max: 120 }).withMessage("La búsqueda no puede pasar de 120 caracteres").run(req)
    next()
}
