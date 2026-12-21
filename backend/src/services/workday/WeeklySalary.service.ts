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
import UniqueConstraintError from "sequelize/lib/errors/validation/unique-constraint-error"
import { DailySummaryRepository } from "../../repositories/workday/DailySummary.repository"
import { WorkerRepository } from "../../repositories/user/worker/Worker.repository"
import { DailySummaryStatus } from "../../types/enums/workday/dailySummary.enums"
import { TDailySummaryInCompanyQuery } from "../../types/workday/dailySummary/dailySummary.types"
import { WorkdayRulesService } from "./WorkdayRules.service"
import { TWeekRange } from "../../types/workday/workdayCalculation.types"
import { TUpsertWeeklySalariesDto } from "../../types/workday/weeklySalary/weeklySalary.dtos"
import { PAY_ESTIMATE_LEGEND, PayEstimateService } from "./PayEstimate.service"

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

    // Pantalla de corte: quien tuvo horas en la semana (de DailySummary, aunque ya esté dado de baja), su salario de esa
    // semana, el último anterior para prellenar y su pago estimado. Sin weekStart, la última semana terminada.
    // En la semana en curso solo cuentan los días ya cerrados (la jornada abierta todavía no está en DailySummary)
    static async getWeeklyClose(company: Company, weekStart?: string) {
        const today = todayInTimeZone(company.timeZone)
        const weekStarts = await CompanyWeekStartRepository.findAllByCompanyId(company.id)

        const currentWeek = WorkdayCalculationService.resolveWeek(today, weekStarts)
        const week = WorkdayCalculationService.resolveWeek(weekStart ?? addDays(currentWeek.startDate, -1), weekStarts)

        if (weekStart && week.startDate !== weekStart) throw new HttpError(400, "La fecha no es un inicio de semana de la empresa")
        if (week.startDate > today) throw new HttpError(400, "Esa semana todavía no empieza")

        const trendWeeks = [week]
        while (trendWeeks.length < OVERTIME_TREND_WEEKS) {
            trendWeeks.unshift(WorkdayCalculationService.resolveWeek(addDays(trendWeeks[0].startDate, -1), weekStarts))
        }

        const [rows, overtimeByDate, rules] = await Promise.all([
            DailySummaryRepository.getByCompanyAndDateRangeQuery(company.id, week.startDate, week.endDate),
            DailySummaryRepository.sumOvertimeByDate(company.id, trendWeeks[0].startDate, week.endDate),
            WorkdayRulesService.getAnnualRule(Number(week.startDate.slice(0, 4)))
        ])

        const workedRows = rows.filter(row => row.workedMinutes > 0)
        const workerIds = [...new Set(workedRows.map(row => row.workerId))]

        const [workers, salaries, previousSalaries] = await Promise.all([
            WorkerRepository.getWorkersByIdsQuery(company.id, workerIds),
            WeeklySalaryRepository.findByWorkersAndWeek(workerIds, week.startDate),
            WeeklySalaryRepository.findPreviousByWorkers(workerIds, week.startDate)
        ])

        const salaryByWorker = new Map(salaries.map(salary => [salary.workerId, salary.dailySalaryCents]))
        const previousByWorker = new Map(previousSalaries.map(salary => [salary.workerId, salary.dailySalaryCents]))

        const sum = (days: TDailySummaryInCompanyQuery[], pick: (day: TDailySummaryInCompanyQuery) => number) =>
            days.reduce((total, day) => total + pick(day), 0)

        const items = workers.map(worker => {
            const days = workedRows.filter(row => row.workerId === worker.id)
            const dailySalaryCents = salaryByWorker.get(worker.id) ?? null

            const pay = PayEstimateService.estimate({
                days: days.map(day => ({
                    localDate: day.localDate,
                    workedMinutes: day.workedMinutes,
                    doubleOvertimeMinutes: day.doubleOvertimeMinutes,
                    tripleOvertimeMinutes: day.tripleOvertimeMinutes,
                    maxDailyMinutes: day.maxDailyMinutes,
                    age: ageOn(worker.birthDate, day.localDate),
                    isRestDayWorked: day.isRestDayWorked
                })),
                rules,
                dailySalaryCents
            })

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
                payTotalCents: pay.totalCents
            }
        })

        const total = (pick: (item: typeof items[number]) => number) => items.reduce((acc, item) => acc + pick(item), 0)

        return {
            week: { ...week, isCurrent: week.endDate >= today },
            workers: items,
            totals: {
                workers: items.length,
                capturedSalaries: items.filter(item => item.dailySalaryCents !== null).length,
                ordinaryMinutes: total(item => item.ordinaryMinutes),
                doubleOvertimeMinutes: total(item => item.doubleOvertimeMinutes),
                tripleOvertimeMinutes: total(item => item.tripleOvertimeMinutes),
                breakMinutes: total(item => item.breakMinutes),
                payTotalCents: total(item => item.payTotalCents ?? 0)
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
