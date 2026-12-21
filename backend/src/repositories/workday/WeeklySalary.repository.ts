import { CreationAttributes, QueryTypes, Transaction } from "sequelize"
import db from "../../config/db"
import WeeklySalary from "../../models/workday/WeeklySalary"
import { TWeeklySalaryRow } from "../../types/workday/weeklySalary/weeklySalary.types"

export class WeeklySalaryRepository {

    static async create(data: CreationAttributes<WeeklySalary>, transaction: Transaction) {
        return WeeklySalary.create(data, { transaction })
    }

    static async findByWorkerAndWeek(workerId: WeeklySalary['workerId'], weekStartDate: WeeklySalary['weekStartDate']) {
        return WeeklySalary.findOne({
            where: { workerId, weekStartDate },
            attributes: ['dailySalaryCents']
        })
    }

    static async findByWorkerAndWeekForUpdate(workerId: WeeklySalary['workerId'], weekStartDate: WeeklySalary['weekStartDate'], transaction: Transaction) {
        return WeeklySalary.findOne({
            where: { workerId, weekStartDate },
            transaction,
            lock: transaction.LOCK.UPDATE
        })
    }

    static async findByWorkersAndWeekForUpdate(workerIds: WeeklySalary['workerId'][], weekStartDate: WeeklySalary['weekStartDate'], transaction: Transaction) {
        return WeeklySalary.findAll({
            where: { workerId: workerIds, weekStartDate },
            transaction,
            lock: transaction.LOCK.UPDATE
        })
    }

    static async findWorkerIdsByIds(ids: WeeklySalary['id'][]) {
        if (ids.length === 0) return []

        return WeeklySalary.findAll({
            where: { id: ids },
            attributes: ['id', 'workerId']
        })
    }

    static async findByWorkersAndWeek(workerIds: WeeklySalary['workerId'][], weekStartDate: WeeklySalary['weekStartDate']): Promise<TWeeklySalaryRow[]> {
        if (workerIds.length === 0) return []

        return WeeklySalary.findAll({
            where: { workerId: workerIds, weekStartDate },
            attributes: ['workerId', 'dailySalaryCents'],
            raw: true
        }) as unknown as Promise<TWeeklySalaryRow[]>
    }

    // El último capturado antes de esa semana, por trabajador (para prellenar). DISTINCT ON usa el índice único (workerId, weekStartDate)
    static async findPreviousByWorkers(workerIds: WeeklySalary['workerId'][], weekStartDate: WeeklySalary['weekStartDate']): Promise<TWeeklySalaryRow[]> {
        if (workerIds.length === 0) return []

        return db.query<TWeeklySalaryRow>(`
            SELECT DISTINCT ON ("workerId") "workerId", "dailySalaryCents"
            FROM "WeeklySalary"
            WHERE "workerId" IN (:workerIds) AND "weekStartDate" < :weekStartDate
            ORDER BY "workerId", "weekStartDate" DESC
        `, {
            replacements: { workerIds, weekStartDate },
            type: QueryTypes.SELECT
        })
    }
}
