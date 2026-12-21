import { Request, Response, NextFunction } from "express";
import { body, query } from "express-validator";
import { TimeRecordType } from "../../types/enums/workday/timeRecord.enums";
import { daysBetween } from "../../utils/date";

const DATE_ONLY = { format: "YYYY-MM-DD", strictMode: true, delimiters: ["-"] }

const MAX_RECORDS_RANGE_DAYS = 31

export const validateCreateTimeRecordInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("id").notEmpty().withMessage("Falta el identificador de la marca").bail()
        .isUUID().withMessage("El identificador de la marca no es válido").run(req)
    await body("type").notEmpty().withMessage("El tipo de marca es obligatorio").bail()
        .isIn(Object.values(TimeRecordType)).withMessage("El tipo de marca no es válido").run(req)
    await body("deviceTime").notEmpty().withMessage("La hora del dispositivo es obligatoria").bail()
        .isISO8601({ strict: true, strictSeparator: true }).withMessage("La hora del dispositivo no es válida").run(req)
    next()
}

export const validateGetTimeRecordsQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query("from").trim()
        .notEmpty().withMessage("La fecha inicial es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha inicial no es válida").run(req)
    await query("to").trim()
        .notEmpty().withMessage("La fecha final es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha final no es válida").bail()
        .custom(value => typeof req.query.from !== "string" || value >= req.query.from)
        .withMessage("La fecha final no puede ser anterior a la inicial").bail()
        .custom(value => typeof req.query.from !== "string" || daysBetween(req.query.from, value) < MAX_RECORDS_RANGE_DAYS)
        .withMessage(`El rango no puede ser mayor a ${MAX_RECORDS_RANGE_DAYS} días`).run(req)
    next()
}
