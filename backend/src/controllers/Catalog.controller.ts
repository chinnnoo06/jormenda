import type { NextFunction, Request, Response } from "express"
import { CatalogService } from "../services/Catalog.service"
import { TPricingQuoteDto } from "../types/company/servicePeriod/servicePeriod.dtos"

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

    static getPricingQuote = async (req: Request, res: Response, next: NextFunction) => {
        try {
            // En Express 5 req.query es de solo lectura: el toInt() del validador no lo cambia
            const { seats, billingCycle, months } = req.query as Record<string, string>
            const data = await CatalogService.quotePricing({ seats: Number(seats), billingCycle: billingCycle as TPricingQuoteDto['billingCycle'], months: Number(months) })

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getCatalogPricing = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await CatalogService.getCatalogPricing()

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

}
