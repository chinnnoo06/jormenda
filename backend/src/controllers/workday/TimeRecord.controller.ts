import type { NextFunction, Response } from "express"
import { TimeRecordService } from "../../services/workday/TimeRecord.service";
import { TRequestWithWorker } from "../../types/express/user/worker/worker";
import { TRequestWithCompany } from "../../types/express/company/company";
import { TCreateTimeRecordDto, TGetTimeRecordsQueryDto } from "../../types/workday/timeRecord/timeRecord.dtos";
import { TRequestWithTargetWorker } from "../../types/express/user/worker/targetWorker";

export class TimeRecordController {

    // --- Trabajador (su propia jornada) ---

    static getToday = async (req: TRequestWithWorker & TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const data = await TimeRecordService.getToday(req.worker.id, req.company)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getRecordsForWorker = async (req: TRequestWithWorker<{}, {}, {}, TGetTimeRecordsQueryDto>, res: Response, next: NextFunction) => {
        try {
            const { from, to } = req.query

            const data = await TimeRecordService.getRecords(req.worker.id, from, to)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static createTimeRecord = async (req: TRequestWithWorker<{}, {}, TCreateTimeRecordDto> & TRequestWithCompany<{}, {}, TCreateTimeRecordDto>, res: Response, next: NextFunction) => {
        try {
            const { id, type, deviceTime } = req.body

            const { created, message } = await TimeRecordService.createTimeRecord(req.worker.id, req.company, { id, type, deviceTime })

            return res.status(created ? 201 : 200).json({
                status: "success",
                message
            });
        } catch (error) {
            next(error)
        }
    }

    // --- Dueño ---

    static getWorkersToday = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const data = await TimeRecordService.getWorkersToday(req.company)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getRecordsForOwner = async (req: TRequestWithTargetWorker<{}, {}, {}, TGetTimeRecordsQueryDto>, res: Response, next: NextFunction) => {
        try {
            const { from, to } = req.query

            const data = await TimeRecordService.getRecords(req.targetWorker.id, from, to)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

}
