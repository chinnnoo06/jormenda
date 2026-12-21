import { Request, Response, NextFunction } from "express";
import { body, query } from "express-validator";
import { HttpError } from "../utils/error";
import { ErrorCode } from "../types/enums/error.enums";
import { LegalAudience } from "../types/enums/legal/legal.enums";
import { LegalService } from "../services/legal/Legal.service";
import { TRequestWithOwner } from "../types/express/user/owner/owner";
import { TRequestWithWorker } from "../types/express/user/worker/worker";

export const ownerLegalAccepted = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
    try {
        if (await LegalService.ownerHasPendingLegal(req.owner)) {
            throw new HttpError(403, "Actualizamos nuestro aviso de privacidad y nuestros términos. Revísalos y acéptalos para continuar.", ErrorCode.LEGAL_ACCEPTANCE_REQUIRED)
        }
        next()
    } catch (error) {
        next(error)
    }
}

export const workerLegalAccepted = async (req: TRequestWithWorker, res: Response, next: NextFunction) => {
    try {
        if (await LegalService.workerHasPendingLegal(req.worker)) {
            throw new HttpError(403, "Hay una nueva versión del aviso de privacidad. Revísala y acéptala para continuar.", ErrorCode.LEGAL_ACCEPTANCE_REQUIRED)
        }
        next()
    } catch (error) {
        next(error)
    }
}

export const validateAcceptLegalInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("acceptLegal")
        .custom((value) => value === true || value === "true")
        .withMessage("Debes aceptar para continuar")
        .run(req)
    next()
}

export const validateGetPrivacyNoticeQuery = async (req: Request, res: Response, next: NextFunction) => {
    await query("audience")
        .notEmpty().withMessage("Indica de quién es el aviso").bail()
        .isIn(Object.values(LegalAudience)).withMessage("Audiencia no válida")
        .run(req)
    next()
}
