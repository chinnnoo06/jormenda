import { TimeRecordType } from "../../types/enums/workday/timeRecord.enums";
import { WeekDay } from "../../types/enums/common.enums";
import { WorkdayKind } from "../../types/enums/workdayType.enums";
import { TCalcTimeRecord, TCalculateWeekInput, TClassifiedDay, TClassifyDayInput, TTimeInterval, TWeekDayResult, TWeekLimits, TWeekRange, TWeekResult, TWeekStartRow } from "../../types/workday/workdayCalculation.types";
import { addDays, ageOn, daysBetween, localMinuteOfDay, nextDateOnWeekDay, weekDayOf } from "../../utils/date";

const MINUTE_MS = 60 * 1000
const DAY_MINUTES = 24 * 60

const MAX_STEP_MINUTES = 60

export class WorkdayCalculationService {

    static classifyDay(input: TClassifyDayInput): TClassifiedDay {
        const { localDate, records, now, worker, rules, workdayTypes } = input

        // En el orden de su hora efectiva (una marca agregada por corrección puede venir después en la lista)
        const ordered = [...records].sort((a, b) => (a.correctedTime ?? a.serverTime).getTime() - (b.correctedTime ?? b.serverTime).getTime())

        const { work, restByWorkday, isOpen } = WorkdayCalculationService.buildIntervals(ordered, now)

        // Jornada continua: si los descansos de una jornada suman `paidBreakMaxMinutes` (más la tolerancia) o menos,
        // cuentan como tiempo trabajado (también para la franja nocturna); si suman más, es discontinua y no cuentan
        const paidBreakLimit = rules.paidBreakMaxMinutes + rules.paidBreakToleranceMinutes
        const paidRest = restByWorkday
            .filter(rest => WorkdayCalculationService.totalMinutes(rest) <= paidBreakLimit)
            .flat()
        const counted = [...work, ...paidRest]

        const workedMinutes = WorkdayCalculationService.totalMinutes(counted)
        const breakMinutes = WorkdayCalculationService.totalMinutes(restByWorkday.flat())
        const paidBreakMinutes = WorkdayCalculationService.totalMinutes(paidRest)

        // Las pausas de lactancia no se marcan como descanso: ya vienen dentro de `work`
        const nightMinutes = WorkdayCalculationService.minutesInBand(counted, rules.nightStartMinute, rules.nightEndMinute)
        const lateNightMinutes = WorkdayCalculationService.minutesInBand(counted, rules.minorNightStartMinute, rules.nightEndMinute)

        const workdayKind = nightMinutes === 0
            ? WorkdayKind.DAY
            : nightMinutes < rules.nightWorkdayMinMinutes ? WorkdayKind.MIXED : WorkdayKind.NIGHT

        const age = ageOn(worker.birthDate, localDate)
        const typeLimit = workdayTypes[workdayKind].maxDailyMinutes

        const maxDailyMinutes = age < rules.minorReducedDayMaxAge
            ? Math.min(typeLimit, rules.minorReducedDailyMaxMinutes)
            : typeLimit

        const weekDay = weekDayOf(localDate)

        return {
            localDate,
            workedMinutes,
            breakMinutes,
            paidBreakMinutes,
            nightMinutes,
            lateNightMinutes,
            workdayKind,
            workdayTypeId: workdayTypes[workdayKind].id,
            maxDailyMinutes,
            age,
            isMinor: age < rules.adultAge,
            isRestDayWorked: workedMinutes > 0 && weekDay === worker.restDay,
            isSunday: weekDay === WeekDay.SUNDAY,
            isOpen
        }
    }

    // Semana de la empresa que contiene `localDate`, con el historial de inicio de semana (CompanyWeekStart).
    // Inicio = el último día de inicio vigente que cae en esa fecha o antes. Fin = inicio + 6, salvo que antes
    // entre en vigor otro inicio de semana: entonces la semana se corta un día antes (semana corta de transición)
    static resolveWeek(localDate: string, weekStarts: TWeekStartRow[]): TWeekRange {
        if (weekStarts.length === 0) throw new Error("La empresa no tiene día de inicio de semana")

        const sorted = [...weekStarts].sort((a, b) => a.effectiveFrom.localeCompare(b.effectiveFrom))

        // El vigente en esa fecha; antes de la primera fila (no debería haber registros) se usa la primera
        const current = [...sorted].reverse().find(row => row.effectiveFrom <= localDate) ?? sorted[0]
        // El cambio siguiente, sin contar el propio vigente (antes de la primera fila, el vigente es esa misma)
        const next = sorted.find(row => row.effectiveFrom > localDate && row.effectiveFrom > current.effectiveFrom)

        const startDate = nextDateOnWeekDay(addDays(localDate, -6), current.weekStartDay)

        const fullWeekEnd = addDays(startDate, 6)
        const endDate = next && next.effectiveFrom <= fullWeekEnd ? addDays(next.effectiveFrom, -1) : fullWeekEnd

        return { startDate, endDate, lengthDays: daysBetween(startDate, endDate) + 1 }
    }

