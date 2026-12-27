import AnnualRule from "../../models/legal/AnnualRule"
import Warning from "../../models/legal/Warning"
import { AccountType } from "../enums/user/user.enums"
import { WarningKey, WarningSeverity } from "../enums/legal/warning.enums"
import { RecordObligationReason } from "../enums/legal/legal.enums"
import { WeekDay } from "../enums/common.enums"
import { TWorkerConditionQuery } from "../user/worker/workerCondition.types"
import { TClassifiedDay, TDayRules, TWeekLimits, TWorkdayTypeLimits, TWorkerWeek, TWorkerWeekDay } from "../workday/workdayCalculation.types"

export type TWarningDefinition = Pick<Warning, 'key' | 'severity' | 'workerTemplate' | 'ownerTemplate' | 'legalSource' | 'thresholdMinutes' | 'isActive'>

export type TWarningAudience = AccountType.OWNER | AccountType.WORKER

export type TWarningsCache = { definitions: Promise<TWarningDefinition[]>, loadedAt: number }

export type TLiveWarningsInput = {
    workerWeek: TWorkerWeek
    localDate: string
    nowMinute: number
    audience: TWarningAudience
}

export type TWarningThresholds = Partial<Record<WarningKey, number>>

export type TWarningHit = {
    key: WarningKey
    localDate: string | null
    values: Record<string, string>
}

export type TWarning = {
    key: WarningKey
    severity: WarningSeverity
    message: string
    legalSource: string | null
    localDate: string | null
}

export type TWeekWarningsInput = {
    days: TWarningDay[]
    limits: TWeekLimits
    rules: TWarningWeekRules
    includeProgress: boolean
    audience: TWarningAudience
    extraHits?: TWarningHit[]
    dailySalaryCents?: number | null
}

export type TPanelWarningsInput = {
    day: TWorkerWeekDay
    rules: AnnualRule
    nowMinute: number
}

// --- Día en vivo ---

export type TProjectionRules = Pick<TDayRules, 'nightStartMinute' | 'nightEndMinute' | 'nightWorkdayMinMinutes' | 'minorReducedDayMaxAge' | 'minorReducedDailyMaxMinutes'>

export type TProjectDailyLimitInput = {
    day: Pick<TClassifiedDay, 'workedMinutes' | 'nightMinutes' | 'maxDailyMinutes' | 'workdayKind' | 'age' | 'isOpen'>
    nowMinute: number
    rules: TProjectionRules
    workdayTypes: TWorkdayTypeLimits
}

export type TDetectLiveDayInput = TProjectDailyLimitInput & {
    day: Pick<TClassifiedDay, 'localDate' | 'isRestDayWorked'>
    thresholds: TWarningThresholds
}

// --- Semana ---

// Sale de calculateWorkerWeek (semana en curso) o de DailySummary (semana cerrada)
export type TWarningDay = {
    localDate: string
    workedMinutes: number
    maxDailyMinutes: number | null
    ordinaryMinutes: number
    doubleOvertimeMinutes: number
    tripleOvertimeMinutes: number
    lateNightMinutes: number
    age: number
    isRestDayWorked: boolean
    needsReview: boolean
    isOpen: boolean
    // Jornada reducida por lactancia vigente ese día (art. 170, fr. IV): su jornada esperada es el límite menos esto
    dailyReductionMinutes?: number
}

export type TWarningWeekRules = Pick<AnnualRule,
    'overtimeMaxDaysPerWeek' | 'dailyOvertimeMaxMinutes' | 'dailyTotalMaxMinutes' |
    'adultAge' | 'minorReducedDayMaxAge' | 'restDayWorkedExtraSalaries'
>

export type TDetectWeekInput = {
    days: TWarningDay[]
    limits: TWeekLimits
    rules: TWarningWeekRules
    includeProgress: boolean
    thresholds: TWarningThresholds
    dailySalaryCents?: number | null
}

// --- Embarazo y lactancia (solo para el dueño) ---

export type TDetectConditionDaysInput = {
    days: TWarningDay[]
    conditions: TWorkerConditionQuery[]
    rules: Pick<AnnualRule, 'lactationDailyReductionMinutes'>
    thresholds: TWarningThresholds
}

export type TDetectMissingRecordDaysInput = {
    days: Pick<TWarningDay, 'localDate' | 'workedMinutes' | 'isOpen'>[]
    today: string
    hireDate: string
    terminationDate: string | null
    restDay: WeekDay
    incidents: { startDate: string, endDate: string }[]
}

// --- Horario base ---

export type TScheduleRules = Pick<AnnualRule, 'nightStartMinute' | 'nightEndMinute' | 'nightWorkdayMinMinutes' | 'weeklyOrdinaryMaxMinutes' | 'workdaysPerRestDay'>

export type TDetectBaseScheduleInput = {
    startTime: string
    endTime: string
    year: number
    rules: TScheduleRules
    workdayTypes: TWorkdayTypeLimits
}

// --- Catálogo de avisos legales (dueño) ---

export type TLegalWarningQuery = Pick<Warning, 'key' | 'level' | 'condition' | 'severity' | 'description' | 'legalSource'>

export type TRecordObligation = {
    isRequired: boolean
    reason: RecordObligationReason
    requiredFrom: string | null
    activeWorkers: number
    message: string
    legalSource: string | null
    note: string
}
