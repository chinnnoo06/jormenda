import { Transaction } from "sequelize"
import Notification from "../models/Notification"
import { ServiceStatus } from "../types/enums/company/company.enums"
import { CompanyEmail } from "../emails/CompanyEmail"
import { NotificationRepository } from "../repositories/Notification.repository"
import { OwnerRepository } from "../repositories/user/owner/Owner.repository"
import { NotificationEmailStatus, NotificationReadStatus, NotificationRecipient, NotificationType } from "../types/enums/notification.enums"
import { TNotificationCorrection, TNotificationIncident, TNotificationRecipientRef, TNotifyInput, TPendingEmailNotification } from "../types/notification/notification.types"
import { TServiceStatus } from "../types/company/servicePeriod/servicePeriod.types"
import { TEmailRecipient } from "../types/email.type"


const OWNER_EMAIL_TYPES = new Set<NotificationType>([
    NotificationType.COMPANY_APPROVED,
    NotificationType.COMPANY_REJECTED,
    NotificationType.COMPANY_SUSPENDED,
    NotificationType.COMPANY_REACTIVATED,
    NotificationType.SERVICE_EXPIRING_SOON,
    NotificationType.SERVICE_GRACE,
    NotificationType.SERVICE_EXPIRED,
    NotificationType.TRIAL_ENDED,
    NotificationType.TRIAL_LOCKED,
    NotificationType.LEGAL_VERSION_PUBLISHED
])

const NOTIFICATION_BY_SERVICE_STATUS: Partial<Record<ServiceStatus, NotificationType>> = {
    [ServiceStatus.EXPIRING_SOON]: NotificationType.SERVICE_EXPIRING_SOON,
    [ServiceStatus.GRACE]: NotificationType.SERVICE_GRACE,
    [ServiceStatus.EXPIRED]: NotificationType.SERVICE_EXPIRED,
    [ServiceStatus.TRIAL_READ_ONLY]: NotificationType.TRIAL_ENDED,
    [ServiceStatus.TRIAL_LOCKED]: NotificationType.TRIAL_LOCKED
}

const EMAIL_BATCH_SIZE = 50
const MAX_EMAIL_ATTEMPTS = 3
const READ_RETENTION_DAYS = 90
const UNREAD_RETENTION_DAYS = 180

export class NotificationService {

    // --- Dueño: su cuenta y su empresa (app y correo) ---

    static async notifyCompanyApproved(ownerId: number, companyId: number, transaction: Transaction) {
        return NotificationService.notifyOwner({
            recipientId: ownerId,
            companyId,
            type: NotificationType.COMPANY_APPROVED,
            eventKey: `${NotificationType.COMPANY_APPROVED}:${companyId}`
        }, transaction)
    }

    static async notifyCompanyRejected(ownerId: number, companyId: number, reason: string, transaction: Transaction) {
        return NotificationService.notifyOwner({
            recipientId: ownerId,
            companyId,
            type: NotificationType.COMPANY_REJECTED,
            data: { reason }
        }, transaction)
    }

    static async notifyCompanySuspended(ownerId: number, companyId: number, reason: string, transaction: Transaction) {
        return NotificationService.notifyOwner({
            recipientId: ownerId,
            companyId,
            type: NotificationType.COMPANY_SUSPENDED,
            data: { reason }
        }, transaction)
    }

    static async notifyCompanyReactivated(ownerId: number, companyId: number, transaction: Transaction) {
        return NotificationService.notifyOwner({
            recipientId: ownerId,
            companyId,
            type: NotificationType.COMPANY_REACTIVATED,
            data: {}
        }, transaction)
    }

