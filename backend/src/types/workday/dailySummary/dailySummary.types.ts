import { DailySummaryStatus } from "../../enums/workday/dailySummary.enums"
import { WorkdayKind } from "../../enums/workdayType.enums"

export type TDailySummaryQuery = {
    localDate: string
    workedMinutes: number
    ordinaryMinutes: number
    doubleOvertimeMinutes: number
    tripleOvertimeMinutes: number
    breakMinutes: number
    paidBreakMinutes: number
    nightMinutes: number
    lateNightMinutes: number
    workdayTypeId: number
    maxDailyMinutes: number
    isRestDayWorked: boolean
    status: DailySummaryStatus
}

export type TWorkedDay = Pick<TDailySummaryQuery, 'localDate' | 'isRestDayWorked'>

export type TWeekSummaryDay = {
    localDate: string
    workedMinutes: number
    ordinaryMinutes: number
    doubleOvertimeMinutes: number
    tripleOvertimeMinutes: number
    breakMinutes: number
    paidBreakMinutes: number
    nightMinutes: number
    workdayKind: WorkdayKind | null
    maxDailyMinutes: number | null
    isRestDayWorked: boolean
    needsReview: boolean
    isOpen: boolean
}

// La incidencia vigente que cubre el día (nunca se enciman)
export type TDayIncident = {
    publicId: string
    type: string
}

export type TSummaryDay = TWeekSummaryDay & {
    incident: TDayIncident | null
}

export type TDailySummaryInCompanyQuery = Pick<TDailySummaryQuery,
    'localDate' | 'workedMinutes' | 'ordinaryMinutes' | 'doubleOvertimeMinutes' | 'tripleOvertimeMinutes' |
    'breakMinutes' | 'maxDailyMinutes' | 'isRestDayWorked' | 'status'> & {
    workerId: number
}

// SUM de PostgreSQL llega como texto (bigint)
export type TOvertimeByDateRow = {
    localDate: string
    doubleOvertimeMinutes: string
    tripleOvertimeMinutes: string
}
