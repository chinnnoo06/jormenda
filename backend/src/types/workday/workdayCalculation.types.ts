import AnnualRule from "../../models/legal/AnnualRule"
import { WeekDay } from "../enums/common.enums"
import { WorkdayKind } from "../enums/workdayType.enums"
import { TTimeRecordQuery } from "./timeRecord/timeRecord.types"

export type TCalcTimeRecord = Pick<TTimeRecordQuery, 'type' | 'serverTime' | 'correctedTime' | 'timeZone'>

export type TDayRules = Pick<AnnualRule,
    'nightStartMinute' | 'nightEndMinute' | 'nightWorkdayMinMinutes' |
    'adultAge' | 'minorReducedDayMaxAge' | 'minorReducedDailyMaxMinutes' | 'minorNightStartMinute' | 'paidBreakMaxMinutes' | 'paidBreakToleranceMinutes'
>

export type TWorkdayTypeLimits = Record<WorkdayKind, { id: number, maxDailyMinutes: number }>

export type TClassifyDayInput = {
    localDate: string
    records: TCalcTimeRecord[]
    now: Date
    worker: { birthDate: string, restDay: WeekDay }
    rules: TDayRules
    workdayTypes: TWorkdayTypeLimits
}

export type TClassifiedDay = {
    localDate: string
    workedMinutes: number
    breakMinutes: number
    paidBreakMinutes: number
    nightMinutes: number
    lateNightMinutes: number
    workdayKind: WorkdayKind
    workdayTypeId: number
    maxDailyMinutes: number
    age: number
    isMinor: boolean
    isRestDayWorked: boolean
    isSunday: boolean
    isOpen: boolean
}

export type TTimeInterval = { start: Date, end: Date, timeZone: string }

export type TWorkdayRules = {
    annualRules: AnnualRule[]
    workdayTypes: TWorkdayTypeLimits
}

export type TWorkdayRulesCache = { rules: Promise<TWorkdayRules>, loadedAt: number }

// --- Semana ---

export type TWeekRules = Pick<AnnualRule,
    'weeklyOrdinaryMaxMinutes' | 'weeklyDoubleOvertimeMaxMinutes' | 'weeklyTripleOvertimeMaxMinutes' |
    'overtimeMaxDaysPerWeek' | 'dailyOvertimeMaxMinutes' | 'dailyTotalMaxMinutes'
>

export type TWeekDayInput = Pick<TClassifiedDay, 'localDate' | 'workedMinutes' | 'maxDailyMinutes' | 'isRestDayWorked' | 'isMinor'> & {
    needsReview: boolean
}

export type TCalculateWeekInput = {
    days: TWeekDayInput[]
    rules: TWeekRules
    weekLengthDays: number
}

export type TWeekDayResult = {
    localDate: string
    ordinaryMinutes: number
    doubleOvertimeMinutes: number
    tripleOvertimeMinutes: number
    exceedsDailyLimit: boolean
    exceedsDailyOvertime: boolean
    exceedsDailyTotal: boolean
    hasMinorOvertime: boolean
    isRestDayWorked: boolean
    needsReview: boolean
}

export type TWeekResult = {
    days: TWeekDayResult[]
    limits: TWeekLimits
    totals: {
        workedMinutes: number
        ordinaryMinutes: number
        doubleOvertimeMinutes: number
        tripleOvertimeMinutes: number
        restDayWorkedMinutes: number
    }
    overtimeDays: number
    exceedsDoubleOvertime: boolean
    exceedsAllowedOvertime: boolean
    exceedsOvertimeDays: boolean
}

export type TWeekStartRow = { weekStartDay: WeekDay, effectiveFrom: string }

export type TWeekRange = {
    startDate: string
    endDate: string
    lengthDays: number
}

export type TWorkerWeekDay = TClassifiedDay & { needsReview: boolean }

export type TWorkerWeek = {
    week: TWeekRange
    days: TWorkerWeekDay[]
    result: TWeekResult
    rules: AnnualRule
    restDay: WeekDay
}

export type TWeekLimits = Pick<AnnualRule, 'weeklyOrdinaryMaxMinutes' | 'weeklyDoubleOvertimeMaxMinutes' | 'weeklyTripleOvertimeMaxMinutes'>
