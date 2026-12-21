import type { NextFunction, Request, Response } from "express"
import { CatalogService } from "../services/Catalog.service"

export class CatalogController {

    static getCatalogCompanyForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await CatalogService.getCatalogCompanyForm()

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getCatalogCorrectionForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await CatalogService.getCatalogCorrectionForm()

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getCatalogIncidentForm = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await CatalogService.getCatalogIncidentForm()

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getCatalogPlans = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await CatalogService.getCatalogPlans()

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

}