    static async notifyServiceStatus(ownerId: number, companyId: number, service: TServiceStatus) {
        const type = NOTIFICATION_BY_SERVICE_STATUS[service.status]
        if (!type) return false

        return NotificationService.notifyOwner({
            recipientId: ownerId,
            companyId,
            type,
            data: type === NotificationType.SERVICE_GRACE || type === NotificationType.TRIAL_ENDED
                ? { endsOn: service.endsOn, graceEndsOn: service.graceEndsOn }
                : { endsOn: service.endsOn },
            eventKey: `${type}:${service.endsOn}`
        })
    }

    // Una por par de versiones vigentes: si el dueño tarda en aceptar, el job diario no la repite
    static async notifyLegalVersionPublished(ownerId: number, companyId: number, privacyNoticeId: number, termsOfServiceId: number) {
        return NotificationService.notifyOwner({
            recipientId: ownerId,
            companyId,
            type: NotificationType.LEGAL_VERSION_PUBLISHED,
            eventKey: `${NotificationType.LEGAL_VERSION_PUBLISHED}:${privacyNoticeId}:${termsOfServiceId}`
        })
    }

    // --- Dueño: sus trabajadores (solo app) ---

    static async notifyCorrectionRequested(correction: TNotificationCorrection, transaction: Transaction) {
        return NotificationService.notifyCompanyOwner(correction.companyId, {
            type: NotificationType.CORRECTION_REQUESTED,
            workerId: correction.workerId,
            correctionId: correction.id,
            eventKey: `${NotificationType.CORRECTION_REQUESTED}:${correction.id}`
        }, transaction)
    }

    static async notifyCorrectionDisputed(correction: TNotificationCorrection, transaction: Transaction) {
        return NotificationService.notifyCompanyOwner(correction.companyId, {
            type: NotificationType.CORRECTION_DISPUTED,
            workerId: correction.workerId,
            correctionId: correction.id,
            eventKey: `${NotificationType.CORRECTION_DISPUTED}:${correction.id}`
        }, transaction)
    }

    // Una por trabajador y semana: recalculateFrom corre en cada salida y corrección de la semana
    static async notifyOvertimeLimitExceeded(workerId: number, companyId: number, weekStartDate: string, transaction: Transaction) {
        return NotificationService.notifyCompanyOwner(companyId, {
            type: NotificationType.OVERTIME_LIMIT_EXCEEDED,
            workerId,
            data: { weekStartDate },
            eventKey: `${NotificationType.OVERTIME_LIMIT_EXCEEDED}:${workerId}:${weekStartDate}`
        }, transaction)
    }

    // --- Dueño y trabajador ---

    // La llave es la salida que creó el cierre: un mismo día puede tener dos jornadas cerradas solas
    static async notifyWorkdayAutoClosed(workerId: number, companyId: number, localDate: string, clockOutRecordId: string, transaction: Transaction) {
        const input = {
            companyId,
            type: NotificationType.WORKDAY_AUTO_CLOSED,
            workerId,
            data: { localDate },
            eventKey: `${NotificationType.WORKDAY_AUTO_CLOSED}:${clockOutRecordId}`
        }

        await NotificationService.notifyWorker({ ...input, recipientId: workerId }, transaction)
        await NotificationService.notifyCompanyOwner(companyId, input, transaction)
    }

    // --- Trabajador (solo app) ---

    static async notifyOwnerCorrection(correction: TNotificationCorrection, transaction: Transaction) {
        return NotificationService.notifyWorker({
            recipientId: correction.workerId,
            companyId: correction.companyId,
            type: NotificationType.OWNER_CORRECTION,
            workerId: correction.workerId,
            correctionId: correction.id,
            eventKey: `${NotificationType.OWNER_CORRECTION}:${correction.id}`
        }, transaction)
    }

    static async notifyCorrectionResolved(correction: TNotificationCorrection, transaction: Transaction) {
        return NotificationService.notifyWorker({
            recipientId: correction.workerId,
            companyId: correction.companyId,
            type: NotificationType.CORRECTION_RESOLVED,
            workerId: correction.workerId,
            correctionId: correction.id,
            eventKey: `${NotificationType.CORRECTION_RESOLVED}:${correction.id}`
        }, transaction)
    }

