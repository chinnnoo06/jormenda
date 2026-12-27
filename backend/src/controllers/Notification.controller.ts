import type { NextFunction, Response } from "express"
import { NotificationService } from "../services/Notification.service";
import { TRequestWithOwner } from "../types/express/user/owner/owner";
import { TRequestWithWorker } from "../types/express/user/worker/worker";
import { TGetNotificationsQueryParams } from "../types/notification/notification.dtos";
import { NotificationRecipient } from "../types/enums/notification.enums";
import { TRequestWithNotification } from "../types/express/notification";

const NOTIFICATIONS_PAGE_SIZE = 20

export class NotificationController {

    // --- Dueño ---

    static getNotificationsForOwner = async (req: TRequestWithOwner<{}, {}, {}, TGetNotificationsQueryParams>, res: Response, next: NextFunction) => {
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined

        try {
            const data = await NotificationService.getNotifications({ recipientType: NotificationRecipient.OWNER, recipientId: req.owner.id }, req.query.status, NOTIFICATIONS_PAGE_SIZE, cursor)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getUnreadCountForOwner = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
        try {
            const unreadCount = await NotificationService.getUnreadCount({ recipientType: NotificationRecipient.OWNER, recipientId: req.owner.id })

            return res.status(200).json({ unreadCount });
        } catch (error) {
            next(error)
        }
    }

    static markAsReadForOwner = async (req: TRequestWithNotification<{ notificationId: string }>, res: Response, next: NextFunction) => {
        try {
            await NotificationService.markAsRead(req.notification)

            return res.status(200).json({ status: "success", message: "Notificación leída" });
        } catch (error) {
            next(error)
        }
    }

    static markAllAsReadForOwner = async (req: TRequestWithOwner, res: Response, next: NextFunction) => {
        try {
            const count = await NotificationService.markAllAsRead({ recipientType: NotificationRecipient.OWNER, recipientId: req.owner.id })

            return res.status(200).json({ status: "success", message: NotificationController.readAllMessage(count) });
        } catch (error) {
            next(error)
        }
    }

    // --- Trabajador ---

    static getNotificationsForWorker = async (req: TRequestWithWorker<{}, {}, {}, TGetNotificationsQueryParams>, res: Response, next: NextFunction) => {
        const cursor = req.query.cursor !== undefined ? Number(req.query.cursor) : undefined

        try {
            const data = await NotificationService.getNotifications({ recipientType: NotificationRecipient.WORKER, recipientId: req.worker.id }, req.query.status, NOTIFICATIONS_PAGE_SIZE, cursor)

            return res.status(200).json(data);
        } catch (error) {
            next(error)
        }
    }

    static getUnreadCountForWorker = async (req: TRequestWithWorker, res: Response, next: NextFunction) => {
        try {
            const unreadCount = await NotificationService.getUnreadCount({ recipientType: NotificationRecipient.WORKER, recipientId: req.worker.id })

            return res.status(200).json({ unreadCount });
        } catch (error) {
            next(error)
        }
    }

    static markAsReadForWorker = async (req: TRequestWithNotification<{ notificationId: string }>, res: Response, next: NextFunction) => {
        try {
            await NotificationService.markAsRead(req.notification)

            return res.status(200).json({ status: "success", message: "Notificación leída" });
        } catch (error) {
            next(error)
        }
    }

    static markAllAsReadForWorker = async (req: TRequestWithWorker, res: Response, next: NextFunction) => {
        try {
            const count = await NotificationService.markAllAsRead({ recipientType: NotificationRecipient.WORKER, recipientId: req.worker.id })

            return res.status(200).json({ status: "success", message: NotificationController.readAllMessage(count) });
        } catch (error) {
            next(error)
        }
    }

    private static readAllMessage(count: number) {
        if (count === 0) return "No tienes notificaciones sin leer"
        return count === 1 ? "1 notificación marcada como leída" : `${count} notificaciones marcadas como leídas`
    }
}
