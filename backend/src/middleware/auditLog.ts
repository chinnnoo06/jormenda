import { Request, Response, NextFunction } from "express";
import { query } from "express-validator";
import { ADMIN_AUDIT_ENTITIES, AuditEntity, OWNER_AUDIT_ENTITIES } from "../types/enums/auditLog.enums";

const validateAuditLogsQuery = async (req: Request, entities: AuditEntity[]) => {
    await query('cursor').optional().isInt({ min: 1 }).withMessage('Cursor no válido').run(req)
    await query('entity').optional().isString().withMessage('Tipo no válido').bail().isIn(entities).withMessage('Tipo no válido').run(req)
}

export const validateGetAuditLogsForAdminQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await validateAuditLogsQuery(req, ADMIN_AUDIT_ENTITIES)
    next()
}

export const validateGetAuditLogsForOwnerQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await validateAuditLogsQuery(req, OWNER_AUDIT_ENTITIES)
    next()
}
