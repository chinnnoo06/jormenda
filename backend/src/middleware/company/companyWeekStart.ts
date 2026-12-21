import { Request, Response, NextFunction } from "express";
import { body } from "express-validator";
import { WeekDay } from "../../types/enums/common.enums";

export const validateUpdateWeekStartInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("weekStartDay")
        .notEmpty().withMessage("El día de inicio de semana es obligatorio").bail()
        .isIn(Object.values(WeekDay)).withMessage("El día de inicio de semana no es válido").run(req)
    next()
}
