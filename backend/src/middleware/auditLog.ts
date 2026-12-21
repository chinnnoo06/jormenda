import { Request, Response, NextFunction } from "express";
import { query } from "express-validator";

export const validateGetAuditLogsQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query('cursor').optional().isInt({ min: 1 }).withMessage('Cursor no válido').run(req)
    next()
}
