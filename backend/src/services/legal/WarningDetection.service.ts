import { WeekDay } from "../../types/enums/common.enums"
import { AccountType } from "../../types/enums/user/user.enums"
import { LactationModality, WorkerConditionType } from "../../types/enums/user/worker.enums"
import { WarningKey, WarningSeverity } from "../../types/enums/legal/warning.enums"
import { WorkdayKind } from "../../types/enums/workdayType.enums"
import {
    TDetectBaseScheduleInput, TDetectConditionDaysInput, TDetectLiveDayInput, TDetectMissingRecordDaysInput, TDetectWeekInput, TProjectDailyLimitInput,
    TWarning, TWarningAudience, TWarningDefinition, TWarningHit, TWarningThresholds
} from "../../types/legal/warning.types"
import { addDays, formatDateOnlyWithWeekDay, formatDuration, weekDayOf } from "../../utils/date"
import { formatMoney } from "../../utils/money"

const DAY_MINUTES = 24 * 60

const SEVERITY_ORDER: Record<WarningSeverity, number> = {
    [WarningSeverity.CRITICAL]: 0,
    [WarningSeverity.WARNING]: 1,
    [WarningSeverity.INFO]: 2,
}

export class WarningDetectionService {

    // --- Día en vivo ---

    // Con la jornada abierta, el límite es el del tipo proyectado: si sigue trabajando desde ahora, el del tipo
    // en que caería al llegar a él (el escenario más estricto). Avanza minuto a minuto con aritmética, sin Intl:
    // un cambio de horario a mitad de la jornada no se considera (es una estimación para avisar antes)
    static projectDailyLimit(input: TProjectDailyLimitInput) {
        const { day, nowMinute, rules, workdayTypes } = input

        if (!day.isOpen) {
            return { kind: day.workdayKind, limit: day.maxDailyMinutes, minutesLeft: Math.max(0, day.maxDailyMinutes - day.workedMinutes) }
        }

        const kindFor = (nightMinutes: number) => nightMinutes === 0
            ? WorkdayKind.DAY
            : nightMinutes < rules.nightWorkdayMinMinutes ? WorkdayKind.MIXED : WorkdayKind.NIGHT

        const limitFor = (kind: WorkdayKind) => {
            const typeLimit = workdayTypes[kind].maxDailyMinutes
            return day.age < rules.minorReducedDayMaxAge ? Math.min(typeLimit, rules.minorReducedDailyMaxMinutes) : typeLimit
        }

        const start = Math.floor(nowMinute)
        let worked = day.workedMinutes
        let night = day.nightMinutes

        for (let step = 0; step <= DAY_MINUTES; step++) {
            const kind = kindFor(night)
            const limit = limitFor(kind)
            if (worked >= limit) return { kind, limit, minutesLeft: step }

            if (WarningDetectionService.isInBand((start + step) % DAY_MINUTES, rules.nightStartMinute, rules.nightEndMinute)) night++
            worked++
        }

        const kind = kindFor(night)
        return { kind, limit: limitFor(kind), minutesLeft: DAY_MINUTES }
    }

    static detectLiveDay(input: TDetectLiveDayInput): TWarningHit[] {
        const { day, thresholds } = input

        if (!day.isOpen || day.isRestDayWorked) return []

        const { limit, minutesLeft } = WarningDetectionService.projectDailyLimit(input)
        const values = { date: formatDateOnlyWithWeekDay(day.localDate), limit: formatDuration(limit) }

        if (minutesLeft === 0) {
            return [{ key: WarningKey.DAILY_LIMIT_REACHED, localDate: day.localDate, values }]
        }

        const threshold = thresholds[WarningKey.DAILY_LIMIT_NEAR]

        if (threshold != null && minutesLeft <= threshold) {
            return [{ key: WarningKey.DAILY_LIMIT_NEAR, localDate: day.localDate, values: { ...values, remaining: formatDuration(minutesLeft) } }]
        }

        return []
    }

    // --- Semana ---

