import { TimeRecordType, WorkdayState } from "../../enums/workday/timeRecord.enums"
import { TCursorPaginationQueryParams } from "../../common.dtos"

export type TCreateTimeRecordDto = {
    id: string
    type: TimeRecordType
    deviceTime: string
}

export type TGetTimeRecordsQueryDto = {
    from: string
    to: string
}

export type TGetWorkersTodayQueryParams = TCursorPaginationQueryParams & {
    state?: WorkdayState
    search?: string
}
