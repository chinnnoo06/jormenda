import { CreationAttributes, Op, Transaction, col, fn } from "sequelize"
import DailySummary from "../../models/workday/DailySummary"
import { TDailySummaryInCompanyQuery, TDailySummaryQuery, TOvertimeByDateRow, TWorkedDay } from "../../types/workday/dailySummary/dailySummary.types"

export class DailySummaryRepository {

    static async create(data: CreationAttributes<DailySummary>, transaction?: Transaction) {
        return DailySummary.create(data, { transaction })
    }

    static async findByWorkerAndDates(workerId: DailySummary['workerId'], localDates: string[], transaction?: Transaction) {
        if (localDates.length === 0) return []

        return DailySummary.findAll({
            where: { workerId, localDate: localDates },
            transaction
        })
    }

    static async findWorkedDays(workerId: DailySummary['workerId'], from: string, to: string): Promise<TWorkedDay[]> {
        return DailySummary.findAll({
            where: { workerId, localDate: { [Op.between]: [from, to] }, workedMinutes: { [Op.gt]: 0 } },
            attributes: ['localDate', 'isRestDayWorked'],
            raw: true
        }) as unknown as Promise<TWorkedDay[]>
    }

    static async getByWorkersAndDateRangeQuery(workerIds: DailySummary['workerId'][], from: string, to: string): Promise<TDailySummaryInCompanyQuery[]> {
        if (workerIds.length === 0) return []

        const summaries = await DailySummary.findAll({
            where: { workerId: workerIds, localDate: { [Op.between]: [from, to] } },
            attributes: [
                'workerId', 'localDate', 'workedMinutes', 'ordinaryMinutes', 'doubleOvertimeMinutes', 'tripleOvertimeMinutes',
                'breakMinutes', 'maxDailyMinutes', 'isRestDayWorked', 'status'
            ],
            order: [['localDate', 'ASC']]
        })

        return summaries.map(summary => summary.get({ plain: true })) as TDailySummaryInCompanyQuery[]
    }

    static async getByWorkerAndDateRangeQuery(workerId: DailySummary['workerId'], from: string, to: string): Promise<TDailySummaryQuery[]> {
        const summaries = await DailySummary.findAll({
            where: { workerId, localDate: { [Op.between]: [from, to] } },
            attributes: [
                'localDate', 'workedMinutes', 'ordinaryMinutes', 'doubleOvertimeMinutes', 'tripleOvertimeMinutes',
                'breakMinutes', 'paidBreakMinutes', 'nightMinutes', 'lateNightMinutes', 'workdayTypeId', 'maxDailyMinutes', 'isRestDayWorked', 'status'
            ],
            order: [['localDate', 'ASC']]
        })

        return summaries.map(summary => summary.get({ plain: true })) as TDailySummaryQuery[]
    }

    static async getByCompanyAndDateRangeQuery(companyId: DailySummary['companyId'], from: string, to: string): Promise<TDailySummaryInCompanyQuery[]> {
        const summaries = await DailySummary.findAll({
            where: { companyId, localDate: { [Op.between]: [from, to] } },
            attributes: [
                'workerId', 'localDate', 'workedMinutes', 'ordinaryMinutes', 'doubleOvertimeMinutes', 'tripleOvertimeMinutes',
                'breakMinutes', 'maxDailyMinutes', 'isRestDayWorked', 'status'
            ],
            order: [['localDate', 'ASC']]
        })

        return summaries.map(summary => summary.get({ plain: true })) as TDailySummaryInCompanyQuery[]
    }

    static async sumOvertimeByDate(companyId: DailySummary['companyId'], from: string, to: string): Promise<TOvertimeByDateRow[]> {
        return DailySummary.findAll({
            where: { companyId, localDate: { [Op.between]: [from, to] } },
            attributes: [
                'localDate',
                [fn('SUM', col('doubleOvertimeMinutes')), 'doubleOvertimeMinutes'],
                [fn('SUM', col('tripleOvertimeMinutes')), 'tripleOvertimeMinutes']
            ],
            group: ['localDate'],
            raw: true
        }) as unknown as Promise<TOvertimeByDateRow[]>
    }

}