    // Recibe los minutos ya repartidos (calculateWeek o DailySummary) y vuelve a sumar lo de la semana, para que
    // sirva igual con la semana en curso que con una cerrada. `includeProgress` agrega los "te acercas" y
    // "llegaste", que solo tienen sentido mientras la semana sigue
    static detectWeek(input: TDetectWeekInput): TWarningHit[] {
        const { days, limits, rules, includeProgress, thresholds, dailySalaryCents = null } = input

        // Costo del descanso trabajado (solo con salario capturado; solo lo usa la plantilla del dueño)
        const restDayWorkedCost = dailySalaryCents === null
            ? ""
            : ` (${formatMoney(dailySalaryCents * rules.restDayWorkedExtraSalaries)})`

        const hits: TWarningHit[] = []
        let ordinary = 0
        let adultOvertime = 0
        let totalOvertime = 0
        let overtimeDays = 0

        for (const day of days) {
            const overtime = day.doubleOvertimeMinutes + day.tripleOvertimeMinutes
            const isMinor = day.age < rules.adultAge

            ordinary += day.ordinaryMinutes
            totalOvertime += overtime
            if (!isMinor) adultOvertime += overtime
            // Tolerancia (umbral del aviso): unos minutos de extra en un día no cuentan como "día con extra" para el
            // aviso; el cálculo y el pago sí los cuentan
            if (overtime > (thresholds[WarningKey.OVERTIME_DAYS_EXCEEDED] ?? 0)) overtimeDays++

            const date = formatDateOnlyWithWeekDay(day.localDate)
            const worked = formatDuration(day.workedMinutes)
            const push = (key: WarningKey, values: Record<string, string> = {}) =>
                hits.push({ key, localDate: day.localDate, values: { date, ...values } })

            if (day.needsReview) push(WarningKey.NEEDS_REVIEW)

            if (day.workedMinutes === 0) continue

            const maxDaily = day.maxDailyMinutes
            const exceedsDailyLimit = maxDaily != null && day.workedMinutes > maxDaily

            if (day.isRestDayWorked) {
                push(WarningKey.REST_DAY_WORKED, { extraSalaries: String(rules.restDayWorkedExtraSalaries), extraCost: restDayWorkedCost })

                if (exceedsDailyLimit) push(WarningKey.REST_DAY_WORKED_OVER_LIMIT, { worked, limit: formatDuration(maxDaily) })
            } else {
                if (overtime > rules.dailyOvertimeMaxMinutes) {
                    push(WarningKey.DAILY_OVERTIME_EXCEEDED, { overtime: formatDuration(overtime), limit: formatDuration(rules.dailyOvertimeMaxMinutes) })
                }

                // Tolerancia (umbral del aviso): unos minutos menos no lo disparan
                const tolerance = thresholds[WarningKey.INCOMPLETE_DAY] ?? 0
                const expected = maxDaily != null ? maxDaily - (day.dailyReductionMinutes ?? 0) : null
                if (!day.isOpen && !day.needsReview && expected != null && day.workedMinutes < expected - tolerance) {
                    push(WarningKey.INCOMPLETE_DAY, { worked, limit: formatDuration(expected) })
                }
            }

            if (day.workedMinutes > rules.dailyTotalMaxMinutes) {
                push(WarningKey.DAILY_TOTAL_EXCEEDED, { worked, limit: formatDuration(rules.dailyTotalMaxMinutes) })
            }

            if (isMinor) {
                if (overtime > (thresholds[WarningKey.MINOR_OVERTIME] ?? 0)) push(WarningKey.MINOR_OVERTIME, { overtime: formatDuration(overtime) })

                if (weekDayOf(day.localDate) === WeekDay.SUNDAY) push(WarningKey.MINOR_SUNDAY)

                if (day.lateNightMinutes > 0) push(WarningKey.MINOR_LATE_NIGHT, { lateNight: formatDuration(day.lateNightMinutes) })

                if (day.age < rules.minorReducedDayMaxAge && exceedsDailyLimit) {
                    push(WarningKey.MINOR_UNDER_16_DAILY_LIMIT, { worked, limit: formatDuration(maxDaily) })
                }
            }
        }

        const pushWeek = (key: WarningKey, values: Record<string, string>) => hits.push({ key, localDate: null, values })

        if (includeProgress) {
            const ordinaryLeft = limits.weeklyOrdinaryMaxMinutes - ordinary
            const ordinaryThreshold = thresholds[WarningKey.WEEKLY_LIMIT_NEAR]
            const ordinaryLimit = formatDuration(limits.weeklyOrdinaryMaxMinutes)

            if (ordinaryLeft <= 0) {
                pushWeek(WarningKey.WEEKLY_LIMIT_REACHED, { limit: ordinaryLimit })
            } else if (ordinaryThreshold != null && ordinaryLeft <= ordinaryThreshold) {
                pushWeek(WarningKey.WEEKLY_LIMIT_NEAR, { remaining: formatDuration(ordinaryLeft), limit: ordinaryLimit })
            }

            const doubleLeft = limits.weeklyDoubleOvertimeMaxMinutes - adultOvertime
            const doubleThreshold = thresholds[WarningKey.DOUBLE_OVERTIME_NEAR]

            if (adultOvertime > 0 && doubleLeft >= 0 && doubleThreshold != null && doubleLeft <= doubleThreshold) {
                pushWeek(WarningKey.DOUBLE_OVERTIME_NEAR, {
                    overtime: formatDuration(adultOvertime),
                    remaining: formatDuration(doubleLeft),
                    limit: formatDuration(limits.weeklyDoubleOvertimeMaxMinutes),
                })
            }
        }

        const allowedOvertime = limits.weeklyDoubleOvertimeMaxMinutes + limits.weeklyTripleOvertimeMaxMinutes

        // El aviso fuerte reemplaza al de dobles: ya lo incluye
        if (totalOvertime > allowedOvertime) {
            pushWeek(WarningKey.ALLOWED_OVERTIME_EXCEEDED, { overtime: formatDuration(totalOvertime), limit: formatDuration(allowedOvertime) })
        } else if (adultOvertime > limits.weeklyDoubleOvertimeMaxMinutes) {
            pushWeek(WarningKey.DOUBLE_OVERTIME_EXCEEDED, { limit: formatDuration(limits.weeklyDoubleOvertimeMaxMinutes) })
        }

        if (overtimeDays > rules.overtimeMaxDaysPerWeek) {
            pushWeek(WarningKey.OVERTIME_DAYS_EXCEEDED, { days: String(overtimeDays), limit: String(rules.overtimeMaxDaysPerWeek) })
        }

        return hits
    }