    // Reparte la semana de la empresa, día por día en orden: ordinarias = min(trabajado, límite del día, lo que
    // queda del tope semanal); el resto es extra. Las primeras horas extra de la semana son dobles hasta el tope
    // del año y lo demás triple (sin importar el tipo de jornada). Menor de edad: toda su extra es triple.
    // El descanso trabajado queda fuera del acumulado (se paga aparte). Un día "a revisar" cuenta sus ordinarias
    // pero no genera extra hasta confirmarse. Semana corta: topes × días/7, redondeados hacia abajo (lo que sobra
    // cuenta como extra, a favor del trabajador)
    static calculateWeek(input: TCalculateWeekInput): TWeekResult {
        const { days, rules, weekLengthDays } = input

        const limits = WorkdayCalculationService.weekLimits(rules, weekLengthDays)

        let ordinaryUsed = 0
        let doubleUsed = 0
        let adultOvertime = 0
        let totalOvertime = 0

        const results: TWeekDayResult[] = days.map(day => {
            const base = {
                localDate: day.localDate,
                exceedsDailyLimit: day.workedMinutes > day.maxDailyMinutes,
                exceedsDailyTotal: day.workedMinutes > rules.dailyTotalMaxMinutes,
                isRestDayWorked: day.isRestDayWorked,
                needsReview: day.needsReview,
            }

            if (day.isRestDayWorked) {
                return { ...base, ordinaryMinutes: 0, doubleOvertimeMinutes: 0, tripleOvertimeMinutes: 0, exceedsDailyOvertime: false, hasMinorOvertime: false }
            }

            const ordinaryMinutes = Math.min(day.workedMinutes, day.maxDailyMinutes, limits.weeklyOrdinaryMaxMinutes - ordinaryUsed)
            ordinaryUsed += ordinaryMinutes

            const overtime = day.needsReview ? 0 : day.workedMinutes - ordinaryMinutes

            let doubleOvertimeMinutes = 0

            if (!day.isMinor) {
                doubleOvertimeMinutes = Math.min(overtime, limits.weeklyDoubleOvertimeMaxMinutes - doubleUsed)
                doubleUsed += doubleOvertimeMinutes
                adultOvertime += overtime
            }

            totalOvertime += overtime

            return {
                ...base,
                ordinaryMinutes,
                doubleOvertimeMinutes,
                tripleOvertimeMinutes: overtime - doubleOvertimeMinutes,
                exceedsDailyOvertime: overtime > rules.dailyOvertimeMaxMinutes,
                hasMinorOvertime: day.isMinor && overtime > 0,
            }
        })

        const sum = (pick: (day: TWeekDayResult) => number) => results.reduce((total, day) => total + pick(day), 0)
        const overtimeDays = results.filter(day => day.doubleOvertimeMinutes + day.tripleOvertimeMinutes > 0).length

        return {
            days: results,
            limits,
            totals: {
                workedMinutes: days.reduce((total, day) => total + day.workedMinutes, 0),
                ordinaryMinutes: sum(day => day.ordinaryMinutes),
                doubleOvertimeMinutes: sum(day => day.doubleOvertimeMinutes),
                tripleOvertimeMinutes: sum(day => day.tripleOvertimeMinutes),
                restDayWorkedMinutes: days.filter(day => day.isRestDayWorked).reduce((total, day) => total + day.workedMinutes, 0),
            },
            overtimeDays,
            exceedsDoubleOvertime: adultOvertime > limits.weeklyDoubleOvertimeMaxMinutes,
            exceedsAllowedOvertime: totalOvertime > limits.weeklyDoubleOvertimeMaxMinutes + limits.weeklyTripleOvertimeMaxMinutes,
            exceedsOvertimeDays: overtimeDays > rules.overtimeMaxDaysPerWeek,
        }
    }

