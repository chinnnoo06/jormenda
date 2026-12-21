import { TimeRecordOrigin, TimeRecordStatus, TimeRecordType } from "../../enums/workday/timeRecord.enums"

export type TWorkdayState = 'none' | 'working' | 'on_break'

export type TSequenceChange = {
    recordId: string | null
    type: TimeRecordType
    localDate: string
    time: Date
}

export type TTimeRecordQuery = {
    id: string
    type: TimeRecordType
    serverTime: Date
    correctedTime: Date | null
    timeZone: string
    origin: TimeRecordOrigin
    status: TimeRecordStatus
}

export type TTimeRecordInRangeQuery = TTimeRecordQuery & {
    localDate: string
    voidedAt: Date | null
}

export type TOpenWorkdayToClose = {
    workerId: number
}

export type TLastTimeRecordRow = {
    workerId: number
    type: TimeRecordType
    serverTime: Date
    correctedTime: Date | null
    timeZone: string
    localDate: string
}
