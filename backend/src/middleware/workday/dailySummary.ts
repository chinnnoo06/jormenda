import { Request, Response, NextFunction } from "express";
import { query } from "express-validator";

const DATE_ONLY = { format: "YYYY-MM-DD", strictMode: true, delimiters: ["-"] }

export const validateGetWeekSummaryQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query("weekStart").optional({ values: "falsy" }).trim()
        .isDate(DATE_ONLY).withMessage("La fecha de inicio de semana no es válida").run(req)
    next()
}
