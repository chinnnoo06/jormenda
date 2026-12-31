import { Transaction } from "sequelize";
import Company from "../../models/company/Company";
import Worker from "../../models/user/worker/Worker";
import { CompanyWeekStartRepository } from "../../repositories/company/CompanyWeekStart.repository";
import { WorkerRepository } from "../../repositories/user/worker/Worker.repository";
import { DailySummaryRepository } from "../../repositories/workday/DailySummary.repository";
import { TimeRecordRepository } from "../../repositories/workday/TimeRecord.repository";
import { DailySummaryStatus } from "../../types/enums/workday/dailySummary.enums";
import { TimeRecordStatus, TimeRecordType } from "../../types/enums/workday/timeRecord.enums";
import { WorkdayKind } from "../../types/enums/workdayType.enums";
import { TWorkerWeek } from "../../types/workday/workdayCalculation.types";
import { TDailySummaryInCompanyQuery, TDailySummaryQuery, TSummaryDay, TWeekSummaryDay } from "../../types/workday/dailySummary/dailySummary.types";
import { IncidentRepository } from "../../repositories/workday/Incident.repository";
import { addDays, ageOn, todayInTimeZone, weekDayOf } from "../../utils/date";
import AnnualRule from "../../models/legal/AnnualRule";
import { WeekDay } from "../../types/enums/common.enums";
import { AccountType } from "../../types/enums/user/user.enums";
import { TWarningAudience, TWarningDay } from "../../types/legal/warning.types";
import { TWeekRange, TWeekStartRow } from "../../types/workday/workdayCalculation.types";
import { WarningService } from "../legal/Warning.service";
import { WarningDetectionService } from "../legal/WarningDetection.service";
import { HttpError } from "../../utils/error";
import { groupBy } from "../../utils/groupBy";
import { WorkdayCalculationService } from "./WorkdayCalculation.service";
import { WorkdayRulesService } from "./WorkdayRules.service";
import { PayEstimateService } from "./PayEstimate.service";
import { NotificationService } from "../Notification.service";
import { WeeklySalaryRepository } from "../../repositories/workday/WeeklySalary.repository";
import { WorkerConditionRepository } from "../../repositories/user/worker/WorkerCondition.repository";
import { LactationModality } from "../../types/enums/user/worker.enums";

// Días hacia atrás que se revisan para el aviso de días seguidos sin descanso
const CONSECUTIVE_LOOKBACK_DAYS = 31

export class DailySummaryService {

    static async getWeekSummaryForWorker(workerId: Worker['id'], company: Company, weekStart?: string) {
        const { summary } = await DailySummaryService.buildWeekSummary(workerId, company, AccountType.WORKER, weekStart)
        return summary
    }

    // Lo mismo que ve el trabajador + el pago estimado (solo el dueño ve montos). Usa los días ya calculados
    static async getWeekSummaryForOwner(workerId: Worker['id'], company: Company, weekStart?: string) {
        const { summary, warningDays, rules, dailySalaryCents } = await DailySummaryService.buildWeekSummary(workerId, company, AccountType.OWNER, weekStart)

        return {
            ...summary,
            pay: PayEstimateService.estimate({
                days: warningDays,
                rules,
                dailySalaryCents
            })
        }
    }

