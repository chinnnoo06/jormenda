import { Request, Response, NextFunction } from "express";
import { body, param, query } from "express-validator";
import { WeekDay } from "../../../types/enums/common.enums";
import { WorkerAccountStatus, WorkerStatus } from "../../../types/enums/user/worker.enums";
import { ageOn, todayInTimeZone } from "../../../utils/date";
import { curpBirthDate, isValidCurp } from "../../../utils/curp";
import { validateWorkerConditionFields } from "./workerCondition";
import { HttpError } from "../../../utils/error";
import { WorkerRepository } from "../../../repositories/user/worker/Worker.repository";
import { TRequestWithOwner } from "../../../types/express/user/owner/owner";
import Worker from "../../../models/user/worker/Worker";

declare global {
    namespace Express {
        interface Request {
            targetWorker?: Worker
        }
    }
}

export const validateGetWorkersQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query('cursor').optional().isInt({ min: 1 }).withMessage('Cursor no válido').run(req)
    await query('status').optional().isString().withMessage('Estado inválido').bail().isIn(Object.values(WorkerStatus)).withMessage('Estado inválido').run(req)
    await query('account').optional().isString().withMessage('Cuenta no válida').bail()
        .isIn(Object.values(WorkerAccountStatus)).withMessage('Cuenta no válida').bail()
        .custom((value, { req }) => req.query?.status === undefined).withMessage('Filtra por estado o por cuenta, no por los dos').run(req)
    await query('search').optional().isString().withMessage('Búsqueda no válida').bail().trim().isLength({ max: 120 }).withMessage('La búsqueda no puede pasar de 120 caracteres').run(req)
    next()
}

export const validateWorkerIdParam =async (req: Request, res: Response, next: NextFunction) => {
    await param("workerId").isUUID(4).withMessage("El ID del trabajador no es válido").run(req)
    next()
}

export const validateWorkerExists = async (req: TRequestWithOwner<{ workerId: string }>, res: Response, next: NextFunction) => {
    try {
        const worker = await WorkerRepository.findByPublicId(req.params.workerId, req.owner.companyId)

        if (!worker) throw new HttpError(404, "Trabajador no encontrado")

        req.targetWorker = worker
        next()
    } catch (error) {
        next(error)
    }
}

const DATE_ONLY = { format: "YYYY-MM-DD", strictMode: true, delimiters: ["-"] }
const MIN_WORKER_AGE = 15 // LFT art. 22: menores de 15 no pueden trabajar
const TIME_REGEX = /^(([01]\d|2[0-3]):[0-5]\d)?$/

const validateWorkerFields = async (req: Request) => {
    await body("fullName").trim().notEmpty().withMessage("El nombre completo es obligatorio").bail()
        .isLength({ max: 120 }).withMessage("Máximo 120 caracteres").run(req)

    await body("username").trim().notEmpty().withMessage("El nombre de usuario es obligatorio").bail()
        .isLength({ min: 3, max: 60 }).withMessage("El nombre de usuario debe tener entre 3 y 60 caracteres").bail()
        .matches(/^[a-zA-Z0-9._-]+$/).withMessage("Usa solo letras sin acentos, números, punto, guion o guion bajo, sin espacios")
        .toLowerCase().run(req)

    await body("employeeNumber").optional({ values: "null" }).trim().isLength({ max: 20 }).withMessage("Máximo 20 caracteres").run(req)

    await body("phone").optional({ values: "null" }).trim().matches(/^(\d{10})?$/).withMessage("El teléfono debe tener 10 dígitos").run(req)

    await body("email").optional({ values: "null" }).trim().isLength({ max: 160 }).withMessage("Máximo 160 caracteres").bail()
        .if(body("email").notEmpty()).isEmail().withMessage("El correo electrónico no es válido").toLowerCase().run(req)

    await body("birthDate").trim().notEmpty().withMessage("La fecha de nacimiento es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha de nacimiento no es válida").bail()
        .custom(value => ageOn(value, new Date().toISOString().slice(0, 10)) >= MIN_WORKER_AGE)
        .withMessage(`No se pueden dar de alta trabajadores menores de ${MIN_WORKER_AGE} años`).run(req)

    await body("curp").trim().toUpperCase().notEmpty().withMessage("La CURP es obligatoria").bail()
        .isLength({ min: 18, max: 18 }).withMessage("La CURP debe tener 18 caracteres").bail()
        .custom(isValidCurp).withMessage("La CURP no es válida").bail()
        .custom((value: string, { req }) => !/^\d{4}-\d{2}-\d{2}$/.test(req.body.birthDate) || curpBirthDate(value) === req.body.birthDate)
        .withMessage("La CURP no coincide con la fecha de nacimiento").run(req)

    await body("position").trim().notEmpty().withMessage("El puesto es obligatorio").bail()
        .isLength({ max: 80 }).withMessage("Máximo 80 caracteres").run(req)

    await body("startTime").optional({ values: "null" }).trim().matches(TIME_REGEX).withMessage("La hora de entrada no es válida (HH:mm)").run(req)
    await body("endTime").optional({ values: "null" }).trim().matches(TIME_REGEX).withMessage("La hora de salida no es válida (HH:mm)").run(req)
    await body("endTime").custom((value, { req }) => !value === !req.body.startTime)
        .withMessage("Captura la hora de entrada y la de salida, o ninguna").run(req)

    await body("restDay").notEmpty().withMessage("El día de descanso es obligatorio").bail()
        .isIn(Object.values(WeekDay)).withMessage("El día de descanso no es válido").run(req)

    await body("hireDate").trim().notEmpty().withMessage("La fecha de alta es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha de alta no es válida").bail()
        .custom((value, { req }) => value <= todayInTimeZone(req.company.timeZone))
        .withMessage("La fecha de alta no puede ser futura").run(req)
}

export const validateCreateWorkerInput = async (req: Request, res: Response, next: NextFunction) => {
    await validateWorkerFields(req)

    if (req.body.condition) await validateWorkerConditionFields(req, "condition.")

    next()
}

export const validateDeactivateWorkerInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("terminationDate").trim()
        .notEmpty().withMessage("La fecha de baja es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha de baja no es válida").bail()
        .custom((value, { req }) => value <= todayInTimeZone(req.company.timeZone))
        .withMessage("La fecha de baja no puede ser futura").run(req)
    next()
}

export const validateUpdateWorkerInput = async (req: Request, res: Response, next: NextFunction) => {
    await validateWorkerFields(req)
    next()
}
