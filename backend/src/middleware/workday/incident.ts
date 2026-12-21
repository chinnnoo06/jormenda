import { Request, Response, NextFunction } from "express";
import { body, param, query } from "express-validator";
import { IncidentRepository } from "../../repositories/workday/Incident.repository";
import { TRequestWithTargetWorker } from "../../types/express/user/worker/targetWorker";
import { TRequestWithIncident } from "../../types/express/workday/incident";
import { daysBetween } from "../../utils/date";
import { HttpError } from "../../utils/error";

const DATE_ONLY = { format: "YYYY-MM-DD", strictMode: true, delimiters: ["-"] }

const MAX_INCIDENT_DAYS = 366
const MAX_INCIDENTS_RANGE_DAYS = 366

export const validateIncidentIdParam = async (req: Request, res: Response, next: NextFunction) => {
    await param("incidentId").isUUID(4).withMessage("La incidencia no es válida").run(req)
    next()
}

export const validateCreateIncidentInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("incidentTypeId")
        .notEmpty().withMessage("El tipo de incidencia es obligatorio").bail()
        .isInt({ min: 1 }).withMessage("El tipo de incidencia no es válido")
        .toInt().run(req)
    await body("startDate").trim()
        .notEmpty().withMessage("La fecha de inicio es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha de inicio no es válida").run(req)
    await body("endDate").trim()
        .notEmpty().withMessage("La fecha de fin es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha de fin no es válida").bail()
        .custom((value, { req }) => typeof req.body.startDate !== "string" || value >= req.body.startDate)
        .withMessage("La fecha de fin no puede ser anterior a la de inicio").bail()
        .custom((value, { req }) => typeof req.body.startDate !== "string" || daysBetween(req.body.startDate, value) < MAX_INCIDENT_DAYS)
        .withMessage(`Una incidencia no puede durar más de ${MAX_INCIDENT_DAYS} días`).run(req)
    await body("note").optional({ values: "null" }).trim()
        .isLength({ max: 500 }).withMessage("Máximo 500 caracteres").run(req)
    next()
}

export const validateVoidIncidentInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("reason").trim()
        .notEmpty().withMessage("El motivo de la anulación es obligatorio").bail()
        .isLength({ max: 1000 }).withMessage("Máximo 1000 caracteres").run(req)
    next()
}

export const validateGetIncidentsQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query("from").trim()
        .notEmpty().withMessage("La fecha inicial es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha inicial no es válida").run(req)
    await query("to").trim()
        .notEmpty().withMessage("La fecha final es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha final no es válida").bail()
        .custom(value => typeof req.query.from !== "string" || value >= req.query.from)
        .withMessage("La fecha final no puede ser anterior a la inicial").bail()
        .custom(value => typeof req.query.from !== "string" || daysBetween(req.query.from, value) < MAX_INCIDENTS_RANGE_DAYS)
        .withMessage(`El rango no puede ser mayor a ${MAX_INCIDENTS_RANGE_DAYS} días`).run(req)
    next()
}

// Va después de validateWorkerExists: la incidencia tiene que ser de ese trabajador
export const validateIncidentExists = async (req: TRequestWithTargetWorker<{ incidentId: string }> & TRequestWithIncident<{ incidentId: string }>, res: Response, next: NextFunction) => {
    try {
        const incident = await IncidentRepository.findByPublicIdAndWorker(req.params.incidentId, req.targetWorker.id)

        if (!incident) throw new HttpError(404, "Incidencia no encontrada")

        req.incident = incident
        next()
    } catch (error) {
        next(error)
    }
}