    static weekLimits(rules: TWeekLimits, weekLengthDays: number): TWeekLimits {
        if (!Number.isInteger(weekLengthDays) || weekLengthDays < 1 || weekLengthDays > 7) {
            throw new Error(`La semana debe tener de 1 a 7 días (recibió ${weekLengthDays})`)
        }

        const proportional = (minutes: number) => Math.floor(minutes * weekLengthDays / 7)

        return {
            weeklyOrdinaryMaxMinutes: proportional(rules.weeklyOrdinaryMaxMinutes),
            weeklyDoubleOvertimeMaxMinutes: proportional(rules.weeklyDoubleOvertimeMaxMinutes),
            weeklyTripleOvertimeMaxMinutes: proportional(rules.weeklyTripleOvertimeMaxMinutes),
        }
    }

    // Recorre las marcas en orden: trabajado = de entrada o fin de descanso a inicio de descanso o salida;
    // descanso = de inicio a fin de descanso, agrupado por jornada (de una entrada a su salida). Lo que sigue
    // abierto llega hasta `now`. Entre jornadas no cuenta
    private static buildIntervals(records: TCalcTimeRecord[], now: Date) {
        const work: TTimeInterval[] = []
        const restByWorkday: TTimeInterval[][] = []
        let rest: TTimeInterval[] = []

        let workingSince: { time: Date, timeZone: string } | null = null
        let onBreakSince: { time: Date, timeZone: string } | null = null

        for (const record of records) {
            const time = record.correctedTime ?? record.serverTime

            if (workingSince) work.push({ start: workingSince.time, end: time, timeZone: workingSince.timeZone })
            if (onBreakSince) rest.push({ start: onBreakSince.time, end: time, timeZone: onBreakSince.timeZone })

            const opensWork = record.type === TimeRecordType.CLOCK_IN || record.type === TimeRecordType.BREAK_END

            workingSince = opensWork ? { time, timeZone: record.timeZone } : null
            onBreakSince = record.type === TimeRecordType.BREAK_START ? { time, timeZone: record.timeZone } : null

            if (record.type === TimeRecordType.CLOCK_OUT) {
                restByWorkday.push(rest)
                rest = []
            }
        }

        if (workingSince) work.push({ start: workingSince.time, end: now, timeZone: workingSince.timeZone })
        if (onBreakSince) rest.push({ start: onBreakSince.time, end: now, timeZone: onBreakSince.timeZone })
        restByWorkday.push(rest)

        return { work, restByWorkday, isOpen: workingSince !== null || onBreakSince !== null }
    }

    private static totalMinutes(intervals: TTimeInterval[]) {
        const ms = intervals.reduce((sum, { start, end }) => sum + Math.max(end.getTime() - start.getTime(), 0), 0)
        return Math.floor(ms / MINUTE_MS)
    }

    // Minutos de los tramos que caen en una franja local [bandStart, bandEnd) (minutos desde la medianoche; si
    // bandStart > bandEnd, la franja cruza la medianoche, p. ej. 20:00–06:00), en la zona de cada tramo
    private static minutesInBand(intervals: TTimeInterval[], bandStart: number, bandEnd: number) {
        const inBand = (minute: number) => bandStart < bandEnd
            ? minute >= bandStart && minute < bandEnd
            : minute >= bandStart || minute < bandEnd

        let ms = 0

        for (const { start, end, timeZone } of intervals) {
            let cursor = start.getTime()
            const endMs = end.getTime()

            while (cursor < endMs) {
                const minute = localMinuteOfDay(new Date(cursor), timeZone)

                // Siguiente borde de la franja (o la medianoche) a partir de este minuto
                const nextEdge = [bandStart, bandEnd, DAY_MINUTES]
                    .map(edge => edge > minute ? edge : edge + DAY_MINUTES)
                    .reduce((a, b) => Math.min(a, b))

                // Al menos 1 ms: la fracción del minuto puede dejar un paso de menos de un milisegundo
                const toEdgeMs = Math.max(Math.round((nextEdge - minute) * MINUTE_MS), 1)
                const stepMs = Math.min(toEdgeMs, MAX_STEP_MINUTES * MINUTE_MS, endMs - cursor)

                if (inBand(minute)) ms += stepMs

                cursor += stepMs
            }
        }

        return Math.floor(ms / MINUTE_MS)
    }

}
