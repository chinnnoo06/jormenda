import type { NextFunction, Response } from "express"
import { TRequestWithCompany } from "../../types/express/company/company";
import { TRequestWithAdmin } from "../../types/express/user/admin/admin";
import { TCreateServicePeriodDto, TOwnerPlanQuoteDto, TUpdateServicePeriodNoteDto, TVoidServicePeriodDto } from "../../types/company/servicePeriod/servicePeriod.dtos";
import { TRequestWithServicePeriod } from "../../types/express/company/servicePeriod";
import { ServicePeriodService } from "../../services/company/ServicePeriod.service";
import { formatDateOnlyLong } from "../../utils/date";
import { formatMoney } from "../../utils/money";

export class ServicePeriodController {

    static createServicePeriod = async (req: TRequestWithCompany<{}, {}, TCreateServicePeriodDto> & TRequestWithAdmin<{}, {}, TCreateServicePeriodDto>, res: Response, next: NextFunction) => {
        try {
            const { startDate, endDate, cutOn, vatCents, totalCents, isComplimentary, becomesFounder } = await ServicePeriodService.createServicePeriod(req.company, req.body, req.admin.id)

            const charge = isComplimentary ? 'sin costo (cortesía)' : `por ${formatMoney(totalCents)}${vatCents > 0 ? ' (IVA incluido)' : ''}`

            const message = [
                `Periodo registrado: del ${formatDateOnlyLong(startDate)} al ${formatDateOnlyLong(endDate)}, ${charge}.`,
                cutOn ? `El periodo anterior quedó cortado al ${formatDateOnlyLong(cutOn)}.` : null,
                becomesFounder ? "La empresa entró como fundadora." : null
            ].filter(Boolean).join(" ")

            return res.status(201).json({
                status: "success",
                message
            });
        } catch (error) {
            next(error)
        }
    }

    static previewServicePeriod = async (req: TRequestWithCompany<{}, {}, TCreateServicePeriodDto>, res: Response, next: NextFunction) => {
        try {
            const quote = await ServicePeriodService.quoteServicePeriod(req.company, req.body)

            return res.status(200).json(quote);
        } catch (error) {
            next(error)
        }
    }

    static quoteCompanyPlan = async (req: TRequestWithCompany<{}, {}, TOwnerPlanQuoteDto>, res: Response, next: NextFunction) => {
        try {
            const quote = await ServicePeriodService.quoteServicePeriodForOwner(req.company, req.body)

            return res.status(200).json(quote);
        } catch (error) {
            next(error)
        }
    }

    static voidServicePeriod = async (req: TRequestWithCompany<{}, {}, TVoidServicePeriodDto> & TRequestWithServicePeriod<{}, {}, TVoidServicePeriodDto> & TRequestWithAdmin<{}, {}, TVoidServicePeriodDto>, res: Response, next: NextFunction) => {
        try {
            await ServicePeriodService.voidServicePeriod(req.company, req.servicePeriod, req.body, req.admin.id)

            return res.status(200).json({
                status: "success",
                message: "Periodo anulado. Ya no cuenta para el servicio de la empresa."
            });
        } catch (error) {
            next(error)
        }
    }

    static updateServicePeriodNote = async (req: TRequestWithCompany<{}, {}, TUpdateServicePeriodNoteDto> & TRequestWithServicePeriod<{}, {}, TUpdateServicePeriodNoteDto> & TRequestWithAdmin<{}, {}, TUpdateServicePeriodNoteDto>, res: Response, next: NextFunction) => {
        try {
            await ServicePeriodService.updateServicePeriodNote(req.company, req.servicePeriod, req.body, req.admin.id)

            return res.status(200).json({
                status: "success",
                message: "Nota actualizada"
            });
        } catch (error) {
            next(error)
        }
    }

}
