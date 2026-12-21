import { CreationAttributes, Op, Transaction } from "sequelize"
import WorkerCondition from "../../../models/user/worker/WorkerCondition"
import { TWorkerConditionQuery } from "../../../types/user/worker/workerCondition.types"

const currentWhere = (workerId: number, today: string) => ({
    workerId,
    startDate: { [Op.lte]: today },
    [Op.or]: [
        { endDate: null },
        { endDate: { [Op.gte]: today } }
    ]
})

export class WorkerConditionRepository {

    static async create(data: CreationAttributes<WorkerCondition>, transaction?: Transaction) {
        return WorkerCondition.create(data, { transaction })
    }

    static async getConditionsQuery(workerId: WorkerCondition['workerId']): Promise<TWorkerConditionQuery[]> {
        const conditions = await WorkerCondition.findAll({
            where: { workerId },
            attributes: ['type', 'modality', 'startDate', 'endDate'],
            order: [['startDate', 'DESC']]
        })

        return conditions.map(condition => condition.get({ plain: true })) as unknown as TWorkerConditionQuery[]
    }

    static async getCurrentConditionQuery(workerId: WorkerCondition['workerId'], today: string): Promise<TWorkerConditionQuery | null> {
        const condition = await WorkerCondition.findOne({
            where: currentWhere(workerId, today),
            attributes: ['type', 'modality', 'startDate', 'endDate']
        })

        return condition ? condition.get({ plain: true }) as unknown as TWorkerConditionQuery : null
    }

    static async findByWorkerAndDateRange(workerId: WorkerCondition['workerId'], from: string, to: string) {
        const conditions = await WorkerCondition.findAll({
            where: {
                workerId,
                startDate: { [Op.lte]: to },
                [Op.or]: [
                    { endDate: null },
                    { endDate: { [Op.gte]: from } }
                ]
            },
            attributes: ['type', 'modality', 'startDate', 'endDate']
        })

        return conditions.map(condition => condition.get({ plain: true })) as unknown as TWorkerConditionQuery[]
    }

    static async findCurrent(workerId: WorkerCondition['workerId'], today: string, transaction?: Transaction) {
        return WorkerCondition.findOne({
            where: currentWhere(workerId, today),
            transaction
        })
    }

    static async findOverlapping(workerId: WorkerCondition['workerId'], startDate: string, endDate: string | null, excludeId?: WorkerCondition['id'], transaction?: Transaction) {
        return WorkerCondition.findOne({
            where: {
                workerId,
                ...(excludeId ? { id: { [Op.ne]: excludeId } } : {}),
                ...(endDate ? { startDate: { [Op.lte]: endDate } } : {}),
                [Op.or]: [
                    { endDate: null },
                    { endDate: { [Op.gte]: startDate } }
                ]
            },
            attributes: ['startDate', 'endDate'],
            transaction
        })
    }

    static async findWorkerIdsByIds(ids: WorkerCondition['id'][]) {
        if (ids.length === 0) return []

        return WorkerCondition.findAll({
            where: { id: ids },
            attributes: ['id', 'workerId']
        })
    }

}