    // Horas de la plantilla en la semana en curso, por día y por persona (gráfica del inicio). Solo días cerrados (de
    // DailySummary): la jornada abierta entra al marcar su salida. El descanso trabajado va aparte: no cuenta en el tope.
    static async getTeamWeekHours(company: Company) {
        const today = todayInTimeZone(company.timeZone)
        const weekStarts = await CompanyWeekStartRepository.findAllByCompanyId(company.id)
        const week = WorkdayCalculationService.resolveWeek(today, weekStarts)

        const [rows, rules] = await Promise.all([
            DailySummaryRepository.getByCompanyAndDateRangeQuery(company.id, week.startDate, week.endDate),
            WorkdayRulesService.getAnnualRule(Number(week.startDate.slice(0, 4)))
        ])

        const workedRows = rows.filter(row => row.workedMinutes > 0)
        const rowsByWorker = groupBy(workedRows, row => row.workerId)
        const rowsByDate = groupBy(workedRows, row => row.localDate)
        const workers = await WorkerRepository.getWorkerNamesByIdsQuery(company.id, [...rowsByWorker.keys()])

        const hours = (days: TDailySummaryInCompanyQuery[]) => {
            const sum = (pick: (day: TDailySummaryInCompanyQuery) => number) => days.reduce((total, day) => total + pick(day), 0)
            return {
                ordinaryMinutes: sum(day => day.isRestDayWorked ? 0 : day.ordinaryMinutes),
                doubleOvertimeMinutes: sum(day => day.isRestDayWorked ? 0 : day.doubleOvertimeMinutes),
                tripleOvertimeMinutes: sum(day => day.isRestDayWorked ? 0 : day.tripleOvertimeMinutes),
                restDayWorkedMinutes: sum(day => day.isRestDayWorked ? day.workedMinutes : 0)
            }
        }

        const days = Array.from({ length: week.lengthDays }, (_, index) => {
            const localDate = addDays(week.startDate, index)
            return { localDate, ...hours(rowsByDate.get(localDate) ?? []) }
        })

        const total = (item: ReturnType<typeof hours>) =>
            item.ordinaryMinutes + item.doubleOvertimeMinutes + item.tripleOvertimeMinutes + item.restDayWorkedMinutes

        const items = workers
            .map(worker => ({
                publicId: worker.publicId,
                fullName: worker.fullName,
                ...hours(rowsByWorker.get(worker.id) ?? [])
            }))
            .sort((a, b) => total(b) - total(a))

        return {
            week,
            weeklyOrdinaryMaxMinutes: WorkdayCalculationService.weekLimits(rules, week.lengthDays).weeklyOrdinaryMaxMinutes,
            days,
            workers: items
        }
    }

    // Semana en curso (o con la jornada abierta): se calcula al momento. Semanas cerradas: lo guardado en DailySummary.
    // Solo para el dueño se lee el salario de la semana (costo del descanso trabajado en su aviso y pago estimado)
    private static async buildWeekSummary(workerId: Worker['id'], company: Company, audience: TWarningAudience, weekStart?: string) {
        const today = todayInTimeZone(company.timeZone)

        const [weekStarts, last, worker] = await Promise.all([
            CompanyWeekStartRepository.findAllByCompanyId(company.id),
            TimeRecordRepository.findLastByWorkerId(workerId),
            WorkerRepository.findCalculationDataById(workerId)
        ])

        if (!worker) throw new HttpError(404, "Trabajador no encontrado")

        const week = WorkdayCalculationService.resolveWeek(weekStart ?? today, weekStarts)

        if (weekStart && week.startDate !== weekStart) throw new HttpError(400, "La fecha no es un inicio de semana de la empresa")
        if (week.startDate > today) throw new HttpError(400, "Esa semana todavía no empieza")

        const openDate = last && last.type !== TimeRecordType.CLOCK_OUT ? last.localDate : null
        const isCurrent = week.endDate >= today

        // Para navegar entre semanas: con un cambio de inicio de semana no siempre son 7 días
        const previousWeek = WorkdayCalculationService.resolveWeek(addDays(week.startDate, -1), weekStarts)
        const previousStartDate = previousWeek.endDate >= worker.hireDate ? previousWeek.startDate : null
        const nextStartDate = isCurrent ? null : addDays(week.endDate, 1)
        const hasOpenWorkday = openDate !== null && openDate >= week.startDate && openDate <= week.endDate

        const liveDate = isCurrent ? today : hasOpenWorkday ? openDate : null

        const { days, limits, totals, overtimeDays, warningDays, rules } = liveDate
            ? await DailySummaryService.liveWeekSummary(workerId, company.id, liveDate)
            : await DailySummaryService.storedWeekSummary(workerId, week, worker.birthDate)

        const dailySalaryCents = audience === AccountType.OWNER
            ? (await WeeklySalaryRepository.findByWorkerAndWeek(workerId, week.startDate))?.dailySalaryCents ?? null
            : null

        const incidents = await IncidentRepository.getActiveIncidentsQuery(workerId, week.startDate, week.endDate)

        const allDays: TSummaryDay[] = Array.from({ length: week.lengthDays }, (_, index) => {
            const localDate = addDays(week.startDate, index)
            const incident = incidents.find(item => item.startDate <= localDate && item.endDate >= localDate)

            return {
                ...days.find(day => day.localDate === localDate) ?? DailySummaryService.emptyDay(localDate),
                incident: incident ? { publicId: incident.publicId, type: incident.incidentType.name } : null
            }
        })

        const missingRecordHits = WarningDetectionService.detectMissingRecordDays({
            days: allDays,
            today,
            hireDate: worker.hireDate,
            terminationDate: worker.terminationDate,
            restDay: worker.restDay,
            incidents
        })

        // Las condiciones son datos sensibles: solo para el dueño. Con jornada reducida por lactancia, el día incompleto
        // se compara contra su jornada reducida
        const conditions = audience === AccountType.OWNER
            ? await WorkerConditionRepository.findByWorkerAndDateRange(workerId, week.startDate, week.endDate)
            : []

        const detectionDays = warningDays.map((day): TWarningDay => {
            const reduced = conditions.some(item =>
                item.modality === LactationModality.REDUCED_HOUR &&
                item.startDate <= day.localDate && (item.endDate === null || item.endDate >= day.localDate)
            )

            return reduced ? { ...day, dailyReductionMinutes: rules.lactationDailyReductionMinutes } : day
        })

        const extraHits = audience === AccountType.OWNER
            ? [
                ...missingRecordHits,
                ...await DailySummaryService.restHistoryHits(workerId, worker.restDay, weekStarts, week, isCurrent ? today : week.endDate, liveDate ? warningDays : null, rules),
                ...WarningDetectionService.detectConditionDays({
                    days: warningDays,
                    conditions,
                    rules,
                    thresholds: await WarningService.getThresholds()
                })
            ]
            : missingRecordHits

        const warnings = await WarningService.getWeekWarnings({
            days: detectionDays,
            limits,
            rules,
            includeProgress: isCurrent,
            audience,
            extraHits,
            dailySalaryCents
        })

        return {
            summary: {
                week: { ...week, isCurrent, previousStartDate, nextStartDate },
                days: allDays,
                limits,
                totals,
                overtimeDays,
                warnings
            },
            warningDays,
            rules,
            dailySalaryCents
        }
    }

