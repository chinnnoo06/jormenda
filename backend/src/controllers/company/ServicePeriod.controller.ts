import type { NextFunction, Response } from "express"
import { TRequestWithCompany } from "../../types/express/company/company";
import { TRequestWithAdmin } from "../../types/express/user/admin/admin";
import { TCreateServicePeriodDto, TUpdateServicePeriodNoteDto, TVoidServicePeriodDto } from "../../types/company/servicePeriod/servicePeriod.dtos";
import { TRequestWithServicePeriod } from "../../types/express/company/servicePeriod";
import { ServicePeriodService } from "../../services/company/ServicePeriod.service";
import { formatDateOnlyLong } from "../../utils/date";

export class ServicePeriodController {

    static createServicePeriod = async (req: TRequestWithCompany<{}, {}, TCreateServicePeriodDto> & TRequestWithAdmin<{}, {}, TCreateServicePeriodDto>, res: Response, next: NextFunction) => {
        try {
            const { startDate, endDate, cutOn } = await ServicePeriodService.createServicePeriod(req.company, req.body, req.admin.id)

            const period = `Periodo registrado: del ${formatDateOnlyLong(startDate)} al ${formatDateOnlyLong(endDate)}.`

            return res.status(201).json({
                status: "success",
                message: cutOn
                    ? `${period} El periodo anterior quedó cortado al ${formatDateOnlyLong(cutOn)}.`
                    : period
            });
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
