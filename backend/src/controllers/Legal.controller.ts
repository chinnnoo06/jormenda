import type { NextFunction, Request, Response } from "express"
import { LegalService } from "../services/legal/Legal.service"
import { TAcceptLegalDto, TGetPrivacyNoticeQueryDto } from "../types/legal/legal.dtos"
import { TRequestWithOwner } from "../types/express/user/owner/owner"
import { TRequestWithWorker } from "../types/express/user/worker/worker"
import { TRequestWithCompany } from "../types/express/company/company"
import { WarningService } from "../services/legal/Warning.service"

export class LegalController {

    // --- Aceptar ---

    static acceptOwnerLegal = async (req: TRequestWithOwner<{}, {}, TAcceptLegalDto>, res: Response, next: NextFunction) => {
        try {
            await LegalService.acceptOwnerLegal(req.owner.id)

            return res.status(200).json({
                status: "success",
                message: "Gracias. Ya puedes continuar."
            });
        } catch (error) {
            next(error)
        }
    }

    static acceptWorkerLegal = async (req: TRequestWithWorker<{}, {}, TAcceptLegalDto>, res: Response, next: NextFunction) => {
        try {
            await LegalService.acceptWorkerLegal(req.worker.id)

            return res.status(200).json({
                status: "success",
                message: "Gracias. Ya puedes continuar."
            });
        } catch (error) {
            next(error)
        }
    }

    // --- Lectura pública ---

    static getCurrentPrivacyNotice = async (req: Request<{}, {}, {}, TGetPrivacyNoticeQueryDto>, res: Response, next: NextFunction) => {
        try {
            const data = await LegalService.getCurrentPrivacyNotice(req.query.audience)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getCurrentTermsOfService = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await LegalService.getCurrentTermsOfService()

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    // --- Versiones aceptadas ---

    static getOwnerAcceptances = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
        try {
            const data = await LegalService.getOwnerAcceptances(req.owner.id)

            return res.status(200).json(data)
        } catch (error) {
            next(error)
        }
    }

    static getWorkerAcceptances = async (req: TRequestWithWorker, res: Response, next: NextFunction) => {
        try {
            const data = await LegalService.getWorkerAcceptances(req.worker.id)

            return res.status(200).json(data)
        } catch (error) {
            next(error)
        }
    }

    // --- Catálogo de avisos legales (dueño) ---

    static getLegalWarnings = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const data = await WarningService.getLegalWarnings(req.company)

            return res.status(200).json(data)
        } catch (error) {
            next(error)
        }
    }
}