    static async calculateWorkerWeek(workerId: Worker['id'], companyId: Company['id'], localDate: string, now: Date, t?: Transaction): Promise<TWorkerWeek> {
        const [weekStarts, worker] = await Promise.all([
            CompanyWeekStartRepository.findAllByCompanyId(companyId, t),
            WorkerRepository.findCalculationDataById(workerId, t)
        ])

        if (!worker) throw new HttpError(404, "Cuenta no encontrada")

        const week = WorkdayCalculationService.resolveWeek(localDate, weekStarts)

        const [records, rules, workdayTypes] = await Promise.all([
            TimeRecordRepository.findByWorkerAndDateRange(workerId, week.startDate, week.endDate, t),
            WorkdayRulesService.getAnnualRule(Number(week.startDate.slice(0, 4))),
            WorkdayRulesService.getWorkdayTypes()
        ])

        const dates = [...new Set([...records.map(record => record.localDate), localDate])].sort()

        const days = dates.map(date => {
            const dayRecords = records.filter(record => record.localDate === date)

            const day = WorkdayCalculationService.classifyDay({
                localDate: date,
                records: dayRecords,
                now,
                worker: { birthDate: worker.birthDate, restDay: worker.restDay },
                rules,
                workdayTypes
            })

            return { ...day, needsReview: dayRecords.some(record => record.status === TimeRecordStatus.NEEDS_REVIEW) }
        })

        const result = WorkdayCalculationService.calculateWeek({ days, rules, weekLengthDays: week.lengthDays })

        return { week, days, result, rules, restDay: worker.restDay }
    }

