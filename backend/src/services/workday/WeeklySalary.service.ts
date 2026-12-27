import db from "../../config/db"
import Company from "../../models/company/Company"
import Worker from "../../models/user/worker/Worker"
import { CompanyWeekStartRepository } from "../../repositories/company/CompanyWeekStart.repository"
import { WeeklySalaryRepository } from "../../repositories/workday/WeeklySalary.repository"
import { AuditLogRepository } from "../../repositories/AuditLog.repository"
import { WorkdayCalculationService } from "./WorkdayCalculation.service"
import { AuditAction, AuditEntity } from "../../types/enums/auditLog.enums"
import { AccountType } from "../../types/enums/user/user.enums"
import { addDays, ageOn, todayInTimeZone } from "../../utils/date"
import { toCents } from "../../utils/money"
import { HttpError } from "../../utils/error"
import { groupBy } from "../../utils/groupBy"
import UniqueConstraintError from "sequelize/lib/errors/validation/unique-constraint-error"
import { DailySummaryRepository } from "../../repositories/workday/DailySummary.repository"
import { WorkerRepository } from "../../repositories/user/worker/Worker.repository"
import { DailySummaryStatus } from "../../types/enums/workday/dailySummary.enums"
import { TDailySummaryInCompanyQuery } from "../../types/workday/dailySummary/dailySummary.types"
import { WorkdayRulesService } from "./WorkdayRules.service"
import { TWeekRange } from "../../types/workday/workdayCalculation.types"
import { TUpsertWeeklySalariesDto } from "../../types/workday/weeklySalary/weeklySalary.dtos"
import { TPayRules } from "../../types/workday/weeklySalary/weeklySalary.types"
import { PAY_ESTIMATE_LEGEND, PayEstimateService } from "./PayEstimate.service"
import { WeeklySalaryFilter } from "../../types/enums/workday/weeklySalary.enums"

const OVERTIME_TREND_WEEKS = 8

export class WeeklySalaryService {

    // --- Dueño ---

    static async upsertWeeklySalary(worker: Worker, company: Company, weekStartDate: string, dailySalary: string, ownerId: number) {
        const week = await WeeklySalaryService.assertSalaryWeek(company, weekStartDate)

        if (!WeeklySalaryService.wasEmployedDuring(worker, week)) throw new HttpError(400, "El trabajador no estaba dado de alta esa semana")

        const dailySalaryCents = toCents(dailySalary)

        const t = await db.transaction()

        try {
            const existing = await WeeklySalaryRepository.findByWorkerAndWeekForUpdate(worker.id, weekStartDate, t)

            if (!existing) {
                await WeeklySalaryRepository.create({ workerId: worker.id, weekStartDate, dailySalaryCents, capturedById: ownerId }, t)
                await t.commit()
                return
            }

            if (existing.dailySalaryCents === dailySalaryCents) {
                await t.commit()
                return
            }

            const previousCents = existing.dailySalaryCents

            existing.dailySalaryCents = dailySalaryCents
            existing.capturedById = ownerId
            await existing.save({ transaction: t })

            await AuditLogRepository.create({
                companyId: company.id,
                entity: AuditEntity.WEEKLY_SALARY,
                entityId: existing.id,
                action: AuditAction.UPDATE_WEEKLY_SALARY,
                oldValue: { weekStartDate, dailySalaryCents: previousCents },
                newValue: { weekStartDate, dailySalaryCents },
                actorType: AccountType.OWNER,
                actorId: ownerId
            }, t)

            await t.commit()
        } catch (error) {
            await t.rollback()
            if (error instanceof UniqueConstraintError) throw new HttpError(409, "Otra captura de esta semana se adelantó; vuelve a intentarlo")
            throw error
        }
    }

