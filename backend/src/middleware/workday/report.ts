import { Request, Response, NextFunction } from "express";
import { query } from "express-validator";
import { ReportFormat } from "../../types/enums/workday/report.enums";
import { daysBetween } from "../../utils/date";

const DATE_ONLY = { format: "YYYY-MM-DD", strictMode: true, delimiters: ["-"] }

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

const MAX_REPORT_RANGE_DAYS = 92
// Varios trabajadores: cada uno recalcula sus semanas, así que el periodo es más corto
const MAX_WORKERS_REPORT_RANGE_DAYS = 31
const MAX_WORKERS_PER_REPORT = 100

const FORMAT_NAMES: Record<ReportFormat, string> = {
    [ReportFormat.PDF]: "PDF",
    [ReportFormat.XLSX]: "Excel",
    [ReportFormat.CSV]: "CSV",
}

const validateRangeAndFormat = async (req: Request, formats: ReportFormat[], maxDays: number) => {
    await query("from").trim()
        .notEmpty().withMessage("La fecha inicial es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha inicial no es válida").run(req)
    await query("to").trim()
        .notEmpty().withMessage("La fecha final es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha final no es válida").bail()
        .custom(value => typeof req.query.from !== "string" || value >= req.query.from)
        .withMessage("La fecha final no puede ser anterior a la inicial").bail()
        .custom(value => typeof req.query.from !== "string" || daysBetween(req.query.from, value) < maxDays)
        .withMessage(`El periodo no puede ser mayor a ${maxDays} días`).run(req)
    await query("format").trim()
        .notEmpty().withMessage("El formato es obligatorio").bail()
        .isIn(formats).withMessage(`El formato debe ser ${formats.map(format => FORMAT_NAMES[format]).join(" o ")}`).run(req)
}

// Dueño, un trabajador
export const validateGetWorkerReportQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await validateRangeAndFormat(req, [ReportFormat.PDF, ReportFormat.XLSX, ReportFormat.CSV], MAX_REPORT_RANGE_DAYS)
    next()
}

// Trabajador, su propio historial (solo horas)
export const validateGetMyReportQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await validateRangeAndFormat(req, [ReportFormat.PDF, ReportFormat.CSV], MAX_REPORT_RANGE_DAYS)
    next()
}

// Dueño, varios trabajadores: workerIds = publicIds separados por comas
export const validateGetWorkersReportQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query("workerIds").trim()
        .notEmpty().withMessage("Elige al menos un trabajador").bail()
        .customSanitizer((value: string) => value.split(",").map(id => id.trim()).filter(Boolean))
        .custom((ids: string[]) => ids.length >= 1 && ids.length <= MAX_WORKERS_PER_REPORT)
        .withMessage(`Elige de 1 a ${MAX_WORKERS_PER_REPORT} trabajadores`).bail()
        .custom((ids: string[]) => ids.every(id => UUID_REGEX.test(id)))
        .withMessage("El ID de un trabajador no es válido").bail()
        .custom((ids: string[]) => new Set(ids).size === ids.length)
        .withMessage("Un trabajador viene repetido").run(req)
    await validateRangeAndFormat(req, [ReportFormat.XLSX, ReportFormat.CSV], MAX_WORKERS_REPORT_RANGE_DAYS)
    next()
}