    static async recalculateFrom(workerId: Worker['id'], companyId: Company['id'], localDate: string, t: Transaction) {
        const { week, days, result } = await DailySummaryService.calculateWorkerWeek(workerId, companyId, localDate, new Date(), t)

        const toSave = days
            .map((day, index) => ({ day, split: result.days[index] }))
            .filter(({ day }) => day.localDate >= localDate)

        const existing = await DailySummaryRepository.findByWorkerAndDates(workerId, toSave.map(({ day }) => day.localDate), t)

        for (const { day, split } of toSave) {
            const values = {
                workedMinutes: day.workedMinutes,
                ordinaryMinutes: split.ordinaryMinutes,
                doubleOvertimeMinutes: split.doubleOvertimeMinutes,
                tripleOvertimeMinutes: split.tripleOvertimeMinutes,
                breakMinutes: day.breakMinutes,
                paidBreakMinutes: day.paidBreakMinutes,
                nightMinutes: day.nightMinutes,
                lateNightMinutes: day.lateNightMinutes,
                workdayTypeId: day.workdayTypeId,
                maxDailyMinutes: day.maxDailyMinutes,
                isRestDayWorked: day.isRestDayWorked,
                status: day.needsReview ? DailySummaryStatus.NEEDS_REVIEW : DailySummaryStatus.CALCULATED
            }

            const summary = existing.find(row => row.localDate === day.localDate)

            if (summary) {
                summary.set(values)
                await summary.save({ transaction: t })
            } else {
                await DailySummaryRepository.create({ workerId, companyId, localDate: day.localDate, ...values }, t)
            }
        }

        if (result.exceedsAllowedOvertime) {
            await NotificationService.notifyOvertimeLimitExceeded(workerId, companyId, week.startDate, t)
        }
    }

    private static async liveWeekSummary(workerId: Worker['id'], companyId: Company['id'], localDate: string) {
        const workerWeek = await DailySummaryService.calculateWorkerWeek(workerId, companyId, localDate, new Date())
        const { days, result, rules } = workerWeek

        const summaryDays: TWeekSummaryDay[] = days.map((day, index) => ({
            localDate: day.localDate,
            workedMinutes: day.workedMinutes,
            ordinaryMinutes: result.days[index].ordinaryMinutes,
            doubleOvertimeMinutes: result.days[index].doubleOvertimeMinutes,
            tripleOvertimeMinutes: result.days[index].tripleOvertimeMinutes,
            breakMinutes: day.breakMinutes,
            paidBreakMinutes: day.paidBreakMinutes,
            nightMinutes: day.nightMinutes,
            // Un día sin minutos (hoy, todavía sin marcas) no tiene tipo de jornada, igual que en una semana cerrada
            workdayKind: day.workedMinutes > 0 || day.isOpen ? day.workdayKind : null,
            maxDailyMinutes: day.workedMinutes > 0 || day.isOpen ? day.maxDailyMinutes : null,
            isRestDayWorked: day.isRestDayWorked,
            needsReview: day.needsReview,
            isOpen: day.isOpen
        }))

        return {
            days: summaryDays,
            limits: result.limits,
            totals: result.totals,
            overtimeDays: result.overtimeDays,
            warningDays: WarningService.warningDaysFromWeek(workerWeek),
            rules
        }
    }

    private static async storedWeekSummary(workerId: Worker['id'], { startDate, endDate, lengthDays }: TWeekRange, birthDate: string) {
        const [rows, rules, workdayTypes] = await Promise.all([
            DailySummaryRepository.getByWorkerAndDateRangeQuery(workerId, startDate, endDate),
            WorkdayRulesService.getAnnualRule(Number(startDate.slice(0, 4))),
            WorkdayRulesService.getWorkdayTypes()
        ])

        const kindById = new Map(Object.entries(workdayTypes).map(([kind, type]) => [type.id, kind as WorkdayKind]))

        const days: TWeekSummaryDay[] = rows.map((row: TDailySummaryQuery) => ({
            localDate: row.localDate,
            workedMinutes: row.workedMinutes,
            ordinaryMinutes: row.ordinaryMinutes,
            doubleOvertimeMinutes: row.doubleOvertimeMinutes,
            tripleOvertimeMinutes: row.tripleOvertimeMinutes,
            breakMinutes: row.breakMinutes,
            paidBreakMinutes: row.paidBreakMinutes,
            nightMinutes: row.nightMinutes,
            // Un día que se quedó sin minutos (jornada anulada) se muestra como un día sin marcas
            workdayKind: row.workedMinutes > 0 ? kindById.get(row.workdayTypeId) ?? null : null,
            maxDailyMinutes: row.workedMinutes > 0 ? row.maxDailyMinutes : null,
            isRestDayWorked: row.isRestDayWorked,
            needsReview: row.status === DailySummaryStatus.NEEDS_REVIEW,
            isOpen: false
        }))

        const sum = (pick: (day: TWeekSummaryDay) => number) => days.reduce((total, day) => total + pick(day), 0)

        return {
            days,
            limits: WorkdayCalculationService.weekLimits(rules, lengthDays),
            totals: {
                workedMinutes: sum(day => day.workedMinutes),
                ordinaryMinutes: sum(day => day.ordinaryMinutes),
                doubleOvertimeMinutes: sum(day => day.doubleOvertimeMinutes),
                tripleOvertimeMinutes: sum(day => day.tripleOvertimeMinutes),
                restDayWorkedMinutes: sum(day => day.isRestDayWorked ? day.workedMinutes : 0),
            },
            overtimeDays: days.filter(day => day.doubleOvertimeMinutes + day.tripleOvertimeMinutes > 0).length,
            warningDays: rows.map((row): TWarningDay => ({
                localDate: row.localDate,
                workedMinutes: row.workedMinutes,
                maxDailyMinutes: row.maxDailyMinutes,
                ordinaryMinutes: row.ordinaryMinutes,
                doubleOvertimeMinutes: row.doubleOvertimeMinutes,
                tripleOvertimeMinutes: row.tripleOvertimeMinutes,
                lateNightMinutes: row.lateNightMinutes,
                age: ageOn(birthDate, row.localDate),
                isRestDayWorked: row.isRestDayWorked,
                needsReview: row.status === DailySummaryStatus.NEEDS_REVIEW,
                isOpen: false
            })),
            rules
        }
    }