    // Guardado masivo de la pantalla de corte: todo o nada, con las mismas reglas que el individual
    static async upsertWeeklySalaries(company: Company, weekStartDate: string, salaries: TUpsertWeeklySalariesDto['salaries'], ownerId: number) {
        const week = await WeeklySalaryService.assertSalaryWeek(company, weekStartDate)

        const workers = await WorkerRepository.findByPublicIds(salaries.map(salary => salary.workerId), company.id)

        if (workers.length !== salaries.length) throw new HttpError(404, "Uno de los trabajadores no existe")

        const notEmployed = workers.find(worker => !WeeklySalaryService.wasEmployedDuring(worker, week))
        if (notEmployed) throw new HttpError(400, `${notEmployed.fullName} no estaba dado de alta esa semana`)

        const workerByPublicId = new Map(workers.map(worker => [worker.publicId, worker]))
        const items = salaries.map(salary => ({ workerId: workerByPublicId.get(salary.workerId)!.id, dailySalaryCents: toCents(salary.dailySalary) }))

        const t = await db.transaction()

        try {
            const existing = await WeeklySalaryRepository.findByWorkersAndWeekForUpdate(items.map(item => item.workerId), weekStartDate, t)

            for (const { workerId, dailySalaryCents } of items) {
                const current = existing.find(row => row.workerId === workerId)

                if (!current) {
                    await WeeklySalaryRepository.create({ workerId, weekStartDate, dailySalaryCents, capturedById: ownerId }, t)
                    continue
                }

                if (current.dailySalaryCents === dailySalaryCents) continue

                const previousCents = current.dailySalaryCents

                current.dailySalaryCents = dailySalaryCents
                current.capturedById = ownerId
                await current.save({ transaction: t })

                await AuditLogRepository.create({
                    companyId: company.id,
                    entity: AuditEntity.WEEKLY_SALARY,
                    entityId: current.id,
                    action: AuditAction.UPDATE_WEEKLY_SALARY,
                    oldValue: { weekStartDate, dailySalaryCents: previousCents },
                    newValue: { weekStartDate, dailySalaryCents },
                    actorType: AccountType.OWNER,
                    actorId: ownerId
                }, t)
            }

            await t.commit()

            return items.length
        } catch (error) {
            await t.rollback()
            if (error instanceof UniqueConstraintError) throw new HttpError(409, "Otra captura de esta semana se adelantó; vuelve a intentarlo")
            throw error
        }
    }

