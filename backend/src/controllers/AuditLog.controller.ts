import type { NextFunction, Response } from "express"
import { TRequestWithCompany } from "../types/express/company/company";
import { TGetAuditLogsQueryParams } from "../types/auditLog.types";
import { AuditLogService } from "../services/AuditLog.service";

export class AuditLogController {

    static getAuditLogsForAdmin = async (req: TRequestWithCompany<{}, {}, {}, TGetAuditLogsQueryParams>, res: Response, next: NextFunction) => {
        const limit = 20
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined

        try {
            const data = await AuditLogService.getAuditLogsForAdmin(req.company.id, limit, cursor, req.query.entity)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    // --- Dueño ---

    static getAuditLogsForOwner = async (req: TRequestWithCompany<{}, {}, {}, TGetAuditLogsQueryParams>, res: Response, next: NextFunction) => {
        const limit = 20
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined

        try {
            const data = await AuditLogService.getAuditLogsForOwner(req.company.id, limit, cursor, req.query.entity)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

}
