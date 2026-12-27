import type { NextFunction, Response } from "express"
import { TimeRecordService } from "../../services/workday/TimeRecord.service";
import { TRequestWithWorker } from "../../types/express/user/worker/worker";
import { TRequestWithCompany } from "../../types/express/company/company";
import { TCreateTimeRecordDto, TGetTimeRecordsQueryDto, TGetWorkersTodayQueryParams } from "../../types/workday/timeRecord/timeRecord.dtos";
import { TRequestWithTargetWorker } from "../../types/express/user/worker/targetWorker";

const WORKERS_TODAY_PAGE_SIZE = 20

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

    static getRecordsForWorker = async (req: TRequestWithWorker<{}, {}, {}, TGetTimeRecordsQueryDto> & TRequestWithCompany<{}, {}, {}, TGetTimeRecordsQueryDto>, res: Response, next: NextFunction) => {
        try {
            const { from, to } = req.query

            const data = await TimeRecordService.getRecordsForWorker(req.worker.id, req.company, from, to)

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

    static getWorkersToday = async (req: TRequestWithCompany<{}, {}, {}, TGetWorkersTodayQueryParams>, res: Response, next: NextFunction) => {
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined

        try {
            const data = await TimeRecordService.getWorkersToday(req.company, WORKERS_TODAY_PAGE_SIZE, cursor, req.query.state, req.query.search)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getWorkersTodayCounts = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const data = await TimeRecordService.getWorkersTodayCounts(req.company)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getWorkersTodayWarnings = async (req: TRequestWithCompany, res: Response, next: NextFunction) => {
        try {
            const data = await TimeRecordService.getWorkersTodayWarnings(req.company)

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
