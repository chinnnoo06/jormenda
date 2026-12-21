import { Request, Response, NextFunction } from "express";
import { body } from "express-validator";
import { HttpError } from "../utils/error";
import { hashToken } from "../utils/token";
import { MexicoTimeZone, PersonType, ValidationStatus } from "../types/enums/company/company.enums";
import { CompanyRepository } from "../repositories/company/Company.repository";
import { ServicePeriodService } from "../services/company/ServicePeriod.service";
import { OwnerTokenType } from "../types/enums/user/owner.enums";
import { OwnerTokenRepository } from "../repositories/user/owner/OwnerToken.repository";
import OwnerToken from "../models/user/owner/OwnerToken";
import WorkerToken from "../models/user/worker/WorkerToken";
import { WorkerTokenType } from "../types/enums/user/worker.enums";
import { WorkerTokenRepository } from "../repositories/user/worker/WorkerToken.repository";
import { WorkerRepository } from "../repositories/user/worker/Worker.repository";
import { RFC_REGEX, isValidRfcDate } from "../utils/rfc";
import { WeekDay } from "../types/enums/common.enums";
import AdminToken from "../models/user/admin/AdminToken";
import { AdminTokenRepository } from "../repositories/user/admin/AdminToken.repository";
import { AdminTokenType } from "../types/enums/user/admin.enums";

declare global {
    namespace Express {
        interface Request {
            adminToken?: AdminToken
            ownerToken?: OwnerToken
            workerToken?: WorkerToken
        }
    }
}

const INVALID_VERIFICATION_MESSAGE = "El enlace de verificación no es válido o ya expiró"
const INVALID_EMAIL_CHANGE_MESSAGE = "El enlace para confirmar tu correo no es válido o ya expiró. Vuelve a solicitar el cambio desde tu perfil."
const INVALID_RESET_MESSAGE ="El enlace para restablecer tu contraseña no es válido o ya expiró"
const INVALID_ACTIVATION_MESSAGE = "El enlace de activación no es válido o ya venció. Pídele uno nuevo a tu patrón."
const COMPANY_UNAVAILABLE_ACTIVATION_MESSAGE = "Por ahora no puedes activar tu cuenta. Habla con tu patrón."

// --- Comunes ---

export const validateLoginInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('email').trim().notEmpty().withMessage('El correo electrónico es obligatorio').bail().isLength({ max: 160 }).withMessage('Máximo 160 caracteres').bail().isEmail().withMessage('El correo electrónico no es válido').toLowerCase().run(req)
    await body("password").notEmpty().withMessage("La contraseña es obligatoria").run(req)
    next()
}

// --- Admin ---

export const validateRegisterAdminInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("name").trim().notEmpty().withMessage("El nombre es obligatorio").bail().isLength({ max: 120 }).withMessage("El nombre no puede pasar de 120 caracteres").run(req)
    await body('email').trim().notEmpty().withMessage('El correo electrónico es obligatorio').bail().isLength({ max: 160 }).withMessage('Máximo 160 caracteres').bail().isEmail().withMessage('El correo electrónico no es válido').toLowerCase().run(req)
    await body("password").notEmpty().withMessage('La contraseña es obligatoria').bail().isLength({ min: 8, max: 72 }).withMessage("La contraseña debe tener entre 8 y 72 caracteres").run(req)
    next()
}

export const validateAdminResetPasswordToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const adminToken = await AdminTokenRepository.findByHash(hashToken(req.body.token), AdminTokenType.PASSWORD_RESET)

        if (!adminToken || adminToken.revokedAt || adminToken.usedAt || adminToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_RESET_MESSAGE)
        }

        req.adminToken = adminToken
        next()
    } catch (error) {
        next(error)
    }
}

export const validateAdminEmailChangeToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const adminToken = await AdminTokenRepository.findByHash(hashToken(req.body.token), AdminTokenType.EMAIL_CHANGE)

        if (!adminToken || adminToken.revokedAt || adminToken.usedAt || adminToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_EMAIL_CHANGE_MESSAGE)
        }

        req.adminToken = adminToken
        next()
    } catch (error) {
        next(error)
    }
}

// --- Dueño: registro ---

