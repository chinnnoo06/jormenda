import { CorrectionKind, CorrectionSource, CorrectionStatus } from "../types/enums/workday/correction.enums"
import { TimeRecordOrigin, TimeRecordStatus, TimeRecordType } from "../types/enums/workday/timeRecord.enums"
import { WorkdayKind } from "../types/enums/workdayType.enums"
import { WarningSeverity } from "../types/enums/legal/warning.enums"
import { MexicoTimeZone } from "../types/enums/company/company.enums"
import { TCorrectionInReportQuery } from "../types/workday/correction/correction.types"
import { TActiveIncidentQuery } from "../types/workday/incident/incident.types"
import { TReportDay, TReportMark, TWorkerReport } from "../types/workday/report/report.types"
import { dateInTimeZone, formatDateOnlyLong, formatDateOnlyWithWeekDay, formatDuration, formatTimeInZone } from "../utils/date"
import { formatMoney } from "../utils/money"

export const REPORT_TITLE = "Reporte de jornada"

export const TIME_ZONE_LABELS: Record<MexicoTimeZone, string> = {
    [MexicoTimeZone.MEXICO_CITY]: "Centro (Ciudad de México)",
    [MexicoTimeZone.MONTERREY]: "Centro (Monterrey)",
    [MexicoTimeZone.MERIDA]: "Centro (Mérida)",
    [MexicoTimeZone.MATAMOROS]: "Centro (Matamoros)",
    [MexicoTimeZone.CANCUN]: "Sureste (Cancún)",
    [MexicoTimeZone.CHIHUAHUA]: "Centro (Chihuahua)",
    [MexicoTimeZone.CIUDAD_JUAREZ]: "Montaña (Ciudad Juárez)",
    [MexicoTimeZone.OJINAGA]: "Centro (Ojinaga)",
    [MexicoTimeZone.MAZATLAN]: "Pacífico (Mazatlán)",
    [MexicoTimeZone.BAHIA_BANDERAS]: "Centro (Bahía de Banderas)",
    [MexicoTimeZone.HERMOSILLO]: "Pacífico (Hermosillo)",
    [MexicoTimeZone.TIJUANA]: "Noroeste (Tijuana)",
}

export const timeZoneLabel = (timeZone: string) => TIME_ZONE_LABELS[timeZone as MexicoTimeZone] ?? timeZone

export const MARK_LABELS: Record<TimeRecordType, string> = {
    [TimeRecordType.CLOCK_IN]: "Entrada",
    [TimeRecordType.BREAK_START]: "Inicio de descanso",
    [TimeRecordType.BREAK_END]: "Fin de descanso",
    [TimeRecordType.CLOCK_OUT]: "Salida",
}

export const WORKDAY_KIND_LABELS: Record<WorkdayKind, string> = {
    [WorkdayKind.DAY]: "Diurna",
    [WorkdayKind.MIXED]: "Mixta",
    [WorkdayKind.NIGHT]: "Nocturna",
}

export const CORRECTION_KIND_LABELS: Record<CorrectionKind, string> = {
    [CorrectionKind.CHANGE_TIME]: "Cambiar hora",
    [CorrectionKind.ADD_RECORD]: "Agregar marca",
    [CorrectionKind.ADD_WORKDAY]: "Agregar jornada",
    [CorrectionKind.VOID_WORKDAY]: "Anular jornada",
}

export const CORRECTION_SOURCE_LABELS: Record<CorrectionSource, string> = {
    [CorrectionSource.WORKER_REQUEST]: "Solicitud del trabajador",
    [CorrectionSource.OWNER_CORRECTION]: "Corrección del patrón",
}

export const CORRECTION_STATUS_LABELS: Record<CorrectionStatus, string> = {
    [CorrectionStatus.PENDING]: "Pendiente",
    [CorrectionStatus.APPROVED]: "Aprobada",
    [CorrectionStatus.REJECTED]: "Rechazada",
    [CorrectionStatus.AWAITING_RESPONSE]: "Esperando respuesta del trabajador",
    [CorrectionStatus.ACCEPTED]: "Aceptada por el trabajador",
    [CorrectionStatus.DISPUTED]: "Impugnada (en desacuerdo)",
}

// En una jornada agregada la corrección guarda la entrada y la salida juntas
export const correctionMarkLabel = (correction: TCorrectionInReportQuery) =>
    correction.kind === CorrectionKind.ADD_WORKDAY ? "Entrada y salida"
        : correction.kind === CorrectionKind.VOID_WORKDAY ? "Jornada completa"
        : MARK_LABELS[correction.recordType]

