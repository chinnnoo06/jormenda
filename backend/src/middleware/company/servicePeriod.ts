import { Request, Response, NextFunction } from "express";
import { body, param, query } from "express-validator";
import { TRequestWithCompany } from "../../types/express/company/company";
import { BillingCycle, ServicePeriodType } from "../../types/enums/company/company.enums";
import { HttpError } from "../../utils/error";
import { ErrorCode } from "../../types/enums/error.enums";
import ServicePeriod from "../../models/company/ServicePeriod";
import { ServicePeriodService } from "../../services/company/ServicePeriod.service";
import { ServiceStatus } from "../../types/enums/company/company.enums";
import { ServicePeriodRepository } from "../../repositories/company/ServicePeriod.repository";

declare global {
    namespace Express {
        interface Request {
            servicePeriod?: ServicePeriod
        }
    }
}

const isRenewal = (req: Request) => req.body?.type === ServicePeriodType.RENEWAL

// En una ampliación, el ciclo y los meses salen del periodo vigente: no se piden
export const validateCreateServicePeriodInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("type").notEmpty().withMessage("El tipo de periodo es obligatorio").bail()
        .isIn(Object.values(ServicePeriodType)).withMessage("El tipo de periodo no es válido").run(req)
    await body("seats").notEmpty().withMessage("Los lugares son obligatorios").bail().isInt({ min: 1, max: 100000 }).withMessage("Los lugares deben ser un número entero mayor que 0").toInt().run(req)
    await body("billingCycle").if((_, { req }) => isRenewal(req as Request))
        .notEmpty().withMessage("El ciclo de pago es obligatorio").bail()
        .isIn(Object.values(BillingCycle)).withMessage("El ciclo de pago no es válido").run(req)
    await body("months").if((_, { req }) => isRenewal(req as Request))
        .notEmpty().withMessage("Los meses son obligatorios").bail()
        .isInt({ min: 1, max: 36 }).withMessage("Los meses deben ser entre 1 y 36").bail()
        .custom((months, { req }) => req.body.billingCycle !== BillingCycle.ANNUAL || Number(months) % 12 === 0).withMessage("El pago anual es de 12, 24 o 36 meses").toInt().run(req)
    await body("customMonthlyPrice").optional({ values: 'falsy' }).trim()
        .matches(/^\d{1,9}(\.\d{1,2})?$/).withMessage("El precio mensual no es válido (máximo 2 decimales)").bail()
        .custom(value => Number(value) > 0).withMessage("El precio mensual debe ser mayor que 0").run(req)
    await body("isComplimentary").optional().isBoolean({ strict: true }).withMessage("La cortesía no es válida").run(req)
    await body("paymentReference").optional().trim().isLength({ max: 120 }).withMessage("La referencia del pago no puede pasar de 120 caracteres").run(req)
    await body("note").if((_, { req }) => req.body?.isComplimentary === true)
        .trim().notEmpty().withMessage("En una cortesía la nota es obligatoria: anota por qué no tiene costo").run(req)
    await body("note").optional().trim().isLength({ max: 500 }).withMessage("La nota no puede pasar de 500 caracteres").run(req)
    next()
}

// GET /catalog/pricing/quote (pública): lugares, ciclo y meses, con los mensajes del registro de un periodo
export const validatePricingQuoteQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query("seats").notEmpty().withMessage("Los lugares son obligatorios").bail().isInt({ min: 1, max: 100000 }).withMessage("Los lugares deben ser un número entero mayor que 0").toInt().run(req)
    await query("billingCycle").notEmpty().withMessage("El ciclo de pago es obligatorio").bail()
        .isIn(Object.values(BillingCycle)).withMessage("El ciclo de pago no es válido").run(req)
    await query("months").notEmpty().withMessage("Los meses son obligatorios").bail()
        .isInt({ min: 1, max: 36 }).withMessage("Los meses deben ser entre 1 y 36").bail()
        .custom((months, { req }) => req.query?.billingCycle !== BillingCycle.ANNUAL || Number(months) % 12 === 0).withMessage("El pago anual es de 12, 24 o 36 meses").toInt().run(req)
    next()
}

// POST /company/plan/quote (dueño): lo mismo que elige el admin al registrar, sin precio acordado, cortesía, referencia ni nota
export const validateOwnerPlanQuoteInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("type").notEmpty().withMessage("El tipo de periodo es obligatorio").bail()
        .isIn(Object.values(ServicePeriodType)).withMessage("El tipo de periodo no es válido").run(req)
    await body("seats").notEmpty().withMessage("Los lugares son obligatorios").bail().isInt({ min: 1, max: 100000 }).withMessage("Los lugares deben ser un número entero mayor que 0").toInt().run(req)
    await body("billingCycle").if((_, { req }) => isRenewal(req as Request))
        .notEmpty().withMessage("El ciclo de pago es obligatorio").bail()
        .isIn(Object.values(BillingCycle)).withMessage("El ciclo de pago no es válido").run(req)
    await body("months").if((_, { req }) => isRenewal(req as Request))
        .notEmpty().withMessage("Los meses son obligatorios").bail()
        .isInt({ min: 1, max: 36 }).withMessage("Los meses deben ser entre 1 y 36").bail()
        .custom((months, { req }) => req.body.billingCycle !== BillingCycle.ANNUAL || Number(months) % 12 === 0).withMessage("El pago anual es de 12, 24 o 36 meses").toInt().run(req)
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

// Operar (crear, editar, marcar): prueba vigente o servicio vigente, por vencer o en gracia. Va después de companyAccess
export const serviceActive = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
    const status = req.service?.status

    if (status && ServicePeriodService.canOperate(status)) return next()

    if (status === ServiceStatus.TRIAL_READ_ONLY) {
        return next(new HttpError(403, req.worker
            ? "La prueba de tu empresa terminó. Puedes consultar tu información, pero por ahora no puedes registrar nada. Habla con tu patrón."
            : "Tu prueba terminó. Puedes consultar y exportar tu información; para seguir operando, activa tu cuenta y contrata tu plan.", ErrorCode.TRIAL_ENDED))
    }

    next(new HttpError(403, req.worker
        ? "El servicio de tu empresa está vencido. Puedes consultar tu información, pero por ahora no puedes registrar nada. Habla con tu patrón."
        : "Tu servicio está vencido. Puedes consultar y exportar tu información; para seguir operando, renueva tu plan.", ErrorCode.SERVICE_EXPIRED))
}
