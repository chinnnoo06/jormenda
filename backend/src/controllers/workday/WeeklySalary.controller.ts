import type { NextFunction, Response } from "express"
import { WeeklySalaryService } from "../../services/workday/WeeklySalary.service";
import { TRequestWithCompany } from "../../types/express/company/company";
import { TRequestWithTargetWorker } from "../../types/express/user/worker/targetWorker";
import { TGetWeeklyCloseQueryDto, TUpsertWeeklySalariesDto, TUpsertWeeklySalaryDto, TWeeklySalaryParams } from "../../types/workday/weeklySalary/weeklySalary.dtos";
import { TRequestWithOwner } from "../../types/express/user/owner/owner";

export class WeeklySalaryController {

    // --- Dueño ---

    static getWeeklyClose = async (req: TRequestWithCompany<{}, {}, {}, TGetWeeklyCloseQueryDto>, res: Response, next: NextFunction) => {
        try {
            const data = await WeeklySalaryService.getWeeklyClose(req.company, req.query.weekStart || undefined)

            return res.status(200).json(data)
        } catch (error) {
            next(error)
        }
    }

    static upsertWeeklySalary = async (req: TRequestWithTargetWorker<TWeeklySalaryParams, {}, TUpsertWeeklySalaryDto>
       & TRequestWithOwner<TWeeklySalaryParams, {}, TUpsertWeeklySalaryDto>
       & TRequestWithCompany<TWeeklySalaryParams, {}, TUpsertWeeklySalaryDto>, res: Response, next: NextFunction) => {
        try {
            await WeeklySalaryService.upsertWeeklySalary(req.targetWorker, req.company, req.params.weekStartDate, req.body.dailySalary, req.owner.id)

            return res.status(200).json({ status: "success", message: "Salario guardado" })
        } catch (error) {
            next(error)
        }
    }

    static upsertWeeklySalaries = async (req: TRequestWithOwner<TWeeklySalaryParams, {}, TUpsertWeeklySalariesDto>
       & TRequestWithCompany<TWeeklySalaryParams, {}, TUpsertWeeklySalariesDto>, res: Response, next: NextFunction) => {
        try {
            const count = await WeeklySalaryService.upsertWeeklySalaries(req.company, req.params.weekStartDate, req.body.salaries, req.owner.id)

            return res.status(200).json({ status: "success", message: count === 1 ? "Salario guardado" : `${count} salarios guardados` })
        } catch (error) {
            next(error)
        }
    }
}
