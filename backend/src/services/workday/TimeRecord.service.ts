import { randomUUID } from "crypto";
import UniqueConstraintError from "sequelize/lib/errors/validation/unique-constraint-error";
import { Transaction } from "sequelize";
import db from "../../config/db";
import Company from "../../models/company/Company";
import Worker from "../../models/user/worker/Worker";
import { TimeRecordRepository } from "../../repositories/workday/TimeRecord.repository";
import { CorrectionRepository } from "../../repositories/workday/Correction.repository";
import { TimeRecordOrigin, TimeRecordStatus, TimeRecordType, WorkdayState } from "../../types/enums/workday/timeRecord.enums";
import { WarningSeverity } from "../../types/enums/legal/warning.enums";
import { TWorkerInTodayPanelQuery } from "../../types/user/worker/worker.types";
import { SettingKey } from "../../types/enums/setting.enums";
import { SettingRepository } from "../../repositories/Setting.repository";
import { TCreateTimeRecordDto } from "../../types/workday/timeRecord/timeRecord.dtos";
import { TLastTimeRecordRow, TSequenceChange, TTimeRecordQuery, TWorkdayState } from "../../types/workday/timeRecord/timeRecord.types";
import { DailySummaryService } from "./DailySummary.service";
import { WorkdayCalculationService } from "./WorkdayCalculation.service";
import { WorkdayRulesService } from "./WorkdayRules.service";
import { WorkerRepository } from "../../repositories/user/worker/Worker.repository";
import { addDays, formatDateOnlyLong, formatTimeInZone, localMinuteOfDay, todayInTimeZone, weekDayOf } from "../../utils/date";
import { WarningService } from "../legal/Warning.service";
import { AccountType } from "../../types/enums/user/user.enums";
import { NotificationService } from "../Notification.service";
import { HttpError } from "../../utils/error";
import { groupBy } from "../../utils/groupBy";

const STATE_AFTER: Record<TimeRecordType, TWorkdayState> = {
    [TimeRecordType.CLOCK_IN]: 'working',
    [TimeRecordType.BREAK_START]: 'on_break',
    [TimeRecordType.BREAK_END]: 'working',
    [TimeRecordType.CLOCK_OUT]: 'none',
}

const SEVERITY_ORDER: Record<WarningSeverity, number> = {
    [WarningSeverity.CRITICAL]: 0,
    [WarningSeverity.WARNING]: 1,
    [WarningSeverity.INFO]: 2,
}

// Marcas que siguen la secuencia en cada estado (la salida en descanso no: primero termina el descanso)
const ALLOWED: Record<TWorkdayState, TimeRecordType[]> = {
    none: [TimeRecordType.CLOCK_IN],
    working: [TimeRecordType.BREAK_START, TimeRecordType.CLOCK_OUT],
    on_break: [TimeRecordType.BREAK_END],
}

const RETRY_WINDOW_MS = 10 * 60 * 1000

const HOUR_MS = 60 * 60 * 1000

const CREATED_MESSAGES: Record<TimeRecordType, string> = {
    [TimeRecordType.CLOCK_IN]: "Entrada registrada",
    [TimeRecordType.BREAK_START]: "Inicio de descanso registrado",
    [TimeRecordType.BREAK_END]: "Fin de descanso registrado",
    [TimeRecordType.CLOCK_OUT]: "Salida registrada",
}

export class TimeRecordService {

