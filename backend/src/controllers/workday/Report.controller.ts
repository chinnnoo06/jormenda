import type { NextFunction, Response } from "express"
import { ReportService } from "../../services/workday/Report.service";
import { TRequestWithTargetWorker } from "../../types/express/user/worker/targetWorker";
import { TRequestWithWorker } from "../../types/express/user/worker/worker";
import { TRequestWithCompany } from "../../types/express/company/company";
import { TGetReportQueryDto, TGetWorkersReportQueryDto } from "../../types/workday/report/report.dtos";
import { ReportFormat } from "../../types/enums/workday/report.enums";
import { TReportFile } from "../../types/workday/report/report.types";

export class ReportController {

    // --- Dueño ---

    static getWorkerReportForOwner = async (req: TRequestWithTargetWorker<{}, {}, {}, TGetReportQueryDto> & TRequestWithCompany<{}, {}, {}, TGetReportQueryDto>, res: Response, next: NextFunction) => {
        try {
            const { from, to, format } = req.query

            const report = await ReportService.getWorkerReportForOwner(req.targetWorker, req.company, from, to)
            const file = await ReportService.renderWorkerReport(report, format)

            return ReportController.sendFile(res, file, ReportService.fileName(report, file.extension))
        } catch (error) {
            next(error)
        }
    }

    static getWorkersReport = async (req: TRequestWithCompany<{}, {}, {}, TGetWorkersReportQueryDto>, res: Response, next: NextFunction) => {
        try {
            const { from, to, format } = req.query
            // String() también sirve si el validador ya lo dejó como arreglo (se une con comas)
            const workerIds = String(req.query.workerIds).split(",").map(id => id.trim()).filter(Boolean)

            const report = await ReportService.getWorkersReport(workerIds, req.company, from, to)
            const file = await ReportService.renderWorkersReport(report, format as ReportFormat.XLSX | ReportFormat.CSV)

            return ReportController.sendFile(res, file, ReportService.workersFileName(report, file.extension))
        } catch (error) {
            next(error)
        }
    }

    // --- Trabajador (su propio historial, sin montos) ---

    static getWorkerReportForWorker = async (req: TRequestWithWorker<{}, {}, {}, TGetReportQueryDto> & TRequestWithCompany<{}, {}, {}, TGetReportQueryDto>, res: Response, next: NextFunction) => {
        try {
            const { from, to, format } = req.query

            const report = await ReportService.getWorkerReportForWorker(req.worker.id, req.company, from, to)
            const file = await ReportService.renderWorkerReport(report, format)

            return ReportController.sendFile(res, file, ReportService.fileName(report, file.extension))
        } catch (error) {
            next(error)
        }
    }

    private static sendFile(res: Response, file: TReportFile, fileName: string) {
        res.setHeader("Content-Type", file.contentType)
        res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`)

        return res.status(200).send(file.buffer)
    }

}