    // Avisos del dueño que miran hacia atrás: días seguidos con trabajo y su descanso trabajado en semanas seguidas.
    // Se leen de DailySummary; si la semana se calculó en vivo (la jornada abierta todavía no se guarda), sus días
    // salen de ese cálculo. Una semana cuyo día de descanso todavía no llega no cuenta (no corta la racha)
    private static async restHistoryHits(workerId: Worker['id'], restDay: WeekDay, weekStarts: TWeekStartRow[], week: TWeekRange, referenceDate: string, liveDays: TWarningDay[] | null, rules: AnnualRule) {
        const weeks = [week]
        for (let index = 0; index < rules.restDayWorkedWeeksAlert; index++) {
            weeks.push(WorkdayCalculationService.resolveWeek(addDays(weeks[weeks.length - 1].startDate, -1), weekStarts))
        }

        const lookbackStart = addDays(referenceDate, -CONSECUTIVE_LOOKBACK_DAYS)
        const oldestWeekStart = weeks[weeks.length - 1].startDate
        const stored = await DailySummaryRepository.findWorkedDays(workerId, lookbackStart < oldestWeekStart ? lookbackStart : oldestWeekStart, referenceDate)

        const worked = liveDays
            ? [
                ...stored.filter(day => day.localDate < week.startDate || day.localDate > week.endDate),
                ...liveDays.filter(day => day.workedMinutes > 0).map(day => ({ localDate: day.localDate, isRestDayWorked: day.isRestDayWorked }))
            ]
            : stored

        const restDayWorkedDates = worked.filter(day => day.isRestDayWorked).map(day => day.localDate)

        const byWeek: boolean[] = []

        for (const item of weeks) {
            const workedRest = restDayWorkedDates.some(date => date >= item.startDate && date <= item.endDate)
            const restDate = Array.from({ length: item.lengthDays }, (_, index) => addDays(item.startDate, index))
                .find(date => weekDayOf(date) === restDay)

            if (!workedRest && (!restDate || restDate > referenceDate)) continue

            byWeek.push(workedRest)
        }

        return [
            ...WarningDetectionService.detectConsecutiveWorkdays(worked.map(day => day.localDate), referenceDate, rules.consecutiveWorkdaysAlert),
            ...WarningDetectionService.detectFrequentRestDayWorked(byWeek, rules.restDayWorkedWeeksAlert)
        ]
    }

    private static emptyDay(localDate: string): TWeekSummaryDay {
        return {
            localDate,
            workedMinutes: 0,
            ordinaryMinutes: 0,
            doubleOvertimeMinutes: 0,
            tripleOvertimeMinutes: 0,
            breakMinutes: 0,
            paidBreakMinutes: 0,
            nightMinutes: 0,
            workdayKind: null,
            maxDailyMinutes: null,
            isRestDayWorked: false,
            needsReview: false,
            isOpen: false
        }
    }

}
