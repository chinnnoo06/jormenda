import type { NextFunction, Request, Response } from "express"
import { body, query } from "express-validator"
import { HttpError } from "../utils/error"
import { hashToken } from "../utils/token"
import { DemoRequestRepository } from "../repositories/DemoRequest.repository"
import { TRequestWithDemoRequest } from "../types/express/demoRequest"
import { TViewDemoDto } from "../types/demoRequest.dtos"

const INVALID_DEMO_LINK_MESSAGE = "El enlace de la demo no es válido. Pídela de nuevo."
const MAX_WORKERS = 100000

// --- Público ---

export const validateCreateDemoRequestInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("fullName").trim().notEmpty().withMessage("El nombre es obligatorio").bail().isLength({ max: 120 }).withMessage("El nombre no puede pasar de 120 caracteres").run(req)
    await body("email").trim().notEmpty().withMessage("El correo electrónico es obligatorio").bail().isLength({ max: 160 }).withMessage("Máximo 160 caracteres").bail().isEmail().withMessage("El correo electrónico no es válido").toLowerCase().run(req)
    await body("phone").trim().notEmpty().withMessage("El teléfono es obligatorio").bail().matches(/^\d{10}$/).withMessage("El teléfono debe tener 10 dígitos").run(req)
    await body("companyName").trim().notEmpty().withMessage("El nombre de la empresa es obligatorio").bail().isLength({ max: 120 }).withMessage("El nombre de la empresa no puede pasar de 120 caracteres").run(req)
    await body("workersCount").notEmpty().withMessage("Escribe cuántas personas son").bail().isInt({ min: 1, max: MAX_WORKERS }).withMessage(`Escribe un número entre 1 y ${MAX_WORKERS}`).toInt().run(req)
    await body("industryId").notEmpty().withMessage("El giro es obligatorio").bail().isInt({ min: 1 }).withMessage("El giro no es válido").toInt().run(req)

    await body("acceptPrivacy")
        .custom((value) => value === true || value === "true")
        .withMessage("Debes aceptar el aviso de privacidad")
        .bail()
        .toBoolean()
        .run(req)

    next()
}

export const validateViewDemoInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("token").trim().notEmpty().withMessage(INVALID_DEMO_LINK_MESSAGE).bail().isLength({ min: 64, max: 64 }).withMessage(INVALID_DEMO_LINK_MESSAGE).bail().isHexadecimal().withMessage(INVALID_DEMO_LINK_MESSAGE).run(req)
    next()
}

export const validateDemoToken = async (req: TRequestWithDemoRequest<{}, {}, TViewDemoDto>, res: Response, next: NextFunction) => {
    try {
        const demoRequest = await DemoRequestRepository.findByHash(hashToken(req.body.token))

        if (!demoRequest) throw new HttpError(400, INVALID_DEMO_LINK_MESSAGE)

        req.demoRequest = demoRequest
        next()
    } catch (error) {
        next(error)
    }
}

// --- Admin ---

export const validateGetDemoRequestsQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query('cursor').optional().isInt({ min: 1 }).withMessage('Cursor no válido').run(req)
    await query('search').optional().isString().withMessage('Búsqueda no válida').bail().trim().isLength({ max: 120 }).withMessage('La búsqueda no puede pasar de 120 caracteres').run(req)
    next()
}