    // --- Descanso (solo para el dueño) ---

    // Racha de días con minutos trabajados que termina en `referenceDate` o, si ese día todavía no trabaja, el anterior
    static detectConsecutiveWorkdays(workedDates: string[], referenceDate: string, alertDays: number): TWarningHit[] {
        const worked = new Set(workedDates)

        let date = worked.has(referenceDate) ? referenceDate : addDays(referenceDate, -1)
        let streak = 0

        while (worked.has(date)) {
            streak++
            date = addDays(date, -1)
        }

        return streak >= alertDays
            ? [{ key: WarningKey.CONSECUTIVE_WORKDAYS, localDate: null, values: { days: String(streak) } }]
            : []
    }

    // De la semana más reciente a la más antigua. Quien llama no incluye una semana cuyo día de descanso
    // todavía no llega: cortaría la racha sin que el trabajador haya descansado
    static detectFrequentRestDayWorked(restDayWorkedByWeek: boolean[], alertWeeks: number): TWarningHit[] {
        const firstRested = restDayWorkedByWeek.indexOf(false)
        const streak = firstRested === -1 ? restDayWorkedByWeek.length : firstRested

        return streak >= alertWeeks
            ? [{ key: WarningKey.FREQUENT_REST_DAY_WORKED, localDate: null, values: { weeks: String(streak) } }]
            : []
    }

    // --- Embarazo y lactancia (solo para el dueño) ---

    // Art. 166: horas extra y trabajo después de las 22:00 solo están prohibidos si ponen en riesgo su salud o la del
    // producto (la app no lo sabe: el texto lo deja condicional). Art. 170, fr. IV: con la jornada reducida por
    // lactancia, el límite del día baja `lactationDailyReductionMinutes`. `lateNightMinutes` cuenta desde las 22:00
    static detectConditionDays(input: TDetectConditionDaysInput): TWarningHit[] {
        const { days, conditions, rules, thresholds } = input

        const hits: TWarningHit[] = []

        for (const day of days) {
            if (day.workedMinutes === 0) continue

            const condition = conditions.find(item =>
                item.startDate <= day.localDate && (item.endDate === null || item.endDate >= day.localDate)
            )
            if (!condition) continue

            const isPregnancy = condition.type === WorkerConditionType.PREGNANCY
            const overtime = day.doubleOvertimeMinutes + day.tripleOvertimeMinutes
            const push = (key: WarningKey, values: Record<string, string>) =>
                hits.push({ key, localDate: day.localDate, values: { date: formatDateOnlyWithWeekDay(day.localDate), ...values } })

            const overtimeKey = isPregnancy ? WarningKey.PREGNANCY_OVERTIME : WarningKey.LACTATION_OVERTIME
            if (overtime > (thresholds[overtimeKey] ?? 0)) {
                push(overtimeKey, { overtime: formatDuration(overtime) })
            }

            if (day.lateNightMinutes > 0) {
                push(isPregnancy ? WarningKey.PREGNANCY_LATE_NIGHT : WarningKey.LACTATION_LATE_NIGHT, { lateNight: formatDuration(day.lateNightMinutes) })
            }

            if (condition.modality === LactationModality.REDUCED_HOUR && day.maxDailyMinutes != null) {
                const reducedLimit = day.maxDailyMinutes - rules.lactationDailyReductionMinutes

                if (day.workedMinutes > reducedLimit + (thresholds[WarningKey.LACTATION_REDUCED_HOUR] ?? 0)) {
                    push(WarningKey.LACTATION_REDUCED_HOUR, { worked: formatDuration(day.workedMinutes), limit: formatDuration(reducedLimit) })
                }
            }
        }

        return hits
    }

