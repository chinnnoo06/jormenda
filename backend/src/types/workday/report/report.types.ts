import Worker from "../../../models/user/worker/Worker"
import { TimeRecordOrigin, TimeRecordStatus, TimeRecordType } from "../../enums/workday/timeRecord.enums"
import { TWarning, TWarningAudience } from "../../legal/warning.types"
import { TCorrectionInReportQuery } from "../correction/correction.types"
import { TSummaryDay } from "../dailySummary/dailySummary.types"
import { TActiveIncidentQuery } from "../incident/incident.types"
import { TPayEstimate } from "../weeklySalary/weeklySalary.types"
import { TWeekLimits, TWeekRange, TWeekResult } from "../workdayCalculation.types"

// originalTime: la hora con la que se marcó, si una corrección la cambió (las marcas agregadas por corrección no tienen)
export type TReportMark = {
    type: TimeRecordType
    time: Date
    originalTime: Date | null
    timeZone: string
    origin: TimeRecordOrigin
    status: TimeRecordStatus
    isVoided: boolean
}

// isRestDay: el día de descanso del trabajador (su restDay actual), para distinguir un día sin marcas de una falta
export type TReportDay = TSummaryDay & {
    marks: TReportMark[]
    isRestDay: boolean
}

export type TReportWeek = {
    week: TWeekRange & { isCurrent: boolean }
    days: TReportDay[]
    limits: TWeekLimits
    totals: TWeekResult['totals']
    overtimeDays: number
    warnings: TWarning[]
    pay: TPayEstimate | null
}

export type TWorkerReport = {
    audience: TWarningAudience
    company: { legalName: string, rfc: string, tradeName: string | null, timeZone: string }
    worker: { fullName: string, employeeNumber: string | null, curp: string, position: string | null }
    period: { from: string, to: string }
    generatedAt: Date
    weeks: TReportWeek[]
    corrections: TCorrectionInReportQuery[]
    incidents: TActiveIncidentQuery[]
}

export type TReportWorker = Pick<Worker, 'id' | 'fullName' | 'employeeNumber' | 'curp' | 'position' | 'restDay' | 'hireDate' | 'terminationDate'>

export type TEmploymentRange = {
    firstDay: string
    lastDay: string
    employedUntil: string
}

// Varios trabajadores (solo el dueño): un reporte por trabajador, mismos datos de la empresa
export type TWorkersReport = Pick<TWorkerReport, 'company' | 'period' | 'generatedAt'> & {
    reports: TWorkerReport[]
}

export type TReportFile = {
    buffer: Buffer
    contentType: string
    extension: string
}
