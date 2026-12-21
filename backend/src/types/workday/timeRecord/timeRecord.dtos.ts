import { TimeRecordType } from "../../enums/workday/timeRecord.enums"

export type TCreateTimeRecordDto = {
    id: string
    type: TimeRecordType
    deviceTime: string
}

export type TGetTimeRecordsQueryDto = {
    from: string
    to: string
}