    // Días que ya terminaron, sin marcas, con el trabajador dado de alta, que no son su descanso ni tienen incidencia
    static detectMissingRecordDays(input: TDetectMissingRecordDaysInput): TWarningHit[] {
        const { days, today, hireDate, terminationDate, restDay, incidents } = input

        return days
            .filter(day =>
                day.localDate < today &&
                day.localDate >= hireDate &&
                (terminationDate === null || day.localDate <= terminationDate) &&
                day.workedMinutes === 0 &&
                !day.isOpen &&
                weekDayOf(day.localDate) !== restDay &&
                !incidents.some(incident => incident.startDate <= day.localDate && incident.endDate >= day.localDate)
            )
            .map(day => ({
                key: WarningKey.MISSING_RECORD_DAY,
                localDate: day.localDate,
                values: { date: formatDateOnlyWithWeekDay(day.localDate) }
            }))
    }

    // --- Horario base ---

    // Estimación al dar de alta o editar: el horario pactado todos los días laborables (6 por cada descanso),
    // con el límite diario del tipo que le tocaría y el tope semanal del año
    static detectBaseSchedule(input: TDetectBaseScheduleInput): TWarningHit[] {
        const { startTime, endTime, year, rules, workdayTypes } = input

        const start = WarningDetectionService.minuteOfTime(startTime)
        const end = WarningDetectionService.minuteOfTime(endTime)
        const daily = (end - start + DAY_MINUTES) % DAY_MINUTES || DAY_MINUTES

        let night = 0
        for (let minute = 0; minute < daily; minute++) {
            if (WarningDetectionService.isInBand((start + minute) % DAY_MINUTES, rules.nightStartMinute, rules.nightEndMinute)) night++
        }

        const kind = night === 0 ? WorkdayKind.DAY : night < rules.nightWorkdayMinMinutes ? WorkdayKind.MIXED : WorkdayKind.NIGHT
        const days = rules.workdaysPerRestDay
        const weekly = daily * days
        const ordinary = Math.min(Math.min(daily, workdayTypes[kind].maxDailyMinutes) * days, rules.weeklyOrdinaryMaxMinutes)
        const overtime = weekly - ordinary

        if (overtime <= 0) return []

        return [{
            key: WarningKey.BASE_SCHEDULE_OVERTIME,
            localDate: null,
            values: {
                daily: formatDuration(daily),
                days: String(days),
                weekly: formatDuration(weekly),
                overtime: formatDuration(overtime),
                year: String(year),
            }
        }]
    }

    // --- Mensajes ---

    static thresholdsFrom(definitions: TWarningDefinition[]): TWarningThresholds {
        const thresholds: TWarningThresholds = {}

        for (const definition of definitions) {
            if (definition.isActive && definition.thresholdMinutes != null) {
                thresholds[definition.key as WarningKey] = definition.thresholdMinutes
            }
        }

        return thresholds
    }

    // Llena la plantilla de esa cuenta; un aviso inactivo, sin fila o sin plantilla para esa cuenta no sale.
    // Orden: los más graves primero y, dentro de cada gravedad, los de la semana antes que los de cada día
    static render(hits: TWarningHit[], definitions: TWarningDefinition[], audience: TWarningAudience): TWarning[] {
        const byKey = new Map(definitions.map(definition => [definition.key, definition]))

        const warnings: TWarning[] = []

        for (const hit of hits) {
            const definition = byKey.get(hit.key)
            if (!definition?.isActive) continue

            const template = audience === AccountType.OWNER ? definition.ownerTemplate : definition.workerTemplate
            if (!template) continue

            warnings.push({
                key: hit.key,
                severity: definition.severity,
                message: template.replace(/\{(\w+)\}/g, (match, name: string) => hit.values[name] ?? match),
                legalSource: definition.legalSource,
                localDate: hit.localDate,
            })
        }

        return warnings.sort((a, b) =>
            SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] || (a.localDate ?? '').localeCompare(b.localDate ?? '')
        )
    }

    private static isInBand(minute: number, bandStart: number, bandEnd: number) {
        return bandStart > bandEnd
            ? minute >= bandStart || minute < bandEnd
            : minute >= bandStart && minute < bandEnd
    }

    private static minuteOfTime(time: string) {
        const [hours, minutes] = time.split(":").map(Number)
        return hours * 60 + minutes
    }

}