    static async notifyIncidentRegistered(incident: TNotificationIncident, incidentType: string, transaction: Transaction) {
        return NotificationService.notifyWorker({
            recipientId: incident.workerId,
            companyId: incident.companyId,
            type: NotificationType.INCIDENT_REGISTERED,
            workerId: incident.workerId,
            data: { incidentType, startDate: incident.startDate, endDate: incident.endDate },
            eventKey: `${NotificationType.INCIDENT_REGISTERED}:${incident.id}`
        }, transaction)
    }

    static async notifyIncidentVoided(incident: TNotificationIncident, incidentType: string | null, transaction: Transaction) {
        return NotificationService.notifyWorker({
            recipientId: incident.workerId,
            companyId: incident.companyId,
            type: NotificationType.INCIDENT_VOIDED,
            workerId: incident.workerId,
            data: { incidentType, startDate: incident.startDate, endDate: incident.endDate },
            eventKey: `${NotificationType.INCIDENT_VOIDED}:${incident.id}`
        }, transaction)
    }

    // --- Consultas ---

    static async getNotifications(recipient: TNotificationRecipientRef, status: NotificationReadStatus | undefined, limit: number, cursor?: number) {
        const [notificationsList, totalCount] = await Promise.all([
            NotificationRepository.getNotificationsQuery(recipient, status, limit + 1, cursor),
            NotificationRepository.countNotifications(recipient, status)
        ])

        const hasMore = notificationsList.length > limit

        const notifications = notificationsList.slice(0, limit)

        const nextCursor: number | null = hasMore ? notifications[notifications.length - 1].id : null

        const mappedNotifications = notifications.map(({ id, ...notification }) => notification)

        return {
            notifications: mappedNotifications,
            hasMore,
            nextCursor,
            totalCount
        }
    }

    static async getUnreadCount(recipient: TNotificationRecipientRef) {
        return NotificationRepository.countNotifications(recipient, NotificationReadStatus.UNREAD)
    }

    // --- Marcar como leídas ---

    // Ya leída: conserva cuándo se leyó y responde igual. Sin UPDATE condicional: si dos peticiones
    // se cruzan, readAt solo se mueve unos milisegundos
    static async markAsRead(notification: Notification) {
        if (notification.readAt) return

        notification.readAt = new Date()
        await notification.save()
    }

    static async markAllAsRead(recipient: TNotificationRecipientRef) {
        return NotificationRepository.markAllAsRead(recipient)
    }

    // --- Jobs ---

    static async sendPendingEmails() {
        const notifications = await NotificationRepository.findPendingEmails(EMAIL_BATCH_SIZE)
        if (notifications.length === 0) return { sent: 0, failed: 0 }

        const owners = await OwnerRepository.findEmailRecipientsByIds([...new Set(notifications.map(n => n.recipientId))])
        const ownerById = new Map(owners.map(owner => [owner.id, owner]))

        let sent = 0
        let failed = 0

        // Uno por uno para no saturar el SMTP
        for (const notification of notifications) {
            const owner = ownerById.get(notification.recipientId)

            // Ya la leyó en la app: el correo sobra
            if (notification.readAt) {
                notification.emailStatus = NotificationEmailStatus.SENT
                await notification.save()
                continue
            }

            if (!owner?.isActive) {
                notification.emailStatus = NotificationEmailStatus.FAILED
                await notification.save()
                failed++
                continue
            }

            try {
                await NotificationService.sendOwnerEmail(owner, notification)
                notification.emailStatus = NotificationEmailStatus.SENT
                await notification.save()
                sent++
            } catch (error) {
                console.error(`Correos de notificaciones: falló el envío de la notificación ${notification.id}`, error)
                notification.emailAttempts += 1
                if (notification.emailAttempts >= MAX_EMAIL_ATTEMPTS) notification.emailStatus = NotificationEmailStatus.FAILED
                await notification.save()
                failed++
            }
        }

        return { sent, failed }
    }

