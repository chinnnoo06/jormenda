import type { NextFunction, Response } from "express"
import { DailySummaryService } from "../../services/workday/DailySummary.service";
import { TRequestWithWorker } from "../../types/express/user/worker/worker";
import { TRequestWithTargetWorker } from "../../types/express/user/worker/targetWorker";
import { TRequestWithCompany } from "../../types/express/company/company";
import { TGetWeekSummaryQueryDto } from "../../types/workday/dailySummary/dailySummary.dtos";

export class DailySummaryController {

    // --- Trabajador (su propia semana) ---

    static getWeekSummaryForWorker = async (req: TRequestWithWorker<{}, {}, {}, TGetWeekSummaryQueryDto> & TRequestWithCompany<{}, {}, {}, TGetWeekSummaryQueryDto>, res: Response, next: NextFunction) => {
        try {
            const data = await DailySummaryService.getWeekSummaryForWorker(req.worker.id, req.company, req.query.weekStart || undefined)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    // --- Dueño (semana de un trabajador de su empresa) ---

    static getWeekSummaryForOwner = async (req: TRequestWithTargetWorker<{}, {}, {}, TGetWeekSummaryQueryDto> & TRequestWithCompany<{}, {}, {}, TGetWeekSummaryQueryDto>, res: Response, next: NextFunction) => {
        try {
            const data = await DailySummaryService.getWeekSummaryForOwner(req.targetWorker.id, req.company, req.query.weekStart || undefined)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    // --- Dueño (toda la plantilla, semana en curso) ---

    static getTeamWeekHours = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const data = await DailySummaryService.getTeamWeekHours(req.company)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

}
