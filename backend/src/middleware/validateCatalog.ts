import type { NextFunction, Request, Response } from "express"

import { HttpError } from "../utils/error"

import { catalogRepository } from "../repositories/Catalog.repository"
import { deleteAllUploadedFiles } from "../utils/deleteFiles"
import { TMulterFiles } from "../types/multer.types"

type TCompanyCatalogIds = {
    stateId?: number,
    industryId?: number
}

type validateCompanyBody = TCompanyCatalogIds & {
    company?: TCompanyCatalogIds
}

export const validateCatalogCompany = async (req: Request<{}, {}, validateCompanyBody>, res: Response, next: NextFunction) => {
    const { stateId, industryId } = req.body.company ?? req.body

    try {

        if (stateId !== undefined) {
            if (!await catalogRepository.findStateById(stateId)) {
                throw new HttpError(404, "El estado seleccionado no existe. Elige otro.")
            }
        }

        if (industryId !== undefined) {
            const industry = await catalogRepository.findIndustryById(industryId)

            if (!industry) throw new HttpError(404, "El giro seleccionado no existe. Elige otro.")

            const keepsCurrentIndustry = req.company?.industryId === industry.id

            if (!industry.isActive && !keepsCurrentIndustry) {
                throw new HttpError(400, "Ese giro ya no está disponible. Elige otro.")
            }
        }
        next()
    } catch (error) {
        deleteAllUploadedFiles(req.files as TMulterFiles)
        next(error)
    }
}
