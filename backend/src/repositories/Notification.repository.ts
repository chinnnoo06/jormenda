import { CreationAttributes, Op, Transaction } from "sequelize"
import Notification from "../models/Notification"
import Company from "../models/company/Company"
import Worker from "../models/user/worker/Worker"
import Correction from "../models/workday/Correction"
import { NotificationEmailStatus } from "../types/enums/notification.enums"
import { TNotificationInListQuery, TNotificationRecipientRef, TPendingEmailNotification } from "../types/notification/notification.types"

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

    static async getNotificationsQuery(recipient: TNotificationRecipientRef, limit: number, cursor?: number): Promise<TNotificationInListQuery[]> {
        const notifications = await Notification.findAll({
            where: {
                ...recipient,
                ...(cursor ? { id: { [Op.lt]: cursor } } : {})
            },
            attributes: ['id', 'type', 'data', 'readAt', 'createdAt'],
            include: [
                { model: Worker, as: 'worker', attributes: ['publicId', 'fullName'] },
                { model: Correction, as: 'correction', attributes: ['publicId', 'kind', 'recordType', 'localDate', 'status'] }
            ],
            order: [['id', 'DESC']],
            limit
        })

        return notifications.map(notification => notification.get({ plain: true })) as unknown as TNotificationInListQuery[]
    }

    static async findByIdAndRecipient(id: Notification['id'], recipient: TNotificationRecipientRef) {
        return Notification.findOne({ where: { id, ...recipient } })
    }

    static async markAllAsRead(recipient: TNotificationRecipientRef) {
        const [affectedRows] = await Notification.update(
            { readAt: new Date() },
            { where: { ...recipient, readAt: null } }
        )
        return affectedRows
    }

    static async countUnread(recipient: TNotificationRecipientRef) {
        return Notification.count({ where: { ...recipient, readAt: null } })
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
