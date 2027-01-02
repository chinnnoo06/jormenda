import { Request, Response, NextFunction } from "express";
import { body, param, query } from "express-validator";
import { MexicoTimeZone, PersonType, ServiceStatus, ValidationStatus } from "../../types/enums/company/company.enums";
import { RFC_REGEX, isValidRfcDate } from "../../utils/rfc";
import { HttpError } from "../../utils/error";
import { ErrorCode } from "../../types/enums/error.enums";
import { CompanyRepository } from "../../repositories/company/Company.repository";
import Company from "../../models/company/Company";
import { TRequestWithOwner } from "../../types/express/user/owner/owner";
import { TRequestWithCompany } from "../../types/express/company/company";
import { ServicePeriodService } from "../../services/company/ServicePeriod.service";
import { TServiceStatusResult } from "../../types/company/servicePeriod/servicePeriod.types";

declare global {
    namespace Express {
        interface Request {
            company?: Company
            service?: TServiceStatusResult
        }
    }
}

export const validateGetCompaniesQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query('cursor').optional().isInt({ min: 1 }).withMessage('Cursor no válido').run(req)
    await query('search').optional().isString().withMessage('Búsqueda no válida').bail().trim().isLength({ max: 120 }).withMessage('La búsqueda no puede pasar de 120 caracteres').run(req)
    await query('status').optional().isString().withMessage('Estado inválido').bail().isIn(Object.values(ValidationStatus)).withMessage('Estado inválido').run(req)
    await query('serviceStatus').optional().isString().withMessage('Estado de servicio inválido').bail()
        .isIn(Object.values(ServiceStatus)).withMessage('Estado de servicio inválido').bail()
        .custom((value, { req }) => req.query?.status === undefined).withMessage('Filtra por estado de validación o por estado de servicio, no por los dos').run(req)
    next()
}

export const validateCompanyIdParam = async (req: Request, res: Response, next: NextFunction) => {
    await param("companyId").isInt({ min: 1 }).withMessage("El ID de la empresa no es válido").run(req)
    next()
}

export const validateRejectCompanyInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("reason").trim().notEmpty().withMessage("El motivo del rechazo es obligatorio").bail()
        .isLength({ max: 1000 }).withMessage("El motivo no puede pasar de 1000 caracteres").run(req)
    next()
}

export const validateSuspendCompanyInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("reason").trim().notEmpty().withMessage("El motivo de la suspensión es obligatorio").bail()
        .isLength({ max: 1000 }).withMessage("El motivo no puede pasar de 1000 caracteres").run(req)
    next()
}

export const validateUpdateCompanyLegalNameInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("legalName").trim().notEmpty().withMessage("La razón social es obligatoria").bail()
        .isLength({ max: 200 }).withMessage("La razón social no puede pasar de 200 caracteres").run(req)
    await body("reason").trim().notEmpty().withMessage("El motivo del cambio es obligatorio").bail()
        .isLength({ max: 1000 }).withMessage("El motivo no puede pasar de 1000 caracteres").run(req)
    next()
}

export const validateCompanyExists =async (req: Request<{ companyId: string }>, res: Response, next: NextFunction) => {
    try {
        const company = await CompanyRepository.findById(+req.params.companyId)

        if (!company) throw new HttpError(404, "Empresa no encontrada")

        req.company = company
        next()
    } catch (error) {
        next(error)
    }
}

export const loadOwnerCompany = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
    try {
        const company = await CompanyRepository.findById(req.owner.companyId)

        if (!company) throw new HttpError(404, "Empresa no encontrada")

        req.company = company
        next()
    } catch (error) {
        next(error)
    }
}

export const validateUpdateCompanyInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("tradeName").trim().notEmpty().withMessage("El nombre de la empresa es obligatorio").bail().isLength({ max: 120 }).withMessage("El nombre de la empresa no puede pasar de 120 caracteres").run(req)
    await body("industryId").notEmpty().withMessage("El giro es obligatorio").bail().isInt({ min: 1 }).withMessage("El giro no es válido").toInt().run(req)
    await body("address").optional().trim().isLength({ max: 250 }).withMessage("El domicilio no puede pasar de 250 caracteres").run(req)
    await body("stateId").notEmpty().withMessage("El estado es obligatorio").bail().isInt({ min: 1 }).withMessage("El estado no es válido").toInt().run(req)
    await body("timeZone").notEmpty().withMessage("La zona horaria es obligatoria").bail().isIn(Object.values(MexicoTimeZone)).withMessage("La zona horaria no es válida").run(req)
    next()
}

export const validateSubmitCompanyInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("personType").notEmpty().withMessage("El tipo de persona es obligatorio").bail().isIn(Object.values(PersonType)).withMessage("El tipo de persona no es válido").run(req)
    await body("legalName").trim().notEmpty().withMessage("La razón social es obligatoria").bail().isLength({ max: 200 }).withMessage("La razón social no puede pasar de 200 caracteres").run(req)
    await body("rfc").trim().toUpperCase().notEmpty().withMessage("El RFC es obligatorio").bail().isLength({ min: 12, max: 13 }).withMessage("El RFC debe tener 12 caracteres (persona moral) o 13 (persona física)").bail()
        .custom((rfc: string, { req }) => {
            const regex = RFC_REGEX[req.body.personType as PersonType]
            return !regex || regex.test(rfc)
        }).withMessage("El RFC no tiene un formato válido para el tipo de persona").bail()
        .custom(isValidRfcDate).withMessage("La fecha del RFC no es válida (revisa los 6 dígitos: año, mes y día)").run(req)
    await body("address").trim().notEmpty().withMessage("El domicilio es obligatorio").bail().isLength({ max: 250 }).withMessage("El domicilio no puede pasar de 250 caracteres").run(req)
    await body("stateId").notEmpty().withMessage("El estado es obligatorio").bail().isInt({ min: 1 }).withMessage("El estado no es válido").toInt().run(req)
    next()
}

// Consultar: cualquier estado menos la empresa suspendida y la prueba bloqueada (esa solo ve su plan y activa
// su cuenta). Deja en req la empresa y su servicio para serviceActive
export const companyAccess = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const account = req.owner ?? req.worker

        if (!account) throw new HttpError(401, "Inicia sesión para continuar")

        const company = await CompanyRepository.findById(account.companyId)

        if (!company) throw new HttpError(404, "Empresa no encontrada")

        const service = await ServicePeriodService.getCompanyServiceStatus(company)

        if (service.status === ServiceStatus.SUSPENDED) {
            throw new HttpError(403, req.worker
                ? "Tu empresa está suspendida por ahora. Habla con tu patrón."
                : "Tu empresa está suspendida. Contáctanos para reactivarla.", ErrorCode.COMPANY_SUSPENDED)
        }
        if (service.status === ServiceStatus.TRIAL_LOCKED) {
            throw new HttpError(403, req.worker
                ? "Tu empresa no tiene un plan activo. Habla con tu patrón."
                : "Tu prueba terminó y tu cuenta está bloqueada. Activa tu cuenta y contrata tu plan para recuperar tu información.", ErrorCode.TRIAL_LOCKED)
        }

        req.company = company
        req.service = service
        next()
    } catch (error) {
        next(error)
    }
}

// Para lo que no pide companyAccess (ver el plan, activar la cuenta): solo frena a la suspendida
export const companyNotSuspended = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
    if (req.company.isSuspended) {
        return next(new HttpError(403, "Tu empresa está suspendida. Contáctanos para reactivarla.", ErrorCode.COMPANY_SUSPENDED))
    }
    next()
}