    // Resumen del corte (las cifras de arriba y la tendencia), de toda la plantilla con horas esa semana: no cambia con
    // la búsqueda ni el filtro de la lista. Sin weekStart, la última semana terminada. En la semana en curso solo cuentan
    // los días ya cerrados (la jornada abierta todavía no está en DailySummary)
    static async getWeeklyClose(company: Company, weekStart?: string) {
        const { today, weekStarts, week } = await WeeklySalaryService.resolveCloseWeek(company, weekStart)

        const trendWeeks = [week]
        while (trendWeeks.length < OVERTIME_TREND_WEEKS) {
            trendWeeks.unshift(WorkdayCalculationService.resolveWeek(addDays(trendWeeks[0].startDate, -1), weekStarts))
        }

        const [rows, overtimeByDate, rules] = await Promise.all([
            DailySummaryRepository.getByCompanyAndDateRangeQuery(company.id, week.startDate, week.endDate),
            DailySummaryRepository.sumOvertimeByDate(company.id, trendWeeks[0].startDate, week.endDate),
            WorkdayRulesService.getAnnualRule(Number(week.startDate.slice(0, 4)))
        ])

        const rowsByWorker = groupBy(rows.filter(row => row.workedMinutes > 0), row => row.workerId)
        const workerIds = [...rowsByWorker.keys()]

        const [workers, salaries] = await Promise.all([
            WorkerRepository.findBirthDatesByIds(company.id, workerIds),
            WeeklySalaryRepository.findByWorkersAndWeek(workerIds, week.startDate)
        ])

        const salaryByWorker = new Map(salaries.map(salary => [salary.workerId, salary.dailySalaryCents]))

        const items = workers.map(worker => {
            const days = rowsByWorker.get(worker.id) ?? []
            const dailySalaryCents = salaryByWorker.get(worker.id) ?? null
            return {
                days,
                dailySalaryCents,
                payTotalCents: WeeklySalaryService.estimatePay(days, worker.birthDate, rules, dailySalaryCents)
            }
        })

        const total = (pick: (day: TDailySummaryInCompanyQuery) => number) =>
            items.reduce((acc, item) => acc + item.days.reduce((sum, day) => sum + pick(day), 0), 0)

        // Para navegar entre semanas (con un cambio de inicio de semana no siempre son 7 días): no antes de la
        // primera semana de la empresa ni después de la semana en curso
        const isCurrent = week.endDate >= today
        const firstDate = weekStarts[0]?.effectiveFrom
        const previousWeek = trendWeeks[trendWeeks.length - 2]
        const previousStartDate = firstDate && previousWeek.endDate >= firstDate ? previousWeek.startDate : null
        const nextStartDate = isCurrent ? null : addDays(week.endDate, 1)

        return {
            week: { ...week, isCurrent, previousStartDate, nextStartDate },
            totals: {
                workers: items.length,
                capturedSalaries: items.filter(item => item.dailySalaryCents !== null).length,
                ordinaryMinutes: total(day => day.ordinaryMinutes),
                doubleOvertimeMinutes: total(day => day.doubleOvertimeMinutes),
                tripleOvertimeMinutes: total(day => day.tripleOvertimeMinutes),
                breakMinutes: total(day => day.breakMinutes),
                payTotalCents: items.reduce((acc, item) => acc + (item.payTotalCents ?? 0), 0)
            },
            overtimeTrend: trendWeeks.map(item => {
                const dates = overtimeByDate.filter(row => row.localDate >= item.startDate && row.localDate <= item.endDate)
                return {
                    startDate: item.startDate,
                    endDate: item.endDate,
                    doubleOvertimeMinutes: dates.reduce((acc, row) => acc + Number(row.doubleOvertimeMinutes), 0),
                    tripleOvertimeMinutes: dates.reduce((acc, row) => acc + Number(row.tripleOvertimeMinutes), 0)
                }
            }),
            legend: PAY_ESTIMATE_LEGEND
        }
    }

    // Lista del corte, paginada: quien tuvo horas esa semana (aunque ya esté dado de baja), su salario de esa semana, el
    // último anterior para prellenar y su pago estimado. La búsqueda y «falta salario» van en la consulta
    static async getWeeklyCloseWorkers(company: Company, limit: number, cursor?: number, weekStart?: string, salary?: WeeklySalaryFilter, search?: string) {
        const { week } = await WeeklySalaryService.resolveCloseWeek(company, weekStart)

        const [workersList, totalCount] = await Promise.all([
            WorkerRepository.getWeeklyCloseWorkersQuery(company.id, week.startDate, week.endDate, limit + 1, cursor, salary, search),
            WorkerRepository.countWeeklyCloseWorkers(company.id, week.startDate, week.endDate, salary, search)
        ])

        const hasMore = workersList.length > limit

        const workers = workersList.slice(0, limit)

        const nextCursor: number | null = hasMore ? workers[workers.length - 1].id : null

        const workerIds = workers.map(worker => worker.id)

        const [rows, salaries, previousSalaries, rules] = await Promise.all([
            DailySummaryRepository.getByWorkersAndDateRangeQuery(workerIds, week.startDate, week.endDate),
            WeeklySalaryRepository.findByWorkersAndWeek(workerIds, week.startDate),
            WeeklySalaryRepository.findPreviousByWorkers(workerIds, week.startDate),
            WorkdayRulesService.getAnnualRule(Number(week.startDate.slice(0, 4)))
        ])

        const rowsByWorker = groupBy(rows.filter(row => row.workedMinutes > 0), row => row.workerId)
        const salaryByWorker = new Map(salaries.map(salary => [salary.workerId, salary.dailySalaryCents]))
        const previousByWorker = new Map(previousSalaries.map(salary => [salary.workerId, salary.dailySalaryCents]))

        const sum = (days: TDailySummaryInCompanyQuery[], pick: (day: TDailySummaryInCompanyQuery) => number) =>
            days.reduce((total, day) => total + pick(day), 0)

        const mappedWorkers = workers.map(worker => {
            const days = rowsByWorker.get(worker.id) ?? []
            const dailySalaryCents = salaryByWorker.get(worker.id) ?? null

            return {
                publicId: worker.publicId,
                employeeNumber: worker.employeeNumber,
                fullName: worker.fullName,
                position: worker.position,
                avatar: worker.avatar,
                isActive: worker.isActive,
                workedDays: days.length,
                restDayWorkedDays: days.filter(day => day.isRestDayWorked).length,
                needsReviewDays: days.filter(day => day.status === DailySummaryStatus.NEEDS_REVIEW).length,
                ordinaryMinutes: sum(days, day => day.ordinaryMinutes),
                doubleOvertimeMinutes: sum(days, day => day.doubleOvertimeMinutes),
                tripleOvertimeMinutes: sum(days, day => day.tripleOvertimeMinutes),
                breakMinutes: sum(days, day => day.breakMinutes),
                dailySalaryCents,
                previousDailySalaryCents: previousByWorker.get(worker.id) ?? null,
                payTotalCents: WeeklySalaryService.estimatePay(days, worker.birthDate, rules, dailySalaryCents)
            }
        })

        return {
            workers: mappedWorkers,
            hasMore,
            nextCursor,
            totalCount
        }
    }

