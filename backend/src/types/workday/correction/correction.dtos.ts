import { TCursorPaginationQueryParams } from "../../common.dtos"
import { CorrectionKind, CorrectionResponse, CorrectionStatus } from "../../enums/workday/correction.enums"
import { TimeRecordType } from "../../enums/workday/timeRecord.enums"

export type TCreateCorrectionDto = {
    kind: CorrectionKind
    timeRecordId?: string
    recordType?: TimeRecordType
    localDate?: string
    time?: string
    endTime?: string
    reasonId: number
    note?: string
}

export type TApproveCorrectionDto = {
    appliedTime?: string
    appliedEndTime?: string
}

export type TRejectCorrectionDto = {
    reason: string
}

export type TRespondCorrectionDto = {
    response: CorrectionResponse
    comment?: string
}

export type TGetCorrectionsQueryParams = TCursorPaginationQueryParams & {
    status?: CorrectionStatus
    timeRecordId?: string
}