    static async getToday(workerId: Worker['id'], company: Company) {
        const last = await TimeRecordRepository.findLastByWorkerId(workerId)

        const state: TWorkdayState = last ? STATE_AFTER[last.type] : 'none'

        const localDate = state !== 'none' && last ? last.localDate : todayInTimeZone(company.timeZone)

        const now = new Date()

        // La semana completa (no solo el día): las ordinarias y extras del día dependen de lo acumulado antes
        const [records, workerWeek] = await Promise.all([
            TimeRecordRepository.getRecordsByLocalDateQuery(workerId, localDate),
            DailySummaryService.calculateWorkerWeek(workerId, company.id, localDate, now)
        ])

        const { week, days, result } = workerWeek
        const dayIndex = days.findIndex(day => day.localDate === localDate)
        const day = days[dayIndex]
        const split = result.days[dayIndex]

        // El "ahora" en la zona de la jornada abierta (la de su entrada), para proyectar su tipo
        const timeZone = records.at(-1)?.timeZone ?? company.timeZone

        const nowMinute = localMinuteOfDay(now, timeZone)

        const [warnings, projected] = await Promise.all([
            WarningService.getLiveWarnings({ workerWeek, localDate, nowMinute, audience: AccountType.WORKER }),
            WarningService.projectDailyLimit({ day, rules: workerWeek.rules, nowMinute })
        ])

        return {
            state,
            allowedActions: ALLOWED[state],
            localDate,
            records: records.map(TimeRecordService.toRecordResponse),
            workedMinutes: day.workedMinutes,
            breakMinutes: day.breakMinutes,
            paidBreakMinutes: day.paidBreakMinutes,
            // Hasta cuánto suman los descansos de una jornada y siguen contando como trabajados (la tolerancia no se muestra)
            paidBreakMaxMinutes: Number(workerWeek.rules.paidBreakMaxMinutes),
            nightMinutes: day.nightMinutes,
            workdayKind: day.workdayKind,
            maxDailyMinutes: day.maxDailyMinutes,
            // Con la jornada abierta, el tipo en que caería si sigue trabajando (el de los avisos); cerrada, el real
            projectedWorkdayKind: projected.workdayKind,
            projectedMaxDailyMinutes: projected.maxDailyMinutes,
            ordinaryMinutes: split.ordinaryMinutes,
            doubleOvertimeMinutes: split.doubleOvertimeMinutes,
            tripleOvertimeMinutes: split.tripleOvertimeMinutes,
            // Desde la entrada (antes del primer minuto trabajado), para que lo sepa al marcar
            isRestDayWorked: day.isRestDayWorked || (records.length > 0 && weekDayOf(localDate) === workerWeek.restDay),
            week: {
                startDate: week.startDate,
                endDate: week.endDate,
                lengthDays: week.lengthDays,
                limits: result.limits,
                totals: result.totals,
                overtimeDays: result.overtimeDays
            },
            warnings,
            serverNow: now
        }
    }

    static async getRecords(workerId: Worker['id'], from: string, to: string) {
        const records = await TimeRecordRepository.getRecordsByDateRangeQuery(workerId, from, to)

        const days: { localDate: string, records: ReturnType<typeof TimeRecordService.toRecordResponse>[] }[] = []

        for (const { localDate, ...record } of records) {
            let day = days.find(item => item.localDate === localDate)
            if (!day) {
                day = { localDate, records: [] }
                days.push(day)
            }
            day.records.push(TimeRecordService.toRecordResponse(record))
        }

        days.sort((a, b) => a.localDate.localeCompare(b.localDate))

        return { from, to, days }
    }

    // Las del trabajador llevan desde qué fecha (en la de su empresa) todavía puede pedir una corrección, para que la
    // app solo ofrezca solicitarla en esos días; createCorrectionRequest valida el mismo plazo.
    static async getRecordsForWorker(workerId: Worker['id'], company: Company, from: string, to: string) {
        const [records, correctionRequestDays] = await Promise.all([
            TimeRecordService.getRecords(workerId, from, to),
            SettingRepository.getValue(SettingKey.CORRECTION_REQUEST_DAYS)
        ])

        const correctionRequestFrom = addDays(todayInTimeZone(company.timeZone), -correctionRequestDays)

        // Las marcas con una solicitud de cambio pendiente: la app lo indica en vez de dejar pedir otra
        const recordIds = records.days.flatMap(day => day.records.map(record => record.id))
        const pendingIds = new Set(await CorrectionRepository.findPendingRecordIds(recordIds))

        const days = records.days.map(day => ({
            ...day,
            records: day.records.map(record => ({ ...record, hasPendingRequest: pendingIds.has(record.id) }))
        }))

        return { ...records, days, correctionRequestDays, correctionRequestFrom }
    }

    // --- Panel «ahora» del dueño ---

    // Lista paginada (como la de trabajadores): horas, límite y avisos solo de la página
    static async getWorkersToday(company: Company, limit: number, cursor?: number, state?: WorkdayState, search?: string) {
        const now = new Date()

        const [workersList, totalCount] = await Promise.all([
            WorkerRepository.getActiveWorkersForTodayQuery(company.id, limit + 1, cursor, state, search),
            WorkerRepository.countActiveWorkersForToday(company.id, state, search)
        ])

        const hasMore = workersList.length > limit

        const workers = workersList.slice(0, limit)

        const nextCursor: number | null = hasMore ? workers[workers.length - 1].id : null

        const lastRecords = await TimeRecordRepository.findLastByWorkerIds(workers.map(worker => worker.id))
        const rows = await TimeRecordService.buildTodayRows(company, workers, new Map(lastRecords.map(record => [record.workerId, record])), now)

        const mappedWorkers = rows.map(({ warnings, ...row }) => ({ ...row, warningsCount: warnings.length }))

        return {
            serverNow: now,
            workers: mappedWorkers,
            hasMore,
            nextCursor,
            totalCount
        }
    }

