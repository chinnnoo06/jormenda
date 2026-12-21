import { Request, Response, NextFunction } from "express";
import { body } from "express-validator";

export const validateUpdateOwnerProfileInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("fullName").trim().notEmpty().withMessage("El nombre es obligatorio").bail().isLength({ max: 120 }).withMessage("El nombre no puede pasar de 120 caracteres").run(req)
    await body("phone").trim().notEmpty().withMessage("El teléfono es obligatorio").bail().isLength({ max: 20 }).withMessage("El teléfono no puede pasar de 20 caracteres").bail().matches(/^\d{10}$/).withMessage("El teléfono debe tener 10 dígitos").run(req)
    next()
}
