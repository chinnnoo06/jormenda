import { CreationAttributes, Op, Transaction, WhereOptions } from "sequelize"
import Notification from "../models/Notification"
import Company from "../models/company/Company"
import Worker from "../models/user/worker/Worker"
import Correction from "../models/workday/Correction"
import { NotificationEmailStatus, NotificationReadStatus } from "../types/enums/notification.enums"
import { TNotificationInListQuery, TNotificationRecipientRef, TPendingEmailNotification } from "../types/notification/notification.types"

const notificationsWhere = (recipient: TNotificationRecipientRef, status?: NotificationReadStatus): WhereOptions<Notification> => ({
    ...recipient,
    ...(status === NotificationReadStatus.UNREAD ? { readAt: null } : {}),
    ...(status === NotificationReadStatus.READ ? { readAt: { [Op.ne]: null } } : {})
})

export class NotificationRepository {

    // ON CONFLICT DO NOTHING con el índice único (recipientType, recipientId, eventKey): un evento repetido no
    // aborta la transacción del que llama (un UniqueConstraintError sí la abortaría en PostgreSQL).
    // false = ese evento ya se le había notificado
    static async createIfNew(data: CreationAttributes<Notification>, transaction?: Transaction) {
        const [notification] = await Notification.bulkCreate([data], {
            ignoreDuplicates: true,
            returning: ['id'],
            transaction
        })

        return notification?.id != null
    }

    static async getNotificationsQuery(recipient: TNotificationRecipientRef, status: NotificationReadStatus | undefined, limit: number, cursor?: number): Promise<TNotificationInListQuery[]> {
        const notifications = await Notification.findAll({
            where: {
                ...notificationsWhere(recipient, status),
                ...(cursor ? { id: { [Op.lt]: cursor } } : {})
            },
            attributes: ['id', 'publicId', 'type', 'data', 'readAt', 'createdAt'],
            include: [
                { model: Worker, as: 'worker', attributes: ['publicId', 'fullName'] },
                { model: Correction, as: 'correction', attributes: ['publicId', 'kind', 'recordType', 'localDate', 'status'] }
            ],
            order: [['id', 'DESC']],
            limit
        })

        return notifications.map(notification => notification.get({ plain: true })) as unknown as TNotificationInListQuery[]
    }

    static async findByPublicIdAndRecipient(publicId: Notification['publicId'], recipient: TNotificationRecipientRef) {
        return Notification.findOne({ where: { publicId, ...recipient } })
    }

    static async markAllAsRead(recipient: TNotificationRecipientRef) {
        const [affectedRows] = await Notification.update(
            { readAt: new Date() },
            { where: { ...recipient, readAt: null } }
        )
        return affectedRows
    }

    static async countNotifications(recipient: TNotificationRecipientRef, status?: NotificationReadStatus) {
        return Notification.count({ where: notificationsWhere(recipient, status) })
    }

    static async findPendingEmails(limit: number) {
        return Notification.findAll({
            where: { emailStatus: NotificationEmailStatus.PENDING },
            attributes: ['id', 'recipientId', 'type', 'data', 'readAt', 'emailStatus', 'emailAttempts'],
            include: [{
                model: Company,
                as: 'company',
                attributes: ['legalName']
            }],
            order: [['createdAt', 'ASC']],
            limit
        }) as Promise<TPendingEmailNotification[]>
    }

    static async deleteOld(readBefore: Date, unreadBefore: Date) {
        return Notification.destroy({
            where: {
                [Op.or]: [
                    { readAt: { [Op.ne]: null }, createdAt: { [Op.lt]: readBefore } },
                    { readAt: null, createdAt: { [Op.lt]: unreadBefore } }
                ]
            }
        })
    }
}
