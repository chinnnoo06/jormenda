import TimeRecord from "../../../models/workday/TimeRecord"
import { MexicoTimeZone } from "../../enums/company/company.enums"
import { CorrectionKind, CorrectionSource, CorrectionStatus } from "../../enums/workday/correction.enums"
import { TimeRecordType } from "../../enums/workday/timeRecord.enums"

export type TCorrectionTarget = {
    kind: CorrectionKind
    record: TimeRecord | null
    recordType: TimeRecordType
    localDate: string
    timeZone: MexicoTimeZone
    previousTime: Date | null
}

export type TCorrectionsFilter = {
    companyId?: number
    workerId?: number
    status?: CorrectionStatus
    timeRecordId?: string
}

export type TCorrectionInListQuery = {
    id: number
    publicId: string
    kind: CorrectionKind
    source: CorrectionSource
    status: CorrectionStatus
    recordType: TimeRecordType
    localDate: string
    timeZone: string
    previousTime: Date | null
    requestedTime: Date | null
    appliedTime: Date | null
    requestedEndTime: Date | null
    appliedEndTime: Date | null
    note: string | null
    rejectionReason: string | null
    responseComment: string | null
    createdAt: Date
    resolvedAt: Date | null
    respondedAt: Date | null
    reason: { name: string }
    worker: { publicId: string, fullName: string }
}

export type TCorrectionInReportQuery = Omit<TCorrectionInListQuery, 'id' | 'publicId' | 'worker'>