export const validateRegisterOwnerInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("company.personType").notEmpty().withMessage("El tipo de persona es obligatorio").bail().isIn(Object.values(PersonType)).withMessage("El tipo de persona no es válido").run(req)
    await body("company.legalName").trim().notEmpty().withMessage("La razón social es obligatoria").bail().isLength({ max: 200 }).withMessage("La razón social no puede pasar de 200 caracteres").run(req)
    await body("company.tradeName").optional().trim().isLength({ max: 120 }).withMessage("El nombre comercial no puede pasar de 120 caracteres").run(req)
    await body("company.rfc").trim().toUpperCase().notEmpty().withMessage("El RFC es obligatorio").bail().isLength({ min: 12, max: 13 }).withMessage("El RFC debe tener 12 caracteres (persona moral) o 13 (persona física)").bail()
        .custom((rfc: string, { req }) => {
            const regex = RFC_REGEX[req.body.company?.personType as PersonType]
            return !regex || regex.test(rfc)
        }).withMessage("El RFC no tiene un formato válido para el tipo de persona").bail()
        .custom(isValidRfcDate).withMessage("La fecha del RFC no es válida (revisa los 6 dígitos: año, mes y día)").run(req)
    await body("company.industryId").notEmpty().withMessage("El giro es obligatorio").bail().isInt({ min: 1 }).withMessage("El giro no es válido").toInt().run(req)
    await body("company.address").trim().notEmpty().withMessage("El domicilio es obligatorio").bail().isLength({ max: 250 }).withMessage("El domicilio no puede pasar de 250 caracteres").run(req)
    await body("company.stateId").notEmpty().withMessage("El estado es obligatorio").bail().isInt({ min: 1 }).withMessage("El estado no es válido").toInt().run(req)
    await body("company.timeZone").notEmpty().withMessage("La zona horaria es obligatoria").bail().isIn(Object.values(MexicoTimeZone)).withMessage("La zona horaria no es válida").run(req)
    await body("company.weekStartDay").notEmpty().withMessage("El día de inicio de semana es obligatorio").bail().isIn(Object.values(WeekDay)).withMessage("El día de inicio de semana no es válido").run(req)

    await body("owner.fullName").trim().notEmpty().withMessage("El nombre es obligatorio").bail().isLength({ max: 120 }).withMessage("El nombre no puede pasar de 120 caracteres").run(req)
    await body("owner.email").trim().notEmpty().withMessage("El correo electrónico es obligatorio").bail().isLength({ max: 160 }).withMessage("Máximo 160 caracteres").bail().isEmail().withMessage("El correo electrónico no es válido").toLowerCase().run(req)
    await body("owner.phone").trim().notEmpty().withMessage("El teléfono es obligatorio").bail().isLength({ max: 20 }).withMessage("El teléfono no puede pasar de 20 caracteres").bail().matches(/^\d{10}$/).withMessage("El teléfono debe tener 10 dígitos").run(req)
    await body("owner.password").notEmpty().withMessage("La contraseña es obligatoria").bail().isLength({ min: 8, max: 72 }).withMessage("La contraseña debe tener entre 8 y 72 caracteres").run(req)

    await body("acceptPrivacy")
        .custom((value) => value === true || value === "true")
        .withMessage("Debes aceptar el aviso de privacidad y los términos")
        .bail()
        .toBoolean()
        .run(req)

    next()
}

// --- Dueño: verificación de correo ---

export const validateVerifyEmailInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_VERIFICATION_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_VERIFICATION_MESSAGE).bail().isHexadecimal().withMessage(INVALID_VERIFICATION_MESSAGE).run(req)
    next()
}

export const validateResendVerifyEmailInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('email').trim().notEmpty().withMessage('El correo electrónico es obligatorio').bail().isLength({ max: 160 }).withMessage('Máximo 160 caracteres').bail().isEmail().withMessage('El correo electrónico no es válido').toLowerCase().run(req)
    next()
}

export const validateVerifyEmailToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const ownerToken = await OwnerTokenRepository.findByHash(hashToken(req.body.token), OwnerTokenType.EMAIL_VERIFICATION)

        if (!ownerToken || ownerToken.revokedAt) throw new HttpError(400, INVALID_VERIFICATION_MESSAGE)

        // Ya usado: pasa (doble clic, o el antivirus del correo lo abrió antes); el service
        // responde "ya estaba confirmado". Si no se ha usado, debe seguir vigente.
        if (!ownerToken.usedAt && ownerToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_VERIFICATION_MESSAGE)
        }

        req.ownerToken = ownerToken
        next()
    } catch (error) {
        next(error)
    }
}

// --- Dueño: recuperación de contraseña ---

