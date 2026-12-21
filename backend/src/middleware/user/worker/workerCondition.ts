import { Request, Response, NextFunction } from "express";
import { body } from "express-validator";
import { LactationModality, WorkerConditionType } from "../../../types/enums/user/worker.enums";
import { todayInTimeZone } from "../../../utils/date";

const DATE_ONLY = { format: "YYYY-MM-DD", strictMode: true, delimiters: ["-"] }

export const validateWorkerConditionFields = async (req: Request, prefix = "") => {
    await body(`${prefix}type`)
        .notEmpty().withMessage("Indica si es embarazo o lactancia").bail()
        .isIn(Object.values(WorkerConditionType)).withMessage("La condición no es válida").run(req)

    await body(`${prefix}modality`).if(body(`${prefix}type`).equals(WorkerConditionType.LACTATION))
        .notEmpty().withMessage("La modalidad de la lactancia es obligatoria").bail()
        .isIn(Object.values(LactationModality)).withMessage("La modalidad de la lactancia no es válida").run(req)

    await body(`${prefix}modality`).if(body(`${prefix}type`).equals(WorkerConditionType.PREGNANCY))
        .isEmpty().withMessage("El embarazo no lleva modalidad").run(req)

    await body(`${prefix}startDate`).trim()
        .notEmpty().withMessage("La fecha de inicio es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha de inicio no es válida").bail()
        .custom((value, { req }) => value <= todayInTimeZone(req.company.timeZone))
        .withMessage("La fecha de inicio no puede ser futura").run(req)

    await body(`${prefix}endDate`).optional({ values: "falsy" }).trim()
        .isDate(DATE_ONLY).withMessage("La fecha de fin no es válida").bail()
        .custom((value, { req }) => value >= (prefix ? req.body.condition?.startDate : req.body.startDate))
        .withMessage("La fecha de fin no puede ser anterior a la de inicio").run(req)
}

export const validateWorkerConditionInput = async (req: Request, res: Response, next: NextFunction) => {
    await validateWorkerConditionFields(req)
    next()
}

export const validateEndWorkerConditionInput = async (req: Request, res: Response, next: NextFunction) => {
    await body("endDate").trim()
        .notEmpty().withMessage("La fecha de fin es obligatoria").bail()
        .isDate(DATE_ONLY).withMessage("La fecha de fin no es válida").run(req)
    next()
}
