import { Request, Response, NextFunction } from "express";
import { body, param } from "express-validator";
import { TRequestWithCompany } from "../../types/express/company/company";
import { ServicePeriodType } from "../../types/enums/company/company.enums";
import { HttpError } from "../../utils/error";
import { ErrorCode } from "../../types/enums/error.enums";
import ServicePeriod from "../../models/company/ServicePeriod";
import { ServicePeriodService } from "../../services/company/ServicePeriod.service";
import { ServicePeriodRepository } from "../../repositories/company/ServicePeriod.repository";

declare global {
    namespace Express {
        interface Request {
            servicePeriod?: ServicePeriod
        }
    }
}

export const validateCreateServicePeriodInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("type").notEmpty().withMessage("El tipo de periodo es obligatorio").bail()
        .isIn(Object.values(ServicePeriodType)).withMessage("El tipo de periodo no es válido").run(req)
    await body("planId").notEmpty().withMessage("El plan es obligatorio").bail().isInt({ min: 1 }).withMessage("El plan no es válido").toInt().run(req)
    await body("months").notEmpty().withMessage("Los meses son obligatorios").bail().isInt({ min: 1, max: 36 }).withMessage("Los meses deben ser entre 1 y 36").toInt().run(req)
    await body("note").optional().trim().isLength({ max: 500 }).withMessage("La nota no puede pasar de 500 caracteres").run(req)
    next()
}

export const validateServicePeriodIdParam = async (req: Request, res: Response, next: NextFunction) => {
    await param("servicePeriodId").isInt({ min: 1 }).withMessage("El ID del periodo no es válido").run(req)
    next()
}

export const validateVoidServicePeriodInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("reason").trim().notEmpty().withMessage("El motivo de la anulación es obligatorio").bail()
        .isLength({ max: 1000 }).withMessage("El motivo no puede pasar de 1000 caracteres").run(req)
    next()
}

export const validateUpdateServicePeriodNoteInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("note").isString().withMessage("La nota no es válida").bail()
        .trim().isLength({ max: 500 }).withMessage("La nota no puede pasar de 500 caracteres").run(req)
    next()
}

export const validateServicePeriodExists = async (req: TRequestWithCompany<{ servicePeriodId: string }>, res: Response, next: NextFunction) => {
    try {
        const servicePeriod = await ServicePeriodRepository.findById(+req.params.servicePeriodId, req.company.id)

        if (!servicePeriod) throw new HttpError(404, "Periodo de servicio no encontrado")

        req.servicePeriod = servicePeriod
        next()
    } catch (error) {
        next(error)
    }
}

export const planActive =async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
    try {
        const servicePeriod = await ServicePeriodService.findActivePeriod(req.company.id, req.company.timeZone)

        if (!servicePeriod) {
            throw new HttpError(403, req.worker
                ? "El servicio de tu empresa está vencido. Puedes consultar tu información, pero por ahora no puedes registrar nada. Habla con tu patrón."
                : "Tu servicio está vencido. Puedes consultar y exportar tu información; para seguir operando, renueva tu plan.", ErrorCode.SERVICE_EXPIRED)
        }

        req.servicePeriod = servicePeriod
        next()
    } catch (error) {
        next(error)
    }
}