export const SEVERITY_LABELS: Record<WarningSeverity, string> = {
    [WarningSeverity.INFO]: "Informativo",
    [WarningSeverity.WARNING]: "Atención",
    [WarningSeverity.CRITICAL]: "Grave",
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export const formatDayLabel = (localDate: string) => capitalize(formatDateOnlyWithWeekDay(localDate))

export const formatMinutes = (minutes: number) => minutes > 0 ? formatDuration(minutes) : "—"

// Hora en la zona del registro; "+1 día" si cae después de la fecha de su jornada (turno que cruza la medianoche), y el
// nombre de su zona si en la zona actual de la empresa sería otra hora (la empresa cambió de zona después)
export const formatMarkTime = (time: Date, timeZone: string, localDate: string, companyTimeZone: string) => {
    const text = formatTimeInZone(time, timeZone)
    const zone = text !== formatTimeInZone(time, companyTimeZone) ? ` hora ${timeZoneLabel(timeZone)}` : ""
    return `${text}${zone}${dateInTimeZone(time, timeZone) > localDate ? " (+1 día)" : ""}`
}

export const markNotes = (mark: TReportMark, localDate: string, companyTimeZone: string) => {
    const notes: string[] = []

    if (mark.isVoided) notes.push("anulada")
    if (mark.originalTime) notes.push(`corregida; original ${formatMarkTime(mark.originalTime, mark.timeZone, localDate, companyTimeZone)}`)
    if (mark.origin === TimeRecordOrigin.WORKER_REQUEST || mark.origin === TimeRecordOrigin.OWNER_CORRECTION) notes.push("agregada por corrección")
    if (mark.origin === TimeRecordOrigin.AUTO_CLOSE) notes.push("cierre automático")
    if (mark.status === TimeRecordStatus.NEEDS_REVIEW) notes.push("a revisar")
    if (mark.status === TimeRecordStatus.DISPUTED) notes.push("en desacuerdo")

    return notes
}

export const formatMark = (mark: TReportMark, localDate: string, companyTimeZone: string) => {
    const notes = markNotes(mark, localDate, companyTimeZone)
    return `${MARK_LABELS[mark.type]} ${formatMarkTime(mark.time, mark.timeZone, localDate, companyTimeZone)}${notes.length > 0 ? ` (${notes.join(", ")})` : ""}`
}

export const plural = (count: number, singular: string, pluralForm: string) => `${count} ${count === 1 ? singular : pluralForm}`

// Texto de la columna de marcas de un día sin marcas
export const emptyDayLabel = (day: TReportDay) => day.isRestDay ? "Día de descanso" : "Sin registros"

export const dayFlags = (day: TReportDay) => [
    day.incident ? `Incidencia: ${day.incident.type}` : null,
    day.isRestDayWorked ? "Descanso trabajado" : null,
    day.needsReview ? "A revisar" : null,
    day.isOpen ? "Jornada en curso" : null,
].filter(Boolean) as string[]

export const formatInstantDate = (date: Date, timeZone: string) => formatDateOnlyLong(dateInTimeZone(date, timeZone))

export const formatPeriod = ({ period }: Pick<TWorkerReport, 'period'>) => `Del ${formatDateOnlyLong(period.from)} al ${formatDateOnlyLong(period.to)}`

export const formatGeneratedAt = ({ generatedAt, company }: Pick<TWorkerReport, 'generatedAt' | 'company'>) =>
    `${formatDateOnlyLong(dateInTimeZone(generatedAt, company.timeZone))}, ${formatTimeInZone(generatedAt, company.timeZone)}`

export const formatWeekTitle = (startDate: string, endDate: string) =>
    `Semana del ${formatDateOnlyLong(startDate)} al ${formatDateOnlyLong(endDate)}`

const correctionTime = (time: Date | null, { timeZone, localDate }: TCorrectionInReportQuery, companyTimeZone: string) =>
    time ? formatMarkTime(time, timeZone, localDate, companyTimeZone) : null

export const correctionTimes = (correction: TCorrectionInReportQuery, companyTimeZone: string) => {
    const range = (start: Date | null, end: Date | null) => {
        const startText = correctionTime(start, correction, companyTimeZone)
        if (!startText) return null
        const endText = correctionTime(end, correction, companyTimeZone)
        return endText ? `${startText} a ${endText}` : startText
    }

    return {
        previous: correctionTime(correction.previousTime, correction, companyTimeZone),
        requested: range(correction.requestedTime, correction.requestedEndTime),
        applied: range(correction.appliedTime, correction.appliedEndTime),
    }
}

export const correctionNotes = (correction: TCorrectionInReportQuery) => [
    correction.note ? `Nota: ${correction.note}` : null,
    correction.rejectionReason ? `Motivo del rechazo: ${correction.rejectionReason}` : null,
    correction.responseComment ? `Comentario del trabajador: ${correction.responseComment}` : null,
].filter(Boolean) as string[]

export const money = (cents: number | null) => cents === null ? "—" : formatMoney(cents)

export const formatIncidentPeriod = ({ startDate, endDate }: Pick<TActiveIncidentQuery, 'startDate' | 'endDate'>) =>
    startDate === endDate ? formatDayLabel(startDate) : `Del ${formatDateOnlyLong(startDate)} al ${formatDateOnlyLong(endDate)}`