    static async cleanupOld() {
        const now = new Date()
        const daysAgo = (days: number) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000)

        return NotificationRepository.deleteOld(daysAgo(READ_RETENTION_DAYS), daysAgo(UNREAD_RETENTION_DAYS))
    }

    // --- Apoyo ---

    // Únicos que crean notificaciones; con transacción se unen a la del evento. Nunca mandan el correo:
    // dejan pending las del dueño que llevan correo y el job las manda. true = era nueva
    private static async notifyOwner(input: TNotifyInput, transaction?: Transaction) {
        return NotificationRepository.createIfNew({
            ...NotificationService.toCreationData(input),
            recipientType: NotificationRecipient.OWNER,
            emailStatus: OWNER_EMAIL_TYPES.has(input.type) ? NotificationEmailStatus.PENDING : NotificationEmailStatus.NONE
        }, transaction)
    }

    private static async notifyWorker(input: TNotifyInput, transaction?: Transaction) {
        return NotificationRepository.createIfNew({
            ...NotificationService.toCreationData(input),
            recipientType: NotificationRecipient.WORKER,
            emailStatus: NotificationEmailStatus.NONE
        }, transaction)
    }

    // Una empresa tiene un solo dueño (OwnerRepository.findByCompanyId)
    private static async notifyCompanyOwner(companyId: number, input: Omit<TNotifyInput, 'recipientId' | 'companyId'>, transaction?: Transaction) {
        const owner = await OwnerRepository.findByCompanyId(companyId)
        if (!owner) return false

        return NotificationService.notifyOwner({ ...input, recipientId: owner.id, companyId }, transaction)
    }

    private static toCreationData({ recipientId, companyId, type, data, eventKey, workerId, correctionId }: TNotifyInput) {
        return {
            recipientId,
            companyId,
            type,
            data: data ?? {},
            eventKey: eventKey ?? null,
            workerId: workerId ?? null,
            correctionId: correctionId ?? null
        }
    }

    private static async sendOwnerEmail(owner: TEmailRecipient, { type, data, company }: TPendingEmailNotification) {
        const companyName = company.tradeName

        switch (type) {
            case NotificationType.COMPANY_APPROVED:
                return CompanyEmail.sendCompanyApprovedEmail(owner, companyName)
            case NotificationType.COMPANY_REJECTED:
                return CompanyEmail.sendCompanyRejectedEmail(owner, companyName, String(data.reason))
            case NotificationType.COMPANY_SUSPENDED:
                return CompanyEmail.sendCompanySuspendedEmail(owner, companyName, String(data.reason))
            case NotificationType.COMPANY_REACTIVATED:
                return CompanyEmail.sendCompanyReactivatedEmail(owner, companyName)
            case NotificationType.SERVICE_EXPIRING_SOON:
                return CompanyEmail.sendServiceExpiringSoonEmail(owner, companyName, String(data.endsOn))
            case NotificationType.SERVICE_GRACE:
                return CompanyEmail.sendServiceGraceEmail(owner, companyName, String(data.endsOn), String(data.graceEndsOn))
            case NotificationType.SERVICE_EXPIRED:
                return CompanyEmail.sendServiceExpiredEmail(owner, companyName)
            case NotificationType.TRIAL_ENDED:
                return CompanyEmail.sendTrialEndedEmail(owner, companyName, String(data.graceEndsOn))
            case NotificationType.TRIAL_LOCKED:
                return CompanyEmail.sendTrialLockedEmail(owner, companyName)
            case NotificationType.LEGAL_VERSION_PUBLISHED:
                return CompanyEmail.sendLegalVersionPublishedEmail(owner)
            default:
                throw new Error(`La notificación ${type} no tiene correo`)
        }
    }
}