    static async getWorkersTodayCounts(company: Company) {
        const rows = await WorkerRepository.countActiveWorkersByState(company.id)
        const countOf = (state: WorkdayState) => rows.find(row => row.state === state)?.count ?? 0

        const working = countOf(WorkdayState.WORKING)
        const onBreak = countOf(WorkdayState.ON_BREAK)
        const off = countOf(WorkdayState.NONE)

        return { activeCount: working + onBreak + off, working, onBreak, off }
    }

    // Todos los avisos de hoy, con quién, los críticos primero y luego por nombre. Sin paginar: solo salen de quien
    // tiene la jornada abierta o marcó hoy, así que son pocos aunque la cuenta tenga cientos de trabajadores
    static async getWorkersTodayWarnings(company: Company) {
        const today = todayInTimeZone(company.timeZone)
        const now = new Date()

        const workers = await WorkerRepository.getAllActiveWorkersForTodayQuery(company.id)
        const lastRecords = await TimeRecordRepository.findLastByWorkerIds(workers.map(worker => worker.id))
        const lastByWorker = new Map(lastRecords.map(record => [record.workerId, record]))

        // Solo puede tener avisos de jornada quien la tiene abierta o marcó hoy: no se calcula a los demás
        const candidates = workers.filter(worker => {
            const last = lastByWorker.get(worker.id)
            return last && (STATE_AFTER[last.type] !== WorkdayState.NONE || last.localDate === today)
        })

        const rows = await TimeRecordService.buildTodayRows(company, candidates, lastByWorker, now)

        const warnings = rows
            .flatMap(row => row.warnings.map(warning => ({ worker: { publicId: row.publicId, fullName: row.fullName }, ...warning })))
            .sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity])

        return { warnings }
    }

    // Por trabajador, su jornada abierta (o la de hoy) con lo trabajado contra su límite del día y sus avisos
    private static async buildTodayRows(company: Company, workers: TWorkerInTodayPanelQuery[], lastByWorker: Map<number, TLastTimeRecordRow>, now: Date) {
        if (workers.length === 0) return []

        const today = todayInTimeZone(company.timeZone)

        const dayOf = (workerId: number) => {
            const last = lastByWorker.get(workerId)
            return last && STATE_AFTER[last.type] !== WorkdayState.NONE ? last.localDate : today
        }

        const dates = [...new Set(workers.map(worker => dayOf(worker.id)))]

        const [records, workdayTypes] = await Promise.all([
            TimeRecordRepository.findByWorkersAndDates(workers.map(worker => worker.id), dates),
            WorkdayRulesService.getWorkdayTypes()
        ])

        const years = [...new Set(dates.map(date => Number(date.slice(0, 4))))]
        const rulesByYear = new Map(await Promise.all(years.map(async year => [year, await WorkdayRulesService.getAnnualRule(year)] as const)))

        const recordsByWorker = groupBy(records, record => record.workerId)

        const rows = workers.map(({ id, birthDate, restDay, ...worker }) => {
            const last = lastByWorker.get(id)
            const state: TWorkdayState = last ? STATE_AFTER[last.type] : WorkdayState.NONE
            const localDate = dayOf(id)
            const rules = rulesByYear.get(Number(localDate.slice(0, 4)))!
            const timeZone = last ? last.timeZone : company.timeZone
            const dayRecords = (recordsByWorker.get(id) ?? []).filter(record => record.localDate === localDate)

            const day = WorkdayCalculationService.classifyDay({
                localDate,
                records: dayRecords,
                now,
                worker: { birthDate, restDay },
                rules,
                workdayTypes
            })

            return {
                worker,
                state,
                since: last ? last.correctedTime ?? last.serverTime : null,
                timeZone,
                rules,
                day: { ...day, needsReview: dayRecords.some(record => record.status === TimeRecordStatus.NEEDS_REVIEW) }
            }
        })

        const warnings = await WarningService.getPanelWarnings(rows.map(({ day, rules, timeZone }) => ({
            day,
            rules,
            nowMinute: localMinuteOfDay(now, timeZone)
        })))

        return rows.map(({ worker, state, since, timeZone, day }, index) => ({
            ...worker,
            state,
            since,
            timeZone,
            localDate: day.localDate,
            workedMinutes: day.workedMinutes,
            breakMinutes: day.breakMinutes,
            maxDailyMinutes: day.maxDailyMinutes,
            warnings: warnings[index]
        }))
    }

    static async createTimeRecord(workerId: Worker['id'], company: Company, data: TCreateTimeRecordDto) {
        const t = await db.transaction()

        try {
            const worker = await Worker.findByPk(workerId, { attributes: ['id', 'companyId'], transaction: t, lock: t.LOCK.UPDATE })

            if (!worker) throw new HttpError(404, "Cuenta no encontrada")

            const existing = await TimeRecordRepository.findById(data.id, t)

            if (existing) {
                const isRecentRetry = Date.now() - existing.serverTime.getTime() <= RETRY_WINDOW_MS

                if (existing.workerId !== worker.id || existing.type !== data.type || !isRecentRetry) {
                    throw new HttpError(409, "Esta marca ya se usó para otro registro. Vuelve a intentarlo.")
                }

                await t.commit()
                return { created: false, message: "Marca ya registrada" }
            }

            const last = await TimeRecordRepository.findLastByWorkerId(worker.id, t)
            const state: TWorkdayState = last ? STATE_AFTER[last.type] : 'none'

            if (!ALLOWED[state].includes(data.type)) {
                throw new HttpError(409, await TimeRecordService.sequenceErrorMessage(state, data.type, worker.id, t))
            }

            const workday = data.type === TimeRecordType.CLOCK_IN || !last
                ? { timeZone: company.timeZone, localDate: todayInTimeZone(company.timeZone) }
                : { timeZone: last.timeZone, localDate: last.localDate }

            await TimeRecordRepository.create({
                id: data.id,
                workerId: worker.id,
                companyId: worker.companyId,
                type: data.type,
                serverTime: new Date(),
                deviceTime: new Date(data.deviceTime),
                timeZone: workday.timeZone,
                localDate: workday.localDate
            }, t)

            if (data.type === TimeRecordType.CLOCK_OUT) {
                await DailySummaryService.recalculateFrom(worker.id, worker.companyId, workday.localDate, t)
            }

            await t.commit()
            return { created: true, message: CREATED_MESSAGES[data.type] }
        } catch (error) {
            await t.rollback()
            if (error instanceof UniqueConstraintError) {
                throw new HttpError(409, "Esta marca ya se usó para otro registro. Vuelve a intentarlo.")
            }
            throw error
        }
    }

    static async autoCloseOpenWorkdays() {
        const hours = await SettingRepository.getValue(SettingKey.WORKDAY_AUTO_CLOSE_HOURS)
        const cutoff = new Date(Date.now() - hours * HOUR_MS)

        const workdays = await TimeRecordRepository.findOpenWorkdaysToClose(cutoff)

        let closed = 0

        for (const { workerId } of workdays) {
            try {
                if (await TimeRecordService.autoCloseWorkday(workerId, hours)) closed++
            } catch (error) {
                console.error(`Cierre automático: no se pudo cerrar la jornada del trabajador ${workerId}`, error)
            }
        }

        return closed
    }

    // Con los cambios (hora nueva de una marca o marcas agregadas), las marcas de esa jornada y de las vecinas
    // tienen que seguir la secuencia (entrada → descanso → fin de descanso → salida) y no encimarse. Una jornada
    // que queda abierta solo se permite si es la última del trabajador. Lo usan las correcciones
    static async assertValidSequence(workerId: Worker['id'], changes: TSequenceChange[], t: Transaction) {
        const localDate = changes[0].localDate
        const rows = await TimeRecordRepository.findByWorkerAndDateRange(workerId, addDays(localDate, -1), addDays(localDate, 1), t)

        const items: { id: string | null, type: TimeRecordType, localDate: string, time: Date }[] = rows.map(row => ({ id: row.id, type: row.type, localDate: row.localDate, time: row.correctedTime ?? row.serverTime }))

        for (const change of changes) {
            const changed = change.recordId ? items.find(item => item.id === change.recordId) : null
            if (changed) changed.time = change.time
            else items.push({ id: null, type: change.type, localDate: change.localDate, time: change.time })
        }

        items.sort((a, b) => a.time.getTime() - b.time.getTime())

        const outOfOrder = "Con esa hora las marcas quedarían fuera de orden (entrada, descanso, fin de descanso, salida) o encimadas con otra jornada. Revisa las demás marcas."
        const withoutClockOut = "Con esa hora una jornada quedaría sin salida antes de la siguiente entrada. Si falta una jornada completa, agrégala con su entrada y su salida."

        const addsClockOut = changes.some(change => change.type === TimeRecordType.CLOCK_OUT)

        let state: TWorkdayState = 'none'
        let workdayDate: string | null = null

        for (const item of items) {
            if (!ALLOWED[state].includes(item.type)) {
                throw new HttpError(400, state !== 'none' && item.type === TimeRecordType.CLOCK_IN && !addsClockOut ? withoutClockOut : outOfOrder)
            }

            if (item.type === TimeRecordType.CLOCK_IN) workdayDate = item.localDate
            else if (item.localDate !== workdayDate) throw new HttpError(400, outOfOrder)

            state = STATE_AFTER[item.type]
        }

        if (state !== 'none' && await TimeRecordRepository.existsAfterDate(workerId, addDays(localDate, 1), t)) {
            throw new HttpError(400, "Esa jornada quedaría abierta y ya hay jornadas después. Si falta una jornada completa, agrégala con su entrada y su salida.")
        }
    }

    private static toRecordResponse({ serverTime, correctedTime, voidedAt, ...record }: TTimeRecordQuery & { voidedAt?: Date | null }) {
        return {
            ...record,
            time: correctedTime ?? serverTime,
            isCorrected: correctedTime !== null,
            isVoided: Boolean(voidedAt)
        }
    }

    // Salida "a revisar" a la hora en que se cumplió el plazo (entrada + horas), no a la del job; si hubo marcas
    // después, a la de la última. Con el trabajador bloqueado se revisa que siga abierta
    private static async autoCloseWorkday(workerId: Worker['id'], hours: number) {
        const t = await db.transaction()

        try {
            const worker = await Worker.findByPk(workerId, { attributes: ['id', 'companyId'], transaction: t, lock: t.LOCK.UPDATE })

            const last = worker ? await TimeRecordRepository.findLastByWorkerId(worker.id, t) : null
            const clockIn = worker && last && last.type !== TimeRecordType.CLOCK_OUT
                ? await TimeRecordRepository.findLastClockIn(worker.id, t)
                : null

            // Ya se cerró (marcó su salida entre la búsqueda y el bloqueo)
            if (!worker || !last || !clockIn) {
                await t.commit()
                return false
            }

            const closeAt = new Date((clockIn.correctedTime ?? clockIn.serverTime).getTime() + hours * HOUR_MS)

            // Todavía no se cumple el plazo (p. ej. corrigieron la hora de entrada)
            if (closeAt > new Date()) {
                await t.commit()
                return false
            }

            const lastTime = last.correctedTime ?? last.serverTime
            const serverTime = lastTime > closeAt ? lastTime : closeAt

            const clockOutId = randomUUID()

            await TimeRecordRepository.create({
                id: clockOutId,
                workerId: worker.id,
                companyId: worker.companyId,
                type: TimeRecordType.CLOCK_OUT,
                serverTime,
                deviceTime: serverTime,
                timeZone: last.timeZone,
                localDate: last.localDate,
                origin: TimeRecordOrigin.AUTO_CLOSE,
                status: TimeRecordStatus.NEEDS_REVIEW
            }, t)

            await DailySummaryService.recalculateFrom(worker.id, worker.companyId, last.localDate, t)

            await NotificationService.notifyWorkdayAutoClosed(worker.id, worker.companyId, last.localDate, clockOutId, t)

            await t.commit()
            return true
        } catch (error) {
            await t.rollback()
            throw error
        }
    }

    private static async sequenceErrorMessage(state: TWorkdayState, type: TimeRecordType, workerId: Worker['id'], t: Transaction) {
        if (state === 'none') return "No tienes una jornada abierta. Marca primero tu entrada."

        if (type === TimeRecordType.CLOCK_IN) {
            const clockIn = await TimeRecordRepository.findLastClockIn(workerId, t)
            if (!clockIn) return "Ya tienes una jornada abierta. Marca tu salida antes de iniciar otra."

            const time = formatTimeInZone(clockIn.correctedTime ?? clockIn.serverTime, clockIn.timeZone)
            return `Ya tienes una jornada abierta desde el ${formatDateOnlyLong(clockIn.localDate)} a las ${time}. Marca tu salida antes de iniciar otra.`
        }

        if (state === 'working') return "No estás en descanso."

        if (type === TimeRecordType.BREAK_START) return "Ya estás en descanso."

        return "Estás en descanso. Marca el fin de tu descanso antes de tu salida."
    }

}
