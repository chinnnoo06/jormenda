import { Request, Response, NextFunction } from "express";
import { param, query } from "express-validator";
import { NotificationRepository } from "../repositories/Notification.repository";
import { NotificationReadStatus, NotificationRecipient } from "../types/enums/notification.enums";
import { TRequestWithOwner } from "../types/express/user/owner/owner";
import { TRequestWithWorker } from "../types/express/user/worker/worker";
import { TRequestWithNotification } from "../types/express/notification";
import { HttpError } from "../utils/error";

export const validateGetNotificationsQueryParams = async (req: Request, res: Response, next: NextFunction) => {
    await query('cursor').optional().isInt({ min: 1 }).withMessage('Cursor no válido').run(req)
    await query('status').optional().isIn(Object.values(NotificationReadStatus)).withMessage('Estado inválido').run(req)
    next()
}

export const validateNotificationIdParam = async (req: Request, res: Response, next: NextFunction) => {
    await param('notificationId').isUUID(4).withMessage('La notificación no es válida').run(req)
    next()
}

export const validateNotificationExistsForOwner = async (req: TRequestWithOwner<{ notificationId: string }> & TRequestWithNotification<{ notificationId: string }>, res: Response, next: NextFunction) => {
    try {
        const notification = await NotificationRepository.findByPublicIdAndRecipient(req.params.notificationId, { recipientType: NotificationRecipient.OWNER, recipientId: req.owner.id })

        if (!notification) throw new HttpError(404, "Notificación no encontrada")

        req.notification = notification
        next()
    } catch (error) {
        next(error)
    }
}

export const validateNotificationExistsForWorker = async (req: TRequestWithWorker<{ notificationId: string }> & TRequestWithNotification<{ notificationId: string }>, res: Response, next: NextFunction) => {
    try {
        const notification = await NotificationRepository.findByPublicIdAndRecipient(req.params.notificationId, { recipientType: NotificationRecipient.WORKER, recipientId: req.worker.id })

        if (!notification) throw new HttpError(404, "Notificación no encontrada")

        req.notification = notification
        next()
    } catch (error) {
        next(error)
    }
}