export const validateForgotPasswordInput = async (req: Request, res: Response, next: NextFunction) => {
    await body('email').trim().notEmpty().withMessage('El correo electrónico es obligatorio').bail().isLength({ max: 160 }).withMessage('Máximo 160 caracteres').bail().isEmail().withMessage('El correo electrónico no es válido').toLowerCase().run(req)
    next()
}

export const validateResetPasswordTokenInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_RESET_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_RESET_MESSAGE).bail().isHexadecimal().withMessage(INVALID_RESET_MESSAGE).run(req)
    next()
}

export const validateResetPasswordInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("password").notEmpty().withMessage("La contraseña es obligatoria").bail().isLength({ min: 8, max: 72 }).withMessage("La contraseña debe tener entre 8 y 72 caracteres").run(req)
    next()
}

export const validateResetPasswordToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const ownerToken = await OwnerTokenRepository.findByHash(hashToken(req.body.token), OwnerTokenType.PASSWORD_RESET)

        if (!ownerToken || ownerToken.revokedAt || ownerToken.usedAt || ownerToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_RESET_MESSAGE)
        }

        req.ownerToken = ownerToken
        next()
    } catch (error) {
        next(error)
    }
}

// --- Dueño: confirmación del cambio de correo ---

export const validateConfirmEmailChangeInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_EMAIL_CHANGE_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_EMAIL_CHANGE_MESSAGE).bail().isHexadecimal().withMessage(INVALID_EMAIL_CHANGE_MESSAGE).run(req)
    next()
}

export const validateEmailChangeToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const ownerToken = await OwnerTokenRepository.findByHash(hashToken(req.body.token), OwnerTokenType.EMAIL_CHANGE)

        if (!ownerToken || ownerToken.revokedAt || ownerToken.usedAt || ownerToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_EMAIL_CHANGE_MESSAGE)
        }

        req.ownerToken = ownerToken
        next()
    } catch (error) {
        next(error)
    }
}

// --- Trabajador: activación de cuenta ---

export const validateWorkerLoginInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("username").trim().notEmpty().withMessage("El nombre de usuario es obligatorio").bail().isLength({ max: 60 }).withMessage("Máximo 60 caracteres").toLowerCase().run(req)
    await body("password").notEmpty().withMessage("La contraseña es obligatoria").run(req)
    next()
}

export const validateWorkerActivationTokenInput =async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_ACTIVATION_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_ACTIVATION_MESSAGE).bail().isHexadecimal().withMessage(INVALID_ACTIVATION_MESSAGE).run(req)
    next()
}

export const validateActivateWorkerInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("password").notEmpty().withMessage("La contraseña es obligatoria").bail().isLength({ min: 8, max: 72 }).withMessage("La contraseña debe tener entre 8 y 72 caracteres").run(req)
    await body("acceptPrivacy")
        .custom((value) => value === true || value === "true")
        .withMessage("Debes aceptar el aviso de privacidad")
        .bail()
        .toBoolean()
        .run(req)
    next()
}

export const validateWorkerActivationToken = async (req: Request<{}, {}, { token: string }>, res: Response, next: NextFunction) => {
    try {
        const workerToken = await WorkerTokenRepository.findByHash(hashToken(req.body.token), WorkerTokenType.ACCOUNT_ACTIVATION)

        if (!workerToken || workerToken.revokedAt || workerToken.usedAt || workerToken.expiresAt <= new Date()) {
            throw new HttpError(400, INVALID_ACTIVATION_MESSAGE)
        }

        const worker = await WorkerRepository.findById(workerToken.workerId)

        if (!worker || !worker.isActive) throw new HttpError(400, INVALID_ACTIVATION_MESSAGE)

        // Sin sesión no hay companyApproved ni planActive: se revisa aquí lo mismo (aprobada, no suspendida y servicio vigente).
        // El enlace dura 72 h y en ese tiempo la empresa puede ser suspendida o vencer su servicio
        const company = await CompanyRepository.findById(worker.companyId)

        const canOperate = company
            && company.validationStatus === ValidationStatus.APPROVED
            && !company.isSuspended
            && await ServicePeriodService.findActivePeriod(company.id, company.timeZone)

        if (!canOperate) throw new HttpError(403, COMPANY_UNAVAILABLE_ACTIVATION_MESSAGE)

        req.workerToken = workerToken
        req.targetWorker = worker
        req.company = company
        next()
    } catch (error) {
        next(error)
    }
}
