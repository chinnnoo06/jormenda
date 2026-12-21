import { Request, Response, NextFunction } from "express";
import { body, param, query } from "express-validator";
import { CorrectionRepository } from "../../repositories/workday/Correction.repository";
import { CorrectionKind, CorrectionResponse, CorrectionStatus } from "../../types/enums/workday/correction.enums";
import { TimeRecordType } from "../../types/enums/workday/timeRecord.enums";
import { TRequestWithOwner } from "../../types/express/user/owner/owner";
import { TRequestWithWorker } from "../../types/express/user/worker/worker";
import { TRequestWithCorrection } from "../../types/express/workday/correction";
import { HttpError } from "../../utils/error";

const DATE_ONLY = { format: "YYYY-MM-DD", strictMode: true, delimiters: ["-"] }

export const validateCreateCorrectionInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("kind").notEmpty().withMessage("Indica qué quieres corregir").bail()
        .isIn(Object.values(CorrectionKind)).withMessage("El tipo de corrección no es válido").run(req)

    if (req.body.kind === CorrectionKind.CHANGE_TIME || req.body.kind === CorrectionKind.VOID_WORKDAY) {
        await body("timeRecordId").notEmpty().withMessage(req.body.kind === CorrectionKind.VOID_WORKDAY ? "Indica la jornada a anular" : "Indica la marca a corregir").bail()
            .isUUID().withMessage("La marca no es válida").run(req)
    }

    if (req.body.kind === CorrectionKind.ADD_RECORD) {
        await body("recordType").notEmpty().withMessage("Indica el tipo de marca que falta").bail()
            .isIn(Object.values(TimeRecordType)).withMessage("El tipo de marca no es válido").run(req)
    }

    if (req.body.kind === CorrectionKind.ADD_RECORD || req.body.kind === CorrectionKind.ADD_WORKDAY) {
        await body("localDate").trim().notEmpty().withMessage("Indica el día de la jornada").bail()
            .isDate(DATE_ONLY).withMessage("El día de la jornada no es válido").run(req)
    }

    if (req.body.kind !== CorrectionKind.VOID_WORKDAY) {
        await body("time").notEmpty().withMessage("La hora es obligatoria").bail()
            .isISO8601({ strict: true, strictSeparator: true }).withMessage("La hora no es válida").run(req)
    }

    if (req.body.kind === CorrectionKind.ADD_WORKDAY) {
        await body("endTime").notEmpty().withMessage("La hora de salida es obligatoria").bail()
            .isISO8601({ strict: true, strictSeparator: true }).withMessage("La hora de salida no es válida").run(req)
    }
    await body("reasonId").notEmpty().withMessage("El motivo es obligatorio").bail()
        .isInt({ min: 1 }).withMessage("El motivo no es válido").toInt().run(req)
    await body("note").optional({ values: "falsy" }).trim()
        .isLength({ max: 500 }).withMessage("Máximo 500 caracteres").run(req)
    next()
}

export const validateGetCorrectionsQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query("cursor").optional().isInt({ min: 1 }).withMessage("Cursor no válido").run(req)
    await query("status").optional().isIn(Object.values(CorrectionStatus)).withMessage("Estado inválido").run(req)
    await query("timeRecordId").optional().isUUID().withMessage("La marca no es válida").run(req)
    next()
}

export const validateCorrectionIdParam = async (req: Request, res: Response, next: NextFunction) => {
    await param("correctionId").isUUID(4).withMessage("La corrección no es válida").run(req)
    next()
}

export const validateApproveCorrectionInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("appliedTime").optional({ values: "falsy" })
        .isISO8601({ strict: true, strictSeparator: true }).withMessage("La hora no es válida").run(req)
    await body("appliedEndTime").optional({ values: "falsy" })
        .isISO8601({ strict: true, strictSeparator: true }).withMessage("La hora de salida no es válida").run(req)
    next()
}

export const validateRejectCorrectionInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("reason").trim()
        .notEmpty().withMessage("El motivo del rechazo es obligatorio").bail()
        .isLength({ max: 1000 }).withMessage("Máximo 1000 caracteres").run(req)
    next()
}

export const validateRespondCorrectionInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("response").notEmpty().withMessage("Indica si aceptas o impugnas la corrección").bail()
        .isIn(Object.values(CorrectionResponse)).withMessage("La respuesta no es válida").run(req)
    await body("comment").optional({ values: "falsy" }).trim()
        .isLength({ max: 500 }).withMessage("Máximo 500 caracteres").run(req)
    next()
}

export const validateCorrectionExistsForOwner = async (req: TRequestWithOwner<{ correctionId: string }> & TRequestWithCorrection<{ correctionId: string }>, res: Response, next: NextFunction) => {
    try {
        const correction = await CorrectionRepository.findByPublicIdAndCompany(req.params.correctionId, req.owner.companyId)

        if (!correction) throw new HttpError(404, "Corrección no encontrada")

        req.correction = correction
        next()
    } catch (error) {
        next(error)
    }
}

export const validateCorrectionExistsForWorker = async (req: TRequestWithWorker<{ correctionId: string }> & TRequestWithCorrection<{ correctionId: string }>, res: Response, next: NextFunction) => {
    try {
        const correction = await CorrectionRepository.findByPublicIdAndWorker(req.params.correctionId, req.worker.id)

        if (!correction) throw new HttpError(404, "Corrección no encontrada")

        req.correction = correction
        next()
    } catch (error) {
        next(error)
    }
}
