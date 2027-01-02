import Notification from "../../models/Notification"
import Company from "../../models/company/Company"
import Correction from "../../models/workday/Correction"
import Incident from "../../models/workday/Incident"
import { NotificationRecipient, NotificationType } from "../enums/notification.enums"
import { CorrectionKind, CorrectionStatus } from "../enums/workday/correction.enums"
import { TimeRecordType } from "../enums/workday/timeRecord.enums"

export type TNotifyInput = {
    recipientId: number
    companyId: Notification['companyId']
    type: Notification['type']
    data?: Notification['data']
    eventKey?: string
    workerId?: Notification['workerId']
    correctionId?: Notification['correctionId']
}

// Instancia (el job la guarda con save()) con la empresa siempre incluida
export type TPendingEmailNotification = Notification & {
    company: Pick<Company, 'tradeName'>
}

export type TNotificationCorrection = Pick<Correction, 'id' | 'companyId' | 'workerId'>

export type TNotificationIncident = Pick<Incident, 'id' | 'companyId' | 'workerId' | 'startDate' | 'endDate'>

export type TNotificationRecipientRef = {
    recipientType: NotificationRecipient
    recipientId: number
}

export type TNotificationInListQuery = {
    id: number
    publicId: string
    type: NotificationType
    data: Record<string, string | number | null>
    readAt: Date | null
    createdAt: Date
    worker: {
        publicId: string
        fullName: string
    } | null
    correction: {
        publicId: string
        kind: CorrectionKind
        recordType: TimeRecordType
        localDate: string
        status: CorrectionStatus
    } | null
}