    // La semana del corte: sin weekStart, la última terminada; con él, tiene que ser un inicio de semana de la empresa
    // que ya empezó (la en curso se permite)
    private static async resolveCloseWeek(company: Company, weekStart?: string) {
        const today = todayInTimeZone(company.timeZone)
        const weekStarts = await CompanyWeekStartRepository.findAllByCompanyId(company.id)

        const currentWeek = WorkdayCalculationService.resolveWeek(today, weekStarts)
        const week = WorkdayCalculationService.resolveWeek(weekStart ?? addDays(currentWeek.startDate, -1), weekStarts)

        if (weekStart && week.startDate !== weekStart) throw new HttpError(400, "La fecha no es un inicio de semana de la empresa")
        if (week.startDate > today) throw new HttpError(400, "Esa semana todavía no empieza")

        return { today, weekStarts, week }
    }

    private static estimatePay(days: TDailySummaryInCompanyQuery[], birthDate: string, rules: TPayRules, dailySalaryCents: number | null) {
        return PayEstimateService.estimate({
            days: days.map(day => ({
                localDate: day.localDate,
                workedMinutes: day.workedMinutes,
                doubleOvertimeMinutes: day.doubleOvertimeMinutes,
                tripleOvertimeMinutes: day.tripleOvertimeMinutes,
                maxDailyMinutes: day.maxDailyMinutes,
                age: ageOn(birthDate, day.localDate),
                isRestDayWorked: day.isRestDayWorked
            })),
            rules,
            dailySalaryCents
        }).totalCents
    }

    private static async assertSalaryWeek(company: Company, weekStartDate: string) {
        const weekStarts = await CompanyWeekStartRepository.findAllByCompanyId(company.id)
        const week = WorkdayCalculationService.resolveWeek(weekStartDate, weekStarts)

        if (week.startDate !== weekStartDate) throw new HttpError(400, "La fecha no es un inicio de semana de la empresa")
        if (weekStartDate > todayInTimeZone(company.timeZone)) throw new HttpError(400, "Esa semana todavía no empieza")

        return week
    }

    private static wasEmployedDuring(worker: Pick<Worker, 'hireDate' | 'terminationDate'>, week: TWeekRange) {
        return week.endDate >= worker.hireDate && (!worker.terminationDate || week.startDate <= worker.terminationDate)
    }
}
